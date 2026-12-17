/**
 * Écriture homogène des références affichées (recueils, auteurs) : une seule
 * translittération dans toute l'application (« Al-Bukhārī », « At-Tirmidhī »).
 * N'agit que sur l'affichage, jamais sur les données.
 */
export function fmtSource(s: string): string {
  return s
    .replace(/Sa[hḥ][iîī]h\s+al-Bukh[aâā]r[iîī]/gi, "Al-Bukhārī")
    .replace(/Sa[hḥ][iîī]h\s+Muslim/gi, "Muslim")
    .replace(/At-Tirmidh[iîī]/gi, "At-Tirmidhī")
    .replace(/Ab[ûuū]\s+D[âaā]w[ûuū]d/gi, "Abū Dāwūd")
    .replace(/An-Nas[âaā]['’]?[iîī]/gi, "An-Nasā'ī")
    .replace(/Ibn\s+M[âaā]ja(h)?/gi, "Ibn Mājah")
    .replace(/â/g, "ā")
    .replace(/î/g, "ī")
    .replace(/û/g, "ū")
    .replace(/Â/g, "Ā")
    .replace(/Î/g, "Ī")
    .replace(/Û/g, "Ū");
}

/** Nom du rapporteur (Compagnon) tiré de l'introduction française d'un hadith, ou null. */
export function narratorOf(fr: string): string | null {
  const m1 = /^Rapporté par ([^:]{1,60}) :/.exec(fr);
  if (m1) return m1[1].trim();
  const m2 = /^(?:Selon|Il est (?:aussi )?rapporté d’après|Toujours d’après|D’après)\s+(.{1,160}?)\s*\(qu’Allah (?:l’|les )agrée\)/.exec(fr);
  return m2 ? m2[1].trim() : null;
}
