/** Formules de salāt sur le Prophète ﷺ rapportées dans les recueils de hadiths. */
export interface SalatFormula {
  id: string;
  title: string;
  arabic: string;
  french: string;
  source: string;
}

export const SALAWAT: SalatFormula[] = [
  {
    id: "ibrahimiyya",
    title: "La plus complète (Ibrāhīmiyya)",
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
    french:
      "Ô Allah, prie sur Muhammad et sur la famille de Muhammad, comme Tu as prié sur Ibrāhīm et sur la famille d'Ibrāhīm ; Tu es Digne de louange et de gloire. Ô Allah, bénis Muhammad et la famille de Muhammad, comme Tu as béni Ibrāhīm et la famille d'Ibrāhīm ; Tu es Digne de louange et de gloire.",
    source: "Al-Bukhārī 3370, Muslim 406 (Kaʿb ibn ʿUjra)",
  },
  {
    id: "abu-humayd",
    title: "Avec les épouses et la descendance",
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى أَزْوَاجِهِ وَذُرِّيَّتِهِ كَمَا صَلَّيْتَ عَلَى آلِ إِبْرَاهِيمَ، وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى أَزْوَاجِهِ وَذُرِّيَّتِهِ كَمَا بَارَكْتَ عَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
    french:
      "Ô Allah, prie sur Muhammad, sur ses épouses et sur sa descendance, comme Tu as prié sur la famille d'Ibrāhīm. Et bénis Muhammad, ses épouses et sa descendance, comme Tu as béni la famille d'Ibrāhīm ; Tu es Digne de louange et de gloire.",
    source: "Al-Bukhārī 3369, Muslim 407 (Abū Ḥumayd as-Sāʿidī)",
  },
  {
    id: "ummahat",
    title: "Avec les mères des croyants",
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ النَّبِيِّ وَأَزْوَاجِهِ أُمَّهَاتِ الْمُؤْمِنِينَ وَذُرِّيَّتِهِ وَأَهْلِ بَيْتِهِ كَمَا صَلَّيْتَ عَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
    french:
      "Ô Allah, prie sur Muhammad le Prophète, sur ses épouses, les mères des croyants, sur sa descendance et sur les gens de sa maison, comme Tu as prié sur la famille d'Ibrāhīm ; Tu es Digne de louange et de gloire.",
    source: "Abū Dāwūd (Abū Ḥumayd as-Sāʿidī) — voir la remarque d'authenticité",
  },
  {
    id: "abu-masud",
    title: "Avec « dans les mondes »",
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى آلِ إِبْرَاهِيمَ، وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى آلِ إِبْرَاهِيمَ فِي الْعَالَمِينَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
    french:
      "Ô Allah, prie sur Muhammad et sur la famille de Muhammad, comme Tu as prié sur la famille d'Ibrāhīm. Et bénis Muhammad et la famille de Muhammad, comme Tu as béni la famille d'Ibrāhīm, dans les mondes ; Tu es Digne de louange et de gloire.",
    source: "Muslim 405 (Abū Masʿūd al-Anṣārī)",
  },
  {
    id: "abu-said",
    title: "« Ton serviteur et Ton messager »",
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ عَبْدِكَ وَرَسُولِكَ كَمَا صَلَّيْتَ عَلَى آلِ إِبْرَاهِيمَ، وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَآلِ إِبْرَاهِيمَ",
    french:
      "Ô Allah, prie sur Muhammad, Ton serviteur et Ton messager, comme Tu as prié sur la famille d'Ibrāhīm. Et bénis Muhammad et la famille de Muhammad, comme Tu as béni Ibrāhīm et la famille d'Ibrāhīm.",
    source: "Al-Bukhārī 6358 (Abū Saʿīd al-Khudrī)",
  },
  {
    id: "salam",
    title: "Le salut sur le Prophète (tachahhud)",
    arabic: "السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ",
    french:
      "Que la paix soit sur toi, ô Prophète, ainsi que la miséricorde d'Allah et Ses bénédictions.",
    source: "Al-Bukhārī 831, Muslim 402 (Ibn Masʿūd)",
  },
  {
    id: "courte",
    title: "Formule courte",
    arabic: "صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ",
    french: "Qu'Allah prie sur lui et le salue.",
    source: "Application du verset 33:56 (Al-Aḥzāb) : « Priez sur lui et adressez-lui le salut »",
  },
  {
    id: "usage",
    title: "Formule d'usage courant",
    arabic: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ",
    french: "Ô Allah, prie, salue et bénis notre Prophète Muhammad.",
    source: "Formule d'usage des savants (non rapportée mot pour mot dans un hadith)",
  },
];
