import { useEffect, useState } from "react";
import { defaultMosqueCalc } from "@/lib/mosqueCalc";
import {
  distanceKm,
  findKnownMosque,
  getKnownMosques,
  getMyMosques,
  mosqueTimesToday,
  sameMosque,
  type Position,
  type SavedMosque,
} from "@/lib/myMosques";
import { fetchMosquesAround } from "@/lib/osmMosques";
import { PRAYER_LABELS, makeMosqueId, type PrayerTimings } from "@/lib/prayerTimes";
import { fetchReports, mosqueKey, pickReport } from "@/lib/sharedTimes";

/** `label` : ce qui a été cherché, si ce n'est pas une ville. */
export type Around = Position & { city?: string; label?: string; timeZone?: string };

interface Card {
  mosque: SavedMosque;
  km: number;
  /** Heures données par la mosquée ou un fidèle ; absentes : à recopier. */
  times?: PrayerTimings;
}

const KEYS = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"] as const;
const FIRST = 8;
const NEAR_KM = 12;
const distance = (km: number) =>
  km < 1 ? `${Math.max(1, Math.round(km * 10)) * 100} m` : `${km.toFixed(1).replace(".", ",")} km`;
const zoneOf = (a: Around) => a.timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone;

/** Applique les heures déjà données par d'autres fidèles, s'il y en a. */
async function withShared(cards: Card[]): Promise<Card[]> {
  const missing = cards.filter((c) => !c.times && c.mosque.calc);
  if (!missing.length) return cards;
  const keys = await Promise.all(missing.map((c) => mosqueKey({ ...c.mosque, ...at(c.mosque) })));
  const reports = await fetchReports(keys);
  return cards.map((c) => {
    const i = missing.indexOf(c);
    const calc = c.mosque.calc;
    const pick = i >= 0 && calc ? pickReport(reports[keys[i]] ?? [], calc) : null;
    if (!pick || !calc) return c;
    const shared = { ...pick.calc, place: calc.place, shared: pick.agree };
    return { ...c, mosque: { ...c.mosque, calc: shared }, times: pick.today };
  });
}
const at = (m: SavedMosque) => ({
  latitude: m.calc?.latitude ?? 0,
  longitude: m.calc?.longitude ?? 0,
});

