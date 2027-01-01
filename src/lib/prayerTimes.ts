/**
 * Horaires de prière — Al Adhan API (Islamic Network), documentée
 * publiquement sur https://aladhan.com/prayer-times-api. Aucun calcul
 * arbitraire, aucun scraping : uniquement cette API publique officielle.
 *
 * Deux endpoints utilisés :
 * - /v1/timings (latitude/longitude) — localisation automatique.
 * - /v1/timingsByCity (ville/pays) — saisie manuelle.
 * Vérifié en direct (26/09/2026) : les deux renvoient la même forme de
 * réponse `{ data: { timings: {...}, meta: {...} } }`.
 */

import { useQuery } from "@tanstack/react-query";
import {
  applyCorrection,
  computeMosqueTimings,
  defaultMosqueCalc,
  shiftToDate,
  type MosqueCalc,
  type MosqueCorrection,
} from "@/lib/mosqueCalc";
import { readJSON, writeJSON, useLocalState } from "@/lib/storage";

const API = "https://api.aladhan.com/v1";

export type PrayerKey = "Fajr" | "Sunrise" | "Dhuhr" | "Asr" | "Maghrib" | "Isha";
export const PRAYER_KEYS: PrayerKey[] = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"];
export const PRAYER_LABELS: Record<PrayerKey, string> = {
  Fajr: "Fajr",
  Sunrise: "Lever du soleil",
  Dhuhr: "Dhuhr",
  Asr: "ʿAsr",
  Maghrib: "Maghrib",
  Isha: "ʿIshāʾ",
};

