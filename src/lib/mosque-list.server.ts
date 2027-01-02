/**
 * Mosquées autour d'un lieu, pour les endroits absents de la liste intégrée.
 * Le serveur interroge OpenStreetMap à la demande (en réessayant) et garde la
 * réponse : les personnes suivantes l'ont aussitôt. `ml:{lat},{lon}` par carré
 * d'environ 10 km ; la position exacte n'est jamais reçue.
 */
import { OVERPASS_SERVERS, askOverpass, type MosqueRow } from "@/lib/osmQuery";
import { overQuota, run } from "@/lib/mosque-share.server";

const FRESH_MS = 30 * 86_400_000;
const KEEP_SEC = 120 * 86_400;
/** Aucune mosquée trouvée : revérifié plus tôt. */
const KEEP_EMPTY_SEC = 86_400;
const RADIUS_M = 20_000;
const MAX_PER_HOUR = 40;
const TOTAL_MS = 15_000;
const PAUSES_MS = [0, 300, 800, 1_500, 2_000, 2_500];

interface Saved {
  at: number;
  rows: MosqueRow[];
}

const reply = (rows: MosqueRow[]) =>
  Response.json(
    { mosques: rows },
    {
      headers: { "Cache-Control": `public, max-age=3600, s-maxage=${rows.length ? 86_400 : 3600}` },
    },
  );
const fail = (error: string, status: number) =>
  Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

function coordinate(raw: string | null, max: number): number | null {
  if (!raw || !/^-?\d{1,3}(\.\d)?$/.test(raw)) return null;
  const n = Number(raw);
  return Math.abs(n) <= max ? n : null;
}

async function search(latitude: number, longitude: number): Promise<MosqueRow[] | null> {
  const end = Date.now() + TOTAL_MS;
  for (const [i, pause] of PAUSES_MS.entries()) {
    if (pause) await new Promise((r) => setTimeout(r, pause));
    const left = end - Date.now();
    if (left < 1_000) break;
    try {
      return await askOverpass(
        OVERPASS_SERVERS[i % OVERPASS_SERVERS.length],
        { latitude, longitude },
        RADIUS_M,
        AbortSignal.timeout(Math.min(left, 8_000)),
      );
    } catch {
      /* serveur public occupé : essai suivant */
    }
  }
  return null;
}

export async function handleAround(request: Request): Promise<Response> {
  const params = new URL(request.url).searchParams;
  const latitude = coordinate(params.get("lat"), 85);
  const longitude = coordinate(params.get("lon"), 180);
  if (latitude === null || longitude === null) return fail("Lieu invalide.", 400);

  const key = `ml:${latitude.toFixed(1)},${longitude.toFixed(1)}`;
  let saved: Saved | null = null;
  try {
    const raw = (await run([["GET", key]]))?.[0];
    saved = typeof raw === "string" ? (JSON.parse(raw) as Saved) : null;
  } catch (e) {
    // Sans stockage, la recherche directe reste possible.
    console.error(e);
  }
  if (saved && Date.now() - saved.at < FRESH_MS) return reply(saved.rows);

  if (await overQuota(request, "mlrl", MAX_PER_HOUR).catch(() => false)) {
    return saved ? reply(saved.rows) : fail("Trop de recherches.", 429);
  }
  const rows = await search(latitude, longitude);
  if (!rows) return saved ? reply(saved.rows) : fail("Liste indisponible.", 503);
  const value: Saved = { at: Date.now(), rows };
  const keep = rows.length ? KEEP_SEC : KEEP_EMPTY_SEC;
  await run([["SET", key, JSON.stringify(value), "EX", keep]]).catch((e) => console.error(e));
  return reply(rows);
}
