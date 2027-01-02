/**
 * Horaires de mosquées partagés — stockage serveur, même Redis que les défis.
 *
 * `mq:{empreinte}` = HASH auteur → relevé JSON. « auteur » est une empreinte
 * salée de l'adresse IP ET de la mosquée : un seul relevé par connexion et par
 * mosquée (remplacé à chaque envoi), sans lien possible entre deux mosquées.
 * Aucun nom ni texte libre n'est enregistré.
 */
import { z } from "zod";
import { redisConfig } from "@/lib/challenge-store.server";
import { calibrateMosque, defaultMosqueCalc } from "@/lib/mosqueCalc";

const TTL_SEC = 90 * 86_400;
const MAX_REPORTS = 30;
const MAX_PER_HOUR = 20;

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

type Command = (string | number)[];
const memory = new Map<string, Map<string, string>>();
const counters = new Map<string, number>();
const values = new Map<string, string>();

/** Hors production sans Redis : mémoire du processus (tests locaux). */
function runInMemory([op, key, ...args]: Command): unknown {
  const k = String(key);
  const hash = memory.get(k) ?? new Map<string, string>();
  switch (op) {
    case "HGETALL":
      return [...hash].flat();
    case "HSET":
      memory.set(k, hash.set(String(args[0]), String(args[1])));
      return 1;
    case "HDEL":
      args.forEach((f) => hash.delete(String(f)));
      return 1;
    case "GET":
      return values.get(k) ?? null;
    case "SET":
      values.set(k, String(args[0]));
      return "OK";
    case "INCR":
      counters.set(k, (counters.get(k) ?? 0) + 1);
      return counters.get(k);
    default:
      return null;
  }
}

/** `null` : stockage absent en production (réponse 503, rien n'est simulé). */
export async function run(commands: Command[]): Promise<unknown[] | null> {
  const cfg = redisConfig();
  if (!cfg) {
    return process.env["NODE_ENV"] === "production" ? null : commands.map(runInMemory);
  }
  const res = await fetch(`${cfg.url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${cfg.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
  });
  if (!res.ok) throw new Error(`redis ${res.status}`);
  const rows = (await res.json()) as { result?: unknown; error?: string }[];
  const failed = rows.find((r) => r.error);
  if (failed) throw new Error(`redis ${failed.error}`);
  return rows.map((r) => r.result);
}

async function fingerprint(text: string): Promise<string> {
  const salt = redisConfig()?.token ?? "local";
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${salt}|${text}`));
  return Array.from(new Uint8Array(digest).slice(0, 16), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}

/** Compte une demande de cette connexion ; vrai au-delà de `max` dans l'heure. */
export async function overQuota(request: Request, name: string, max: number): Promise<boolean> {
  const key = `${name}:${await fingerprint(clientIp(request))}:${Math.floor(Date.now() / 3_600_000)}`;
  const rows = await run([
    ["INCR", key],
    ["EXPIRE", key, 3600],
  ]);
  return !!rows && Number(rows[0]) > max;
}

const clientIp = (request: Request) =>
  request.headers.get("x-real-ip") ??
  request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
  "?";

const unavailable = () => json({ error: "Partage indisponible." }, 503);

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);
const keySchema = z.string().regex(/^[a-f0-9]{32}$/);
const stored = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  times: z.object({
    Fajr: time,
    Sunrise: time.optional(),
    Dhuhr: time,
    Asr: time,
    Maghrib: time,
    Isha: time,
  }),
  ishaFixed: z.boolean(),
});
const input = stored.extend({
  key: keySchema,
  latitude: z.number().min(-66).max(66),
  longitude: z.number().min(-180).max(180),
  timeZone: z.string().max(64),
});

/** [auteur, relevé] — une entrée illisible est ignorée. */
function parseHash(flat: unknown): [string, z.infer<typeof stored>][] {
  const rows = Array.isArray(flat) ? (flat as string[]) : [];
  const out: [string, z.infer<typeof stored>][] = [];
  for (let i = 0; i + 1 < rows.length; i += 2) {
    try {
      out.push([rows[i], stored.parse(JSON.parse(rows[i + 1]))]);
    } catch {
      /* ignoré */
    }
  }
  return out;
}

export async function handleList(request: Request): Promise<Response> {
  const raw = (new URL(request.url).searchParams.get("keys") ?? "").split(",");
  const keys = z.array(keySchema).min(1).max(60).safeParse(raw);
  if (!keys.success) return json({ error: "Données invalides." }, 400);
  try {
    const rows = await run(keys.data.map((k) => ["HGETALL", `mq:${k}`]));
    if (!rows) return unavailable();
    return json({
      reports: Object.fromEntries(
        keys.data.flatMap((k, i) => {
          const list = parseHash(rows[i]).map(([, r]) => r);
          return list.length ? [[k, list]] : [];
        }),
      ),
    });
  } catch (e) {
    console.error(e);
    return json({ error: "Erreur serveur." }, 500);
  }
}

export async function handleShare(request: Request): Promise<Response> {
  let data: z.infer<typeof input>;
  try {
    data = input.parse(await request.json());
    // Fuseau inconnu : lève une RangeError.
    new Intl.DateTimeFormat("en", { timeZone: data.timeZone });
  } catch {
    return json({ error: "Données invalides." }, 400);
  }
  const { key, date, times, ishaFixed } = data;
  // Seulement les horaires du jour (± 1 jour selon le fuseau).
  const ageDays = (Date.now() - new Date(`${date}T12:00:00Z`).getTime()) / 86_400_000;
  if (!(Math.abs(ageDays) <= 1.6)) return json({ error: "Date invalide." }, 400);
  // Heures impossibles pour ce lieu : refusées.
  const check = calibrateMosque(defaultMosqueCalc(data, 0), date, times, ishaFixed);
  if ("error" in check) return json({ error: check.error }, 422);

  try {
    const ip = clientIp(request);
    const quota = `mqrl:${await fingerprint(ip)}:${Math.floor(Date.now() / 3_600_000)}`;
    const first = await run([
      ["INCR", quota],
      ["EXPIRE", quota, 3600],
      ["HGETALL", `mq:${key}`],
    ]);
    if (!first) return unavailable();
    if (Number(first[0]) > MAX_PER_HOUR) return json({ error: "Trop d'envois." }, 429);

    const author = await fingerprint(`${ip}|${key}`);
    const others = parseHash(first[2]).filter(([a]) => a !== author);
    const excess = others
      .sort((a, b) => a[1].date.localeCompare(b[1].date))
      .slice(0, Math.max(0, others.length - MAX_REPORTS + 1))
      .map(([a]) => a);
    await run([
      ["HSET", `mq:${key}`, author, JSON.stringify({ date, times, ishaFixed })],
      ["EXPIRE", `mq:${key}`, TTL_SEC],
      ...(excess.length ? [["HDEL", `mq:${key}`, ...excess] as Command] : []),
    ]);
    return json({ ok: true });
  } catch (e) {
    console.error(e);
    return json({ error: "Erreur serveur." }, 500);
  }
}