export interface PrayerTimings {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

/** Méthodes de calcul réellement supportées par l'API (liste officielle /v1/methods). */
export const CALC_METHODS = [
  { id: 3, name: "Muslim World League" },
  { id: 2, name: "Islamic Society of North America (ISNA)" },
  { id: 5, name: "Égypte (Egyptian General Authority)" },
  { id: 4, name: "Umm al-Qura (Makkah)" },
  { id: 12, name: "Union des Organisations Islamiques de France (UOIF)" },
  { id: 1, name: "Karachi (University of Islamic Sciences)" },
] as const;

export type LocationMode = "auto" | "manual";

/**
 * Source affichée des horaires (§ chantier "Mawāqīt selon la mosquée") :
 * - "mosque" : l'utilisateur souhaite suivre une mosquée précise.
 * - "auto" : moteur de calcul (Al Adhan) — comportement historique.
 *
 * IMPORTANT : l'API MAWAQIT est privée (vérifié — help.mawaqit.net/en/
 * articles/11991838-can-i-use-your-api : "Our API is currently private
 * and not publicly available"), et aucune autre source officielle/
 * autorisée de calendriers par mosquée n'est disponible dans ce projet.
 * `mosqueName`/`mosqueCity` ne sont donc que des champs D'IDENTIFICATION
 * (saisis manuellement par l'utilisateur) — ils ne déclenchent AUCUNE
 * récupération d'horaires réels. Ordre des sources d'une mosquée, toujours
 * indiqué à l'écran (`MosqueKind`) : calendrier publié, puis calendrier 2026
 * reporté sur 2027, puis calcul propre à la mosquée (`mosqueCalc`).
 */
export type TimeSource = "mosque" | "auto";

export interface PrayerSettings {
  source: TimeSource;
  mosqueName?: string;
  mosqueCity?: string;
  /** Identifiant stable généré à l'enregistrement de la mosquée (voir
   * `saveMosqueIdentity`) — lie un calendrier importé (`MosqueCalendar.
   * mosqueId`) à CETTE mosquée précise. Change dès que nom/ville change,
   * pour ne jamais réutiliser par erreur le calendrier d'une autre
   * mosquée après un renommage (§10 chantier "horaires réels mosquées"). */
  mosqueId?: string;
  /** Calcul propre à cette mosquée (mosquée ajoutée sans calendrier). */
  mosqueCalc?: MosqueCalc;
  /** Correction du calendrier, d'après des horaires récents de la mosquée. */
  mosqueCorrection?: MosqueCorrection;
  mode: LocationMode;
  city?: string;
  country?: string;
  latitude?: number;
  longitude?: number;
  methodId: number;
  /** École ʿAsr — 0 = Shafi'i/Maliki/Hanbali (défaut API), 1 = Hanafi. */
  school: 0 | 1;
}

/**
 * Calendrier RÉELLEMENT PUBLIÉ par une mosquée, importé manuellement par
 * l'utilisateur (chantier "horaires réels des mosquées" — analyse
 * préalable : aucune source publique/autorisée automatisable trouvée pour
 * le cas étudié, Grande Mosquée de Paris — son site ne publie qu'une image
 * mensuelle, et MAWAQIT est privé, non autorisé pour un tiers). Jamais
 * récupéré automatiquement, jamais scrapé : l'utilisateur colle lui-même
 * le calendrier qu'il a obtenu directement de sa mosquée.
 */
export interface MosqueCalendarDay {
  fajr: string;
  sunrise?: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
  /** Jumuʿa (1re khoutba) si fournie — informatif, non utilisé ailleurs
   * dans l'app pour l'instant. */
  jumua?: string;
}

export interface MosqueCalendar {
  mosqueId: string;
  mosqueName: string;
  /** Date d'import (ISO complet) — affichée pour ne jamais faire croire à
   * une synchronisation automatique récente. */
  importedAt: string;
  /** Clé = "YYYY-MM-DD" exact — jamais réutilisé d'une année sur l'autre
   * par erreur (les horaires varient légèrement chaque année). */
  days: Record<string, MosqueCalendarDay>;
}

const MOSQUE_CALENDAR_KEY = "adhkar:mosque-calendar";

export function getMosqueCalendar(): MosqueCalendar | null {
  return readJSON<MosqueCalendar | null>(MOSQUE_CALENDAR_KEY, null);
}

export function setMosqueCalendar(calendar: MosqueCalendar | null) {
  writeJSON(MOSQUE_CALENDAR_KEY, calendar);
}

/** Horaires du jour pour CETTE mosquée précise si le calendrier importé la
 * couvre — `null` sinon (mosquée différente, jour hors calendrier, ou
 * calendrier absent) : jamais un repli silencieux vers une autre donnée. */
export function getMosqueTimingsForDate(
  calendar: MosqueCalendar | null,
  mosqueId: string | undefined,
  dateISO: string,
): PrayerTimings | null {
  if (!calendar || !mosqueId || calendar.mosqueId !== mosqueId) return null;
  const day = calendar.days[dateISO];
  if (!day) return null;
  return {
    Fajr: day.fajr,
    Sunrise: day.sunrise ?? "",
    Dhuhr: day.dhuhr,
    Asr: day.asr,
    Maghrib: day.maghrib,
    Isha: day.isha,
  };
}

/** Mosquées pré-remplies avec l'année 2026 (voir `mosque-calendars-preset.ts`). */
const PRESET_2026_IDS = new Set([
  "masjid errahma villeurbanne|villeurbanne",
  "mosquee d'orly|orly",
  "grande mosquée de paris|paris",
]);

export const isPresetMosque = (id: string) => PRESET_2026_IDS.has(id);

/** Calendrier pré-rempli de 2026 : 2027 en est déduite. Un vrai calendrier
 * importé à partir de 2027 n'est jamais concerné. */
export function isPreset2026(calendar: MosqueCalendar): boolean {
  return PRESET_2026_IDS.has(calendar.mosqueId) && calendar.importedAt < "2027";
}

/** Dernier jour couvert, report 2027 compris. */
export function getCalendarEnd(calendar: MosqueCalendar): string | null {
  if (isPreset2026(calendar)) return "2027-12-31";
  return Object.keys(calendar.days).sort().pop() ?? null;
}

/**
 * - "calendar" : horaires publiés par la mosquée ;
 * - "derived" : calendrier 2026 reporté sur 2027, à vérifier ;
 * - "corrected" : calendrier ajusté sur un jour récent de la mosquée ;
 * - "shared" : réglé sur des horaires recopiés par d'autres utilisateurs ;
 * - "calibrated" : calcul réglé sur un jour réel de la mosquée ;
 * - "calc" : calcul pour la ville de la mosquée, non réglé.
 */
export type MosqueKind = 
  "calendar" | "derived" | "corrected" | "shared" | "calibrated" | "calc";

export const MOSQUE_KIND_LABELS: Record<MosqueKind, string> = {
  calendar: "calendrier de la mosquée",
  derived: "d'après le calendrier 2026 de la mosquée, à vérifier",
  corrected: "calendrier de la mosquée, ajusté sur ses horaires récents",
  shared: "horaires recopiés par d'autres utilisateurs, à vérifier",
  calibrated: "calcul réglé sur les horaires de la mosquée",
  calc: "calcul habituel de la région, pas encore réglé sur la mosquée",
};

/**
 * Relevés plus récents que le calendrier de 2026, utilisés tant que la personne
 * n'a pas fait son propre réglage.
 * Orly : écran Mawaqit fourni par l'utilisateur le 01/01/2027 (Maghrib 17:10,
 * ʿIshāʾ 19:00 ; les autres heures étaient identiques au calendrier).
 */
const PRESET_CORRECTIONS: Record<string, MosqueCorrection> = {
  "mosquee d'orly|orly": {
    adjust: { Maghrib: 2 },
    ishaFixed: "19:00",
    calibratedOn: "2027-01-01",
  },
};

export function getCorrection(s: PrayerSettings, kind: MosqueKind): MosqueCorrection | undefined {
  return (
    s.mosqueCorrection ??
    (kind === "derived" && s.mosqueId ? PRESET_CORRECTIONS[s.mosqueId] : undefined)
  );
}

/** Horaires de la mosquée choisie pour un jour, avec leur provenance. */
export function resolveMosqueTimings(
  settings: PrayerSettings,
  calendar: MosqueCalendar | null,
  dateISO: string,
): { timings: PrayerTimings; kind: MosqueKind } | null {
  const base = resolveBaseTimings(settings, calendar, dateISO);
  if (!base || base.kind === "calc" || base.kind === "calibrated") {
    return base && settings.mosqueCalc?.shared ? { ...base, kind: "shared" } : base;
  }
  const correction = getCorrection(settings, base.kind);
  if (!correction) return base;
  return {
    timings: applyCorrection(base.timings, correction),
    kind: correction.shared ? "shared" : "corrected",
  };
}

/** Avant correction : calendrier publié ou reporté, sinon calcul. */
export function resolveBaseTimings(
  settings: PrayerSettings,
  calendar: MosqueCalendar | null,
  dateISO: string,
): { timings: PrayerTimings; kind: MosqueKind } | null {
  if (settings.source !== "mosque" || !settings.mosqueId) return null;
  const derive =
    !!calendar &&
    calendar.mosqueId === settings.mosqueId &&
    isPreset2026(calendar) &&
    dateISO.startsWith("2027-");
  if (derive) {
    const from = `2026${dateISO.slice(4)}`;
    const t = getMosqueTimingsForDate(calendar, settings.mosqueId, from);
    if (t) return { timings: shiftToDate(t, from, dateISO, "Europe/Paris"), kind: "derived" };
  }
  const published = getMosqueTimingsForDate(calendar, settings.mosqueId, dateISO);
  if (published) return { timings: published, kind: "calendar" };
  if (settings.mosqueCalc) {
    // Pas encore réglée : toujours le calcul régional à jour, même si la mosquée
    // a été enregistrée avec une ancienne version.
    const { mosqueCalc } = settings;
    const calc = mosqueCalc.calibratedOn
      ? mosqueCalc
      : defaultMosqueCalc(mosqueCalc, mosqueCalc.school);
    const timings = computeMosqueTimings(calc, dateISO);
    if (timings) {
      return { timings, kind: settings.mosqueCalc.calibratedOn ? "calibrated" : "calc" };
    }
  }
  return null;
}

/** Réglage de plus de 30 jours : la précision baisse, surtout l'été. */
export function isCalibrationOld(c: { calibratedOn?: string } | undefined): boolean {
  if (!c?.calibratedOn) return false;
  return Date.now() - new Date(c.calibratedOn + "T00:00:00").getTime() > 30 * 86_400_000;
}

/**
 * Expiration du calendrier importé — jamais de renouvellement automatique
 * (ça supposerait de rescraper MAWAQIT sans supervision, explicitement
 * écarté) : juste un signal honnête pour que l'utilisateur pense à en
 * redemander un nouveau avant que le calendrier ne couvre plus le jour.
 */
export function getMosqueCalendarStatus(
  calendar: MosqueCalendar | null,
  mosqueId: string | undefined,
): { lastDate: string; daysRemaining: number } | null {
  if (!calendar || !mosqueId || calendar.mosqueId !== mosqueId) return null;
  const lastDate = getCalendarEnd(calendar);
  if (!lastDate) return null;
  const daysRemaining = Math.round(
    (new Date(lastDate + "T00:00:00").getTime() - new Date(todayISO() + "T00:00:00").getTime()) /
      86_400_000,
  );
  return { lastDate, daysRemaining };
}

/** Génère un identifiant stable à partir du nom/ville saisis — change dès
 * que l'un des deux change, voir le commentaire sur `PrayerSettings.mosqueId`. */
export function makeMosqueId(name: string, city: string | undefined): string {
  return `${name.trim().toLowerCase()}|${(city ?? "").trim().toLowerCase()}`;
}

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^\d{1,2}:\d{2}$/;

/**
 * Valide un calendrier collé par l'utilisateur — format attendu : un
 * tableau de jours `{ date: "YYYY-MM-DD", fajr, sunrise?, dhuhr, asr,
 * maghrib, isha, jumua? }`. Rejette tout jour mal formé plutôt que
 * d'accepter une heure invalide silencieusement (jamais d'horaire
 * inventé/corrompu présenté comme réel).
 */
export function parseMosqueCalendarInput(
  raw: string,
  mosqueId: string,
  mosqueName: string,
): { calendar: MosqueCalendar; daysCount: number } | { error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { error: "JSON invalide — vérifiez le format (virgules, guillemets, crochets)." };
  }
  if (!Array.isArray(parsed) || parsed.length === 0) {
    return { error: "Le calendrier doit être un tableau non vide de jours." };
  }
  const days: Record<string, MosqueCalendarDay> = {};
  for (const [i, entry] of parsed.entries()) {
    if (!entry || typeof entry !== "object") return { error: `Jour #${i + 1} invalide.` };
    const e = entry as Record<string, unknown>;
    const required = ["date", "fajr", "dhuhr", "asr", "maghrib", "isha"] as const;
    for (const field of required) {
      if (typeof e[field] !== "string") {
        return { error: `Jour #${i + 1} : champ "${field}" manquant ou invalide.` };
      }
    }
    const date = e.date as string;
    if (!DAY_RE.test(date)) return { error: `Jour #${i + 1} : date "${date}" invalide (attendu YYYY-MM-DD).` };
    for (const field of ["fajr", "dhuhr", "asr", "maghrib", "isha"] as const) {
      if (!TIME_RE.test(e[field] as string)) {
        return { error: `Jour #${i + 1} : heure "${field}" invalide (attendu HH:MM).` };
      }
    }
    if (e.sunrise !== undefined && !TIME_RE.test(e.sunrise as string)) {
      return { error: `Jour #${i + 1} : heure "sunrise" invalide (attendu HH:MM).` };
    }
    days[date] = {
      fajr: e.fajr as string,
      dhuhr: e.dhuhr as string,
      asr: e.asr as string,
      maghrib: e.maghrib as string,
      isha: e.isha as string,
      sunrise: e.sunrise as string | undefined,
      jumua: typeof e.jumua === "string" ? e.jumua : undefined,
    };
  }
  return {
    calendar: { mosqueId, mosqueName, importedAt: new Date().toISOString(), days },
    daysCount: Object.keys(days).length,
  };
}

