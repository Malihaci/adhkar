/**
 * Mon Wird / Ma Khatma — répartition déterministe des 604 pages du Mushaf
 * sur N jours. Aucune invention religieuse : c'est un outil d'organisation
 * personnelle (voir §3/§6 du chantier), jamais présenté comme une Sunnah.
 * Les rappels/objectifs/horaires restent du ressort de l'utilisateur.
 */

export const TOTAL_MUSHAF_PAGES = 604;

export interface WirdDay {
  day: number; // 1-based
  startPage: number;
  endPage: number;
}

/**
 * Répartit [fromPage, toPage] sur `days` jours, sans trou ni doublon :
 * chaque page appartient à exactement un jour, dans l'ordre. Les premiers
 * jours reçoivent une page de plus quand la division n'est pas exacte.
 */
export function buildKhatmaSchedule(
  days: number,
  fromPage = 1,
  toPage = TOTAL_MUSHAF_PAGES,
): WirdDay[] {
  const totalPages = toPage - fromPage + 1;
  const n = Math.max(1, Math.floor(days));
  const base = Math.floor(totalPages / n);
  const remainder = totalPages % n;
  const schedule: WirdDay[] = [];
  let cursor = fromPage;
  for (let day = 1; day <= n; day++) {
    const count = base + (day <= remainder ? 1 : 0);
    if (count <= 0) break; // plus de jours que de pages restantes
    const startPage = cursor;
    const endPage = cursor + count - 1;
    schedule.push({ day, startPage, endPage });
    cursor = endPage + 1;
  }
  return schedule;
}

export function isValidPageRange(startPage: number, endPage: number): boolean {
  return (
    Number.isInteger(startPage) &&
    Number.isInteger(endPage) &&
    startPage >= 1 &&
    endPage <= TOTAL_MUSHAF_PAGES &&
    startPage <= endPage
  );
}

/** Jours de calendrier écoulés depuis le début (0 le jour du démarrage). */
export function daysElapsedSince(startDateISO: string): number {
  const start = new Date(startDateISO + "T00:00:00");
  const now = new Date();
  const startMidnight = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const nowMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.round((nowMidnight.getTime() - startMidnight.getTime()) / 86400000));
}

export function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Nombre de jours d'une date à l'autre, les deux comprises (0 ou moins si la fin précède le début). */
export function daysBetweenInclusive(startISO: string, endISO: string): number {
  const ms = new Date(endISO + "T00:00:00").getTime() - new Date(startISO + "T00:00:00").getTime();
  return Math.round(ms / 86400000) + 1;
}

/** La date de départ choisie n'est pas encore arrivée. */
export function isUpcoming(state: Pick<WirdState, "startDateISO">): boolean {
  return state.startDateISO > todayISO();
}

