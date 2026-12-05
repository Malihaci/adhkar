import type { HadithEntry } from "@/lib/hadith-books";

/**
 * Hadiths qui ne sont ni dans Al-Bukhārī, ni dans Muslim, ni dans les 40
 * d'an-Nawawī : onglet « Autres » de la page Hadiths. Chaque entrée indique
 * son recueil et son degré. Traduction française fournie par l'utilisateur
 * (reprise mot pour mot) ; texte arabe vérifié sur dorar.net.
 */
export const HADITHS_AUTRES: HadithEntry[] = [
  {
    n: 4800,
    label: "Abū Dāwūd 4800",
    ar: "أَنَا زَعِيمٌ بِبَيْتٍ فِي رَبَضِ الْجَنَّةِ لِمَنْ تَرَكَ الْمِرَاءَ وَإِنْ كَانَ مُحِقًّا",
    fr: "« Je garantis une maison aux abords du Paradis à celui qui délaisse la dispute, même s’il a raison. »",
    source: "Abū Dāwūd 4800 (début du hadith) · rapporté par Abū Umāma al-Bāhilī",
    grade: "ḥasan selon Al-Albānī (Ṣaḥīḥ Abī Dāwūd)",
  },
];
