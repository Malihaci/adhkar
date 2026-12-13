/**
 * Traductions françaises des points de « القرآن تدبر وعمل » (517) affichés
 * dans le volet d'une āyah et dans « Méditer la page ».
 *
 * Ce sont des traductions faites pour l'application, PAS une traduction
 * publiée : toujours affichées comme « brouillon à relire »
 * (`translationStatus: "draft"`), avec le texte arabe accessible.
 *
 * Rattachement : par l'identifiant du point (`ta517:sourate:page:rubrique:n`,
 * calculé par `src/lib/tadabbur-amal.ts`) ET par le début de son texte arabe
 * (`ar`). Si le texte du CDN change, la traduction n'est plus affichée plutôt
 * que d'être montrée sous un autre point.
 *
 * Les pages déjà transcrites et traduites à la main depuis les PDF du 517
 * (`al-fatiha-content.ts`, `al-baqara-content.ts`) ne passent pas par ici :
 * voir `LOCAL_TA517_PAGES` dans `src/lib/etude-content.ts`.
 */

import { normalizeArabic, type TaItem } from "@/lib/tadabbur-amal";
import { TA517_WORDS_FR_001 } from "./s001";
import { TA517_FR_002, TA517_WORDS_FR_002 } from "./s002";

export interface Ta517Fr {
  /** Début du texte arabe du point, tel que dans la source (contrôle de correspondance). */
  ar: string;
  /** Traduction du point (référence du mufassir comprise). */
  fr: string;
  /** Traduction de « السؤال » du point, s'il y en a une. */
  questionFr?: string;
}

/** Sens d'un mot de la page (« معاني الكلمات ») : clé = mot tel qu'écrit dans la source. */
export type Ta517WordsFr = Record<string, string>;

const POINTS: Record<string, Ta517Fr> = {
  ...TA517_FR_002,
};

/** Clé = `${sourate}:${page}`. */
const WORDS: Record<string, Ta517WordsFr> = {
  ...TA517_WORDS_FR_001,
  ...TA517_WORDS_FR_002,
};

/** Traduction d'un point, seulement si son texte arabe correspond toujours. */
export function ta517Fr(item: TaItem): Ta517Fr | undefined {
  const t = POINTS[item.id];
  if (!t) return undefined;
  const src = normalizeArabic(item.originalText);
  const ref = normalizeArabic(t.ar);
  return ref.length >= 8 && src.startsWith(ref) ? t : undefined;
}

/** Sens français d'un mot-clé de la page, s'il est traduit. */
export function ta517WordFr(surah: number, page: number, word: string): string | undefined {
  return WORDS[`${surah}:${page}`]?.[word];
}