export function addDaysISO(iso: string, days: number): string {
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export const PRAYERS_WITH_READING = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"] as const;
export type ReadingPrayer = (typeof PRAYERS_WITH_READING)[number];
/** Après l'heure d'une prière, on propose encore de lire « après » elle pendant ce délai. */
const AFTER_PRAYER_GRACE_MIN = 60;

/** Prières du jour après lesquelles on peut encore lire. */
export function prayersStillOpen(timings: Record<ReadingPrayer, string>, now = new Date()): ReadingPrayer[] {
  const nowMin = now.getHours() * 60 + now.getMinutes();
  return PRAYERS_WITH_READING.filter((k) => {
    const [h, m] = timings[k].split(":").map((x) => parseInt(x, 10));
    return h! * 60 + m! + AFTER_PRAYER_GRACE_MIN >= nowMin;
  });
}

/** « 3 » ou « 3 à 4 » : répartition de `pages` sur `parts`. */
export function splitLabel(pages: number, parts: number): string {
  const min = Math.floor(pages / parts);
  const max = Math.ceil(pages / parts);
  return min === max || min === 0 ? String(max) : `${min} à ${max}`;
}

export interface WirdState {
  id: string;
  /** Page du Mushaf où la lecture commence (1 par défaut) : le programme couvre startPage → 604. */
  startPage?: number;
  name?: string; // présent pour une Khatma de groupe
  durationDays: number;
  startDateISO: string;
  /** Dernier jour marqué comme terminé (0 = aucun). */
  lastCompletedDay: number;
  createdAt: string;
  isGroup?: boolean;
  /** Renseigné uniquement si l'utilisateur a choisi "Répartir les pages
   * restantes" après un retard — jamais modifié automatiquement. */
  redistributedFrom?: { fromDay: number; fromPage: number };
}

export function createWirdState(
  durationDays: number,
  name?: string,
  startPage = 1,
  startDateISO = todayISO(),
): WirdState {
  return {
    id: `wird-${Date.now()}`,
    startPage: Math.min(TOTAL_MUSHAF_PAGES, Math.max(1, Math.floor(startPage) || 1)),
    name,
    durationDays,
    startDateISO,
    lastCompletedDay: 0,
    createdAt: new Date().toISOString(),
    isGroup: !!name,
  };
}

/** Reconstruit le planning courant — recalcule sur les pages restantes si
 * l'utilisateur a choisi de répartir après un retard (stocké dans le state). */
export function getSchedule(
  state: WirdState,
  remaining?: { fromDay: number; fromPage: number },
): WirdDay[] {
  if (!remaining) return buildKhatmaSchedule(state.durationDays, state.startPage ?? 1);
  const base = buildKhatmaSchedule(state.durationDays, state.startPage ?? 1);
  const before = base.filter((d) => d.day < remaining.fromDay);
  const remainingDays = state.durationDays - remaining.fromDay + 1;
  const after = buildKhatmaSchedule(remainingDays, remaining.fromPage, TOTAL_MUSHAF_PAGES).map(
    (d) => ({
      ...d,
      day: d.day + remaining.fromDay - 1,
    }),
  );
  return [...before, ...after];
}

/** Planning effectif d'un Wird, tenant compte d'une éventuelle
 * redistribution déjà choisie par l'utilisateur (jamais automatique). */
export function effectiveSchedule(state: WirdState): WirdDay[] {
  return getSchedule(state, state.redistributedFrom);
}

/**
 * Répartit les pages non lues sur les jours qui restent, à partir
 * d'aujourd'hui (les jours manqués ne sont plus à faire un par un).
 * Sans effet si la durée prévue est déjà écoulée.
 */
export function redistributeLate(state: WirdState): WirdState {
  const schedule = effectiveSchedule(state);
  const next = schedule.find((d) => d.day === state.lastCompletedDay + 1);
  const todayDay = daysElapsedSince(state.startDateISO) + 1;
  if (!next || todayDay <= next.day || todayDay > state.durationDays) return state;
  return {
    ...state,
    redistributedFrom: { fromDay: todayDay, fromPage: next.startPage },
    lastCompletedDay: todayDay - 1,
  };
}

export interface WirdResumeTarget {
  startPage: number;
  endPage: number;
  /** Page à ouvrir directement — la dernière page Mushaf visitée si elle
   * tombe dans la portion du jour (jamais reparti de `startPage` quand une
   * progression existe), sinon `startPage`. */
  resumePage: number;
  notStarted: boolean;
}

/**
 * Portion du jour + page de reprise — partagé entre le moteur de rappels
 * intelligents (smartReminders.ts) et l'accès direct "Lecture du jour"
 * (accueil, chantier "Simplifier Horaires + Accueil"). `null` si aucun Wird
 * actif ou si la journée du jour est déjà marquée terminée (§11 : aucune
 * portion à proposer dans ce cas).
 */
export function getWirdResumeTarget(
  wird: WirdState | null,
  lastMushafPage: number | null,
): WirdResumeTarget | null {
  if (!wird || isUpcoming(wird)) return null;
  const schedule = effectiveSchedule(wird);
  const totalDays = schedule.length;
  if (wird.lastCompletedDay >= totalDays) return null; // Khatma entière terminée
  const currentDayNum = Math.min(wird.lastCompletedDay + 1, totalDays);
  if (wird.lastCompletedDay >= currentDayNum) return null; // déjà marqué terminé aujourd'hui
  const today = schedule.find((d) => d.day === currentDayNum);
  if (!today) return null;
  // Reprendre exactement où l'utilisateur en est — jamais reparti de
  // startPage si une progression existe déjà (§10 mission "horaires réels
  // des mosquées" ; réutilisé ici pour "Lecture du jour"). Seul signal de
  // progression disponible sans nouvelle architecture : la dernière page
  // Mushaf réellement visitée (déjà utilisée ainsi par CoranSheet/BottomNav).
  const resumePage =
    lastMushafPage != null && lastMushafPage >= today.startPage && lastMushafPage <= today.endPage
      ? lastMushafPage
      : today.startPage;
  return {
    startPage: today.startPage,
    endPage: today.endPage,
    resumePage,
    notStarted: resumePage === today.startPage,
  };
}

// --- Partage (Khatma de groupe) — aucune donnée sensible, aucun backend :
// le lien encode juste nom + durée + date de départ ; le planning est
// recalculé de façon déterministe (buildKhatmaSchedule) sur chaque appareil.
export function encodeKhatmaShare(
  state: Pick<WirdState, "name" | "durationDays" | "startDateISO">,
): string {
  const payload = `${state.name ?? ""}|${state.durationDays}|${state.startDateISO}`;
  return btoa(unescape(encodeURIComponent(payload)));
}

export function decodeKhatmaShare(
  code: string,
): { name?: string; durationDays: number; startDateISO: string } | null {
  try {
    const payload = decodeURIComponent(escape(atob(code)));
    const [name, durationDaysStr, startDateISO] = payload.split("|");
    const durationDays = Number(durationDaysStr);
    if (!Number.isFinite(durationDays) || durationDays <= 0 || !startDateISO) return null;
    return { name: name || undefined, durationDays, startDateISO };
  } catch {
    return null;
  }
}
