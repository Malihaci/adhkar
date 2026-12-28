/**
 * Fin de lecture complète du Coran (ختم القرآن) — section à prudence
 * particulière : aucune formule de du'a de Khatm n'est authentiquement
 * établie du Prophète ﷺ dans les sources vérifiées. Ne jamais présenter
 * la longue « du'a khatm al-Qur'an » imprimée dans certains Mushaf comme
 * une invocation prophétique.
 *
 * Seule pratique retenue ici : celle, authentiquement rapportée, d'Anas
 * ibn Malik (رضي الله عنه) — un Compagnon, jamais le Prophète ﷺ.
 */

export interface KhatmaEvidence {
  textAr: string;
  translationFr: string;
  context: string;
  propheticEvidenceType: "D";
  collection: string;
  hadithNumber: string;
  narrator: string;
  authenticityNote: string;
}

export const anasKhatmaPractice: KhatmaEvidence = {
  textAr: "كَانَ أَنَسٌ إِذَا خَتَمَ الْقُرْآنَ، جَمَعَ وَلَدَهُ وَأَهْلَ بَيْتِهِ، فَدَعَا لَهُمْ",
  translationFr:
    "Anas, lorsqu'il terminait la lecture complète du Coran, réunissait ses enfants et les gens de sa maison, et invoquait Allah pour eux.",
  context: "Pratique personnelle d'Anas ibn Malik à l'occasion d'un khatm",
  propheticEvidenceType: "D",
  collection: "Sunan al-Darimi",
  hadithNumber: "3378 (Livre 23, فضائل القرآن)",
  narrator: "Rapporté par Thabit al-Bunani, d'après Anas ibn Malik (رضي الله عنه)",
  authenticityNote:
    "Rapport mawqûf (arrêté à un Compagnon) — ce n'est PAS un hadith marfû' attribué au Prophète ﷺ. Une narration similaire (via Qatada, d'après Anas) existe également dans le Musannaf d'Ibn Abi Shayba, ce qui corrobore la pratique d'Anas sans en faire pour autant une parole ou un acte du Prophète ﷺ.",
};

/**
 * Invocation qui clôt une récitation, une prière ou une assise (ʿĀʾisha).
 * Elle vaut après toute lecture : ce n'est pas une formule propre au khatm.
 */
export const afterReadingDua = {
  arabic: "سُبْحَانَكَ وَبِحَمْدِكَ، لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ",
  phonetic: "Subhânaka wabihamdik, lâ ilâha illâ ant, astaghfiruka wa'atûbu ilayk.",
  /** Traduction en brouillon, à relire. */
  translationFr:
    "Gloire et louange à Toi. Il n'y a de divinité que Toi. Je Te demande pardon et je me repens à Toi.",
  context:
    "ʿĀʾisha rapporte que le Prophète ﷺ ne s'asseyait pas, ne récitait pas de Coran et ne priait pas sans terminer par ces mots.",
  reference: "An-Nasāʾī, ʿAmal al-yawm wa-l-layla (308)",
  grade: "Ṣaḥīḥ (al-Albānī, as-Silsila aṣ-Ṣaḥīḥa, 7/495 : chaîne conforme aux critères de Muslim)",
};

export const khatmaCaution =
  "Il n'est pas établi qu'une formule précise d'invocation pour la fin de lecture du Coran ait été enseignée par le Prophète ﷺ dans les sources authentiques retenues ici. La célèbre longue invocation imprimée à la fin de certains Mushaf n'a pas de preuve prophétique et n'est donc pas présentée dans cette application comme une Sunnah.";

export const khatmaInvitation =
  "Vous pouvez, comme le faisait Anas ibn Malik, réunir vos proches et faire une invocation personnelle après avoir terminé la lecture du Coran — sans qu'aucune formule précise ne soit requise ni présentée ici comme prescrite.";

