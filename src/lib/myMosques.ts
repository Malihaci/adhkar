/**
 * « Mes mosquées » : mosquées ajoutées par la personne, pour passer de l'une à
 * l'autre, et suggestion de la plus proche quand elle change de ville.
 * Tout reste sur l'appareil : la position n'est envoyée nulle part ici.
 */
import {
  calibrateMosque,
  defaultMosqueCalc,
  plainName,
  type MosqueCalc,
  type MosqueCorrection,
  type PublishedTimes,
} from "@/lib/mosqueCalc";
import {
  DEFAULT_PRAYER_SETTINGS,
  getMosqueCalendar,
  getPrayerSettings,
  isPreset2026,
  isPresetMosque,
  resolveMosqueTimings,
  setMosqueCalendar,
  setPrayerSettings,
  todayISO,
  type MosqueCalendar,
  type PrayerSettings,
  type PrayerTimings,
} from "@/lib/prayerTimes";
import { readJSON, useLocalState, writeJSON } from "@/lib/storage";

export interface SavedMosque {
  id: string;
  name: string;
  city?: string;
  calc?: MosqueCalc;
  correction?: MosqueCorrection;
  /** Calendrier importé à la main pour cette mosquée. */
  calendar?: MosqueCalendar;
}

export interface Position {
  latitude: number;
  longitude: number;
}

const KEY = "adhkar:my-mosques";
const EMPTY: SavedMosque[] = [];

export const getMyMosques = () => readJSON<SavedMosque[]>(KEY, EMPTY);
export const useMyMosques = () => useLocalState<SavedMosque[]>(KEY, EMPTY)[0];

export function removeMyMosque(id: string) {
  writeJSON(
    KEY,
    getMyMosques().filter((m) => m.id !== id),
  );
}

/** Garde la mosquée en cours dans la liste (réglage et calendrier importé compris). */
export function rememberCurrentMosque() {
  const s = getPrayerSettings();
  if (!s.mosqueId || !s.mosqueName) return;
  const current = getMosqueCalendar();
  const calendar = current?.mosqueId === s.mosqueId && !isPreset2026(current) ? current : undefined;
  if (!s.mosqueCalc && !s.mosqueCorrection && !calendar && !isPresetMosque(s.mosqueId)) return;
  const entry: SavedMosque = {
    id: s.mosqueId,
    name: s.mosqueName,
    city: s.mosqueCity,
    calc: s.mosqueCalc,
    correction: s.mosqueCorrection,
    calendar,
  };
  const list = getMyMosques();
  const i = list.findIndex((m) => m.id === entry.id);
  if (i >= 0 && JSON.stringify(list[i]) === JSON.stringify(entry)) return;
  writeJSON(KEY, i >= 0 ? list.map((m) => (m.id === entry.id ? entry : m)) : [...list, entry]);
}

/** Calendrier pré-rempli, chargé à la demande : ce fichier pèse lourd. */
async function presetCalendar(id: string): Promise<MosqueCalendar | null> {
  if (!isPresetMosque(id)) return null;
  const { MOSQUE_PRESETS } = await import("@/data/mosque-calendars-preset");
  return MOSQUE_PRESETS.find((p) => p.id === id)?.calendar ?? null;
}

/** Heures du jour d'une mosquée, seulement si elles viennent d'elle ; sinon `null`. */
export async function mosqueTimesToday(mosque: SavedMosque): Promise<PrayerTimings | null> {
  const settings: PrayerSettings = {
    ...DEFAULT_PRAYER_SETTINGS,
    source: "mosque",
    mosqueId: mosque.id,
    mosqueCalc: mosque.calc,
    mosqueCorrection: mosque.correction,
  };
  const calendar = mosque.calendar ?? (await presetCalendar(mosque.id));
  const today = resolveMosqueTimings(settings, calendar, todayISO());
  return today && today.kind !== "calc" ? today.timings : null;
}

