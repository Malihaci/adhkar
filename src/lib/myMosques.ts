/**
 * « Mes mosquées » : mosquées ajoutées par la personne, pour passer de l'une à
 * l'autre, et suggestion de la plus proche quand elle change de ville.
 * Tout reste sur l'appareil : la position n'est envoyée nulle part ici.
 */
import type { MosqueCalc, MosqueCorrection } from "@/lib/mosqueCalc";
import {
  getMosqueCalendar,
  getPrayerSettings,
  isPreset2026,
  isPresetMosque,
  setMosqueCalendar,
  setPrayerSettings,
  type MosqueCalendar,
  type PrayerSettings,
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
  if (!s.mosqueCalc && !s.mosqueCorrection && !calendar) return;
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

/** Change de mosquée sans perdre les données de celle en cours. */
export async function switchToMosque(target: SavedMosque) {
  const saved = getMyMosques().find((m) => m.id === target.id);
  let calendar = target.calendar ?? saved?.calendar ?? null;
  if (!calendar && isPresetMosque(target.id)) {
    // Chargé à la demande : ce fichier pèse lourd.
    const { MOSQUE_PRESETS } = await import("@/data/mosque-calendars-preset");
    calendar = MOSQUE_PRESETS.find((p) => p.id === target.id)?.calendar ?? null;
  }
  rememberCurrentMosque();
  setMosqueCalendar(calendar);
  setPrayerSettings({
    ...getPrayerSettings(),
    source: "mosque",
    mosqueId: target.id,
    mosqueName: target.name,
    mosqueCity: target.city,
    mosqueCalc: target.calc ?? saved?.calc,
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
    latitude: 48.748,
    longitude: 2.393,
  },
  {
    id: "grande mosquée de paris|paris",
    name: "Grande Mosquée de Paris",
    city: "Paris",
    latitude: 48.842,
    longitude: 2.355,
  },
];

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
    ...PRESET_PLACES,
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
