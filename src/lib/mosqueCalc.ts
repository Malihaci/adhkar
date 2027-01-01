/**
 * Calcul précis des horaires d'UNE mosquée, hors ligne (bibliothèque `adhan`,
 * calcul astronomique standard).
 *
 * Deux mosquées d'une même ville n'affichent pas les mêmes heures : chacune
 * choisit ses angles (Fajr / ʿIshāʾ) et ses minutes de précaution. Ces réglages
 * sont donc propres à la mosquée et déduits des horaires d'UN jour recopiés par
 * l'utilisateur (`calibrateMosque`). Aucun appel à MAWAQIT (API privée).
 */
import { CalculationParameters, Coordinates, HighLatitudeRule, Madhab, PrayerTimes } from "adhan";
import type { PrayerKey, PrayerTimings } from "@/lib/prayerTimes";

export interface MosqueCalc {
  latitude: number;
  longitude: number;
  timeZone: string;
  /** Lieu trouvé (ex. « Orly, Île-de-France, France ») — pour vérification. */
  place?: string;
  fajrAngle: number;
  ishaAngle: number;
  /** ʿIshāʾ = Maghrib + n minutes (Umm al-Qura) ; remplace l'angle. */
  ishaInterval?: number;
  /** 0 = Shāfiʿī/Mālikī/Ḥanbalī, 1 = Ḥanafī. */
  school: 0 | 1;
  /** Minutes ajoutées au calcul, par prière. */
  adjust: Partial<Record<PrayerKey, number>>;
  /** Jour dont les horaires ont servi au calage ; absent = non calé. */
  calibratedOn?: string;
}

/** Angles officiels des méthodes proposées dans les réglages (`CALC_METHODS`). */
const METHOD_ANGLES: Record<
  number,
  Pick<MosqueCalc, "fajrAngle" | "ishaAngle" | "ishaInterval">
> = {
  1: { fajrAngle: 18, ishaAngle: 18 },
  2: { fajrAngle: 15, ishaAngle: 15 },
  3: { fajrAngle: 18, ishaAngle: 17 },
  4: { fajrAngle: 18.5, ishaAngle: 0, ishaInterval: 90 },
  5: { fajrAngle: 19.5, ishaAngle: 17.5 },
  12: { fajrAngle: 12, ishaAngle: 12 },
};

export function defaultMosqueCalc(
  place: Pick<MosqueCalc, "latitude" | "longitude" | "timeZone" | "place">,
  methodId: number,
  school: 0 | 1,
): MosqueCalc {
  return { ...place, ...(METHOD_ANGLES[methodId] ?? METHOD_ANGLES[12]), school, adjust: {} };
}

const KEYS: PrayerKey[] = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"];

const pad = (n: number) => String(n).padStart(2, "0");

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function toHHMM(minutes: number): string {
  const m = ((minutes % 1440) + 1440) % 1440;
  return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
}

/** Décalage UTC (minutes) d'un fuseau à midi, le jour donné — heure d'été comprise. */
function utcOffset(dateISO: string, timeZone: string): number {
  const noon = new Date(`${dateISO}T12:00:00Z`);
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(noon);
  const v = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const local = Date.UTC(v("year"), v("month") - 1, v("day"), v("hour"), v("minute"));
  return Math.round((local - noon.getTime()) / 60_000);
}

/** Minutes locales depuis minuit, avant ajustement ; `null` si non calculable. */
function rawMinutes(calc: MosqueCalc, dateISO: string): Record<PrayerKey, number> | null {
  const [y, mo, d] = dateISO.split("-").map(Number);
  const params = new CalculationParameters(
    "Other",
    calc.fajrAngle,
    calc.ishaAngle,
    calc.ishaInterval ?? 0,
  );
  params.madhab = calc.school === 1 ? Madhab.Hanafi : Madhab.Shafi;
  // Été, nuits courtes : règle la plus proche du Fajr réellement publié à Orly.
  params.highLatitudeRule = HighLatitudeRule.TwilightAngle;
  const t = new PrayerTimes(
    new Coordinates(calc.latitude, calc.longitude),
    new Date(y, mo - 1, d),
    params,
  );
  const shift = utcOffset(dateISO, calc.timeZone);
  const midnight = Date.UTC(y, mo - 1, d);
  const min = (x: Date) => Math.round((x.getTime() - midnight) / 60_000) + shift;
  const out: Record<PrayerKey, number> = {
    Fajr: min(t.fajr),
    Sunrise: min(t.sunrise),
    Dhuhr: min(t.dhuhr),
    Asr: min(t.asr),
    Maghrib: min(t.maghrib),
    Isha: min(t.isha),
  };
  return KEYS.every((k) => Number.isFinite(out[k])) ? out : null;
}