/** Change de mosquée sans perdre les données de celle en cours. */
export async function switchToMosque(target: SavedMosque) {
  const saved = getMyMosques().find((m) => m.id === target.id);
  const known = getKnownMosques().find((m) => m.id === target.id);
  let calendar = target.calendar ?? saved?.calendar ?? null;
  calendar ??= await presetCalendar(target.id);
  rememberCurrentMosque();
  setMosqueCalendar(calendar);
  setPrayerSettings({
    ...getPrayerSettings(),
    source: "mosque",
    mosqueId: target.id,
    mosqueName: target.name,
    mosqueCity: target.city,
    mosqueCalc: target.calc ?? saved?.calc ?? known?.calc,
    mosqueCorrection: target.correction ?? saved?.correction,
  });
}

/** Passe au calcul pour la position donnée ; la mosquée reste dans la liste. */
export function switchToPosition(pos: Position) {
  rememberCurrentMosque();
  setPrayerSettings({
    ...getPrayerSettings(),
    source: "auto",
    mode: "auto",
    latitude: pos.latitude,
    longitude: pos.longitude,
  });
}

/** Mosquées pré-remplies : position de la ville, suffisante pour la distance. */
const PRESET_PLACES: (SavedMosque & Position)[] = [
  {
    id: "masjid errahma villeurbanne|villeurbanne",
    name: "Masjid Errahma Villeurbanne",
    city: "Villeurbanne",
    latitude: 45.766,
    longitude: 4.88,
  },
  {
    id: "mosquee d'orly|orly",
    name: "Mosquée d'Orly",
    city: "Orly",
    latitude: 48.751,
    longitude: 2.4132,
  },
  {
    id: "grande mosquée de paris|paris",
    name: "Grande Mosquée de Paris",
    city: "Paris",
    latitude: 48.842,
    longitude: 2.355,
  },
];

/**
 * Mosquées relevées sur les écrans Mawaqit fournis par l'utilisateur le
 * 01/01/2027 au soir (adhān, jamais l'iqāma). Les jours suivants sont calculés
 * avec le réglage déduit de ces heures.
 * Après ʿIshāʾ, Mawaqit affiche déjà le lendemain (vérifié sur Villeurbanne) :
 * les captures prises après ʿIshāʾ sont donc les heures du 2 janvier.
 */
const READINGS: {
  id: string;
  name: string;
  city: string;
  at: Position;
  date: string;
  times: PublishedTimes;
  ishaFixed: boolean;
}[] = [
  {
    id: "mosquee amc|les clayes-sous-bois",
    name: "Mosquée AMC",
    city: "Les Clayes-sous-Bois",
    at: { latitude: 48.82, longitude: 1.985 },
    date: "2027-01-02",
    times: {
      Fajr: "07:14",
      Sunrise: "08:44",
      Dhuhr: "12:56",
      Asr: "14:48",
      Maghrib: "17:09",
      Isha: "19:05",
    },
    ishaFixed: false,
  },
  {
    // ʿIshāʾ bien après le calcul à 18° : prise comme heure fixe.
    id: "mosquee des bas-heurts|noisy-le-grand",
    name: "Mosquée des Bas-Heurts",
    city: "Noisy-le-Grand",
    at: { latitude: 48.847, longitude: 2.5394 },
    date: "2027-01-02",
    times: { Fajr: "07:21", Dhuhr: "12:59", Asr: "14:47", Maghrib: "17:08", Isha: "19:30" },
    ishaFixed: true,
  },
];

function readMosques(): (SavedMosque & Position)[] {
  return READINGS.flatMap(({ id, name, city, at, date, times, ishaFixed }) => {
    const base = defaultMosqueCalc({ ...at, timeZone: "Europe/Paris", place: city }, 0);
    const result = calibrateMosque(base, date, times, ishaFixed);
    return "calc" in result ? [{ id, name, city, calc: result.calc, ...at }] : [];
  });
}

let knownMosques: (SavedMosque & Position)[] | null = null;
/** Mosquées dont l'application a déjà les heures (calendrier ou relevé). */
export function getKnownMosques(): (SavedMosque & Position)[] {
  return (knownMosques ??= [...PRESET_PLACES, ...readMosques()]);
}