const SETTINGS_KEY = "adhkar:prayer-settings";

export const DEFAULT_PRAYER_SETTINGS: PrayerSettings = {
  source: "auto",
  mode: "manual",
  city: "Paris",
  country: "France",
  methodId: 12,
  school: 0,
};

/**
 * Libellé honnête de la provenance réellement affichée (§ "jamais MAWAQIT
 * prétendu"). `mosqueActive` = un calendrier importé couvre réellement la
 * date du jour pour CETTE mosquée (voir `getMosqueTimingsForDate`) — sans
 * ça, même avec `source === "mosque"`, on affiche "Horaires calculés",
 * jamais "horaires de la mosquée" (chantier "horaires réels des mosquées").
 */
export function describeTimeSource(s: PrayerSettings, mosqueActive = false): string {
  if (s.source === "mosque" && s.mosqueName) {
    return mosqueActive
      ? `Mosquée · ${s.mosqueName} (calendrier importé)`
      : `Horaires calculés (calendrier "${s.mosqueName}" absent ou périmé)`;
  }
  const method = CALC_METHODS.find((m) => m.id === s.methodId);
  return `Calcul automatique${method ? " · " + method.name : ""}`;
}

export function getPrayerSettings(): PrayerSettings {
  return readJSON<PrayerSettings>(SETTINGS_KEY, DEFAULT_PRAYER_SETTINGS);
}

