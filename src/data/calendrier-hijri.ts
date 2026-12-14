/**
 * Dates importantes du calendrier hijri, avec un hadith sourcé pour chacune.
 *
 * Règle du projet : sources authentiques uniquement (Al-Bukhārī, Muslim ;
 * autres recueils avec leur degré). Les numéros Muslim suivent la numérotation
 * de Muḥammad Fuʾād ʿAbd al-Bāqī. Les traductions reprises du corpus de
 * l'application (Hadith API) sont citées telles quelles, parfois en extrait ;
 * celles faites ici sont marquées « brouillon » et sont à relire.
 */

/** Fond de la case : fête, Hajj ou période bénie (10 jours / 10 nuits). */
export type CalBackground = "fete" | "hajj" | "dix";
/** Point sous la date. */
export type CalDot = "jeune" | "blancs" | "interdit" | "evenement";
/** Étiquettes affichées sur la fiche du jour. */
export type CalTag = CalBackground | CalDot;

export interface CalHadith {
  ar: string;
  fr: string;
  source: string;
  /** "draft" : traduction faite dans l'application, à relire. */
  translationStatus?: "draft";
}

export interface CalEvent {
  id: string;
  title: string;
  ar: string;
  /** Courte précision factuelle (date, durée), sans commentaire religieux. */
  desc?: string;
  background?: CalBackground;
  dot?: CalDot;
  tags: CalTag[];
  hadiths: CalHadith[];
}

/* ---- Hadiths ---------------------------------------------------------- */

const H_RAMADAN: CalHadith = {
  ar: "مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ",
  fr: "Celui qui jeûne pendant le mois de Ramadan avec une foi sincère et dans l’espoir d’obtenir la récompense d’Allah, alors tous ses péchés passés seront pardonnés.",
  source: "Al-Bukhārī 38 · rapporté par Abū Hurayra",
};

const H_DIX_NUITS: CalHadith = {
  ar: "كَانَ النَّبِيُّ ﷺ إِذَا دَخَلَ الْعَشْرُ شَدَّ مِئْزَرَهُ، وَأَحْيَا لَيْلَهُ، وَأَيْقَظَ أَهْلَهُ",
  fr: "Dès le début des dix derniers jours de Ramadan, le Prophète (ﷺ) serrait sa ceinture (c’est-à-dire qu’il se consacrait davantage à l’adoration), priait toute la nuit et réveillait sa famille pour la prière.",
  source: "Al-Bukhārī 2024 · rapporté par ʿĀʾicha",
};

const H_QADR: CalHadith = {
  ar: "تَحَرَّوْا لَيْلَةَ الْقَدْرِ فِي الْوِتْرِ مِنَ الْعَشْرِ الْأَوَاخِرِ مِنْ رَمَضَانَ",
  fr: "Cherchez la nuit du Qadr dans les nuits impaires des dix derniers jours de Ramadan.",
  source: "Al-Bukhārī 2017 · rapporté par ʿĀʾicha",
};

const H_FITR: CalHadith = {
  ar: "كَانَ رَسُولُ اللَّهِ ﷺ لَا يَغْدُو يَوْمَ الْفِطْرِ حَتَّى يَأْكُلَ تَمَرَاتٍ",
  fr: "Le Messager d’Allah (ﷺ) ne sortait jamais pour la prière du jour de l’ʿĪd al-Fitr sans avoir mangé quelques dattes.",
  source: "Al-Bukhārī 953 · rapporté par Anas ibn Mālik",
};

const H_DIX_JOURS: CalHadith = {
  ar: "مَا مِنْ أَيَّامٍ الْعَمَلُ الصَّالِحُ فِيهِنَّ أَحَبُّ إِلَى اللَّهِ مِنْ هَذِهِ الْأَيَّامِ الْعَشْرِ",
  fr: "Il n’y a pas de jours durant lesquels les bonnes œuvres sont plus aimées d’Allah que ces dix jours.",
  source: "At-Tirmidhī 757 (ḥasan ṣaḥīḥ) · sens proche : Al-Bukhārī 969 · rapporté par Ibn ʿAbbās",
  translationStatus: "draft",
};

const H_TARWIYA: CalHadith = {
  ar: "فَلَمَّا كَانَ يَوْمُ التَّرْوِيَةِ تَوَجَّهُوا إِلَى مِنًى فَأَهَلُّوا بِالْحَجِّ",
  fr: "Lorsque vint le jour de Tarwiya, ils se dirigèrent vers Minā et entrèrent en état de sacralisation pour le Hajj.",
  source: "Muslim 1218 · récit de Jābir ibn ʿAbdillāh (extrait)",
  translationStatus: "draft",
};

const H_ARAFA: CalHadith = {
  ar: "صِيَامُ يَوْمِ عَرَفَةَ أَحْتَسِبُ عَلَى اللَّهِ أَنْ يُكَفِّرَ السَّنَةَ الَّتِي قَبْلَهُ وَالسَّنَةَ الَّتِي بَعْدَهُ",
  fr: "Le jeûne du jour de ʿArafa, j’espère d’Allah qu’il expie l’année qui le précède et l’année qui le suit.",
  source: "Muslim 1162 · rapporté par Abū Qatāda (extrait)",
  translationStatus: "draft",
};

