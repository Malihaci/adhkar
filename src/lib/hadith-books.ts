/**
 * Recueils de hadiths authentiques : texte arabe et traduction française, chargés à la
 * demande depuis public/data/<recueil>.json (mis en cache après le premier chargement).
 * Source : dépôt fawazahmed0/hadith-api, traducteur français non identifié (mention
 * dans « Plus »). Générés par scripts/build-bukhari.py et scripts/build-muslim.py.
 */
export type HadithBook = "bukhari" | "muslim";

export interface HadithEntry {
  /** Numéro du hadith dans l'édition source. */
  n: number;
  /** Texte arabe, avec harakāt. */
  ar: string;
  /** Traduction française (source ci-dessus). */
  fr: string;
  /** Muslim seulement : numéro de Muḥammad Fuʾād ʿAbd al-Bāqī, celui cité dans les
   * livres (ex. « 1162.01 » : hadith 1162, 1re version) ; absent pour l'introduction. */
  ref?: string;
  /** Titre de la carte quand il diffère de « Recueil n° » (onglet « Autres »). */
  label?: string;
  /** Renseignés seulement pour les 40 hadiths d'an-Nawawī et l'onglet « Autres ». */
  source?: string;
  grade?: string | null;
  lesson?: string;
  action?: string;
}

const cache: Partial<Record<HadithBook, Promise<HadithEntry[]>>> = {};

export function loadHadithBook(book: HadithBook): Promise<HadithEntry[]> {
  if (!cache[book]) {
    cache[book] = fetch(`/data/${book}.json`)
      .then((r) => {
        if (!r.ok) throw new Error(book);
        return r.json() as Promise<{ hadiths: [number, string, string, string?][] }>;
      })
      .then((j) => j.hadiths.map(([n, ar, fr, ref]) => (ref ? { n, ar, fr, ref } : { n, ar, fr })))
      .catch(() => {
        delete cache[book]; // on réessaiera à la prochaine visite
        return [];
      });
  }
  return cache[book]!;
}