export function setPrayerSettings(s: PrayerSettings) {
  writeJSON(SETTINGS_KEY, s);
}

export function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

interface CachedTimings {
  dateISO: string;
  settingsKey: string;
  timings: PrayerTimings;
  timezone: string;
}

const CACHE_KEY = "adhkar:prayer-timings-cache";

function settingsCacheKey(s: PrayerSettings): string {
  return s.mode === "auto"
    ? `auto:${s.latitude?.toFixed(2)}:${s.longitude?.toFixed(2)}:${s.methodId}:${s.school}`
    : `manual:${s.city}:${s.country}:${s.methodId}:${s.school}`;
}

/**
 * Horaires du jour, avec cache localStorage (une seule requête par jour et
 * par réglage — §27 performance). Retourne `null` si l'API est injoignable
 * ou si aucune localisation n'est configurée : jamais d'horaire inventé.
 */
export async function fetchTodayTimings(settings: PrayerSettings): Promise<PrayerTimings | null> {
  // Calendrier mosquée importé (chantier "horaires réels des mosquées") :
  // priorité absolue, zéro appel réseau — ce sont les VRAIS horaires
  // publiés, jamais remplacés par un calcul tant qu'ils couvrent le jour.
  const mosque = resolveMosqueTimings(settings, getMosqueCalendar(), todayISO());
  if (mosque) return mosque.timings;
  const key = settingsCacheKey(settings);
  const cached = readJSON<CachedTimings | null>(CACHE_KEY, null);
  if (cached && cached.dateISO === todayISO() && cached.settingsKey === key) {
    return cached.timings;
  }
  try {
    const params = new URLSearchParams({
      method: String(settings.methodId),
      school: String(settings.school),
    });
    let url: string;
    if (settings.mode === "auto" && settings.latitude != null && settings.longitude != null) {
      params.set("latitude", String(settings.latitude));
      params.set("longitude", String(settings.longitude));
      url = `${API}/timings?${params.toString()}`;
    } else if (settings.mode === "manual" && settings.city && settings.country) {
      params.set("city", settings.city);
      params.set("country", settings.country);
      url = `${API}/timingsByCity?${params.toString()}`;
    } else {
      return null;
    }
    const res = await fetch(url);
    if (!res.ok) return null;
    const json = await res.json();
    if (json.code !== 200 || !json.data?.timings) return null;
    const t = json.data.timings as Record<string, string>;
    const timings: PrayerTimings = {
      Fajr: t.Fajr,
      Sunrise: t.Sunrise,
      Dhuhr: t.Dhuhr,
      Asr: t.Asr,
      Maghrib: t.Maghrib,
      Isha: t.Isha,
    };
    writeJSON<CachedTimings>(CACHE_KEY, {
      dateISO: todayISO(),
      settingsKey: key,
      timings,
      timezone: json.data.meta?.timezone ?? "",
    });
    return timings;
  } catch {
    return null;
  }
}

