import type { HadithEntry } from "@/lib/hadith-books";

/**
 * Hadiths qui ne sont ni dans Al-Bukhārī, ni dans Muslim, ni dans les 40
 * d'an-Nawawī : onglet « Autres » de la page Hadiths. Chaque entrée indique
 * son recueil et son degré. Traduction française fournie par l'utilisateur
 * (reprise mot pour mot) ; texte arabe vérifié sur dorar.net (Abū Dāwūd 4800) ou fourni par l'utilisateur (Abū Dāwūd 2540).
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
  {
    n: 2540,
    label: "Abū Dāwūd 2540 · Al-Ḥākim 2534",
    ar: "عَنْ سَهْلِ بْنِ سَعْدٍ رَضِيَ اللَّهُ عَنْهُ قَالَ : قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ : « ثِنْتَانِ مَا تُرَدَّانِ [أَوْ قَلَّمَا تُرَدَّانِ] : الدُّعَاءُ عِنْدَ النِّدَاءِ ، وَتَحْتَ الْمَطَرِ »",
    fr: "D’après Sahl ibn Saʿd (qu’Allah l’agrée), le Messager d’Allah (ﷺ) a dit : « Deux invocations ne sont pas repoussées [ou sont rarement repoussées] : l’invocation au moment de l’appel à la prière et celle faite sous la pluie. »",
    source: "Al-Ḥākim (al-Mustadrak, n° 2534) et Abū Dāwūd (Sunan, n° 2540) · rapporté par Sahl ibn Saʿd",
    grade: "ṣaḥīḥ selon Al-Albānī (Ṣaḥīḥ al-Jāmiʿ, n° 3078 / 3079)",
  },
];