const H_ADHA: CalHadith = {
  ar: "إِنَّ أَوَّلَ مَا نَبْدَأُ مِنْ يَوْمِنَا هَذَا أَنْ نُصَلِّيَ، ثُمَّ نَرْجِعَ فَنَنْحَرَ، فَمَنْ فَعَلَ فَقَدْ أَصَابَ سُنَّتَنَا",
  fr: "La première chose à faire aujourd’hui (le premier jour de l’ʿĪd al-Adha), c’est de prier ; puis, en rentrant de la prière, nous sacrifions nos animaux (au nom d’Allah). Celui qui fait cela suit notre tradition.",
  source: "Al-Bukhārī 951 · Muslim 1961 · rapporté par Al-Barāʾ ibn ʿĀzib",
};

const H_TACHRIQ: CalHadith = {
  ar: "أَيَّامُ التَّشْرِيقِ أَيَّامُ أَكْلٍ وَشُرْبٍ",
  fr: "Les jours de Tashriq sont des jours de nourriture et de boisson.",
  source: "Muslim 1141 · rapporté par Nubaysha al-Hudhalī",
};

const H_MUHARRAM: CalHadith = {
  ar: "أَفْضَلُ الصِّيَامِ بَعْدَ رَمَضَانَ شَهْرُ اللَّهِ الْمُحَرَّمُ",
  fr: "Le meilleur jeûne après Ramadan est celui du mois d’Allah, al-Mouharram.",
  source: "Muslim 1163 · rapporté par Abū Hurayra (extrait)",
};

const H_TASUA: CalHadith = {
  ar: "لَئِنْ بَقِيتُ إِلَى قَابِلٍ لَأَصُومَنَّ التَّاسِعَ",
  fr: "Si je vis jusqu’à l’année prochaine, je jeûnerai sûrement le neuvième jour.",
  source: "Muslim 1134 · rapporté par Ibn ʿAbbās",
};

const H_ACHOURA: CalHadith = {
  ar: "وَصِيَامُ يَوْمِ عَاشُورَاءَ أَحْتَسِبُ عَلَى اللَّهِ أَنْ يُكَفِّرَ السَّنَةَ الَّتِي قَبْلَهُ",
  fr: "Et le jeûne du jour de ʿĀchoūrāʾ, j’espère d’Allah qu’il expie l’année qui le précède.",
  source: "Muslim 1162 · rapporté par Abū Qatāda (extrait)",
  translationStatus: "draft",
};

const H_BLANCS_DATES: CalHadith = {
  ar: "يَا أَبَا ذَرٍّ، إِذَا صُمْتَ مِنَ الشَّهْرِ ثَلَاثَةَ أَيَّامٍ فَصُمْ ثَلَاثَ عَشْرَةَ، وَأَرْبَعَ عَشْرَةَ، وَخَمْسَ عَشْرَةَ",
  fr: "Ô Abū Dharr ! Si tu jeûnes trois jours dans le mois, jeûne le treizième, le quatorzième et le quinzième.",
  source: "At-Tirmidhī 761 (ḥasan) · rapporté par Abū Dharr",
  translationStatus: "draft",
};

const H_BLANCS_MERITE: CalHadith = {
  ar: "وَصُمْ مِنَ الشَّهْرِ ثَلَاثَةَ أَيَّامٍ، فَإِنَّ الْحَسَنَةَ بِعَشْرِ أَمْثَالِهَا، وَذَلِكَ مِثْلُ صِيَامِ الدَّهْرِ",
  fr: "Jeûne trois jours par mois, car la récompense des bonnes actions est multipliée par dix et cela équivaut à une année de jeûne.",
  source: "Al-Bukhārī 1976 · rapporté par ʿAbdullāh ibn ʿAmr (extrait)",
};

/* ---- Événements -------------------------------------------------------- */

const DIX_DHUL_HIJJA: CalEvent = {
  id: "dix-dhul-hijja",
  title: "10 premiers jours de Dhou al-hijja",
  ar: "عشر ذي الحجة",
  desc: "Du 1er au 10 Dhou al-hijja.",
  background: "dix",
  tags: ["dix"],
  hadiths: [H_DIX_JOURS],
};

const TACHRIQ: CalEvent = {
  id: "tachriq",
  title: "Jours de Tachrīq",
  ar: "أيام التشريق",
  desc: "11, 12 et 13 Dhou al-hijja.",
  background: "hajj",
  dot: "interdit",
  tags: ["hajj", "interdit"],
  hadiths: [H_TACHRIQ],
};

const DIX_MUHARRAM: CalEvent = {
  id: "dix-muharram",
  title: "10 premiers jours de Mouharram",
  ar: "عشر المحرم",
  desc: "Du 1er au 10 Mouharram.",
  background: "dix",
  tags: ["dix"],
  hadiths: [H_MUHARRAM],
};

