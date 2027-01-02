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

type Method = Pick<MosqueCalc, "fajrAngle" | "ishaAngle" | "ishaInterval" | "adjust">;

const method = (
  fajrAngle: number,
  ishaAngle: number,
  adjust: Method["adjust"] = { Dhuhr: 1 },
  ishaInterval?: number,
): Method => ({ fajrAngle, ishaAngle, adjust, ishaInterval });

/**
 * France : aucune méthode commune, chaque mosquée choisit ses angles. Valeurs
 * mesurées sur les calendriers 2026 des trois mosquées de l'app (Dhuhr +5 et
 * Maghrib +3 chez les trois) ; la méthode UOIF (12°) annonçait le Fajr 15 à
 * 39 min plus tard que ces mosquées. Île-de-France, Fajr : sur cinq mosquées
 * relevées le 01/01/2027, de 12,5° à 18° (06:48 à 07:21) ; 16° est au milieu et
 * limite le plus grand écart. Seul le réglage de la mosquée donne l'heure exacte.
 */
const FRANCE = method(16, 15, { Dhuhr: 5, Maghrib: 3 });
const FRENCH_REGIONS = [
  { latitude: 48.748, longitude: 2.393, method: method(16, 17, { Dhuhr: 5, Maghrib: 4 }) },
  { latitude: 45.766, longitude: 4.88, method: method(14, 14, { Dhuhr: 6, Maghrib: 3 }) },
];
const REGION_KM = 60;

/** Méthodes officielles par pays (Al Adhan /v1/methods et bibliothèque `adhan`). */
const EGYPT = method(19.5, 17.5);
const KARACHI = method(18, 18);
const SAUDI = method(18.5, 0, {}, 90);
const COUNTRY_METHODS: Record<string, Method> = {
  "Africa/Tunis": method(18, 18),
  "Africa/Algiers": method(18, 17),
  "Africa/Casablanca": method(19, 17, { Dhuhr: 5, Maghrib: 5 }),
  "Africa/Cairo": EGYPT,
  "Africa/Tripoli": EGYPT,
  "Africa/Khartoum": EGYPT,
  "Europe/Istanbul": method(18, 17, { Sunrise: -7, Dhuhr: 5, Asr: 4, Maghrib: 7 }),
  "Europe/Moscow": method(16, 15),
  "Asia/Riyadh": SAUDI,
  "Asia/Aden": SAUDI,
  "Asia/Dubai": method(18.2, 18.2, { Sunrise: -3, Dhuhr: 3, Asr: 3, Maghrib: 3 }),
  "Asia/Kuwait": method(18, 17.5, {}),
  "Asia/Qatar": method(18, 0, {}, 90),
  "Asia/Amman": method(18, 18, { Maghrib: 5 }),
  "Asia/Karachi": KARACHI,
  "Asia/Kolkata": KARACHI,
  "Asia/Dhaka": KARACHI,
  "Asia/Kabul": KARACHI,
  "Asia/Jakarta": method(20, 18),
  "Asia/Singapore": method(20, 18),
};
/** Ligue islamique mondiale : usage le plus courant ailleurs. */
const WORLD = method(18, 17);
const NORTH_AMERICA = method(15, 15);

function regionalMethod(place: { latitude: number; longitude: number; timeZone: string }): Method {
  if (place.timeZone === "Europe/Paris") {
    const near = (r: { latitude: number; longitude: number }) =>
      Math.hypot(
        (place.latitude - r.latitude) * 111,
        (place.longitude - r.longitude) * 111 * Math.cos((r.latitude * Math.PI) / 180),
      ) <= REGION_KM;
    return FRENCH_REGIONS.find(near)?.method ?? FRANCE;
  }
  if (place.timeZone.startsWith("America/") && place.latitude > 32.5) return NORTH_AMERICA;
  return COUNTRY_METHODS[place.timeZone] ?? WORLD;
}

/** Calcul d'une mosquée dont on n'a pas encore les horaires : celui de sa région. */
export function defaultMosqueCalc(
  place: Pick<MosqueCalc, "latitude" | "longitude" | "timeZone" | "place">,
  school: 0 | 1,
): MosqueCalc {
  const { latitude, longitude, timeZone } = place;
  return {
    latitude,
    longitude,
    timeZone,
    place: place.place,
    ...regionalMethod(place),
    school,
  };
}

/** Méthodes proposées dans les réglages (`CALC_METHODS`), par identifiant. */
const METHODS: Record<number, Method> = {
  1: KARACHI,
  2: NORTH_AMERICA,
  3: WORLD,
  4: SAUDI,
  5: EGYPT,
  12: method(12, 12),
};

/** Calcul pour une ville ou une position ; sans `methodId`, celui de la région. */
export function placeCalc(
  place: Pick<MosqueCalc, "latitude" | "longitude" | "timeZone" | "place">,
  school: 0 | 1,
  methodId?: number,
): MosqueCalc {
  const calc = defaultMosqueCalc(place, school);
  const chosen = methodId === undefined ? undefined : METHODS[methodId];
  return chosen ? { ...calc, ...chosen } : calc;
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

/** Minuscules, sans accents ni tirets : pour comparer deux noms de villes. */
export const plainName = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

/** Nombre de fautes entre ce qui est tapé et le début d'un nom. */
function typos(typed: string, name: string): number {
  let row = Array.from({ length: name.length + 1 }, (_, i) => i);
  for (let i = 1; i <= typed.length; i++) {
    const next = [i];
    for (let j = 1; j <= name.length; j++) {
      const swap = typed[i - 1] === name[j - 1] ? 0 : 1;
      next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + swap);
    }
    row = next;
  }
  return Math.min(...row);
}

interface GeoResult {
  name: string;
  latitude: number;
  longitude: number;
  timezone?: string;
  admin1?: string;
  admin2?: string;
  country?: string;
}

async function geocode(name: string, count: number): Promise<GeoResult[]> {
  const params = new URLSearchParams({ name, language: "fr", count: String(count) });
  const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`);
  if (!res.ok) throw new Error(`geocoding ${res.status}`);
  return ((await res.json()) as { results?: GeoResult[] }).results ?? [];
}

/**
 * Recherche d'une ville (Open-Meteo, API publique sans clé), dès le début du
 * nom et avec une petite tolérance aux fautes. Lève si injoignable.
 */
export async function searchPlaces(city: string): Promise<FoundPlace[]> {
  const typed = city.trim();
  let results = await geocode(typed, 20);
  // Rien (« les clays sou ») : on repart du début du nom et on garde les proches.
  const wanted = plainName(typed);
  for (const length of [7, 5]) {
    if (results.length || wanted.length <= length) break;
    const wide = await geocode(typed.slice(0, length).trim(), 100);
    results = wide
      .map((r) => ({ r, n: typos(wanted, plainName(r.name)) }))
      .filter((x) => x.n <= 2)
      .sort((a, b) => a.n - b.n)
      .map((x) => x.r);
  }
  // Villes homonymes : d'abord celles du fuseau du téléphone (ex. Saint-Denis
  // en France avant La Réunion).
  const here = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return results
    .filter((r) => r.timezone)
    .sort((a, b) => Number(b.timezone === here) - Number(a.timezone === here))
    .slice(0, 5)
    .map((r) => ({
      latitude: r.latitude,
      longitude: r.longitude,
      timeZone: r.timezone!,
      place: [r.name, r.admin2 ?? r.admin1, r.country].filter(Boolean).join(", "),
    }));
}
