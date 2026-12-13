/**
 * Centre unique de préférences (chantier "Paramètres intelligents et
 * centralisés") — AVANT ce fichier, chaque écran avait sa propre clé
 * localStorage indépendante pour des réglages qui se recoupaient
 * conceptuellement (taille de texte, phonétique, récitateur…) :
 * `adhkar:reading-layers` (lire/$surah), `adhkar:tajweed-mode` +
 * `adhkar:mushaf-text-size` (Mushaf), `adhkar:phonetic` + `adhkar:font-size`
 * (DhikrViewer). Ce module les remplace par UN SEUL objet `AppPreferences`
 * versionné, avec des sous-sections indépendantes (`quran`, `adhkar`,
 * `general`) — Coran et Adhkār restent des réglages séparés, jamais
 * mélangés, mais partagent la même architecture de stockage/réactivité que
 * `useLocalState` (même storage.ts, même événement `adhkar-storage`).
 *
 * Migration : au tout premier accès, si `adhkar:preferences` n'existe pas
 * encore, les anciennes clés ci-dessus sont lues (avec leurs anciennes
 * valeurs par défaut) pour construire le modèle central, qui est ensuite
 * écrit immédiatement — idempotent (la migration ne se rejoue jamais une
 * fois la clé centrale présente), sans perte, sans dupliquer le réglage.
 * Les anciennes clés ne sont pas supprimées (au cas où, mais plus lues par
 * l'application une fois ce chantier terminé).
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { readJSON, writeJSON } from "@/lib/storage";

export type ReadingSize = "normal" | "large" | "xlarge";

/** Contenu affiché sous le Mushaf (ou sous l'arabe en mode āyah par āyah). */
export type BelowSource =
  | "none"
  | "fr"
  | "phonetic"
  | "mukhtasar-fr"
  | "muyassar"
  | "mukhtasar-ar"
  | "saadi"
  | "ibn-kathir"
  | "qurtubi"
  | "tabari"
  | "baghawi";
/** "panel" = page du Mushaf + volet d'une āyah ; "ayah" = une āyah arabe puis le contenu. */
export type BelowMode = "panel" | "ayah";

export interface QuranPreferences {
  arabic: boolean;
  francais: boolean;
  phonetique: boolean;
  /** Purement visuel (couleurs) — n'a de sens que si `arabic` est actif. */
  tajweed: boolean;
  textSize: ReadingSize;
  reciterId: string;
  speed: number;
  /** Garde l'écran allumé sur le Mushaf (désactivable dans les options). */
  keepAwake: boolean;
  /** Fond de la page du Mushaf (mode clair) : papier crème ou blanc. */
  pageBackground?: "cream" | "white";
  /** Contenu sous le Mushaf. Absent = "none" (ou repris des anciens réglages Français/Phonétique). */
  belowSource?: BelowSource;
  belowMode?: BelowMode;
}

/** "afasy" = piste continue existante (Al-'Afâsy, voir src/lib/afasyAudio.ts
 * et /ecoute) pour "Tout écouter" — "ghamdi" = second profil demandé (§14-17
 * mission) ; voir src/lib/adhkarGhamidi.ts pour son état réel (aucun fichier
 * autorisé trouvé à ce jour, jamais un audio de repli fabriqué à sa place). */
export type AdhkarAudioProfile = "afasy" | "ghamdi";

export interface AdhkarPreferences {
  arabic: boolean;
  francais: boolean;
  phonetique: boolean;
  textSize: ReadingSize;
  speed: number;
  audioProfile: AdhkarAudioProfile;
  /** Enchaîne automatiquement l'audio du dhikr suivant quand disponible. */
  continuous: boolean;
}

export interface GeneralPreferences {
  /** Limite les transitions/animations visuelles (§17 mission — pas de
   * "mode senior" séparé, juste une préférence simple). */
  reduceMotion: boolean;
}

export interface AppPreferences {
  v: 1;
  /** Premier lancement déjà passé — l'assistant ne doit plus jamais
   * réapparaître automatiquement une fois à `true`. */
  onboarded: boolean;
  quran: QuranPreferences;
  adhkar: AdhkarPreferences;
  general: GeneralPreferences;
}

const PREFS_KEY = "adhkar:preferences";

