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
  /** ʿIshāʾ à heure fixe (souvent l'hiver) : jamais avant l'heure calculée. */
  ishaFixed?: string;
  /** Jour dont les horaires ont servi au calage ; absent = non calé. */
  calibratedOn?: string;
  /** Réglage repris d'autres utilisateurs : nombre de relevés concordants. */
  shared?: number;
}

/** Correction posée sur le calendrier d'une mosquée (mêmes champs que le calcul). */
export type MosqueCorrection = Pick<MosqueCalc, "adjust" | "ishaFixed" | "shared"> & {
  calibratedOn: string;
};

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

/** ʿIshāʾ peut tomber après minuit : « 00:10 » vient après « 23:50 ». */
function ishaMinutes(hhmm: string): number {
  const m = toMinutes(hhmm);
  return m < 4 * 60 ? m + 1440 : m;
}

/** Heure fixe de la mosquée, sauf si la prière n'est pas encore entrée. */
function withFixedIsha(isha: string, fixed: string | undefined): string {
  return fixed && ishaMinutes(fixed) > ishaMinutes(isha) ? fixed : isha;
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
  const t = Object.fromEntries(
    KEYS.map((k) => [k, toHHMM(raw[k] + (calc.adjust[k] ?? 0))]),
  ) as unknown as PrayerTimings;
  return { ...t, Isha: withFixedIsha(t.Isha, calc.ishaFixed) };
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
  ishaIsFixed = false,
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
  // Une heure fixe ne dit rien de l'angle : on garde celui déjà réglé, ou le
  // plus grand qui reste avant cette heure (ʿIshāʾ jamais annoncé trop tôt).
  const isha = ishaIsFixed
    ? ([...(base.calibratedOn ? [base.ishaAngle] : []), ...[...ANGLES].reverse()]
        .map((value) => {
          const raw = rawMinutes({ ...base, ishaInterval: undefined, ishaAngle: value }, dateISO);
          return raw ? { value, gap: gap(published.Isha, raw.Isha) } : null;
        })
        .find((x) => x && x.gap >= 0) ?? null)
    : best(ANGLES, "Isha", (ishaAngle) => ({ ishaAngle }));
  if (ishaIsFixed && !isha) return { error: FIXED_TOO_EARLY };
  const asr = best([0, 1] as const, "Asr", (school) => ({ school }));
  if (!fajr || !isha || !asr) return { error: "Calcul impossible pour ce lieu à cette date." };

  const calc: MosqueCalc = {
    ...base,
    fajrAngle: fajr.value,
    ishaAngle: isha.value,
    ishaInterval: undefined,
    school: asr.value,
    adjust: {},
    ishaFixed: ishaIsFixed ? published.Isha : undefined,
    calibratedOn: dateISO,
    shared: undefined,
  };
  const raw = rawMinutes(calc, dateISO);
  if (!raw) return { error: "Calcul impossible pour ce lieu à cette date." };
  const adjust = adjustments(raw, published, ishaIsFixed);
  if (typeof adjust === "string") return { error: adjust };
  return { calc: { ...calc, adjust } };
}

const FIXED_TOO_EARLY =
  "Cette heure fixe de ʿIshāʾ tombe avant le début calculé de la prière : vérifiez l'heure et la ville.";
const NAMES: Record<PrayerKey, string> = {
  Fajr: "Fajr",
  Sunrise: "Lever du soleil",
  Dhuhr: "Dhuhr",
  Asr: "ʿAsr",
  Maghrib: "Maghrib",
  Isha: "ʿIshāʾ",
};

/** Minutes d'écart par prière, ou un message si une heure est invraisemblable. */
function adjustments(
  computed: Record<PrayerKey, number>,
  published: PublishedTimes,
  ishaIsFixed: boolean,
): MosqueCalc["adjust"] | string {
  const adjust: MosqueCalc["adjust"] = {};
  for (const k of KEYS) {
    const p = published[k];
    if (!p || (k === "Isha" && ishaIsFixed)) continue;
    const g = gap(p, computed[k]);
    if (Math.abs(g) > MAX_ADJUST) {
      return `« ${NAMES[k]} » (${p}) est trop éloigné de l'heure prévue (${toHHMM(computed[k])}) : vérifiez l'heure saisie et la ville.`;
    }
    adjust[k] = g;
  }
  return adjust;
}

/** Comme `calibrateMosque`, pour une mosquée qui a un calendrier. */
export function calibrateCalendar(
  base: PrayerTimings,
  dateISO: string,
  published: PublishedTimes,
  ishaIsFixed = false,
): { correction: MosqueCorrection } | { error: string } {
  const computed = Object.fromEntries(
    KEYS.map((k) => [k, base[k] ? toMinutes(base[k]) : 0]),
  ) as Record<PrayerKey, number>;
  if (ishaIsFixed && gap(published.Isha, computed.Isha) < 0) return { error: FIXED_TOO_EARLY };
  const adjust = adjustments(
    computed,
    base.Sunrise ? published : { ...published, Sunrise: undefined },
    ishaIsFixed,
  );
  if (typeof adjust === "string") return { error: adjust };
  return {
    correction: {
      adjust,
      ishaFixed: ishaIsFixed ? published.Isha : undefined,
      calibratedOn: dateISO,
    },
  };
}

export function applyCorrection(t: PrayerTimings, c: MosqueCorrection): PrayerTimings {
  const out = Object.fromEntries(
    KEYS.map((k) => [k, t[k] ? toHHMM(toMinutes(t[k]) + (c.adjust[k] ?? 0)) : t[k]]),
  ) as unknown as PrayerTimings;
  return { ...out, Isha: withFixedIsha(out.Isha, c.ishaFixed) };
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