/** Horaires de la mosquée pour un jour ; `null` si non calculables (jamais inventés). */
export function computeMosqueTimings(calc: MosqueCalc, dateISO: string): PrayerTimings | null {
  const raw = rawMinutes(calc, dateISO);
  if (!raw) return null;
  return Object.fromEntries(
    KEYS.map((k) => [k, toHHMM(raw[k] + (calc.adjust[k] ?? 0))]),
  ) as unknown as PrayerTimings;
}

export type PublishedTimes = Omit<PrayerTimings, "Sunrise"> & { Sunrise?: string };

const ANGLES = [12, 13, 14, 15, 16, 17, 18, 19, 20];
/** Au-delà, ce n'est plus une précaution : ville ou heure saisie erronée. */
const MAX_ADJUST = 20;

/** Écart (min) ramené entre -12 h et +12 h : ʿIshāʾ peut tomber après minuit. */
function gap(published: string, computed: number): number {
  return ((((toMinutes(published) - computed) % 1440) + 2160) % 1440) - 720;
}

/**
 * Déduit les réglages d'une mosquée à partir de ses horaires (adhān) d'un jour :
 * l'angle entier le plus proche pour Fajr et ʿIshāʾ, l'école de ʿAsr, puis les
 * minutes restantes. Le résultat redonne exactement les heures saisies ce jour-là.
 */
export function calibrateMosque(
  base: MosqueCalc,
  dateISO: string,
  published: PublishedTimes,
): { calc: MosqueCalc } | { error: string } {
  const best = <T>(
    values: readonly T[],
    key: PrayerKey,
    patch: (v: T) => Partial<MosqueCalc>,
  ): { value: T; gap: number } | null => {
    let found: { value: T; gap: number } | null = null;
    for (const value of values) {
      const raw = rawMinutes({ ...base, ishaInterval: undefined, ...patch(value) }, dateISO);
      if (!raw) continue;
      const g = gap(published[key]!, raw[key]);
      if (!found || Math.abs(g) < Math.abs(found.gap)) found = { value, gap: g };
    }
    return found;
  };
  const fajr = best(ANGLES, "Fajr", (fajrAngle) => ({ fajrAngle }));
  const isha = best(ANGLES, "Isha", (ishaAngle) => ({ ishaAngle }));
  const asr = best([0, 1] as const, "Asr", (school) => ({ school }));
  if (!fajr || !isha || !asr) return { error: "Calcul impossible pour ce lieu à cette date." };

  const calc: MosqueCalc = {
    ...base,
    fajrAngle: fajr.value,
    ishaAngle: isha.value,
    ishaInterval: undefined,
    school: asr.value,
    adjust: {},
    calibratedOn: dateISO,
  };
  const raw = rawMinutes(calc, dateISO);
  if (!raw) return { error: "Calcul impossible pour ce lieu à cette date." };
  for (const k of KEYS) {
    const p = published[k];
    if (!p) continue;
    const g = gap(p, raw[k]);
    if (Math.abs(g) > MAX_ADJUST) {
      return {
        error: `L'heure « ${k} » (${p}) est trop éloignée du calcul (${toHHMM(raw[k])}) : vérifiez l'heure saisie et la ville.`,
      };
    }
    calc.adjust[k] = g;
  }
  return { calc };
}

/**
 * Même jour de l'année précédente, corrigé du changement d'heure (ses dates
 * varient d'une année à l'autre : sans correction, une heure d'écart).
 */
export function shiftToDate(
  timings: PrayerTimings,
  fromISO: string,
  toISO: string,
  timeZone: string,
): PrayerTimings {
  const delta = utcOffset(toISO, timeZone) - utcOffset(fromISO, timeZone);
  if (delta === 0) return timings;
  return Object.fromEntries(
    KEYS.map((k) => [k, timings[k] ? toHHMM(toMinutes(timings[k]) + delta) : timings[k]]),
  ) as unknown as PrayerTimings;
}

export interface FoundPlace {
  latitude: number;
  longitude: number;
  timeZone: string;
  place: string;
}

/** Recherche d'une ville (Open-Meteo, API publique sans clé). Lève si injoignable. */
export async function searchPlaces(city: string): Promise<FoundPlace[]> {
  const params = new URLSearchParams({ name: city.trim(), language: "fr", count: "5" });
  const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`);
  if (!res.ok) throw new Error(`geocoding ${res.status}`);
  const json = (await res.json()) as {
    results?: {
      name: string;
      latitude: number;
      longitude: number;
      timezone?: string;
      admin1?: string;
      admin2?: string;
      country?: string;
    }[];
  };
  // Villes homonymes : d'abord celles du fuseau du téléphone (ex. Saint-Denis
  // en France avant La Réunion).
  const here = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return (json.results ?? [])
    .filter((r) => r.timezone)
    .sort((a, b) => Number(b.timezone === here) - Number(a.timezone === here))
    .map((r) => ({
      latitude: r.latitude,
      longitude: r.longitude,
      timeZone: r.timezone!,
      place: [r.name, r.admin2 ?? r.admin1, r.country].filter(Boolean).join(", "),
    }));
}