const DAYS_CACHE_KEY = "adhkar:prayer-timings-days";

function isoOf(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/**
 * Horaires d'un jour précis (aujourd'hui ou à venir) — sert à programmer les
 * rappels des prochains jours côté serveur de push. Même source que
 * `fetchTodayTimings` (calendrier mosquée importé, sinon Al Adhan), cache par
 * jour et par réglage. `null` si indisponible : jamais d'horaire inventé.
 */
export async function fetchTimingsForDate(
  settings: PrayerSettings,
  date: Date,
): Promise<PrayerTimings | null> {
  const iso = isoOf(date);
  if (iso === todayISO()) return fetchTodayTimings(settings);
  const mosque = resolveMosqueTimings(settings, getMosqueCalendar(), iso);
  if (mosque) return mosque.timings;
  const key = `${settingsCacheKey(settings)}|${iso}`;
  const cache = readJSON<Record<string, PrayerTimings>>(DAYS_CACHE_KEY, {});
  if (cache[key]) return cache[key];
  try {
    const params = new URLSearchParams({
      method: String(settings.methodId),
      school: String(settings.school),
    });
    const dmy = `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()}`;
    let url: string;
    if (settings.mode === "auto" && settings.latitude != null && settings.longitude != null) {
      params.set("latitude", String(settings.latitude));
      params.set("longitude", String(settings.longitude));
      url = `${API}/timings/${dmy}?${params.toString()}`;
    } else if (settings.mode === "manual" && settings.city && settings.country) {
      params.set("city", settings.city);
      params.set("country", settings.country);
      url = `${API}/timingsByCity/${dmy}?${params.toString()}`;
    } else {
      return null;
    }
    const res = await fetch(url);
    if (!res.ok) return null;
    const json = await res.json();
    if (json.code !== 200 || !json.data?.timings) return null;
    const t = json.data.timings as Record<string, string>;
    const timings: PrayerTimings = {
      Fajr: t.Fajr,
      Sunrise: t.Sunrise,
      Dhuhr: t.Dhuhr,
      Asr: t.Asr,
      Maghrib: t.Maghrib,
      Isha: t.Isha,
    };
    const today = todayISO();
    const kept = Object.fromEntries(
      Object.entries(cache).filter(([k]) => k.split("|").pop()! >= today),
    );
    kept[key] = timings;
    writeJSON(DAYS_CACHE_KEY, kept);
    return timings;
  } catch {
    return null;
  }
}

/** "16:52" -> Date d'aujourd'hui à cette heure locale. */
function timeToday(hhmm: string): Date {
  const [h, m] = hhmm.split(":").map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d;
}

export interface NextPrayer {
  key: PrayerKey;
  time: Date;
}

/** Prochaine prière à venir (boucle sur le lendemain si toutes sont passées). */
export function getNextPrayer(timings: PrayerTimings, now = new Date()): NextPrayer | null {
  for (const key of PRAYER_KEYS) {
    const t = timeToday(timings[key]);
    if (t.getTime() > now.getTime()) return { key, time: t };
  }
  const first = timeToday(timings.Fajr);
  first.setDate(first.getDate() + 1);
  return { key: "Fajr", time: first };
}

/** Heure d'ʿAsr du jour sous forme de Date, ou `null` si horaires indisponibles. */
export function getAsrDateFromTimings(timings: PrayerTimings | null): Date | null {
  if (!timings?.Asr) return null;
  return timeToday(timings.Asr);
}

/** "dans 0 min" ne doit jamais s'afficher — toujours "moins d'1 min" en approche immédiate. */
export function formatCountdown(ms: number): string {
  const totalMin = Math.floor(ms / 60000);
  if (totalMin <= 0) return "moins d'1 min";
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return h > 0 ? `${h}h${String(m).padStart(2, "0")}` : `${m} min`;
}

/**
 * Source temporelle UNIQUE réutilisée par l'accueil, la page Horaires et le
 * moteur de rappels (§ "une seule source centrale, jamais deux calculs
 * indépendants"). `source` ("mosquée"/"calcul") n'affecte que le libellé
 * affiché par les appelants (voir `describeTimeSource`) — si un calendrier
 * mosquée importé couvre le jour (chantier "horaires réels des mosquées"),
 * `fetchTodayTimings` renvoie directement ces vraies valeurs ; sinon repli
 * calcul automatique, jamais substitué en silence (`mosqueActive` le dit).
 */
export function usePrayerTimings() {
  // useLocalState (pas une simple lecture) : tout changement de réglages
  // (mosquée, localisation, méthode) redéclenche immédiatement la requête
  // et se propage à tous les écrans qui utilisent ce hook — accueil, page
  // Horaires, rappels — sans action supplémentaire.
  const [settings, setSettings] = useLocalState<PrayerSettings>(SETTINGS_KEY, DEFAULT_PRAYER_SETTINGS);
  const query = useQuery({
    queryKey: ["prayer-timings", settings],
    queryFn: () => fetchTodayTimings(settings),
    staleTime: 30 * 60_000,
  });
  const mosqueKind =
    resolveMosqueTimings(settings, getMosqueCalendar(), todayISO())?.kind ?? null;
  // Un calcul non réglé n'est jamais présenté comme l'horaire de la mosquée.
  const mosqueActive = mosqueKind !== null && mosqueKind !== "calc";
  return {
    settings,
    setSettings,
    timings: query.data ?? null,
    isPending: query.isPending,
    isError: query.isError,
    mosqueActive,
    mosqueKind,
  };
}