/**
 * Invocations de fin du Coran proposées par an-Nawawī (at-Tibyān fī ādāb
 * ḥamalat al-Qurʾān, chapitre des règles du khatm, p. 160-162 ; texte relevé
 * sur islamweb.net). C'est son choix d'invocations générales, pas une formule
 * transmise du Prophète ﷺ. Traductions en brouillon, à relire.
 */
export const nawawiKhatmDuas = [
  {
    "title": "Pour commencer et terminer : la louange",
    "arabic": "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ، حَمْدًا يُوَافِي نِعَمَهُ وَيُكَافِئُ مَزِيدَهُ.",
    "translationFr": "Louange à Allah, Seigneur des mondes, une louange à la mesure de Ses bienfaits et qui égale Ses dons grandissants."
  },
  {
    "title": "La prière sur le Prophète ﷺ",
    "arabic": "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ فِي الْعَالَمِينَ، إِنَّكَ حَمِيدٌ مَجِيدٌ.",
    "translationFr": "Ô Allah, prie et salue notre maître Muhammad et la famille de Muhammad, comme Tu as prié sur Ibrâhîm et la famille d'Ibrâhîm ; et bénis Muhammad et la famille de Muhammad, comme Tu as béni Ibrâhîm et la famille d'Ibrâhîm, parmi les mondes. Tu es Digne de louange et de gloire."
  },
  {
    "title": "Les cœurs, la piété et l’obéissance",
    "arabic": "اللَّهُمَّ أَصْلِحْ قُلُوبَنَا، وَأَزِلْ عُيُوبَنَا، وَتَوَلَّنَا بِالْحُسْنَى، وَزَيِّنَّا بِالتَّقْوَى، وَاجْمَعْ لَنَا خَيْرَ الْآخِرَةِ وَالْأُولَى، وَارْزُقْنَا طَاعَتَكَ مَا أَبْقَيْتَنَا.",
    "translationFr": "Ô Allah, réforme nos cœurs, fais disparaître nos défauts, prends-nous en charge par le meilleur, pare-nous de la piété, réunis pour nous le bien de la vie dernière et de la première, et accorde-nous de T'obéir tant que Tu nous laisseras en vie."
  },
  {
    "title": "La facilité et la protection",
    "arabic": "اللَّهُمَّ يَسِّرْنَا لِلْيُسْرَى، وَجَنِّبْنَا الْعُسْرَى، وَأَعِذْنَا مِنْ شُرُورِ أَنْفُسِنَا وَسَيِّئَاتِ أَعْمَالِنَا، وَأَعِذْنَا مِنْ عَذَابِ النَّارِ، وَعَذَابِ الْقَبْرِ، وَفِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَفِتْنَةِ الْمَسِيحِ الدَّجَّالِ.",
    "translationFr": "Ô Allah, facilite-nous la voie de l'aisance et écarte de nous la difficulté. Protège-nous du mal de nos âmes et de nos mauvaises actions, et protège-nous du châtiment du Feu, du châtiment de la tombe, de l'épreuve de la vie et de la mort et de l'épreuve du faux Messie."
  },
  {
    "title": "La guidée et la suffisance",
    "arabic": "اللَّهُمَّ إِنَّا نَسْأَلُكَ الْهُدَى وَالتَّقْوَى وَالْعَفَافَ وَالْغِنَى.",
    "translationFr": "Ô Allah, nous Te demandons la guidée, la piété, la chasteté et la suffisance."
  },
  {
    "title": "Ce que nous Te confions",
    "arabic": "اللَّهُمَّ إِنَّا نَسْتَوْدِعُكَ أَدْيَانَنَا وَأَبْدَانَنَا، وَخَوَاتِيمَ أَعْمَالِنَا، وَأَنْفُسَنَا وَأَهْلِينَا وَأَحْبَابَنَا، وَسَائِرَ الْمُسْلِمِينَ، وَجَمِيعَ مَا أَنْعَمْتَ عَلَيْنَا وَعَلَيْهِمْ مِنْ أُمُورِ الْآخِرَةِ وَالدُّنْيَا.",
    "translationFr": "Ô Allah, nous Te confions notre religion et nos corps, l'issue de nos œuvres, nos personnes, nos familles, ceux que nous aimons, tous les musulmans et tout ce que Tu nous as accordé, à nous et à eux, des bienfaits de l'au-delà et d'ici-bas."
  },
  {
    "title": "Le pardon et la réunion dans le Paradis",
    "arabic": "اللَّهُمَّ إِنَّا نَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدِّينِ وَالدُّنْيَا وَالْآخِرَةِ، وَاجْمَعْ بَيْنَنَا وَبَيْنَ أَحْبَابِنَا فِي دَارِ كَرَامَتِكَ بِفَضْلِكَ وَرَحْمَتِكَ.",
    "translationFr": "Ô Allah, nous Te demandons le pardon et la préservation dans la religion, ici-bas et dans l'au-delà. Réunis-nous avec ceux que nous aimons dans la demeure de Ta générosité, par Ta grâce et Ta miséricorde."
  },
  {
    "title": "Pour les dirigeants des musulmans",
    "arabic": "اللَّهُمَّ أَصْلِحْ وُلَاةَ الْمُسْلِمِينَ، وَوَفِّقْهُمْ لِلْعَدْلِ فِي رَعَايَاهُمْ، وَالْإِحْسَانِ إِلَيْهِمْ، وَالشَّفَقَةِ عَلَيْهِمْ، وَالرِّفْقِ بِهِمْ، وَالِاعْتِنَاءِ بِمَصَالِحِهِمْ، وَحَبِّبْهُمْ إِلَى الرَّعِيَّةِ، وَحَبِّبِ الرَّعِيَّةَ إِلَيْهِمْ، وَوَفِّقْهُمْ لِصِرَاطِكَ الْمُسْتَقِيمِ، وَالْعَمَلِ بِوَظَائِفِ دِينِكَ الْقَوِيمِ.",
    "translationFr": "Ô Allah, réforme les dirigeants des musulmans ; accorde-leur d'être justes envers leurs peuples, bienfaisants, compatissants et doux envers eux, soucieux de leurs intérêts. Fais qu'ils soient aimés de leurs peuples et qu'ils les aiment ; guide-les sur Ton droit chemin et vers la pratique des devoirs de Ta religion droite."
  },
  {
    "title": "Pour le gouvernant",
    "arabic": "اللَّهُمَّ الْطُفْ بِعَبْدِكَ سُلْطَانِنَا، وَوَفِّقْهُ لِمَصَالِحِ الدُّنْيَا وَالْآخِرَةِ، وَحَبِّبْهُ إِلَى رَعِيَّتِهِ، وَحَبِّبِ الرَّعِيَّةَ إِلَيْهِ.",
    "translationFr": "Ô Allah, sois bienveillant envers Ton serviteur, notre gouvernant ; accorde-lui de réussir dans les intérêts d'ici-bas et de l'au-delà, fais qu'il soit aimé de son peuple et que son peuple soit aimé de lui."
  },
  {
    "title": "Pour le gouvernant et son pays",
    "arabic": "اللَّهُمَّ ارْحَمْ نَفْسَهُ وَبِلَادَهُ، وَصُنْ أَتْبَاعَهُ وَأَجْنَادَهُ، وَانْصُرْهُ عَلَى أَعْدَاءِ الدِّينِ، وَسَائِرِ الْمُخَالِفِينَ، وَوَفِّقْهُ لِإِزَالَةِ الْمُنْكَرَاتِ، وَإِظْهَارِ الْمَحَاسِنِ وَأَنْوَاعِ الْخَيْرَاتِ، وَزِدِ الْإِسْلَامَ بِسَبَبِهِ ظُهُورًا، وَأَعِزَّهُ وَرَعِيَّتَهُ إِعْزَازًا بَاهِرًا.",
    "translationFr": "Ô Allah, fais-lui miséricorde ainsi qu'à son pays, préserve ceux qui le suivent et ses soldats, donne-lui la victoire sur les ennemis de la religion et les autres opposants, accorde-lui de faire disparaître le blâmable et de répandre le beau et toutes les formes de bien, fais que l'Islam gagne par lui en éclat, et honore-le avec son peuple d'un honneur éclatant."
  },
  {
    "title": "Pour tous les musulmans",
    "arabic": "اللَّهُمَّ أَصْلِحْ أَحْوَالَ الْمُسْلِمِينَ، وَأَرْخِصْ أَسْعَارَهُمْ، وَآمِنْهُمْ فِي أَوْطَانِهِمْ، وَاقْضِ دُيُونَهُمْ، وَعَافِ مَرْضَاهُمْ، وَانْصُرْ جُيُوشَهُمْ، وَسَلِّمْ غُيَّابَهُمْ، وَفَكَّ أَسْرَاهُمْ، وَاشْفِ صُدُورَهُمْ، وَأَذْهِبْ غَيْظَ قُلُوبِهِمْ، وَأَلِّفْ بَيْنَهُمْ، وَاجْعَلْ فِي قُلُوبِهِمُ الْإِيمَانَ وَالْحِكْمَةَ، وَثَبِّتْهُمْ عَلَى مِلَّةِ رَسُولِكَ - صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ - وَأَوْزِعْهُمْ أَنْ يُوفُوا بِعَهْدِكَ الَّذِي عَاهَدْتَهُمْ عَلَيْهِ، وَانْصُرْهُمْ عَلَى عَدُوِّكَ وَعَدُوِّهِمْ، إِلَهَ الْحَقِّ، وَاجْعَلْنَا مِنْهُمْ.",
    "translationFr": "Ô Allah, améliore la situation des musulmans, abaisse leurs prix, donne-leur la sécurité dans leurs pays, acquitte leurs dettes, guéris leurs malades, donne la victoire à leurs armées, ramène sains et saufs leurs absents, libère leurs prisonniers, apaise leurs poitrines, fais partir la colère de leurs cœurs et unis-les. Mets dans leurs cœurs la foi et la sagesse, affermis-les sur la voie de Ton messager ﷺ, inspire-leur de tenir l'engagement pris envers Toi et donne-leur la victoire sur Ton ennemi et leur ennemi, ô Dieu de vérité, et mets-nous parmi eux."
  },
  {
    "title": "Qu’ils ordonnent le bien",
    "arabic": "اللَّهُمَّ اجْعَلْهُمْ آمِرِينَ بِالْمَعْرُوفِ فَاعِلِينَ بِهِ، نَاهِينَ عَنِ الْمُنْكَرِ مُجْتَنِبِينَ لَهُ، مُحَافِظِينَ عَلَى حُدُودِكَ، قَائِمِينَ عَلَى طَاعَتِكَ، مُتَنَاصِفِينَ مُتَنَاصِحِينَ.",
    "translationFr": "Ô Allah, fais qu'ils ordonnent le bien et l'accomplissent, qu'ils interdisent le mal et s'en écartent, qu'ils respectent Tes limites, demeurent dans Ton obéissance, soient équitables entre eux et de bon conseil les uns pour les autres."
  },
  {
    "title": "Leurs paroles et leurs actes",
    "arabic": "اللَّهُمَّ صُنْهُمْ فِي أَقْوَالِهِمْ وَأَفْعَالِهِمْ، وَبَارِكْ لَهُمْ فِي جَمِيعِ أَحْوَالِهِمْ.",
    "translationFr": "Ô Allah, préserve-les dans leurs paroles et leurs actes, et bénis-les dans toutes leurs situations."
  }
];
