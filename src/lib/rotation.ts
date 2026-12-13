/**
 * Rotation « à chaque ouverture » des contenus de l'accueil (dhikr, hadith).
 *
 * Une ouverture = une session du navigateur (sessionStorage) : tant que
 * l'application reste ouverte, l'accueil garde le même contenu ; à la
 * prochaine ouverture, il passe au suivant. Pour aider à apprendre, on montre
 * d'abord ce qui n'a pas encore été vu ; quand tout a été vu, on recommence.
 */
import { readJSON, writeJSON } from "@/lib/storage";

const VISITS_KEY = "adhkar:visits";
const SESSION_FLAG = "adhkar:visit-counted";

/** Numéro de l'ouverture en cours (compté une seule fois par session). */
export function currentVisit(): number {
  if (typeof window === "undefined") return 0;
  let visits = readJSON<number>(VISITS_KEY, 0);
  try {
    if (!window.sessionStorage.getItem(SESSION_FLAG)) {
      visits += 1;
      writeJSON(VISITS_KEY, visits);
      window.sessionStorage.setItem(SESSION_FLAG, "1");
    }
  } catch {
    /* sessionStorage indisponible : on garde le compteur tel quel */
  }
  return visits;
}

interface SeenState {
  visit: number;
  current: string;
  seen: string[];
}

/**
 * Index de l'élément à montrer pour cette ouverture. `ids` est déjà trié par
 * pertinence (ex. adhkār du matin en premier le matin) : on prend le premier
 * qui n'a pas encore été vu. Même ouverture : même élément.
 */
export function pickForThisVisit(key: string, ids: string[]): number {
  if (ids.length === 0) return 0;
  const visit = currentVisit();
  const storeKey = `adhkar:seen:${key}`;
  const state = readJSON<SeenState>(storeKey, { visit: -1, current: "", seen: [] });
  if (state.visit === visit) {
    const same = ids.indexOf(state.current);
    if (same >= 0) return same;
  }
  let seen = state.seen.filter((id) => ids.includes(id));
  let idx = ids.findIndex((id) => !seen.includes(id));
  if (idx < 0) {
    // Tout a été vu : on recommence, sans remontrer tout de suite le dernier.
    seen = [];
    idx = ids.length > 1 && ids[0] === state.current ? 1 : 0;
  }
  writeJSON<SeenState>(storeKey, { visit, current: ids[idx], seen: [...seen, ids[idx]] });
  return idx;
}

interface NextState {
  at: number;
  current: string;
  seen: string[];
}

/**
 * Index de l'élément à montrer à CHAQUE affichage (retour sur l'accueil,
 * retour dans l'application) : contrairement à `pickForThisVisit`, on passe
 * au suivant à chaque appel, sans répéter tant que tout n'a pas été vu.
 * Deux appels à moins de 3 s d'écart (double rendu) gardent le même élément.
 */
export function pickNextEachTime(key: string, ids: string[]): number {
  if (ids.length === 0) return 0;
  const storeKey = `adhkar:next:${key}`;
  const now = Date.now();
  const state = readJSON<NextState>(storeKey, { at: 0, current: "", seen: [] });
  if (now - state.at < 3000) {
    const same = ids.indexOf(state.current);
    if (same >= 0) return same;
  }
  let seen = state.seen.filter((id) => ids.includes(id));
  let idx = ids.findIndex((id) => !seen.includes(id));
  if (idx < 0) {
    seen = [];
    idx = ids.length > 1 && ids[0] === state.current ? 1 : 0;
  }
  writeJSON<NextState>(storeKey, { at: now, current: ids[idx], seen: [...seen, ids[idx]] });
  return idx;
}

/**
 * Appelle `onReturn` quand l'application revient au premier plan après au
 * moins `minAwayMs` en arrière-plan (téléphone : l'app reste souvent en
 * mémoire, l'accueil n'est alors pas remonté).
 */
export function onAppReturn(onReturn: () => void, minAwayMs = 5 * 60_000): () => void {
  if (typeof document === "undefined") return () => {};
  let hiddenAt = 0;
  const handler = () => {
    if (document.visibilityState === "hidden") hiddenAt = Date.now();
    else if (hiddenAt && Date.now() - hiddenAt >= minAwayMs) onReturn();
  };
  document.addEventListener("visibilitychange", handler);
  return () => document.removeEventListener("visibilitychange", handler);
}