/** Mosquées proches d'un lieu : on touche la sienne, ou on écrit son nom. */
export function NearbyMosques({
  school,
  around,
  onPick,
}: {
  school: 0 | 1;
  around: Around;
  onPick: (mosque: SavedMosque) => void;
}) {
  const [cards, setCards] = useState<Card[]>([]);
  const [state, setState] = useState<"busy" | "ok" | "failed">("busy");
  const [all, setAll] = useState(false);
  const [writing, setWriting] = useState(false);
  const [name, setName] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    const byKm = (list: Card[]) => [...list].sort((a, b) => a.km - b.km);
    setCards([]);
    setAll(false);
    setWriting(false);
    setState("busy");
    void (async () => {
      const mine = getMyMosques();
      const known = getKnownMosques().filter((k) => distanceKm(around, k) <= NEAR_KM);
      const ready = await Promise.all(
        known.map(async (k) => {
          const mosque = mine.find((m) => m.id === k.id) ?? k;
          const times = (await mosqueTimesToday(mosque)) ?? undefined;
          return { mosque, km: distanceKm(around, k), times };
        }),
      );
      if (!active) return;
      setCards(byKm(ready));
      try {
        const found = (await fetchMosquesAround(around)).filter(
          (m) => !known.some((k) => sameMosque(m, k)),
        );
        const list = await Promise.all(
          found.map(async (m): Promise<Card> => {
            const saved = mine.find((x) => x.id === m.id);
            const mosque = saved ?? {
              id: m.id,
              name: m.name,
              city: m.city,
              calc: defaultMosqueCalc(
                {
                  latitude: m.latitude,
                  longitude: m.longitude,
                  timeZone: zoneOf(around),
                  place: [m.street, m.city].filter(Boolean).join(", ") || m.name,
                },
                school,
              ),
            };
            const times = saved && ((await mosqueTimesToday(saved)) ?? undefined);
            return { mosque, km: m.km, times };
          }),
        );
        if (!active) return;
        const merged = byKm([...ready, ...list]);
        setCards(merged);
        setState("ok");
        // Hors ligne ou partage indisponible : la liste reste utilisable.
        const shared = await withShared(merged).catch(() => merged);
        if (active) setCards(shared);
      } catch {
        if (active) setState("failed");
      }
    })();
    return () => {
      active = false;
    };
  }, [around, school, attempt]);

  const addByName = () => {
    const typed = name.trim();
    if (!typed) return;
    onPick(
      findKnownMosque(typed, around.city) ?? {
        id: makeMosqueId(typed, around.city ?? `${around.latitude},${around.longitude}`),
        name: typed,
        city: around.city,
        calc: defaultMosqueCalc(
          {
            latitude: around.latitude,
            longitude: around.longitude,
            timeZone: zoneOf(around),
            place: around.city,
          },
          school,
        ),
      },
    );
  };

  return (
    <div className="space-y-3">
      <p className="text-base font-semibold text-foreground">
        {(around.label ?? around.city)
          ? `Près de ${around.label ?? around.city}`
          : "Autour de vous"}
      </p>
      {cards.slice(0, all ? undefined : FIRST).map(({ mosque, km, times }) => (
        <button
          key={mosque.id}
          onClick={() => onPick(mosque)}
          className="block w-full rounded-2xl border border-border bg-background p-4 text-left active:bg-primary/5"
        >
          <span className="block text-base font-semibold text-foreground">{mosque.name}</span>
          <span className="block text-sm text-muted-foreground">
            {[mosque.city, distance(km)].filter(Boolean).join(" · ")}
          </span>
          {times && (
            <span className="mt-2 flex justify-between text-base font-semibold tabular-nums text-primary">
              {KEYS.map((k) => (
                <span key={k} aria-label={`${PRAYER_LABELS[k]} ${times[k]}`}>
                  {times[k]}
                </span>
              ))}
            </span>
          )}
        </button>
      ))}
      {!all && cards.length > FIRST && (
        <button
          onClick={() => setAll(true)}
          className="h-12 w-full text-base font-semibold text-primary"
        >
          Voir plus de mosquées
        </button>
      )}
      {state === "busy" && (
        <p role="status" className="text-base text-muted-foreground">
          Recherche des mosquées…
        </p>
      )}
      {state === "failed" && (
        <button
          onClick={() => setAttempt((n) => n + 1)}
          className="min-h-12 w-full rounded-2xl border border-primary/40 px-3 text-base font-semibold text-primary"
        >
          La liste n'a pas chargé. Réessayer
        </button>
      )}
      {state !== "busy" &&
        (writing ? (
          <form
            className="space-y-2"
            onSubmit={(e) => {
              e.preventDefault();
              addByName();
            }}
          >
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
              aria-label="Nom de la mosquée"
              placeholder="Nom de la mosquée"
              className="h-14 w-full rounded-2xl border border-border bg-background px-4 text-base"
            />
            <button
              disabled={!name.trim()}
              className="h-14 w-full rounded-2xl bg-primary text-lg font-semibold text-primary-foreground disabled:opacity-40"
            >
              Ajouter
            </button>
          </form>
        ) : (
          <button
            onClick={() => setWriting(true)}
            className="min-h-12 w-full text-base font-semibold text-primary"
          >
            Ma mosquée n'est pas dans la liste
          </button>
        ))}
      <p className="text-center text-[11px] text-muted-foreground">
        ©{" "}
        <a href="https://www.openstreetmap.org/copyright" className="underline">
          contributeurs OpenStreetMap
        </a>
      </p>
    </div>
  );
}