export const DEFAULT_QURAN: QuranPreferences = {
  arabic: true,
  francais: false,
  phonetique: false,
  tajweed: false,
  textSize: "large",
  reciterId: "ghamdi",
  speed: 1,
  keepAwake: true,
};

export const DEFAULT_ADHKAR: AdhkarPreferences = {
  arabic: true,
  francais: true,
  phonetique: false,
  textSize: "large",
  speed: 1,
  audioProfile: "afasy",
  continuous: false,
};

export const DEFAULT_GENERAL: GeneralPreferences = { reduceMotion: false };

export const DEFAULT_PREFERENCES: AppPreferences = {
  v: 1,
  onboarded: false,
  quran: DEFAULT_QURAN,
  adhkar: DEFAULT_ADHKAR,
  general: DEFAULT_GENERAL,
};

/** Fraction de mushaf-text-size (ancien réglage, 0..1) → niveau sémantique. */
function legacyMushafFractionToSize(f: number): ReadingSize {
  if (f >= 0.95) return "xlarge";
  if (f >= 0.8) return "large";
  return "normal";
}

const LEGACY_KEYS = [
  "adhkar:reading-layers",
  "adhkar:mushaf-text-size",
  "adhkar:tajweed-mode",
  "adhkar:phonetic",
  "adhkar:font-size",
] as const;

/** Un utilisateur avec au moins une ancienne clé a déjà réglé l'app — ne
 * jamais lui remontrer l'assistant. Un utilisateur vraiment nouveau
 * (aucune clé, même absente) doit au contraire le voir une fois. */
function hadAnyLegacyPreference(): boolean {
  return LEGACY_KEYS.some((k) => window.localStorage.getItem(k) !== null);
}

function migrateLegacy(): AppPreferences {
  const layers = readJSON<{ arabic: boolean; francais: boolean; phonetique: boolean }>(
    "adhkar:reading-layers",
    { arabic: true, francais: true, phonetique: false },
  );
  const mushafTextSizeFraction = readJSON<number>("adhkar:mushaf-text-size", 0.86);
  const tajweed = readJSON<boolean>("adhkar:tajweed-mode", false);
  const adhkarPhonetic = readJSON<boolean>("adhkar:phonetic", false);
  const adhkarFontSize = readJSON<ReadingSize>("adhkar:font-size", "large");

  return {
    v: 1,
    onboarded: hadAnyLegacyPreference(),
    quran: {
      ...DEFAULT_QURAN,
      arabic: layers.arabic,
      francais: layers.francais,
      phonetique: layers.phonetique,
      tajweed,
      textSize: legacyMushafFractionToSize(mushafTextSizeFraction),
    },
    adhkar: {
      ...DEFAULT_ADHKAR,
      phonetique: adhkarPhonetic,
      textSize: adhkarFontSize,
    },
    general: DEFAULT_GENERAL,
  };
}

/**
 * Lecture ponctuelle (pas un hook) — pour les endroits qui ne doivent
 * jamais s'abonner de façon réactive aux préférences (ex. BottomNav, montée
 * sur TOUTE page ; un abonnement réactif y dupliquerait des rendus, voir
 * son propre commentaire de tête de fichier). Même logique de
 * migration/fusion que `usePreferences`, juste sans état React.
 */
export function loadPreferences(): AppPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFERENCES;
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (raw) {
      // Fusion PAR SECTION (jamais un simple spread plat) : une version
      // antérieure de `adhkar:preferences` (chantier précédent) n'a pas les
      // champs ajoutés depuis (ex. audioProfile/continuous) — un spread plat
      // remplacerait tout `adhkar`/`quran` déjà enregistré et perdrait ces
      // nouveaux champs (undefined), au lieu de simplement les compléter.
      const parsed = JSON.parse(raw) as Partial<AppPreferences>;
      const quran = { ...DEFAULT_QURAN, ...parsed.quran };
      // Anciens réglages Français / Phonétique → nouveau choix de contenu (mode āyah par āyah).
      if (quran.belowSource === undefined && (quran.francais || quran.phonetique)) {
        quran.belowSource = quran.francais ? "fr" : "phonetic";
        quran.belowMode = "ayah";
      }
      return {
        ...DEFAULT_PREFERENCES,
        ...parsed,
        quran,
        adhkar: { ...DEFAULT_ADHKAR, ...parsed.adhkar },
        general: { ...DEFAULT_GENERAL, ...parsed.general },
      };
    }
  } catch {
    /* ignore, repli sur la migration/valeurs par défaut */
  }
  const migrated = migrateLegacy();
  writeJSON(PREFS_KEY, migrated);
  return migrated;
}