/** La même mosquée, écrite autrement (« Mosquée d'Orly » / « mosquee d orly »). */
export function findKnownMosque(name: string, city = ""): SavedMosque | undefined {
  return getKnownMosques().find(
    (k) =>
      plainName(k.name) === plainName(name) &&
      (!city || !k.city || plainName(k.city) === plainName(city)),
  );
}

/** Une mosquée de la carte est-elle l'une de celles dont on a les heures ? */
export function sameMosque(a: { name: string } & Position, b: { name: string } & Position) {
  const [x, y] = [plainName(a.name), plainName(b.name)];
  return distanceKm(a, b) < 1.5 && (x.includes(y) || y.includes(x));
}

/**
 * Une mosquée tapée à la main, jamais réglée, dont on a les vraies heures :
 * on passe à celles-ci. Un réglage fait par la personne n'est jamais remplacé.
 */
export async function adoptKnownMosque(): Promise<boolean> {
  const s = getPrayerSettings();
  if (s.source !== "mosque" || !s.mosqueId || !s.mosqueName || !s.mosqueCity) return false;
  if (s.mosqueCalc?.calibratedOn || s.mosqueCorrection) return false;
  if (getMosqueCalendar()?.mosqueId === s.mosqueId) return false;
  const known = findKnownMosque(s.mosqueName, s.mosqueCity);
  if (!known || known.id === s.mosqueId) return false;
  await switchToMosque(known);
  removeMyMosque(s.mosqueId);
  return true;
}

export function distanceKm(a: Position, b: Position): number {
  const rad = Math.PI / 180;
  const h =
    Math.sin(((b.latitude - a.latitude) * rad) / 2) ** 2 +
    Math.cos(a.latitude * rad) *
      Math.cos(b.latitude * rad) *
      Math.sin(((b.longitude - a.longitude) * rad) / 2) ** 2;
  return 12_742 * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** Lieu de la mosquée en cours, pour le calcul et les relevés partagés. */
export function mosquePlace(
  s: PrayerSettings,
): (Position & { timeZone: string; place?: string }) | null {
  if (s.mosqueCalc) return s.mosqueCalc;
  const preset = PRESET_PLACES.find((p) => p.id === s.mosqueId);
  return preset ? { ...preset, timeZone: "Europe/Paris" } : null;
}

/** Au-delà, les horaires diffèrent assez pour proposer de changer. */
export const FAR_KM = 20;

/** Lieu auquel correspondent les horaires affichés ; `null` si inconnu. */
export function referencePosition(s: PrayerSettings): Position | null {
  if (s.source === "mosque" && s.mosqueId) {
    return s.mosqueCalc ?? PRESET_PLACES.find((p) => p.id === s.mosqueId) ?? null;
  }
  if (s.mode === "auto" && s.latitude != null && s.longitude != null) {
    return { latitude: s.latitude, longitude: s.longitude };
  }
  return s.cityPlace ?? null;
}

/** Mosquées connues proches d'une position, de la plus proche à la plus loin. */
export function nearbyMosques(pos: Position, mine: SavedMosque[]) {
  const all: (SavedMosque & Position)[] = [
    ...getKnownMosques().filter((r) => !mine.some((m) => m.calc && m.id === r.id)),
    ...mine.flatMap((m) =>
      m.calc && !isPresetMosque(m.id)
        ? [{ ...m, latitude: m.calc.latitude, longitude: m.calc.longitude }]
        : [],
    ),
  ];
  return all
    .map((mosque) => ({ mosque: mosque as SavedMosque, km: distanceKm(pos, mosque) }))
    .filter((x) => x.km <= FAR_KM)
    .sort((a, b) => a.km - b.km)
    .slice(0, 3);
}

export interface MovePrefs {
  /** "on" : demandé par la personne ; "off" : « Ne plus proposer ». */
  state?: "on" | "off";
  /** Dernier lieu où la proposition a été refusée : pas redemandée là-bas. */
  declined?: Position;
}

export const MOVE_PREFS_KEY = "adhkar:move-prompt";
