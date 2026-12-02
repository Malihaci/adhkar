/**
 * Sahih al-Bukhārī : texte arabe et traduction française, chargés à la demande
 * depuis public/data/bukhari.json (environ 13 Mo, mis en cache après le premier
 * chargement). Source : dépôt fawazahmed0/hadith-api, traducteur français non
 * identifié (mention dans « Plus »). Généré par scripts/build-bukhari.py.
 */
export interface BukhariHadith {
  /** Numéro du hadith dans l'édition source. */
  n: number;
  /** Texte arabe, avec harakāt. */
  ar: string;
  /** Traduction française (source ci-dessus). */
  fr: string;
}

let cache: Promise<BukhariHadith[]> | null = null;

export function loadBukhari(): Promise<BukhariHadith[]> {
  if (!cache) {
    cache = fetch("/data/bukhari.json")
      .then((r) => {
        if (!r.ok) throw new Error("bukhari.json");
        return r.json() as Promise<{ hadiths: [number, string, string][] }>;
      })
      .then((j) => j.hadiths.map(([n, ar, fr]) => ({ n, ar, fr })))
      .catch(() => {
        cache = null; // on réessaiera à la prochaine visite
        return [];
      });
  }
  return cache;
}