const DIX_NUITS: CalEvent = {
  id: "dix-nuits",
  title: "Les 10 dernières nuits du Ramadan",
  ar: "العشر الأواخر",
  desc: "Du 21 à la fin du Ramadan. Chaque nuit commence au coucher du soleil, la veille.",
  background: "dix",
  tags: ["dix"],
  hadiths: [H_DIX_NUITS, H_QADR],
};

const BLANCS: CalEvent = {
  id: "jours-blancs",
  title: "Jours blancs",
  ar: "الأيام البيض",
  desc: "13, 14 et 15 du mois hijri.",
  dot: "blancs",
  tags: ["blancs"],
  hadiths: [H_BLANCS_DATES, H_BLANCS_MERITE],
};

/**
 * Événement(s) d'un jour hijri. Le premier de la liste donne le titre de la
 * fiche ; tous sont affichés.
 */
export function hijriEvents(month: number, day: number): CalEvent[] {
  const list: CalEvent[] = [];
  // Mouharram
  if (month === 1 && day === 1)
    list.push({
      id: "nouvel-an",
      title: "Nouvel an hégirien",
      ar: "رأس السنة الهجرية",
      desc: "1er Mouharram.",
      background: "dix",
      dot: "evenement",
      tags: ["evenement", "dix"],
      hadiths: [H_MUHARRAM],
    });
  if (month === 1 && day === 9)
    list.push({
      id: "tasua",
      title: "Tāsūʿāʾ",
      ar: "تاسوعاء",
      desc: "9 Mouharram, la veille de ʿĀchoūrāʾ.",
      background: "dix",
      dot: "jeune",
      tags: ["jeune", "dix"],
      hadiths: [H_TASUA],
    });
  if (month === 1 && day === 10)
    list.push({
      id: "achoura",
      title: "ʿĀchoūrāʾ",
      ar: "عاشوراء",
      desc: "10 Mouharram.",
      background: "dix",
      dot: "jeune",
      tags: ["jeune", "dix"],
      hadiths: [H_ACHOURA, H_TASUA],
    });
  if (month === 1 && day >= 2 && day <= 8) list.push(DIX_MUHARRAM);

  // Ramadan
  if (month === 9 && day === 1)
    list.push({
      id: "debut-ramadan",
      title: "Début du Ramadan",
      ar: "بداية رمضان",
      desc: "1er Ramadan.",
      dot: "evenement",
      tags: ["evenement"],
      hadiths: [H_RAMADAN],
    });
  if (month === 9 && day >= 21) list.push(DIX_NUITS);

  // Chawwāl
  if (month === 10 && day === 1)
    list.push({
      id: "aid-al-fitr",
      title: "ʿĪd al-Fitr",
      ar: "عيد الفطر",
      desc: "1er Chawwāl : fin du Ramadan.",
      background: "fete",
      tags: ["fete"],
      hadiths: [H_FITR],
    });

  // Dhou al-hijja
  if (month === 12) {
    if (day === 1)
      list.push({
        ...DIX_DHUL_HIJJA,
        id: "1-dhul-hijja",
        title: "1er Dhou al-hijja",
        dot: "evenement",
        tags: ["evenement", "dix"],
      });
    else if (day >= 2 && day <= 7) list.push(DIX_DHUL_HIJJA);
    if (day === 8)
      list.push({
        id: "tarwiya",
        title: "Yawm at-Tarwiya",
        ar: "يوم التروية",
        desc: "8 Dhou al-hijja : début des rites du Hajj.",
        background: "hajj",
        tags: ["hajj", "dix"],
        hadiths: [H_TARWIYA, H_DIX_JOURS],
      });
    if (day === 9)
      list.push({
        id: "arafa",
        title: "Jour de ʿArafa",
        ar: "يوم عرفة",
        desc: "9 Dhou al-hijja : les pèlerins se tiennent à ʿArafa (al-wuqūf).",
        background: "hajj",
        dot: "jeune",
        tags: ["hajj", "jeune", "dix"],
        hadiths: [H_ARAFA, H_DIX_JOURS],
      });
    if (day === 10)
      list.push({
        id: "aid-al-adha",
        title: "ʿĪd al-Adha",
        ar: "عيد الأضحى",
        desc: "10 Dhou al-hijja : jour du sacrifice (Yawm an-Naḥr).",
        background: "fete",
        tags: ["fete", "dix"],
        hadiths: [H_ADHA, H_DIX_JOURS],
      });
    if (day >= 11 && day <= 13) list.push(TACHRIQ);
  }

  // Jours blancs : pas en Ramadan (déjà jeûné), ni le 13 Dhou al-hijja (Tachrīq).
  if (day >= 13 && day <= 15 && month !== 9 && !(month === 12 && day === 13)) list.push(BLANCS);

  return list;
}

/** Libellés et couleurs des étiquettes (fond clair / sombre). */
export const CAL_TAG_LABELS: Record<CalTag, string> = {
  fete: "Fête",
  hajj: "Hajj",
  dix: "Période bénie",
  jeune: "Jeûne recommandé",
  blancs: "Jours blancs",
  interdit: "Pas de jeûne",
  evenement: "Événement",
};