/**
 * Hook unique pour lire/écrire les préférences centrales. Même pattern
 * d'hydratation que `useLocalState` (valeur par défaut au premier rendu
 * pour rester SSR-safe, lecture réelle après montage) — réactif entre
 * composants via le même événement `adhkar-storage`.
 */
/** Affichage du Coran venu d'un lien partagé : appliqué en mémoire seulement
 * (jamais écrit dans les réglages enregistrés), retiré en quittant le lecteur. */
let quranOverride: Partial<QuranPreferences> | null = null;
const OVERRIDE_EVENT = "adhkar-quran-override";
export function setQuranOverride(patch: Partial<QuranPreferences> | null) {
  quranOverride = patch && Object.keys(patch).length ? patch : null;
  if (typeof window !== "undefined") window.dispatchEvent(new Event(OVERRIDE_EVENT));
}

export function usePreferences() {
  const [stored, setPrefsState] = useState<AppPreferences>(DEFAULT_PREFERENCES);
  const [override, setOverrideState] = useState<Partial<QuranPreferences> | null>(quranOverride);
  const prefs = useMemo<AppPreferences>(
    () => (override ? { ...stored, quran: { ...stored.quran, ...override } } : stored),
    [stored, override],
  );
  /** `false` le temps très court avant l'hydratation (SSR-safe) — permet à
   * l'appelant (ex. l'assistant de premier lancement) de ne jamais se fier à
   * `onboarded === false` avant d'avoir réellement lu le stockage, sous
   * peine d'un flash de l'assistant à chaque rechargement pour un
   * utilisateur déjà réglé. */
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setPrefsState(loadPreferences());
    setHydrated(true);
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent).detail as { key?: string } | undefined;
      if (!detail || detail.key === PREFS_KEY) setPrefsState(loadPreferences());
    };
    const onOverride = () => setOverrideState(quranOverride);
    window.addEventListener("adhkar-storage", onChange);
    window.addEventListener(OVERRIDE_EVENT, onOverride);
    onOverride();
    return () => {
      window.removeEventListener("adhkar-storage", onChange);
      window.removeEventListener(OVERRIDE_EVENT, onOverride);
    };
  }, []);

  const update = useCallback((updater: (prev: AppPreferences) => AppPreferences) => {
    setPrefsState((prev) => {
      const next = updater(prev);
      writeJSON(PREFS_KEY, next);
      return next;
    });
  }, []);

  const updateQuran = useCallback(
    (patch: Partial<QuranPreferences>) => {
      // Un réglage modifié à la main reprend la main sur la vue du lien.
      if (quranOverride) {
        const rest = { ...quranOverride } as Record<string, unknown>;
        for (const k of Object.keys(patch)) delete rest[k];
        setQuranOverride(rest as Partial<QuranPreferences>);
      }
      update((prev) => ({ ...prev, quran: { ...prev.quran, ...patch } }));
    },
    [update],
  );
  const updateAdhkar = useCallback(
    (patch: Partial<AdhkarPreferences>) =>
      update((prev) => ({ ...prev, adhkar: { ...prev.adhkar, ...patch } })),
    [update],
  );
  const updateGeneral = useCallback(
    (patch: Partial<GeneralPreferences>) =>
      update((prev) => ({ ...prev, general: { ...prev.general, ...patch } })),
    [update],
  );
  const completeOnboarding = useCallback(
    () => update((prev) => ({ ...prev, onboarded: true })),
    [update],
  );

  return { prefs, hydrated, updateQuran, updateAdhkar, updateGeneral, completeOnboarding };
}

/**
 * Chantier "Coran direct" — un seul lecteur, plus d'écran intermédiaire
 * (CoranSheet, supprimé) : le mode s'infère uniquement des préférences.
 * CAS A (arabe seul, ± Tajwīd) → Mushaf de Médine. Dès que Français ou
 * Phonétique est activé → mode ayah par ayah (jamais les deux affichés côte
 * à côte comme deux écrans séparés).
 */
export function resolveCoranMode(prefs: AppPreferences): "mushaf" | "lire" {
  const q = prefs.quran;
  return q.belowMode === "ayah" ? "lire" : "mushaf";
}
