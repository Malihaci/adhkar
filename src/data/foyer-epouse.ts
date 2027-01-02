/**
 * Chapitre « L'épouse » (Foyer & comportement). Contenu hors ligne.
 * Traductions françaises : BROUILLON à relire. Textes arabes des hadiths copiés
 * tels quels des recueils numérisés (fawazahmed0/hadith-api).
 * Généré une première fois par script ; se modifie ensuite à la main.
 */
export type LivreId = "SZ" | "TK" | "HJ" | "MM" | "ME" | "SH" | "GH" | "TM" | "NS";

export const LIVRES: Record<LivreId, { fr: string; court: string; titre: string; auteur: string; liens?: { label: string; href: string }[] }> = {
  SZ: {
    fr: "Les qualités de l'épouse vertueuse", court: "al-Badr", titre: "Ṣifāt az-zawja aṣ-ṣāliḥa (من صفات الزوجة الصالحة)",
    auteur: "cheikh ʿAbd ar-Razzāq al-Badr",
    liens: [{ label: "Voir sur le site du cheikh", href: "https://www.al-badr.net/ebook/124" }],
  },
  TK: { fr: "L'honneur que l'islam accorde à la femme", court: "al-Badr", titre: "Takrīm al-Islām li-l-marʾa (تكريم الإسلام للمرأة), 1430/2009", auteur: "cheikh ʿAbd ar-Razzāq al-Badr" },
  HJ: { fr: "Le ḥijāb dans la charia et la nature", court: "aṭ-Ṭarīfī", titre: "Al-Ḥijāb fī ash-sharʿ wa-l-fiṭra (الحجاب في الشرع والفطرة), Dār al-Minhāj, 1436/2015", auteur: "ʿAbd al-ʿAzīz aṭ-Ṭarīfī" },
  MM: { fr: "J'aime mon mari", court: "J'aime mon mari", titre: "J'aime mon mari. 57 procédés, trad. Mohammed Karimi, éd. Almadina, 3ᵉ éd. 2008", auteur: "ʿĀdil Fatḥī ʿAbd-Allāh", liens: [{ label: "Lire le PDF", href: "https://islamicbulletin.org/fr/ebooks/women/mon_mari.pdf" }] },
  ME: { fr: "J'aime mon épouse", court: "J'aime mon épouse", titre: "J'aime mon épouse. 51 procédés, éd. Almadina", auteur: "ʿĀdil Fatḥī ʿAbd-Allāh", liens: [{ label: "Lire le PDF", href: "https://islamicbulletin.org/fr/ebooks/women/mon_epouse.pdf" }] },
  SH: { fr: "L'éducation des enfants (sermons)", court: "ash-Shaʿʿāl", titre: "Tarbiyat al-abnāʾ (تربية الأبناء), série de sermons, Damas, 2016", auteur: "cheikh Muḥammad Khayr ash-Shaʿʿāl", liens: [{ label: "Chaîne YouTube du cheikh", href: "https://www.youtube.com/DrShaalTube" }, { label: "La série complète sur son site", href: "https://drshaal.com/series/283/%D8%AA%D8%B1%D8%A8%D9%8A%D8%A9_%D8%A7%D9%84%D8%A3%D8%A8%D9%86%D8%A7%D8%A1_-_2016" }] },
  TM: { fr: "Le présent sur les règles du nouveau-né", court: "Ibn al-Qayyim", titre: "Tuḥfat al-mawdūd bi-aḥkām al-mawlūd (تحفة المودود)", auteur: "Ibn Qayyim al-Jawziyya (m. 751 H)", liens: [{ label: "Lire le livre (al-Maktaba ash-Shāmila)", href: "https://shamela.ws/book/6266" }] },
  NS: { fr: "La méthode prophétique d'éducation de l'enfant", court: "Suwayd", titre: "Manhaj at-tarbiya an-nabawiyya li-ṭ-ṭifl (منهج التربية النبوية للطفل), Dār Ibn Kathīr", auteur: "Muḥammad Nūr Suwayd" },
  GH: { fr: "Éduquer par la vie des Compagnons", court: "al-Ghānim", titre: "Tarbiyat aṭfāl al-muslimīn bi-sīrat aṣḥāb sayyid al-anbiyāʾ", auteur: "Yazan al-Ghānim" },
};

/** Explication d'un verset ou d'un hadith, avec sa source. */
export interface Explication {
  qui: string;
  ar?: string;
  fr: string;
  ref: string;
  grade?: string;
  href?: string;
}

export type Preuve =
  | { type: "hadith"; ar?: string; fr: string; ref: string; grade?: string; explications?: Explication[] }
  | { type: "coran"; key: string; fr: string; ar?: string; explications?: Explication[] };

export interface Point {
  t: string;
  page?: string;
  /** Explication simple du point. */
  detail: string;
  /** Texte arabe exact (hadith en entier, ou parole d'un savant). */
  ar?: string;
  /** Traduction du texte arabe. */
  trad?: string;
  /** Texte sur lequel le point s'appuie. */
  ref?: string;
  /** Page officielle où lire la référence (fatwa, livre d'un savant). */
  href?: string;
}

export interface Fiche {
  id: string;
  titre: string;
  pourquoi?: string;
  /** Chapitre du livre d'où vient la fiche (titre traduit). */
  chapitre: string;
  /** Précisions sur la provenance, affichées dans la fenêtre ⓘ. */
  provenance?: string[];
  resume?: string[];
  sections?: { titre: string; points: Point[] }[];
  /** Liens officiels vers chaque sermon de l'âge (page du cheikh, vidéo, PDF). */
  sermons?: { titre: string; page: string; video?: string; pdf?: string }[];
  paroles?: { texte: string; page: string }[];
  preuves: Preuve[];
  /** Conditions du vêtement, une par une. */
  conditions?: Point[];
  /** Points tirés d'un autre livre, ajoutés à la fiche. */
  complements?: { titre: string; points: Point[] }[];
  faire?: Point[];
  eviter?: Point[];
  /** Paroles de savants sur le thème, avec leur page officielle. */
  savants?: Point[];
  action?: string;
  divergence?: string;
  notes?: string[];
  sources: { livre: LivreId; pages: string }[];
}

export const FICHES_EPOUSE: Fiche[] = [
  {
    "id": "droits",
    "titre": "Ce que l'islam lui garantit",
    "pourquoi": "Les devoirs viennent avec des droits et un honneur.",
    "preuves": [
      {
        "type": "coran",
        "key": "4:1",
        "fr": "Elle et l'homme viennent d'une même âme.",
        "ar": " يَـٰٓأَيُّهَا ٱلنَّاسُ ٱتَّقُوا۟ رَبَّكُمُ ٱلَّذِى خَلَقَكُم مِّن نَّفْسٍ وَٰحِدَةٍ وَخَلَقَ مِنْهَا زَوْجَهَا وَبَثَّ مِنْهُمَا رِجَالًا كَثِيرًا وَنِسَآءً ۚ وَٱتَّقُوا۟ ٱللَّهَ ٱلَّذِى تَسَآءَلُونَ بِهِۦ وَٱلْأَرْحَامَ ۚ إِنَّ ٱللَّهَ كَانَ عَلَيْكُمْ رَقِيبًا",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "افتتح تعالى هذه السورة بالأمر بتقواه، والحث على عبادته، والأمر بصلة الأرحام",
            "fr": "Allah ouvre cette sourate par l'ordre de Le craindre, l'incitation à L'adorer et l'ordre de maintenir les liens de parenté.",
            "ref": "Tafsīr as-Saʿdī, Coran 4:1",
            "href": "https://quran.com/4:1/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "coran",
        "key": "30:21",
        "fr": "Entre les époux, affection et miséricorde.",
        "ar": "وَمِنْ ءَايَـٰتِهِۦٓ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَٰجًا لِّتَسْكُنُوٓا۟ إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِى ذَٰلِكَ لَـَٔايَـٰتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً } بما رتب على الزواج من الأسباب الجالبة للمودة والرحمة.",
            "fr": "« Il a mis entre vous affection et miséricorde » : par les causes d'affection et de miséricorde qu'Il a attachées au mariage.",
            "ref": "Tafsīr as-Saʿdī, Coran 30:21",
            "href": "https://quran.com/30:21/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "سُئِلَ رَسُولُ اللَّهِ صلى الله عليه وسلم عَنِ الرَّجُلِ يَجِدُ الْبَلَلَ وَلاَ يَذْكُرُ احْتِلاَمًا قَالَ يَغْتَسِلُ. وَعَنِ الرَّجُلِ يَرَى أَنَّهُ قَدِ احْتَلَمَ وَلاَ يَجِدُ الْبَلَلَ قَالَ لاَ غُسْلَ عَلَيْهِ. فَقَالَتْ أُمُّ سُلَيْمٍ الْمَرْأَةُ تَرَى ذَلِكَ أَعَلَيْهَا غُسْلٌ قَالَ نَعَمْ إِنَّمَا النِّسَاءُ شَقَائِقُ الرِّجَالِ",
        "fr": "ʿĀʾisha : on interrogea le Messager d'Allah ﷺ sur l'homme qui trouve une humidité sans se souvenir d'un rêve ; il dit : « Il se lave. » Et sur l'homme qui pense avoir rêvé mais ne trouve pas d'humidité ; il dit : « Il n'a pas à se laver. » Umm Sulaym demanda : « La femme qui voit cela doit-elle se laver ? » Il dit : « Oui. Les femmes sont les sœurs des hommes.",
        "ref": "Abū Dāwūd 236",
        "grade": "ḥasan (al-Albānī)"
      },
      {
        "type": "coran",
        "key": "33:35",
        "fr": "La même récompense pour les mêmes œuvres.",
        "ar": "إِنَّ ٱلْمُسْلِمِينَ وَٱلْمُسْلِمَـٰتِ وَٱلْمُؤْمِنِينَ وَٱلْمُؤْمِنَـٰتِ وَٱلْقَـٰنِتِينَ وَٱلْقَـٰنِتَـٰتِ وَٱلصَّـٰدِقِينَ وَٱلصَّـٰدِقَـٰتِ وَٱلصَّـٰبِرِينَ وَٱلصَّـٰبِرَٰتِ وَٱلْخَـٰشِعِينَ وَٱلْخَـٰشِعَـٰتِ وَٱلْمُتَصَدِّقِينَ وَٱلْمُتَصَدِّقَـٰتِ وَٱلصَّـٰٓئِمِينَ وَٱلصَّـٰٓئِمَـٰتِ وَٱلْحَـٰفِظِينَ فُرُوجَهُمْ وَٱلْحَـٰفِظَـٰتِ وَٱلذَّٰكِرِينَ ٱللَّهَ كَثِيرًا وَٱلذَّٰكِرَٰتِ أَعَدَّ ٱللَّهُ لَهُم مَّغْفِرَةً وَأَجْرًا عَظِيمًا",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "وهذا في الشرائع الظاهرة، إذا كانوا قائمين بها.",
            "fr": "(« Musulmans et musulmanes ») : il s'agit des prescriptions apparentes, quand ils les observent.",
            "ref": "Tafsīr as-Saʿdī, Coran 33:35",
            "href": "https://quran.com/33:35/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "coran",
        "key": "4:4",
        "fr": "Sa dot est à elle ; on ne la reprend pas, sauf si elle y renonce de bon cœur.",
        "ar": "وَءَاتُوا۟ ٱلنِّسَآءَ صَدُقَـٰتِهِنَّ نِحْلَةً ۚ فَإِن طِبْنَ لَكُمْ عَن شَىْءٍ مِّنْهُ نَفْسًا فَكُلُوهُ هَنِيٓـًٔا مَّرِيٓـًٔا",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "وفيه: أن المهر يدفع إلى المرأة إذا كانت مكلفة، وأنـها تملكه بالعقد",
            "fr": "On tire du verset que la dot est remise à la femme, si elle est responsable, et qu'elle en devient propriétaire par le contrat.",
            "ref": "Tafsīr as-Saʿdī, Coran 4:4",
            "href": "https://quran.com/4:4/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "coran",
        "key": "4:7",
        "fr": "Elle a sa part d'héritage.",
        "ar": "لِّلرِّجَالِ نَصِيبٌ مِّمَّا تَرَكَ ٱلْوَٰلِدَانِ وَٱلْأَقْرَبُونَ وَلِلنِّسَآءِ نَصِيبٌ مِّمَّا تَرَكَ ٱلْوَٰلِدَانِ وَٱلْأَقْرَبُونَ مِمَّا قَلَّ مِنْهُ أَوْ كَثُرَ ۚ نَصِيبًا مَّفْرُوضًا",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "{ لِلرِّجَالِ نَصِيبٌ } : أي: قسط وحصة",
            "fr": "« Aux hommes revient une part » (puis le verset dit de même pour les femmes) : un lot et une portion.",
            "ref": "Tafsīr as-Saʿdī, Coran 4:7",
            "href": "https://quran.com/4:7/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "coran",
        "key": "4:19",
        "fr": "Interdit de la contraindre ou de la retenir pour lui nuire ; « vivez avec elles convenablement ».",
        "ar": "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا يَحِلُّ لَكُمْ أَن تَرِثُوا۟ ٱلنِّسَآءَ كَرْهًا ۖ وَلَا تَعْضُلُوهُنَّ لِتَذْهَبُوا۟ بِبَعْضِ مَآ ءَاتَيْتُمُوهُنَّ إِلَّآ أَن يَأْتِينَ بِفَـٰحِشَةٍ مُّبَيِّنَةٍ ۚ وَعَاشِرُوهُنَّ بِٱلْمَعْرُوفِ ۚ فَإِن كَرِهْتُمُوهُنَّ فَعَسَىٰٓ أَن تَكْرَهُوا۟ شَيْـًٔا وَيَجْعَلَ ٱللَّهُ فِيهِ خَيْرًا كَثِيرًا",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "{ وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ } وهذا يشمل المعاشرة القولية والفعلية، فعلى الزوج أن يعاشر زوجته بالمعروف، من الصحبة الجميلة، وكف الأذى وبذل الإحسان، وحسن المعاملة",
            "fr": "« Comportez-vous convenablement avec elles » : en paroles et en actes. Le mari doit à sa femme une belle compagnie, ne pas lui nuire, lui faire du bien et bien la traiter.",
            "ref": "Tafsīr as-Saʿdī, Coran 4:19",
            "href": "https://quran.com/4:19/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "مَنْ عَالَ جَارِيَتَيْنِ حَتَّى تَبْلُغَا جَاءَ يَوْمَ الْقِيَامَةِ أَنَا وَهُوَ. وَضَمَّ أَصَابِعَهُ",
        "fr": "Celui qui prend en charge deux filles jusqu'à leur maturité, lui et moi viendrons ainsi au Jour de la résurrection. » Et il serra ses doigts.",
        "ref": "Muslim 2631"
      },
      {
        "type": "hadith",
        "ar": "جَاءَ رَجُلٌ إِلَى رَسُولِ اللَّهِ صلى الله عليه وسلم فَقَالَ يَا رَسُولَ اللَّهِ مَنْ أَحَقُّ بِحُسْنِ صَحَابَتِي قَالَ أُمُّكَ. قَالَ ثُمَّ مَنْ قَالَ أُمُّكَ. قَالَ ثُمَّ مَنْ قَالَ أُمُّكَ. قَالَ ثُمَّ مَنْ قَالَ ثُمَّ أَبُوكَ",
        "fr": "Un homme vint voir le Messager d'Allah ﷺ et dit : « Ô Messager d'Allah, qui a le plus droit à ma bonne compagnie ? » Il dit : « Ta mère. » — « Puis qui ? » — « Ta mère. » — « Puis qui ? » — « Ta mère. » — « Puis qui ? » — « Puis ton père.",
        "ref": "al-Bukhārī 5971"
      }
    ],
    "sources": [
      {
        "livre": "TK",
        "pages": "p. 12, 26-30, 36, 38, 40-42"
      }
    ],
    "faire": [
      {
        "t": "Connaître son droit à un bon traitement",
        "detail": "Son mari doit vivre avec elle convenablement, bien la traiter pour la nourriture, la boisson et le vêtement, être doux, l'honorer et patienter avec elle.",
        "ref": "Coran 4:19",
        "page": "p. 40"
      },
      {
        "t": "Apprendre sa religion",
        "detail": "Parmi ses droits : que son mari lui enseigne sa religion.",
        "page": "p. 40"
      },
      {
        "t": "Garder sa dot",
        "detail": "Le mari doit la lui donner ; il n'en profite que si elle la lui abandonne de bon cœur.",
        "ref": "Coran 4:4",
        "page": "p. 28"
      },
      {
        "t": "Recevoir sa part d'héritage",
        "detail": "Les femmes ont une part de ce que laissent les parents et les proches, peu ou beaucoup.",
        "ref": "Coran 4:7",
        "page": "p. 28-29"
      },
      {
        "t": "Élever ses filles avec bonté",
        "detail": "Les éduquer, les instruire et ne pas leur préférer les garçons.",
        "ref": "Muslim 2631",
        "page": "p. 34-36"
      },
      {
        "t": "Être honorée comme mère, sœur, tante",
        "detail": "Bonté envers la mère, et liens de parenté maintenus avec les sœurs et les tantes.",
        "ref": "al-Bukhārī 5971",
        "page": "p. 37-43"
      }
    ],
    "eviter": [
      {
        "t": "La haïr pour un défaut",
        "detail": "« Qu'un croyant ne déteste pas une croyante : si un trait lui déplaît, un autre lui plaira. »",
        "ref": "Muslim 1469",
        "page": "p. 42"
      },
      {
        "t": "La retenir pour lui nuire ou lui reprendre ses biens",
        "detail": "Le Coran interdit de la contraindre et de l'accabler pour récupérer ce qu'on lui a donné.",
        "ref": "Coran 4:19",
        "page": "p. 29"
      },
      {
        "t": "Se désoler d'avoir une fille",
        "detail": "Le Coran blâme ceux que l'annonce d'une fille assombrit.",
        "ref": "Coran 16:58-59",
        "page": "p. 34"
      }
    ],
    "chapitre": "La place et l'honneur de la femme",
    "savants": [
      {
        "t": "As-Saʿdī : des droits des deux côtés",
        "detail": "Son commentaire du verset 2:228.",
        "ref": "Tafsīr as-Saʿdī",
        "ar": "وللنساء على بعولتهن من الحقوق واللوازم مثل الذي عليهن لأزواجهن من الحقوق اللازمة والمستحبة",
        "href": "https://quran.com/2:228/tafsirs/ar-tafseer-al-saddi",
        "trad": "Les femmes ont sur leurs maris des droits et des dus semblables à ceux que leurs maris ont sur elles, obligatoires ou recommandés."
      }
    ]
  },
  {
    "id": "lien-avec-allah",
    "titre": "Son lien avec Allah",
    "paroles": [
      {
        "texte": "La droiture ne s'obtient que par deux choses. La première : la réussite accordée par Allah, Sa guidée, Son aide et Sa facilitation (…). La seconde : l'effort de la personne, qui déploie son énergie pour atteindre la droiture, la recherche et en prend les moyens.",
        "page": "6-7"
      },
      {
        "texte": "La femme vertueuse est celle qui réunit deux qualités : la première concerne son lien avec son Seigneur, la seconde son lien avec son mari.",
        "page": "9"
      },
      {
        "texte": "Le fondement de la droiture chez la femme est sa droiture avec son Seigneur, par une bonne obéissance, le fait de se rapprocher de Lui et la persévérance dans Son adoration.",
        "page": "11"
      }
    ],
    "preuves": [
      {
        "type": "coran",
        "key": "4:34",
        "fr": "Les femmes vertueuses sont obéissantes à Allah.",
        "ar": "ٱلرِّجَالُ قَوَّٰمُونَ عَلَى ٱلنِّسَآءِ بِمَا فَضَّلَ ٱللَّهُ بَعْضَهُمْ عَلَىٰ بَعْضٍ وَبِمَآ أَنفَقُوا۟ مِنْ أَمْوَٰلِهِمْ ۚ فَٱلصَّـٰلِحَـٰتُ قَـٰنِتَـٰتٌ حَـٰفِظَـٰتٌ لِّلْغَيْبِ بِمَا حَفِظَ ٱللَّهُ ۚ وَٱلَّـٰتِى تَخَافُونَ نُشُوزَهُنَّ فَعِظُوهُنَّ وَٱهْجُرُوهُنَّ فِى ٱلْمَضَاجِعِ وَٱضْرِبُوهُنَّ ۖ فَإِنْ أَطَعْنَكُمْ فَلَا تَبْغُوا۟ عَلَيْهِنَّ سَبِيلًا ۗ إِنَّ ٱللَّهَ كَانَ عَلِيًّا كَبِيرًا",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "{ حَافِظَاتٌ لِلْغَيْبِ } أي: مطيعات لأزواجهن حتى في الغيب تحفظ بعلها بنفسها وماله",
            "fr": "« Gardiennes en l'absence » : elles obéissent à leur mari même quand il est absent, en préservant pour lui leur personne et ses biens.",
            "ref": "Tafsīr as-Saʿdī, Coran 4:34",
            "href": "https://quran.com/4:34/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "fr": "Si la femme prie ses cinq prières, jeûne son mois, préserve sa chasteté et obéit à son mari, elle entre par la porte du Paradis qu'elle veut.",
        "ref": "Ibn Ḥibbān 4163",
        "grade": "ḥasan li-ghayrih (al-Albānī, cité par al-Badr, p. 10)",
        "ar": "إِذَا صَلَّتِ المَرْأَةُ خَمْسَهَا، وَصَامَتْ شَهْرَهَا، وَحَصَّنَتْ فَرْجَهَا، وَأَطَاعَتْ بَعْلَهَا، دَخَلَتْ مِنْ أَيِّ أَبْوَابِ الجَنَّةِ شَاءَتْ"
      },
      {
        "type": "hadith",
        "ar": "إِذَا صَلَّتِ المَرْأَةُ خَمْسَهَا، وَصَامَتْ شَهْرَهَا، وَحَفِظَتْ فَرْجَهَا، وَأَطَاعَتْ زَوْجَهَا، قِيلَ لَهَا: ادْخُلِي الجَنَّةَ مِنْ أَيِّ أَبْوَابِ الجَنَّةِ شِئْتِ",
        "fr": "Si la femme prie ses cinq prières, jeûne son mois, préserve sa chasteté et obéit à son mari, il lui sera dit : « Entre au Paradis par la porte du Paradis que tu veux. »",
        "ref": "ʿAbd ar-Raḥmān ibn ʿAwf, Aḥmad 1661 (livret, p. 10)",
        "grade": "ḥasan li-ghayrih (al-Albānī, Ṣaḥīḥ at-Targhīb 1932)"
      },
      {
        "type": "coran",
        "key": "16:97",
        "fr": "Quiconque, homme ou femme, fait une bonne œuvre en étant croyant, Nous lui ferons vivre une vie bonne, et Nous les récompenserons selon le meilleur de ce qu'ils faisaient.",
        "ar": "مَنْ عَمِلَ صَـٰلِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُۥ حَيَوٰةً طَيِّبَةً ۖ وَلَنَجْزِيَنَّهُمْ أَجْرَهُم بِأَحْسَنِ مَا كَانُوا۟ يَعْمَلُونَ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "وذلك بطمأنينة قلبه، وسكون نفسه، وعدم التفاته لما يشوش عليه قلبه، ويرزقه الله رزقا حلالا طيبا",
            "fr": "Une « vie bonne » : la quiétude du cœur, la paix de l'âme, sans se laisser troubler, et une subsistance licite et bonne.",
            "ref": "Tafsīr as-Saʿdī, Coran 16:97",
            "href": "https://quran.com/16:97/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "الدُّنْيَا مَتَاعٌ وَخَيْرُ مَتَاعِ الدُّنْيَا الْمَرْأَةُ الصَّالِحَةُ",
        "fr": "Ce bas monde est une jouissance, et la meilleure jouissance de ce monde est la femme vertueuse.",
        "ref": "Muslim 1467"
      }
    ],
    "faire": [
      {
        "t": "Prendre les moyens de la droiture",
        "detail": "Rechercher ce qui est utile et demander l'aide d'Allah : « Tiens à ce qui t'est utile et demande l'aide d'Allah. »",
        "ref": "Muslim 2664",
        "page": "p. 7"
      },
      {
        "t": "Puiser dans le Coran et la Sunna",
        "detail": "C'est la source de la droiture et le chemin pour la connaître.",
        "ref": "Coran 17:9",
        "page": "p. 7"
      },
      {
        "t": "Craindre Allah",
        "detail": "C'est le fondement de toutes les obéissances et de toutes les qualités.",
        "page": "p. 8"
      },
      {
        "t": "Persévérer dans l'obéissance (qunūt)",
        "detail": "Tenir aux obligations de l'islam, sans les négliger.",
        "ref": "Coran 4:34",
        "page": "p. 9"
      },
      {
        "t": "Prier les cinq prières",
        "detail": "Accomplir assidûment les cinq prières obligatoires de chaque jour.",
        "ref": "Aḥmad 1661",
        "page": "p. 10-11"
      },
      {
        "t": "Jeûner le mois de Ramadan",
        "detail": "Jeûner le mois de Ramadan, et rattraper les jours manqués à cause des menstrues.",
        "ref": "Aḥmad 1661, Muslim 335",
        "page": "p. 10-11"
      },
      {
        "t": "Préserver sa chasteté",
        "detail": "S'éloigner de toute relation illicite (fornication, adultère…).",
        "ref": "Aḥmad 1661",
        "page": "p. 12"
      },
      {
        "t": "Obéir à son mari dans le convenable",
        "detail": "Le respecter et lui obéir dans le convenable (al-maʿrūf), tant que cela n'implique pas de désobéir à Allah.",
        "ref": "Aḥmad 1661, al-Bukhārī 7257",
        "page": "p. 10-11"
      },
      {
        "t": "Élever ses filles sur la prière et le jeûne",
        "detail": "Les tuteurs doivent leur apprendre les obligations et les éloigner de ce qui touche leur pudeur.",
        "page": "p. 11"
      },
      {
        "t": "Viser la « bonne vie » promise",
        "detail": "Foi et bonnes œuvres : la promesse vaut pour la femme comme pour l'homme.",
        "ref": "Coran 16:97"
      }
    ],
    "eviter": [
      {
        "t": "Compter sur sa propre habileté",
        "detail": "Sa préservation ne vient pas de son intelligence mais de l'aide d'Allah.",
        "ref": "Coran 4:34",
        "page": "p. 10"
      },
      {
        "t": "Négliger les obligations",
        "detail": "Plus elle en néglige, plus elle perd de la récompense de ces qualités.",
        "page": "p. 8"
      },
      {
        "t": "Laisser ouvertes les portes de la tentation",
        "detail": "Préserver sa chasteté demande de fermer les accès et les moyens qui mènent au mal, notamment par les écrans.",
        "page": "p. 5, 12"
      }
    ],
    "action": "Faire chaque prière à son heure, et demander la droiture après l'une d'elles.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 6-11"
      }
    ],
    "chapitre": "Son lien avec son Seigneur",
    "notes": [
      "Les quatre conditions du hadith pour entrer au Paradis : les cinq prières, le jeûne de Ramadan, la chasteté et l'obéissance au mari dans le convenable."
    ],
    "savants": [
      {
        "t": "As-Saʿdī : la vie bonne",
        "detail": "Son commentaire du verset 16:97.",
        "ref": "Tafsīr as-Saʿdī",
        "ar": "وذلك بطمأنينة قلبه، وسكون نفسه",
        "href": "https://quran.com/16:97/tafsirs/ar-tafseer-al-saddi",
        "trad": "Cela par la tranquillité de son cœur et l'apaisement de son âme."
      }
    ]
  },
  {
    "id": "mariage-simple",
    "titre": "Un mariage simple",
    "paroles": [
      {
        "texte": "Beaucoup de femmes, à l'approche du mariage, se préoccupent des apparences et veulent ressembler aux autres (…) : « Une telle a fait ceci, à tel mariage on a fait cela » ; viennent alors l'excès, le faste, le gaspillage et l'argent perdu.",
        "page": "12"
      },
      {
        "texte": "La femme, ainsi que le père et la mère, doivent avoir en vue, pour le mariage et ses cérémonies, la facilité et non la difficulté, la modestie et non l'orgueil, la douceur, la pondération, sans excès ni faste.",
        "page": "13"
      }
    ],
    "preuves": [
      {
        "type": "hadith",
        "ar": "خَيْرُ النِّكَاحِ أَيْسَرُهُ",
        "fr": "Le meilleur mariage est le plus facile.",
        "ref": "Abū Dāwūd 2117",
        "grade": "ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "coran",
        "key": "24:32",
        "fr": "Mariez les célibataires d'entre vous et les gens de bien parmi vos serviteurs et servantes. S'ils sont pauvres, Allah les enrichira de Sa grâce.",
        "ar": "وَأَنكِحُوا۟ ٱلْأَيَـٰمَىٰ مِنكُمْ وَٱلصَّـٰلِحِينَ مِنْ عِبَادِكُمْ وَإِمَآئِكُمْ ۚ إِن يَكُونُوا۟ فُقَرَآءَ يُغْنِهِمُ ٱللَّهُ مِن فَضْلِهِۦ ۗ وَٱللَّهُ وَٰسِعٌ عَلِيمٌ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "فيجب على القريب وولي اليتيم، أن يزوج من يحتاج للزواج",
            "fr": "Le proche et le tuteur de l'orphelin doivent marier celui qui en a besoin parmi ceux dont ils ont la charge.",
            "ref": "Tafsīr as-Saʿdī, Coran 24:32",
            "href": "https://quran.com/24:32/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "أَعْطِهَا وَلَوْ خَاتَمًا مِنْ حَدِيدٍ",
        "fr": "(À un homme qui voulait se marier et n'avait rien :) « Donne-lui (quelque chose), ne serait-ce qu'une bague en fer. »",
        "ref": "al-Bukhārī 5029"
      },
      {
        "type": "hadith",
        "ar": "أَوْلِمْ وَلَوْ بِشَاةٍ",
        "fr": "Fais un repas de noces, ne serait-ce qu'avec un mouton.",
        "ref": "al-Bukhārī 2048"
      }
    ],
    "faire": [
      {
        "t": "Viser la facilité",
        "detail": "Facilité et non difficulté, modestie et non orgueil, douceur et pondération.",
        "page": "p. 13"
      },
      {
        "t": "Garder la dépense légère",
        "detail": "Une dépense sans charge excessive, ni gaspillage : c'est alors que vient la bénédiction.",
        "ref": "Abū Dāwūd 2117",
        "page": "p. 13"
      },
      {
        "t": "Impliquer les parents dans ce but",
        "detail": "La fille, le père et la mère doivent viser ensemble la simplicité.",
        "page": "p. 13"
      },
      {
        "t": "Commencer le mariage sans interdit",
        "detail": "Ce début influence toute la vie conjugale, en bien ou en mal.",
        "page": "p. 13"
      },
      {
        "t": "Une dot à la mesure du mari",
        "detail": "Le Prophète ﷺ a accepté même une bague en fer.",
        "ref": "al-Bukhārī 5029"
      },
      {
        "t": "Un repas de noces sans excès",
        "detail": "Le fêter, à la mesure de ses moyens.",
        "ref": "al-Bukhārī 2048"
      }
    ],
    "eviter": [
      {
        "t": "Se soucier des apparences",
        "detail": "Vouloir ressembler aux autres : « Une telle a fait ceci, à tel mariage on a fait cela. »",
        "page": "p. 12"
      },
      {
        "t": "Le faste et le gaspillage",
        "detail": "L'argent perdu et l'excès dans les dépenses de la fête.",
        "page": "p. 12"
      },
      {
        "t": "Mêler des interdits à la fête",
        "detail": "Selon le cheikh, cela fait partir la bénédiction.",
        "page": "p. 12-14"
      }
    ],
    "action": "Noter ce qui est nécessaire et ce qui n'est que pour paraître.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 12-13"
      }
    ],
    "chapitre": "Éviter le faste au mariage",
    "savants": [
      {
        "t": "As-Saʿdī : ne pas craindre la pauvreté",
        "detail": "Son commentaire du verset 24:32.",
        "ref": "Tafsīr as-Saʿdī",
        "ar": "وفيه حث على التزوج، ووعد للمتزوج بالغنى بعد الفقر",
        "href": "https://quran.com/24:32/tafsirs/ar-tafseer-al-saddi",
        "trad": "Il y a là un encouragement au mariage et la promesse faite aux mariés de l'aisance après la pauvreté."
      }
    ]
  },
  {
    "id": "proteger-le-foyer",
    "titre": "Protéger le foyer du diable",
    "paroles": [
      {
        "texte": "L'épouse vertueuse a besoin de comprendre ce sujet, et que chacun des deux époux sache qu'il y a un ennemi caché, qui te voit sans que tu le voies (…), qui jette les insinuations dans ton cœur et dans le sien, et sème les doutes jusqu'à faire naître l'hostilité.",
        "page": "15"
      },
      {
        "texte": "Combien de familles et de foyers ont connu une séparation sans retour pour avoir obéi au diable ! Si chacun des deux avait cherché refuge auprès d'Allah (…), cette séparation n'aurait pas eu lieu.",
        "page": "15"
      }
    ],
    "preuves": [
      {
        "type": "hadith",
        "ar": "إِنَّ إِبْلِيسَ يَضَعُ عَرْشَهُ عَلَى الْمَاءِ ثُمَّ يَبْعَثُ سَرَايَاهُ فَأَدْنَاهُمْ مِنْهُ مَنْزِلَةً أَعْظَمُهُمْ فِتْنَةً يَجِيءُ أَحَدُهُمْ فَيَقُولُ فَعَلْتُ كَذَا وَكَذَا فَيَقُولُ مَا صَنَعْتَ شَيْئًا قَالَ ثُمَّ يَجِيءُ أَحَدُهُمْ فَيَقُولُ مَا تَرَكْتُهُ حَتَّى فَرَّقْتُ بَيْنَهُ وَبَيْنَ امْرَأَتِهِ - قَالَ - فَيُدْنِيهِ مِنْهُ وَيَقُولُ نِعْمَ أَنْتَ",
        "fr": "Iblīs pose son trône sur l'eau puis envoie ses troupes. Le plus proche de lui en rang est celui qui cause le plus grand trouble. L'un d'eux vient et dit : « J'ai fait telle et telle chose. » Il répond : « Tu n'as rien fait. » Puis un autre vient et dit : « Je ne l'ai pas quitté avant de l'avoir séparé de sa femme. » Alors il le rapproche de lui et dit : « Toi, tu es excellent !",
        "ref": "Muslim 2813"
      },
      {
        "type": "hadith",
        "ar": "إِذَا دَخَلَ الرَّجُلُ بَيْتَهُ فَذَكَرَ اللَّهَ عِنْدَ دُخُولِهِ وَعِنْدَ طَعَامِهِ قَالَ الشَّيْطَانُ لاَ مَبِيتَ لَكُمْ وَلاَ عَشَاءَ. وَإِذَا دَخَلَ فَلَمْ يَذْكُرِ اللَّهَ عِنْدَ دُخُولِهِ قَالَ الشَّيْطَانُ أَدْرَكْتُمُ الْمَبِيتَ. وَإِذَا لَمْ يَذْكُرِ اللَّهَ عِنْدَ طَعَامِهِ قَالَ أَدْرَكْتُمُ الْمَبِيتَ وَالْعَشَاءَ",
        "fr": "Quand l'homme entre chez lui et évoque Allah en entrant et au moment de manger, le diable dit : « Pas de gîte pour vous ni de dîner. » S'il entre sans évoquer Allah, le diable dit : « Vous avez trouvé un gîte. » Et s'il n'évoque pas Allah en mangeant, il dit : « Vous avez trouvé le gîte et le dîner. »",
        "ref": "Muslim 2018"
      },
      {
        "type": "hadith",
        "ar": "لاَ تَجْعَلُوا بُيُوتَكُمْ مَقَابِرَ إِنَّ الشَّيْطَانَ يَنْفِرُ مِنَ الْبَيْتِ الَّذِي تُقْرَأُ فِيهِ سُورَةُ الْبَقَرَةِ",
        "fr": "Ne faites pas de vos maisons des cimetières : le diable fuit la maison où l'on récite la sourate al-Baqara.",
        "ref": "Muslim 780"
      }
    ],
    "faire": [
      {
        "t": "Savoir qu'il y a un ennemi caché",
        "detail": "Les deux époux doivent comprendre qu'il te voit sans que tu le voies et qu'il sème le doute.",
        "page": "p. 15"
      },
      {
        "t": "Se protéger en entrant à la maison",
        "detail": "Par les invocations rapportées.",
        "ref": "Muslim 2018",
        "page": "p. 15"
      },
      {
        "t": "Se protéger au repas et dans l'intimité",
        "detail": "Pour que le diable n'ait pas de part dans la famille et les enfants.",
        "ref": "al-Bukhārī 141",
        "page": "p. 15"
      },
      {
        "t": "Chercher refuge auprès d'Allah dans la colère",
        "detail": "La colère est l'une de ses portes.",
        "ref": "al-Bukhārī 6115",
        "page": "p. 15"
      },
      {
        "t": "Réciter le Coran et garder les adhkār",
        "detail": "Le Coran, les invocations rapportées et l'obéissance à Allah protègent la maison.",
        "ref": "Muslim 780",
        "page": "p. 15"
      },
      {
        "t": "Réciter al-Baqara à la maison",
        "detail": "Le diable fuit la maison où elle est récitée.",
        "ref": "Muslim 780"
      }
    ],
    "eviter": [
      {
        "t": "Écouter ses insinuations",
        "detail": "Les suivre abîme l'entente et détruit le foyer.",
        "page": "p. 15"
      },
      {
        "t": "Croire que son expérience suffit",
        "detail": "Le diable a des milliers d'années d'expérience pour semer l'hostilité.",
        "page": "p. 16"
      },
      {
        "t": "Laisser un désaccord aller jusqu'à la séparation",
        "detail": "Combien de foyers, dit le cheikh, se sont séparés sans retour pour lui avoir obéi.",
        "page": "p. 15-16"
      }
    ],
    "action": "Dire l'invocation en entrant à la maison.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 15"
      }
    ],
    "chapitre": "Se méfier du diable"
  },
  {
    "id": "rejouir-son-mari",
    "titre": "Réjouir son mari",
    "paroles": [
      {
        "texte": "Il est regrettable que beaucoup de femmes ne connaissent la parure que lorsqu'elles veulent sortir (…). Quant au droit du mari, lorsqu'il entre, elle le reçoit dans des vêtements usés, avec une odeur désagréable et les cheveux en désordre.",
        "page": "17"
      },
      {
        "texte": "La femme doit préparer et ranger la maison, bien l'aménager, se préparer elle-même et bien accueillir son mari.",
        "page": "18"
      },
      {
        "texte": "Il est regrettable que certaines femmes ne se soucient pas que leur mari s'endorme fâché une nuit, deux, trois, dix, un mois.",
        "page": "19"
      }
    ],
    "preuves": [
      {
        "type": "hadith",
        "ar": "خَيْرُ النِّسَاءِ امْرَأَةٌ إِذَا نَظَرْتَ إِلَيْهَا سَرَّتْكَ، وَإِذَا أَمَرْتَهَا أَطَاعَتْكَ، وَإِذَا غِبْتَ عَنْهَا حَفِظَتْكَ فِي نَفْسِهَا وَمَالِكَ",
        "fr": "La meilleure des femmes est celle qui te réjouit quand tu la regardes, t'obéit quand tu lui demandes (dans le convenable) et qui, en ton absence, préserve sa personne et tes biens.",
        "ref": "Abū Hurayra, rapporté par Ibn Jarīr et Ibn Abī Ḥātim (Tafsīr Ibn Kathīr, 4:34), qui ajoute que le Prophète ﷺ récita alors le verset",
        "grade": "degré non vérifié ; sens proche chez an-Nasāʾī 3231 (ḥasan ṣaḥīḥ)"
      },
      {
        "type": "hadith",
        "ar": "قِيلَ لِرَسُولِ اللَّهِ صلى الله عليه وسلم أَىُّ النِّسَاءِ خَيْرٌ قَالَ الَّتِي تَسُرُّهُ إِذَا نَظَرَ وَتُطِيعُهُ إِذَا أَمَرَ وَلاَ تُخَالِفُهُ فِي نَفْسِهَا وَمَالِهَا بِمَا يَكْرَهُ",
        "fr": "On demanda au Messager d'Allah ﷺ : « Quelle est la meilleure des femmes ? » Il dit : « Celle qui réjouit son mari quand il la regarde, lui obéit quand il demande et ne le contrarie pas, ni dans sa personne ni dans son bien, par ce qu'il déteste.",
        "ref": "an-Nasāʾī 3231",
        "grade": "ḥasan ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "قَفَلْنَا مَعَ النَّبِيِّ صلى الله عليه وسلم مِنْ غَزْوَةٍ فَتَعَجَّلْتُ عَلَى بَعِيرٍ لِي قَطُوفٍ، فَلَحِقَنِي رَاكِبٌ مِنْ خَلْفِي، فَنَخَسَ بَعِيرِي بِعَنَزَةٍ كَانَتْ مَعَهُ، فَانْطَلَقَ بَعِيرِي كَأَجْوَدِ مَا أَنْتَ رَاءٍ مِنَ الإِبِلِ، فَإِذَا النَّبِيُّ صلى الله عليه وسلم فَقَالَ مَا يُعْجِلُكَ. قُلْتُ كُنْتُ حَدِيثَ عَهْدٍ بِعُرُسٍ. قَالَ بِكْرًا أَمْ ثَيِّبًا. قُلْتُ ثَيِّبٌ. قَالَ فَهَلاَّ جَارِيَةً تُلاَعِبُهَا وَتُلاَعِبُكَ. قَالَ فَلَمَّا ذَهَبْنَا لِنَدْخُلَ قَالَ أَمْهِلُوا حَتَّى تَدْخُلُوا لَيْلاً ـ أَىْ عِشَاءً ـ لِكَىْ تَمْتَشِطَ الشَّعِثَةُ وَتَسْتَحِدَّ الْمُغِيبَةُ",
        "fr": "Jābir dit : « Nous revenions d'une expédition avec le Prophète ﷺ et je me hâtais sur un chameau lent. Un cavalier me rejoignit par derrière et piqua mon chameau de sa lance courte : il partit comme le meilleur chameau que tu puisses voir. C'était le Prophète ﷺ. Il dit : “Qu'est-ce qui te presse ?” Je dis : “Je suis jeune marié.” Il dit : “Une vierge ou une femme déjà mariée ?” — “Une femme déjà mariée.” Il dit : “Pourquoi pas une jeune fille, avec qui tu jouerais et qui jouerait avec toi ?” Quand nous allions entrer, il dit : “Attendez d'entrer de nuit — c'est-à-dire le soir —, pour que la femme décoiffée se coiffe et que celle dont le mari était absent se prépare.” »",
        "ref": "al-Bukhārī 5079"
      },
      {
        "type": "hadith",
        "ar": "بَعَثَ جَيْشًا وَأَمَّرَ عَلَيْهِمْ رَجُلاً، فَأَوْقَدَ نَارًا وَقَالَ ادْخُلُوهَا. فَأَرَادُوا أَنْ يَدْخُلُوهَا، وَقَالَ آخَرُونَ إِنَّمَا فَرَرْنَا مِنْهَا، فَذَكَرُوا لِلنَّبِيِّ صلى الله عليه وسلم فَقَالَ لِلَّذِينَ أَرَادُوا أَنْ يَدْخُلُوهَا لَوْ دَخَلُوهَا لَمْ يَزَالُوا فِيهَا إِلَى يَوْمِ الْقِيَامَةِ. وَقَالَ لِلآخَرِينَ لاَ طَاعَةَ فِي مَعْصِيَةٍ، إِنَّمَا الطَّاعَةُ فِي الْمَعْرُوفِ",
        "fr": "ʿAlī : le Prophète ﷺ envoya une troupe et lui donna pour chef un homme. Celui-ci alluma un feu et dit : « Entrez-y ! » Certains voulurent y entrer ; d'autres dirent : « C'est justement le feu que nous avons fui. » On le rapporta au Prophète ﷺ, qui dit à ceux qui avaient voulu y entrer : « S'ils y étaient entrés, ils n'en seraient pas sortis jusqu'au Jour de la résurrection. » Et il dit aux autres : « Pas d'obéissance dans un péché : on n'obéit que dans le convenable.",
        "ref": "al-Bukhārī 7257"
      },
      {
        "type": "hadith",
        "ar": "إِنَّ اللَّهَ جَمِيلٌ يُحِبُّ الْجَمَالَ",
        "fr": "Allah est Beau et Il aime la beauté.",
        "ref": "Muslim 91"
      }
    ],
    "faire": [
      {
        "t": "Soigner son allure et son vêtement",
        "detail": "Faire sa joie quand il la regarde : dans son apparence, sa tenue et son habillement.",
        "ref": "an-Nasāʾī 3231",
        "page": "p. 16-17"
      },
      {
        "t": "Répondre à ses demandes convenables",
        "detail": "S'habituer à lui obéir dans le bien, sans arrogance.",
        "ref": "an-Nasāʾī 3231",
        "page": "p. 16-17"
      },
      {
        "t": "Préserver sa personne et ses biens en son absence",
        "detail": "C'est la troisième qualité du hadith, et celle que nomme le verset.",
        "ref": "Coran 4:34, Tafsīr Ibn Kathīr"
      },
      {
        "t": "Être propre et bien préparée à son retour",
        "detail": "Surtout après une absence ou un voyage.",
        "ref": "Muslim 715",
        "page": "p. 18"
      },
      {
        "t": "Préparer et ranger la maison",
        "detail": "ʿĀʾisha avait embelli la maison pour le retour du Prophète ﷺ ; il refusa seulement les images sur le rideau, et elle en fit des coussins.",
        "ref": "al-Bukhārī 5954",
        "page": "p. 18"
      },
      {
        "t": "Se réconcilier avant de dormir",
        "detail": "La femme du Paradis dit : « Voici ma main dans la tienne, je ne fermerai pas l'œil avant que tu sois satisfait. »",
        "ref": "aṭ-Ṭabarānī, al-Awsaṭ 1743",
        "page": "p. 19"
      },
      {
        "t": "Soigner la beauté du foyer et de soi",
        "detail": "La beauté sans orgueil est aimée d'Allah.",
        "ref": "Muslim 91"
      }
    ],
    "eviter": [
      {
        "t": "Ne se parer que pour sortir",
        "detail": "Recevoir son mari en vêtements usés, avec une mauvaise odeur et les cheveux en désordre.",
        "page": "p. 17"
      },
      {
        "t": "Se plaindre sans cesse",
        "detail": "La mauvaise humeur et les récriminations rendent la vie du foyer pénible.",
        "page": "p. 17"
      },
      {
        "t": "Le laisser dormir fâché",
        "detail": "Une nuit, deux, dix, un mois, sans s'en soucier.",
        "page": "p. 19"
      },
      {
        "t": "Mettre des images sur les tentures",
        "detail": "Le Prophète ﷺ arracha le rideau à images.",
        "ref": "al-Bukhārī 5954",
        "page": "p. 18"
      }
    ],
    "action": "Se préparer une fois pour l'accueillir.",
    "notes": [
      "On n'obéit pas dans un péché. Rien ici ne demande de subir des violences ; il faut alors chercher de l'aide."
    ],
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 17-19"
      }
    ],
    "provenance": [
      "La précision sur les violences est ajoutée par l'application, elle ne vient pas de cheikh al-Badr."
    ],
    "chapitre": "Faire la joie de son mari"
  },
  {
    "id": "affection-soutien",
    "titre": "Affection et soutien",
    "paroles": [
      {
        "texte": "L'affection passe par la parole, par l'attitude, par l'apparence, par les actes et par le caractère.",
        "page": "20"
      },
      {
        "texte": "La « muwāsiya » est celle qui console son mari, se tient à ses côtés et l'aide dans le bien, dans l'obéissance à Allah et dans ce qui apporte bonheur et réussite.",
        "page": "21"
      },
      {
        "texte": "Si la femme est frappée d'une cause ou d'une maladie, cela ne lui nuit pas, car ce n'est pas un manquement de sa part ; Allah ne lui en tiendra pas rigueur, cela ne lui nuit pas et ne contredit pas sa droiture.",
        "page": "20"
      }
    ],
    "preuves": [
      {
        "type": "hadith",
        "ar": "خَيْرُ نِسَائِكُمُ الوَدُودُ الوَلُودُ المُوَاتِيَةُ المُوَاسِيَةُ، إِذَا اتَّقَيْنَ اللهَ، وَشَرُّ نِسَائِكُمُ المُتَبَرِّجَاتُ المُتَخَيِّلَاتُ، وَهُنَّ المُنَافِقَاتُ، لَا يَدْخُلُ الجَنَّةَ مِنْهُنَّ إِلَّا مِثْلُ الغُرَابِ الأَعْصَمِ",
        "fr": "La meilleure de vos femmes est l'affectueuse, féconde, conciliante, qui soutient, si elles craignent Allah. Et les pires de vos femmes sont celles qui exhibent leurs parures, les orgueilleuses : ce sont les hypocrites, et il n'entre au Paradis parmi elles qu'aussi peu qu'il y a de corbeaux à patte blanche.",
        "ref": "al-Bayhaqī 7/82",
        "grade": "ṣaḥīḥ (al-Albānī, cité par al-Badr, p. 19)"
      },
      {
        "type": "coran",
        "key": "30:21",
        "fr": "Il a mis entre les époux affection et miséricorde.",
        "ar": "وَمِنْ ءَايَـٰتِهِۦٓ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَٰجًا لِّتَسْكُنُوٓا۟ إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِى ذَٰلِكَ لَـَٔايَـٰتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً } بما رتب على الزواج من الأسباب الجالبة للمودة والرحمة.",
            "fr": "« Il a mis entre vous affection et miséricorde » : par les causes d'affection et de miséricorde qu'Il a attachées au mariage.",
            "ref": "Tafsīr as-Saʿdī, Coran 30:21",
            "href": "https://quran.com/30:21/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "تَزَوَّجُوا الْوَدُودَ الْوَلُودَ فَإِنِّي مُكَاثِرٌ بِكُمُ الأُمَمَ",
        "fr": "Épousez l'affectueuse et la féconde, car je me glorifierai de votre nombre auprès des communautés.",
        "ref": "Abū Dāwūd 2050",
        "grade": "ḥasan ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "فَرَجَعَ بِهَا رَسُولُ اللَّهِ صلى الله عليه وسلم يَرْجُفُ فُؤَادُهُ، فَدَخَلَ عَلَى خَدِيجَةَ بِنْتِ خُوَيْلِدٍ رضى الله عنها فَقَالَ زَمِّلُونِي زَمِّلُونِي. فَزَمَّلُوهُ حَتَّى ذَهَبَ عَنْهُ الرَّوْعُ، فَقَالَ لِخَدِيجَةَ وَأَخْبَرَهَا الْخَبَرَ لَقَدْ خَشِيتُ عَلَى نَفْسِي. فَقَالَتْ خَدِيجَةُ كَلاَّ وَاللَّهِ مَا يُخْزِيكَ اللَّهُ أَبَدًا، إِنَّكَ لَتَصِلُ الرَّحِمَ، وَتَحْمِلُ الْكَلَّ، وَتَكْسِبُ الْمَعْدُومَ، وَتَقْرِي الضَّيْفَ، وَتُعِينُ عَلَى نَوَائِبِ الْحَقِّ",
        "fr": "(Après la première révélation) le Messager d'Allah ﷺ entra chez Khadīja : « Couvrez-moi ! » Il lui raconta tout et dit : « J'ai eu peur pour moi. » Elle répondit : « Non, par Allah ! Allah ne t'humiliera jamais : tu maintiens les liens de parenté, tu portes le fardeau du faible, tu donnes à celui qui n'a rien, tu honores l'hôte et tu aides dans les épreuves. »",
        "ref": "al-Bukhārī 3"
      }
    ],
    "faire": [
      {
        "t": "Être affectueuse (wadūd)",
        "detail": "Gagner ses sentiments par des paroles douces et agréables.",
        "page": "p. 20"
      },
      {
        "t": "Montrer l'affection de cinq façons",
        "detail": "Par la parole, l'attitude, l'apparence, les actes et le caractère.",
        "page": "p. 20"
      },
      {
        "t": "Désirer des enfants et bien les élever (walūd)",
        "detail": "Avec l'intention qu'ils soient vertueux. La stérilité due à une maladie n'est pas un manquement.",
        "page": "p. 20-21"
      },
      {
        "t": "Être conciliante (muwātiya)",
        "detail": "Ni rude ni dure : elle écoute, répond, sans orgueil ni rébellion.",
        "page": "p. 21"
      },
      {
        "t": "Soutenir son mari (muwāsiya)",
        "detail": "Le consoler, se tenir à ses côtés, l'aider dans le bien et l'obéissance à Allah.",
        "page": "p. 21"
      },
      {
        "t": "Le faire par crainte d'Allah",
        "detail": "Ces qualités ne profitent que si elle craint Allah et cherche Son agrément.",
        "page": "p. 21"
      },
      {
        "t": "Le rassurer comme Khadīja",
        "detail": "Dans sa peur, rappelle-lui le bien qu'il fait.",
        "ref": "al-Bukhārī 3"
      }
    ],
    "eviter": [
      {
        "t": "Le tabarruj",
        "detail": "Sortir parée et parfumée pour se montrer, ce qui sert le diable.",
        "page": "p. 21-22"
      },
      {
        "t": "L'orgueil et l'admiration de soi",
        "detail": "Le cheikh le lie au tabarruj, et la pudeur à la modestie.",
        "page": "p. 22"
      },
      {
        "t": "Couper la procréation",
        "detail": "Selon le cheikh, empêcher d'avoir des enfants alors qu'elle le peut lui porte préjudice.",
        "page": "p. 20"
      },
      {
        "t": "Les faux cheveux et le tatouage",
        "detail": "Le Prophète ﷺ a maudit cela.",
        "ref": "al-Bukhārī 5947",
        "page": "p. 23"
      },
      {
        "t": "Imiter les hommes",
        "detail": "Le Prophète ﷺ a maudit les femmes qui les imitent.",
        "ref": "al-Bukhārī 5885",
        "page": "p. 23-24"
      }
    ],
    "action": "Dire un mot d'affection chaque jour.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 20-21"
      }
    ],
    "chapitre": "Affectueuse, conciliante et présente",
    "savants": [
      {
        "t": "As-Saʿdī : l'affection entre époux",
        "detail": "Son commentaire du verset 30:21.",
        "ref": "Tafsīr as-Saʿdī",
        "ar": "فلا تجد بين أحد في الغالب مثل ما بين الزوجين من المودة والرحمة",
        "href": "https://quran.com/30:21/tafsirs/ar-tafseer-al-saddi",
        "trad": "On ne trouve généralement entre deux êtres une affection et une miséricorde comme celles qui unissent les époux."
      }
    ]
  },
  {
    "id": "ses-droits",
    "titre": "Les droits du mari",
    "paroles": [
      {
        "texte": "Tu as des devoirs, tu es une servante d'Allah, et il y a un Paradis et un Feu. Allah t'a ordonné et t'a imposé ces droits envers le mari : acquitte-les le mieux possible, par obéissance à Allah et en recherchant Son agrément ; donne ce que tu dois, et demande à Allah ce qui te revient.",
        "page": "25"
      }
    ],
    "preuves": [
      {
        "type": "hadith",
        "ar": "أَنَّ عَمَّةً لَهُ أَتَتِ النَّبِيَّ صلى الله عليه وسلم فِي حَاجَةٍ، فَفَرَغَتْ مِنْ حَاجَتِهَا، فَقَالَ لَهَا النَّبِيُّ صلى الله عليه وسلم: أَذَاتُ زَوْجٍ أَنْتِ؟ قَالَتْ: نَعَمْ، قَالَ: كَيْفَ أَنْتِ لَهُ؟ قَالَتْ: مَا آلُوهُ إِلَّا مَا عَجَزْتُ عَنْهُ، قَالَ: فَانْظُرِي أَيْنَ أَنْتِ مِنْهُ، فَإِنَّمَا هُوَ جَنَّتُكِ وَنَارُكِ",
        "fr": "Ḥuṣayn ibn Miḥṣan rapporte qu'une de ses tantes vint voir le Prophète ﷺ pour une affaire. Quand elle eut fini, il lui demanda : « As-tu un mari ? » — « Oui. » — « Comment es-tu avec lui ? » — « Je ne néglige rien envers lui, sauf ce que je ne peux pas faire. » Il dit : « Regarde où tu en es avec lui, car il est ton Paradis et ton Feu.",
        "ref": "an-Nasāʾī (al-Kubrā) 8913, Aḥmad 19003",
        "grade": "ṣaḥīḥ (al-Albānī, cité par al-Badr, p. 25)"
      },
      {
        "type": "hadith",
        "ar": "لَوْ كُنْتُ آمِرًا أَحَدًا أَنْ يَسْجُدَ لأَحَدٍ لأَمَرْتُ الْمَرْأَةَ أَنْ تَسْجُدَ لِزَوْجِهَا",
        "fr": "Si j'avais à ordonner à quelqu'un de se prosterner devant un autre, j'aurais ordonné à la femme de se prosterner devant son mari.",
        "ref": "at-Tirmidhī 1159",
        "grade": "ḥasan ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "لاَ يَحِلُّ لِلْمَرْأَةِ أَنْ تَصُومَ وَزَوْجُهَا شَاهِدٌ إِلاَّ بِإِذْنِهِ، وَلاَ تَأْذَنَ فِي بَيْتِهِ إِلاَّ بِإِذْنِهِ، وَمَا أَنْفَقَتْ مِنْ نَفَقَةٍ عَنْ غَيْرِ أَمْرِهِ فَإِنَّهُ يُؤَدَّى إِلَيْهِ شَطْرُهُ",
        "fr": "Il n'est pas permis à la femme de jeûner (un jeûne surérogatoire), son mari présent, sans sa permission ; ni de laisser entrer quelqu'un chez lui sans sa permission ; et ce qu'elle dépense sans qu'il l'ait ordonné, la moitié (de la récompense) lui en revient.",
        "ref": "al-Bukhārī 5195"
      }
    ],
    "faire": [
      {
        "t": "Faire tout son possible pour le servir",
        "detail": "La femme interrogée répondit : « Je ne néglige rien, sauf ce que je ne peux pas faire. »",
        "ref": "Ḥuṣayn ibn Miḥṣan",
        "page": "p. 25"
      },
      {
        "t": "Se demander « où en suis-je avec lui ? »",
        "detail": "Le Prophète ﷺ dit : « Regarde où tu en es avec lui : il est ton Paradis et ton Feu. »",
        "ref": "Aḥmad 19003",
        "page": "p. 25"
      },
      {
        "t": "S'acquitter de ses droits pour Allah",
        "detail": "Les remplir le mieux possible, en cherchant Son agrément.",
        "page": "p. 25"
      },
      {
        "t": "Donner ce qu'elle doit, demander à Allah ce qui lui revient",
        "detail": "« Fais ce qui t'incombe et demande à Allah ce qui est pour toi. »",
        "page": "p. 25"
      },
      {
        "t": "Demander son accord pour un jeûne surérogatoire",
        "detail": "Quand il est présent. Et ne faire entrer personne chez lui sans son accord.",
        "ref": "al-Bukhārī 5195"
      },
      {
        "t": "Répondre à son désir sauf empêchement réel",
        "detail": "Maladie, menstrues ou jeûne obligatoire se disent avec douceur.",
        "ref": "al-Bukhārī 5193"
      },
      {
        "t": "Ne recevoir chez vous qu'avec son accord",
        "detail": "La maison est commune : mettez-vous d'accord sur les visites.",
        "ref": "al-Bukhārī 5195"
      }
    ],
    "eviter": [
      {
        "t": "Négliger ses droits",
        "detail": "Le hadith les lie au Paradis et au Feu.",
        "ref": "Aḥmad 19003",
        "page": "p. 25"
      },
      {
        "t": "Demander le divorce sans raison sérieuse",
        "detail": "Le hadith le lui interdit sévèrement.",
        "ref": "Abū Dāwūd 2226"
      },
      {
        "t": "Lui obéir dans un péché",
        "detail": "On n'obéit que dans le convenable.",
        "ref": "al-Bukhārī 7257"
      }
    ],
    "action": "Faire ce bilan le soir, pendant une semaine.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 25"
      }
    ],
    "chapitre": "Ne pas manquer aux droits du mari",
    "savants": [
      {
        "t": "As-Saʿdī : la responsabilité du mari",
        "detail": "Son commentaire du verset 4:34.",
        "ref": "Tafsīr as-Saʿdī",
        "ar": "وقوامون عليهن أيضا بالإنفاق عليهن، والكسوة والمسكن",
        "href": "https://quran.com/4:34/tafsirs/ar-tafseer-al-saddi",
        "trad": "Ils sont aussi responsables d'elles par la dépense pour elles : le vêtement et le logement."
      }
    ]
  },
  {
    "id": "les-depenses",
    "titre": "Les dépenses",
    "paroles": [
      {
        "texte": "L'épouse vertueuse n'accable pas son mari de dépenses ; elle n'est pas, au foyer, un instrument de faste, de gaspillage et de perte de l'argent du mari, mais elle reste dans la juste mesure.",
        "page": "25"
      }
    ],
    "preuves": [
      {
        "type": "coran",
        "key": "25:67",
        "fr": "Les serviteurs du Tout Miséricordieux ne gaspillent pas et ne sont pas avares.",
        "ar": "وَٱلَّذِينَ إِذَآ أَنفَقُوا۟ لَمْ يُسْرِفُوا۟ وَلَمْ يَقْتُرُوا۟ وَكَانَ بَيْنَ ذَٰلِكَ قَوَامًا",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "{ لَمْ يُسْرِفُوا } بأن يزيدوا على الحد فيدخلوا في قسم التبذير وإهمال الحقوق الواجبة",
            "fr": "« Ils ne sont pas prodigues » : ils ne dépassent pas la limite, ce qui les ferait tomber dans le gaspillage et la négligence des droits obligatoires.",
            "ref": "Tafsīr as-Saʿdī, Coran 25:67",
            "href": "https://quran.com/25:67/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "إِذَا أَنْفَقَتِ الْمَرْأَةُ مِنْ طَعَامِ بَيْتِهَا غَيْرَ مُفْسِدَةٍ كَانَ لَهَا أَجْرُهَا بِمَا أَنْفَقَتْ وَلِزَوْجِهَا أَجْرُهُ بِمَا كَسَبَ، وَلِلْخَازِنِ مِثْلُ ذَلِكَ، لاَ يَنْقُصُ بَعْضُهُمْ أَجْرَ بَعْضٍ شَيْئًا",
        "fr": "Quand la femme donne de la nourriture de sa maison, sans gaspiller, elle a la récompense de ce qu'elle a donné, son mari celle de ce qu'il a gagné, et le gardien de même, sans que l'un ne diminue en rien la récompense de l'autre.",
        "ref": "al-Bukhārī 1425"
      },
      {
        "type": "coran",
        "key": "17:27",
        "fr": "Les gaspilleurs sont les frères des diables, et le diable est très ingrat envers son Seigneur.",
        "ar": "إِنَّ ٱلْمُبَذِّرِينَ كَانُوٓا۟ إِخْوَٰنَ ٱلشَّيَـٰطِينِ ۖ وَكَانَ ٱلشَّيْطَـٰنُ لِرَبِّهِۦ كَفُورًا",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "لأن الشيطان لا يدعو إلا إلى كل خصلة ذميمة فيدعو الإنسان إلى البخل والإمساك فإذا عصاه، دعاه إلى الإسراف والتبذير.",
            "fr": "Le diable n'appelle qu'à un défaut blâmable : il pousse l'homme à l'avarice, et s'il lui désobéit, il le pousse à l'excès et au gaspillage.",
            "ref": "Tafsīr as-Saʿdī, Coran 17:27",
            "href": "https://quran.com/17:27/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      }
    ],
    "faire": [
      {
        "t": "Rester dans la juste mesure",
        "detail": "Ni gaspillage ni avarice.",
        "ref": "Coran 25:67",
        "page": "p. 25"
      },
      {
        "t": "Préserver l'argent du mari",
        "detail": "Ne pas être au foyer un instrument de faste et de perte d'argent.",
        "page": "p. 25"
      },
      {
        "t": "Se contenter de ce qu'Allah a donné",
        "detail": "Le cheikh cite le manque de contentement parmi les causes de ruine.",
        "page": "p. 26"
      },
      {
        "t": "Donner de la nourriture du foyer sans abus",
        "detail": "Elle en a la récompense, et le mari aussi.",
        "ref": "al-Bukhārī 1425"
      },
      {
        "t": "Éviter le gaspillage",
        "detail": "Avant de jeter, pense à réutiliser ou à donner.",
        "ref": "Coran 17:27"
      }
    ],
    "eviter": [
      {
        "t": "Réclamer plus que ses moyens",
        "detail": "Le hadith dit que la perte des Banū Isrāʾīl commença quand la femme du pauvre imposait les dépenses de la femme du riche.",
        "ref": "Ibn Khuzayma, at-Tawḥīd 487",
        "page": "p. 26"
      },
      {
        "t": "Tromper sur son apparence",
        "detail": "Une femme petite mit des sandales de bois pour paraître grande. Une fatwa citée par cheikh al-Badr juge de même les hauts talons non permis (risque de chute et tromperie).",
        "ref": "Muslim 2252",
        "page": "p. 26-27"
      },
      {
        "t": "Gaspiller pour la parure",
        "detail": "Bijoux et vêtements au-delà du besoin.",
        "page": "p. 26"
      }
    ],
    "action": "Reporter un achat non nécessaire.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 25"
      }
    ],
    "chapitre": "Ne pas accabler le mari de dépenses"
  },
  {
    "id": "la-reconnaissance",
    "titre": "La reconnaissance",
    "paroles": [
      {
        "texte": "Ne pas renier les bienfaiteurs : ne pas renier le bienfait qu'Allah lui a facilité par l'intermédiaire de son mari.",
        "page": "27"
      }
    ],
    "preuves": [
      {
        "type": "hadith",
        "ar": "لاَ يَشْكُرُ اللَّهَ مَنْ لاَ يَشْكُرُ النَّاسَ",
        "fr": "N'est pas reconnaissant envers Allah celui qui ne l'est pas envers les gens.",
        "ref": "Abū Dāwūd 4811",
        "grade": "ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "أُرِيتُ النَّارَ فَإِذَا أَكْثَرُ أَهْلِهَا النِّسَاءُ يَكْفُرْنَ. قِيلَ أَيَكْفُرْنَ بِاللَّهِ قَالَ يَكْفُرْنَ الْعَشِيرَ، وَيَكْفُرْنَ الإِحْسَانَ، لَوْ أَحْسَنْتَ إِلَى إِحْدَاهُنَّ الدَّهْرَ ثُمَّ رَأَتْ مِنْكَ شَيْئًا قَالَتْ مَا رَأَيْتُ مِنْكَ خَيْرًا قَطُّ",
        "fr": "On m'a montré le Feu, et la plupart de ses habitants étaient des femmes qui renient. » On demanda : « Renient-elles Allah ? » Il dit : « Elles renient le mari et renient le bienfait. Si tu fais du bien à l'une d'elles toute une vie, puis qu'elle voit de toi une chose, elle dit : je n'ai jamais vu de toi aucun bien.",
        "ref": "al-Bukhārī 29"
      },
      {
        "type": "coran",
        "key": "14:7",
        "fr": "Et lorsque votre Seigneur proclama : « Si vous êtes reconnaissants, Je vous donnerai davantage ; et si vous êtes ingrats, Mon châtiment est sévère. »",
        "ar": "وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ ۖ وَلَئِن كَفَرْتُمْ إِنَّ عَذَابِى لَشَدِيدٌ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "والشكر: هو اعتراف القلب بنعم الله والثناء على الله بها وصرفها في مرضاة الله تعالى.",
            "fr": "La reconnaissance : le cœur reconnaît les bienfaits d'Allah, on L'en loue et on les emploie dans ce qu'Il agrée.",
            "ref": "Tafsīr as-Saʿdī, Coran 14:7",
            "href": "https://quran.com/14:7/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "انْظُرُوا إِلَى مَنْ هُوَ أَسْفَلَ مِنْكُمْ وَلاَ تَنْظُرُوا إِلَى مَنْ هُوَ فَوْقَكُمْ فَإِنَّهُ أَجْدَرُ أَنْ لاَ تَزْدَرُوا نِعْمَةَ اللَّهِ عَلَيْكُمْ",
        "fr": "Regardez ceux qui sont en dessous de vous et ne regardez pas ceux qui sont au-dessus : vous risquerez moins de mépriser les bienfaits d'Allah sur vous.",
        "ref": "at-Tirmidhī 2513",
        "grade": "ṣaḥīḥ (al-Albānī)"
      }
    ],
    "faire": [
      {
        "t": "Reconnaître le bienfait d'Allah à travers son mari",
        "detail": "Ne pas nier ce qu'Allah lui a facilité par lui.",
        "page": "p. 27"
      },
      {
        "t": "Remercier les gens",
        "detail": "« N'est pas reconnaissant envers Allah celui qui ne l'est pas envers les gens. »",
        "ref": "Abū Dāwūd 4811",
        "page": "p. 27"
      },
      {
        "t": "Demander souvent pardon et faire l'aumône",
        "detail": "Le Prophète ﷺ l'a recommandé aux femmes.",
        "ref": "al-Bukhārī 304",
        "page": "p. 23"
      },
      {
        "t": "Comparer vers le bas",
        "detail": "Cela préserve de mépriser ce que son foyer possède.",
        "ref": "at-Tirmidhī 2513"
      }
    ],
    "eviter": [
      {
        "t": "Dire « je n'ai jamais rien vu de bon de toi »",
        "detail": "Le Prophète ﷺ a mis en garde : sous l'effet de la colère, une femme renie tout ce qu'elle a reçu.",
        "ref": "al-Adab al-mufrad 1048",
        "page": "p. 27"
      },
      {
        "t": "Ne pas remercier son mari",
        "detail": "« Allah ne regarde pas une femme qui ne remercie pas son mari alors qu'elle ne peut se passer de lui. »",
        "ref": "an-Nasāʾī, al-Kubrā 9135",
        "page": "p. 28"
      },
      {
        "t": "Renier le bien pour une seule déception",
        "detail": "Des années de bonté ne s'effacent pas pour un moment.",
        "ref": "al-Bukhārī 29"
      }
    ],
    "action": "Remercier pour une chose précise chaque jour.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 27"
      }
    ],
    "chapitre": "Ne pas renier les bienfaits",
    "savants": [
      {
        "t": "As-Saʿdī : ce qu'est la reconnaissance",
        "detail": "Son commentaire du verset 14:7.",
        "ref": "Tafsīr as-Saʿdī",
        "ar": "والشكر: هو اعتراف القلب بنعم الله والثناء على الله بها وصرفها في مرضاة الله تعالى",
        "href": "https://quran.com/14:7/tafsirs/ar-tafseer-al-saddi",
        "trad": "La reconnaissance, c'est que le cœur reconnaisse les bienfaits d'Allah, qu'on en loue Allah, et qu'on les emploie dans ce qu'Il agrée."
      }
    ]
  },
  {
    "id": "respect",
    "titre": "Le respecter sans lui faire de tort",
    "paroles": [
      {
        "texte": "Le droit du mari est encore plus grand s'il est un homme vertueux, pieux, attaché à sa religion, qui veille à l'adoration d'Allah et à Son obéissance.",
        "page": "28"
      }
    ],
    "preuves": [
      {
        "type": "hadith",
        "ar": "لاَ تُؤْذِي امْرَأَةٌ زَوْجَهَا فِي الدُّنْيَا إِلاَّ قَالَتْ زَوْجَتُهُ مِنَ الْحُورِ الْعِينِ لاَ تُؤْذِيهِ قَاتَلَكِ اللَّهُ فَإِنَّمَا هُوَ عِنْدَكِ دَخِيلٌ يُوشِكُ أَنْ يُفَارِقَكِ إِلَيْنَا",
        "fr": "Aucune femme ne fait du tort à son mari en ce monde sans que son épouse du Paradis ne dise : « Ne lui fais pas de tort ! Il n'est chez toi qu'un hôte, bientôt il te quittera pour nous. »",
        "ref": "at-Tirmidhī 1174",
        "grade": "ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "coran",
        "key": "17:53",
        "fr": "Dis à Mes serviteurs de dire ce qu'il y a de meilleur : Satan sème la discorde entre eux…",
        "ar": "وَقُل لِّعِبَادِى يَقُولُوا۟ ٱلَّتِى هِىَ أَحْسَنُ ۚ إِنَّ ٱلشَّيْطَـٰنَ يَنزَغُ بَيْنَهُمْ ۚ إِنَّ ٱلشَّيْطَـٰنَ كَانَ لِلْإِنسَـٰنِ عَدُوًّا مُّبِينًا",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "والقول الحسن داع لكل خلق جميل وعمل صالح فإن من ملك لسانه ملك جميع أمره.",
            "fr": "La bonne parole conduit à tout beau caractère et à toute bonne œuvre : qui maîtrise sa langue maîtrise toutes ses affaires.",
            "ref": "Tafsīr as-Saʿdī, Coran 17:53",
            "href": "https://quran.com/17:53/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "لَيْسَ الْمُؤْمِنُ بِالطَّعَّانِ وَلاَ اللَّعَّانِ وَلاَ الْفَاحِشِ وَلاَ الْبَذِيءِ",
        "fr": "Le croyant n'est ni un dénigreur, ni un maudisseur, ni un grossier, ni un indécent.",
        "ref": "at-Tirmidhī 1977",
        "grade": "ṣaḥīḥ (al-Albānī)"
      }
    ],
    "faire": [
      {
        "t": "Connaître sa valeur et son droit",
        "detail": "Le respecter et lui reconnaître sa place.",
        "page": "p. 28"
      },
      {
        "t": "Redoubler d'égards s'il est pieux",
        "detail": "Le droit du mari est plus grand s'il veille à l'adoration et à l'obéissance d'Allah.",
        "page": "p. 28"
      },
      {
        "t": "Acquitter son droit",
        "detail": "Le même hadith dit qu'elle n'a pas rempli le droit de son mari si elle ne répond pas à sa demande, même installée sur une selle de monture.",
        "ref": "aṭ-Ṭabarānī, al-Kabīr (ṣaḥīḥ selon al-Albānī)",
        "page": "p. 28"
      },
      {
        "t": "Se souvenir qu'il n'est que de passage",
        "detail": "Les épouses du Paradis disent : « Il n'est chez toi qu'un hôte. »",
        "ref": "at-Tirmidhī 1174",
        "page": "p. 29"
      },
      {
        "t": "Choisir la meilleure parole",
        "detail": "Même en désaccord, sans insulte ni mépris.",
        "ref": "Coran 17:53"
      }
    ],
    "eviter": [
      {
        "t": "Lui faire du tort",
        "detail": "Le cheikh y voit un avertissement sévère pour les femmes qui nuisent à leur mari.",
        "ref": "at-Tirmidhī 1174",
        "page": "p. 28-29"
      },
      {
        "t": "L'insulter ou se moquer de lui",
        "detail": "Le Coran interdit la moquerie et les surnoms blessants.",
        "ref": "Coran 49:11"
      },
      {
        "t": "Dire ses défauts aux autres",
        "detail": "C'est de la médisance, même si c'est vrai.",
        "ref": "Muslim 2589"
      }
    ],
    "action": "Dire du bien de lui devant les enfants.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 28"
      }
    ],
    "chapitre": "Respecter son mari et connaître son rang",
    "savants": [
      {
        "t": "As-Saʿdī : la parole maîtrisée",
        "detail": "Son commentaire du verset 17:53.",
        "ref": "Tafsīr as-Saʿdī",
        "ar": "والقول الحسن داع لكل خلق جميل وعمل صالح فإن من ملك لسانه ملك جميع أمره",
        "href": "https://quran.com/17:53/tafsirs/ar-tafseer-al-saddi",
        "trad": "La bonne parole appelle à tout beau caractère et à toute bonne œuvre : celui qui maîtrise sa langue maîtrise toute son affaire."
      }
    ]
  },
  {
    "id": "enfants-pudeur-secret",
    "titre": "Les enfants et le secret",
    "paroles": [
      {
        "texte": "Si Allah lui accorde et l'honore d'enfants, elle est juste entre eux.",
        "page": "29"
      },
      {
        "texte": "Elle demeure dans sa maison, ne multiplie pas les allées et venues, et si elle sort, ce n'est que pour un besoin (…) ; elle baisse le regard et préserve sa chasteté.",
        "page": "29"
      },
      {
        "texte": "Ne pas divulguer le secret du mari ni les choses intimes entre les époux, même s'ils se séparent et que l'entente ne s'est pas réalisée : chacun des deux doit craindre Allah à ce sujet.",
        "page": "30"
      }
    ],
    "preuves": [
      {
        "type": "hadith",
        "ar": "اعْدِلُوا بَيْنَ أَوْلاَدِكُمْ اعْدِلُوا بَيْنَ أَبْنَائِكُمْ",
        "fr": "Soyez justes entre vos enfants.",
        "ref": "Abū Dāwūd 3544",
        "grade": "ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "إِنَّ مِنْ أَشَرِّ النَّاسِ عِنْدَ اللَّهِ مَنْزِلَةً يَوْمَ الْقِيَامَةِ الرَّجُلَ يُفْضِي إِلَى امْرَأَتِهِ وَتُفْضِي إِلَيْهِ ثُمَّ يَنْشُرُ سِرَّهَا",
        "fr": "Parmi les gens qui auront la pire place auprès d'Allah au Jour de la résurrection : l'homme qui s'unit à sa femme et elle à lui, puis qui divulgue son secret.",
        "ref": "Muslim 1437"
      },
      {
        "type": "coran",
        "key": "66:6",
        "fr": "Ô vous qui croyez ! Préservez-vous, vous et vos familles, d'un Feu dont le combustible est les gens et les pierres…",
        "ar": "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ قُوٓا۟ أَنفُسَكُمْ وَأَهْلِيكُمْ نَارًا وَقُودُهَا ٱلنَّاسُ وَٱلْحِجَارَةُ عَلَيْهَا مَلَـٰٓئِكَةٌ غِلَاظٌ شِدَادٌ لَّا يَعْصُونَ ٱللَّهَ مَآ أَمَرَهُمْ وَيَفْعَلُونَ مَا يُؤْمَرُونَ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "ووقاية الأهل [والأولاد] ، بتأديبهم وتعليمهم، وإجبارهم على أمر الله",
            "fr": "Préserver sa famille et ses enfants, c'est les éduquer, les instruire et les obliger à suivre l'ordre d'Allah.",
            "ref": "Tafsīr as-Saʿdī, Coran 66:6",
            "href": "https://quran.com/66:6/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "coran",
        "key": "24:59",
        "fr": "Et quand les enfants parmi vous atteignent la puberté, qu'ils demandent la permission d'entrer, comme le faisaient leurs aînés…",
        "ar": "وَإِذَا بَلَغَ ٱلْأَطْفَـٰلُ مِنكُمُ ٱلْحُلُمَ فَلْيَسْتَـْٔذِنُوا۟ كَمَا ٱسْتَـْٔذَنَ ٱلَّذِينَ مِن قَبْلِهِمْ ۚ كَذَٰلِكَ يُبَيِّنُ ٱللَّهُ لَكُمْ ءَايَـٰتِهِۦ ۗ وَٱللَّهُ عَلِيمٌ حَكِيمٌ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "ولا يمكن ذلك، إلا بالتعليم والتأديب",
            "fr": "Cela (que les enfants demandent la permission) n'est possible que par l'enseignement et l'éducation.",
            "ref": "Tafsīr as-Saʿdī, Coran 24:59",
            "href": "https://quran.com/24:59/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      }
    ],
    "faire": [
      {
        "t": "Être juste entre les enfants",
        "detail": "« Soyez justes entre vos enfants » (répété deux fois).",
        "ref": "Abū Dāwūd 3544",
        "page": "p. 29"
      },
      {
        "t": "Sortir pour un besoin",
        "detail": "Rester chez elle et ne pas multiplier les allées et venues.",
        "ref": "Coran 33:33",
        "page": "p. 29"
      },
      {
        "t": "Baisser le regard et préserver sa chasteté",
        "detail": "Et sortir sans s'exhiber.",
        "ref": "Coran 24:31",
        "page": "p. 29"
      },
      {
        "t": "Garder le secret du couple, même après une séparation",
        "detail": "Chacun des deux doit craindre Allah à ce sujet.",
        "page": "p. 30-31"
      },
      {
        "t": "Apprendre aux enfants à demander la permission",
        "detail": "Avant d'entrer dans la chambre des parents, selon leur âge.",
        "ref": "Coran 24:59"
      }
    ],
    "eviter": [
      {
        "t": "Préférer un enfant",
        "detail": "Cela va contre l'ordre de justice.",
        "ref": "al-Bukhārī 2587",
        "page": "p. 29"
      },
      {
        "t": "Raconter l'intimité aux amies et collègues",
        "detail": "Le Prophète ﷺ l'a comparé à un démon qui rencontre une démone sur la route sous les yeux des gens.",
        "ref": "Aḥmad 27583",
        "page": "p. 30-31"
      },
      {
        "t": "Sortir parée (tabarruj)",
        "detail": "Le cheikh le met parmi les qualités contraires à la femme vertueuse.",
        "page": "p. 29"
      }
    ],
    "action": "Accorder à chaque enfant un moment à lui.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 29-30"
      }
    ],
    "chapitre": "Les enfants, la maison et le secret",
    "savants": [
      {
        "t": "As-Saʿdī : protéger les siens",
        "detail": "Son commentaire du verset 66:6.",
        "ref": "Tafsīr as-Saʿdī",
        "ar": "ووقاية الأهل [والأولاد]، بتأديبهم وتعليمهم، وإجبارهم على أمر الله",
        "href": "https://quran.com/66:6/tafsirs/ar-tafseer-al-saddi",
        "trad": "Protéger la famille et les enfants, c'est les éduquer, les instruire et les amener à respecter l'ordre d'Allah."
      }
    ]
  },
  {
    "id": "pudeur-tenue",
    "titre": "La pudeur et la tenue",
    "pourquoi": "Le voile est une adoration, pas seulement une coutume.",
    "preuves": [
      {
        "type": "coran",
        "key": "24:31",
        "fr": "Baisser le regard, préserver sa chasteté, rabattre son voile, ne pas attirer l'attention.",
        "ar": "وَقُل لِّلْمُؤْمِنَـٰتِ يَغْضُضْنَ مِنْ أَبْصَـٰرِهِنَّ وَيَحْفَظْنَ فُرُوجَهُنَّ وَلَا يُبْدِينَ زِينَتَهُنَّ إِلَّا مَا ظَهَرَ مِنْهَا ۖ وَلْيَضْرِبْنَ بِخُمُرِهِنَّ عَلَىٰ جُيُوبِهِنَّ ۖ وَلَا يُبْدِينَ زِينَتَهُنَّ إِلَّا لِبُعُولَتِهِنَّ أَوْ ءَابَآئِهِنَّ أَوْ ءَابَآءِ بُعُولَتِهِنَّ أَوْ أَبْنَآئِهِنَّ أَوْ أَبْنَآءِ بُعُولَتِهِنَّ أَوْ إِخْوَٰنِهِنَّ أَوْ بَنِىٓ إِخْوَٰنِهِنَّ أَوْ بَنِىٓ أَخَوَٰتِهِنَّ أَوْ نِسَآئِهِنَّ أَوْ مَا مَلَكَتْ أَيْمَـٰنُهُنَّ أَوِ ٱلتَّـٰبِعِينَ غَيْرِ أُو۟لِى ٱلْإِرْبَةِ مِنَ ٱلرِّجَالِ أَوِ ٱلطِّفْلِ ٱلَّذِينَ لَمْ يَظْهَرُوا۟ عَلَىٰ عَوْرَٰتِ ٱلنِّسَآءِ ۖ وَلَا يَضْرِبْنَ بِأَرْجُلِهِنَّ لِيُعْلَمَ مَا يُخْفِينَ مِن زِينَتِهِنَّ ۚ وَتُوبُوٓا۟ إِلَى ٱللَّهِ جَمِيعًا أَيُّهَ ٱلْمُؤْمِنُونَ لَعَلَّكُمْ تُفْلِحُونَ",
        "explications": [
          {
            "qui": "Ce que firent les femmes à la descente du verset (ʿĀʾisha)",
            "ar": "يَرْحَمُ اللَّهُ نِسَاءَ الْمُهَاجِرَاتِ الأُوَلَ، لَمَّا أَنْزَلَ اللَّهُ {وَلْيَضْرِبْنَ بِخُمُرِهِنَّ عَلَى جُيُوبِهِنَّ} شَقَّقْنَ مُرُوطَهُنَّ فَاخْتَمَرْنَ بِها",
            "fr": "Qu'Allah fasse miséricorde aux premières émigrées ! Quand Allah a fait descendre « qu'elles rabattent leurs voiles sur leurs poitrines », elles ont déchiré leurs pagnes et s'en sont couvertes.",
            "ref": "al-Bukhārī 4758"
          },
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "{ وَلْيَضْرِبْنَ بِخُمُرِهِنَّ عَلَى جُيُوبِهِنَّ } وهذا لكمال الاستتار، ويدل ذلك على أن الزينة التي يحرم إبداؤها، يدخل فيها جميع البدن، كما ذكرنا.",
            "fr": "« Qu'elles rabattent leurs voiles sur leurs poitrines » : c'est pour que la femme soit complètement couverte ; cela montre que la parure qu'il est interdit de montrer englobe tout le corps.",
            "ref": "Tafsīr as-Saʿdī, Coran 24:31",
            "href": "https://quran.com/24:31/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "coran",
        "key": "33:59",
        "fr": "Ramener sur elles leurs grands voiles (jalābīb).",
        "ar": "يَـٰٓأَيُّهَا ٱلنَّبِىُّ قُل لِّأَزْوَٰجِكَ وَبَنَاتِكَ وَنِسَآءِ ٱلْمُؤْمِنِينَ يُدْنِينَ عَلَيْهِنَّ مِن جَلَـٰبِيبِهِنَّ ۚ ذَٰلِكَ أَدْنَىٰٓ أَن يُعْرَفْنَ فَلَا يُؤْذَيْنَ ۗ وَكَانَ ٱللَّهُ غَفُورًا رَّحِيمًا",
        "explications": [
          {
            "qui": "Ce que firent les femmes des Anṣār (Umm Salama)",
            "ar": "لَمَّا نَزَلَتْ { يُدْنِينَ عَلَيْهِنَّ مِنْ جَلاَبِيبِهِنَّ } خَرَجَ نِسَاءُ الأَنْصَارِ كَأَنَّ عَلَى رُءُوسِهِنَّ الْغِرْبَانُ مِنَ الأَكْسِيَةِ",
            "fr": "Quand est descendu « qu'elles ramènent sur elles leurs grands voiles », les femmes des Anṣār sortirent comme si elles avaient des corbeaux sur la tête, à cause de leurs vêtements (sombres).",
            "ref": "Abū Dāwūd 4101",
            "grade": "ṣaḥīḥ (al-Albānī)"
          },
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "{ ذَلِكَ أَدْنَى أَنْ يُعْرَفْنَ فَلَا يُؤْذَيْنَ } دل على وجود أذية، إن لم يحتجبن، وذلك، لأنهن إذا لم يحتجبن، ربما ظن أنهن غير عفيفات، فيتعرض لهن من في قلبه مرض، فيؤذيهن",
            "fr": "La sagesse : être reconnues et ne pas être importunées. Sans cela, on pourrait croire qu'elles ne sont pas chastes, et celui qui a le cœur malade s'en prendrait à elles.",
            "ref": "Tafsīr as-Saʿdī, Coran 33:59",
            "href": "https://quran.com/33:59/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "coran",
        "key": "33:32",
        "fr": "Parler dignement, sans voix langoureuse.",
        "ar": "يَـٰنِسَآءَ ٱلنَّبِىِّ لَسْتُنَّ كَأَحَدٍ مِّنَ ٱلنِّسَآءِ ۚ إِنِ ٱتَّقَيْتُنَّ فَلَا تَخْضَعْنَ بِٱلْقَوْلِ فَيَطْمَعَ ٱلَّذِى فِى قَلْبِهِۦ مَرَضٌ وَقُلْنَ قَوْلًا مَّعْرُوفًا",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "{ فَلَا تَخْضَعْنَ بِالْقَوْلِ } أي: في مخاطبة الرجال، أو بحيث يسمعون فَتَلِنَّ في ذلك، وتتكلمن بكلام رقيق يدعو ويطمع { الَّذِي فِي قَلْبِهِ مَرَضٌ } أي: مرض شهوة الزنا",
            "fr": "« Ne soyez pas trop complaisantes dans votre langage » : en parlant aux hommes, ou là où ils entendent, pas de voix douce et tendre qui fasse espérer celui qui a au cœur la maladie du désir interdit.",
            "ref": "Tafsīr as-Saʿdī, Coran 33:32",
            "href": "https://quran.com/33:32/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "coran",
        "key": "33:53",
        "ar": "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تَدْخُلُوا۟ بُيُوتَ ٱلنَّبِىِّ إِلَّآ أَن يُؤْذَنَ لَكُمْ إِلَىٰ طَعَامٍ غَيْرَ نَـٰظِرِينَ إِنَىٰهُ وَلَـٰكِنْ إِذَا دُعِيتُمْ فَٱدْخُلُوا۟ فَإِذَا طَعِمْتُمْ فَٱنتَشِرُوا۟ وَلَا مُسْتَـْٔنِسِينَ لِحَدِيثٍ ۚ إِنَّ ذَٰلِكُمْ كَانَ يُؤْذِى ٱلنَّبِىَّ فَيَسْتَحْىِۦ مِنكُمْ ۖ وَٱللَّهُ لَا يَسْتَحْىِۦ مِنَ ٱلْحَقِّ ۚ وَإِذَا سَأَلْتُمُوهُنَّ مَتَـٰعًا فَسْـَٔلُوهُنَّ مِن وَرَآءِ حِجَابٍ ۚ ذَٰلِكُمْ أَطْهَرُ لِقُلُوبِكُمْ وَقُلُوبِهِنَّ ۚ وَمَا كَانَ لَكُمْ أَن تُؤْذُوا۟ رَسُولَ ٱللَّهِ وَلَآ أَن تَنكِحُوٓا۟ أَزْوَٰجَهُۥ مِنۢ بَعْدِهِۦٓ أَبَدًا ۚ إِنَّ ذَٰلِكُمْ كَانَ عِندَ ٱللَّهِ عَظِيمًا",
        "fr": "Passage cité par cheikh al-Badr (p. 56) : « Et si vous leur demandez quelque objet, demandez-le de derrière un rideau : c'est plus pur pour vos cœurs et les leurs. » (Le verset parle des épouses du Prophète ﷺ.)",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "{ ذَلِكُمْ أَطْهَرُ لِقُلُوبِكُمْ وَقُلُوبِهِنَّ } لأنه أبعد عن الريبة، وكلما بعد الإنسان عن الأسباب الداعية إلى الشر، فإنه أسلم له، وأطهر لقلبه.",
            "fr": "« C'est plus pur pour vos cœurs et les leurs » : c'est plus éloigné du soupçon ; plus on s'éloigne de ce qui mène au mal, plus c'est sûr et pur pour le cœur.",
            "ref": "Tafsīr as-Saʿdī, Coran 33:53",
            "href": "https://quran.com/33:53/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "coran",
        "key": "24:30",
        "fr": "L'homme aussi doit baisser le regard.",
        "ar": "قُل لِّلْمُؤْمِنِينَ يَغُضُّوا۟ مِنْ أَبْصَـٰرِهِمْ وَيَحْفَظُوا۟ فُرُوجَهُمْ ۚ ذَٰلِكَ أَزْكَىٰ لَهُمْ ۗ إِنَّ ٱللَّهَ خَبِيرٌۢ بِمَا يَصْنَعُونَ",
        "explications": [
          {
            "qui": "Ce que le Prophète ﷺ a dit du regard soudain (Jarīr)",
            "ar": "سَأَلْتُ رَسُولَ اللَّهِ صلى الله عليه وسلم عَنْ نَظْرَةِ الْفَجْأَةِ فَقَالَ  \" اصْرِفْ بَصَرَكَ",
            "fr": "J'ai interrogé le Messager d'Allah ﷺ sur le regard qui tombe par surprise ; il a dit : « Détourne ton regard. »",
            "ref": "Abū Dāwūd 2148",
            "grade": "ṣaḥīḥ (al-Albānī)"
          },
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "ومن غض بصره عن المحرم، أنار الله بصيرته",
            "fr": "Celui qui baisse son regard devant l'interdit, Allah éclaire sa clairvoyance.",
            "ref": "Tafsīr as-Saʿdī, Coran 24:30",
            "href": "https://quran.com/24:30/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "الْمَرْأَةُ عَوْرَةٌ فَإِذَا خَرَجَتِ اسْتَشْرَفَهَا الشَّيْطَانُ",
        "fr": "La femme est une ʿawra (à préserver) ; quand elle sort, le diable la guette.",
        "ref": "Tirmidhī 1173",
        "grade": "ḥasan gharīb selon at-Tirmidhī ; ṣaḥīḥ selon al-Albānī"
      },
      {
        "type": "hadith",
        "ar": "صِنْفَانِ مِنْ أَهْلِ النَّارِ لَمْ أَرَهُمَا قَوْمٌ مَعَهُمْ سِيَاطٌ كَأَذْنَابِ الْبَقَرِ يَضْرِبُونَ بِهَا النَّاسَ وَنِسَاءٌ كَاسِيَاتٌ عَارِيَاتٌ مُمِيلاَتٌ مَائِلاَتٌ رُءُوسُهُنَّ كَأَسْنِمَةِ الْبُخْتِ الْمَائِلَةِ لاَ يَدْخُلْنَ الْجَنَّةَ وَلاَ يَجِدْنَ رِيحَهَا وَإِنَّ رِيحَهَا لَيُوجَدُ مِنْ مَسِيرَةِ كَذَا وَكَذَا",
        "fr": "Il y a deux sortes de gens du Feu que je n'ai pas vues : des gens avec des fouets semblables à des queues de vaches, avec lesquels ils frappent les gens ; et des femmes vêtues et pourtant nues, qui font pencher et qui penchent, la tête comme la bosse inclinée d'un chameau. Elles n'entreront pas au Paradis et n'en sentiront pas l'odeur, alors que son odeur se sent à telle et telle distance.",
        "ref": "Muslim 2128",
        "explications": [
          {
            "qui": "« Vêtues et pourtant nues » : explication citée par cheikh al-Badr",
            "fr": "C'est la femme qui porte ce qui ne la couvre pas : habillée, mais en réalité découverte. Par exemple un vêtement fin qui laisse voir la peau, un vêtement serré qui dessine le corps, ou un vêtement court qui ne couvre pas une partie des membres.",
            "ref": "Takrīm al-Islām, p. 71 (citation relayée, fatwa du Comité permanent)"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "إِذَا شَهِدَتْ إِحْدَاكُنَّ الْمَسْجِدَ فَلاَ تَمَسَّ طِيبًا",
        "fr": "Lorsque l'une de vous vient à la mosquée, qu'elle ne mette pas de parfum.",
        "ref": "Muslim 443"
      },
      {
        "type": "hadith",
        "ar": "لَعَنَ رَسُولُ اللَّهِ صلى الله عليه وسلم الْمُتَشَبِّهِينَ مِنَ الرِّجَالِ بِالنِّسَاءِ، وَالْمُتَشَبِّهَاتِ مِنَ النِّسَاءِ بِالرِّجَالِ",
        "fr": "Le Messager d'Allah ﷺ a maudit les hommes qui imitent les femmes et les femmes qui imitent les hommes.",
        "ref": "al-Bukhārī 5885"
      },
      {
        "type": "hadith",
        "ar": "لاَ تَمْنَعُوا إِمَاءَ اللَّهِ مَسَاجِدَ اللَّهِ",
        "fr": "N'empêchez pas les servantes d'Allah d'aller aux mosquées d'Allah.",
        "ref": "Muslim 442"
      },
      {
        "type": "hadith",
        "ar": "لاَ يَخْلُوَنَّ رَجُلٌ بِامْرَأَةٍ إِلاَّ مَعَ ذِي مَحْرَمٍ. فَقَامَ رَجُلٌ فَقَالَ يَا رَسُولَ اللَّهِ امْرَأَتِي خَرَجَتْ حَاجَّةً وَاكْتُتِبْتُ فِي غَزْوَةِ كَذَا وَكَذَا. قَالَ ارْجِعْ فَحُجَّ مَعَ امْرَأَتِكَ",
        "fr": "Qu'aucun homme ne reste seul avec une femme, sauf en présence d'un maḥram. » Un homme se leva et dit : « Ô Messager d'Allah, ma femme est partie pour le pèlerinage et je suis inscrit pour telle expédition. » Il dit : « Retourne et fais le pèlerinage avec ta femme.",
        "ref": "al-Bukhārī 5233"
      },
      {
        "type": "hadith",
        "ar": "لاَ يَحِلُّ لاِمْرَأَةٍ تُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ تُسَافِرُ مَسِيرَةَ يَوْمٍ إِلاَّ مَعَ ذِي مَحْرَمٍ",
        "fr": "Il n'est pas permis à une femme qui croit en Allah et au Jour dernier de voyager un jour sans un maḥram.",
        "ref": "Muslim 1339"
      },
      {
        "type": "hadith",
        "ar": "مَنْ جَرَّ ثَوْبَهُ خُيَلاَءَ لَمْ يَنْظُرِ اللَّهُ إِلَيْهِ يَوْمَ الْقِيَامَةِ \" . فَقَالَتْ أُمُّ سَلَمَةَ فَكَيْفَ يَصْنَعْنَ النِّسَاءُ بِذُيُولِهِنَّ قَالَ \" يُرْخِينَ شِبْرًا \" . فَقَالَتْ إِذًا تَنْكَشِفَ أَقْدَامُهُنَّ . قَالَ \" فَيُرْخِينَهُ ذِرَاعًا لاَ يَزِدْنَ عَلَيْهِ",
        "fr": "« Celui qui laisse traîner son vêtement par orgueil, Allah ne le regardera pas au Jour de la Résurrection. » Umm Salama demanda : « Et les femmes, que font-elles du bas de leur robe ? » Il dit : « Qu'elles le laissent descendre d'un empan. » Elle dit : « Alors leurs pieds se découvriront. » Il dit : « Qu'elles le laissent descendre d'une coudée, sans dépasser. »",
        "ref": "Tirmidhī 1731",
        "grade": "ḥasan ṣaḥīḥ (at-Tirmidhī)"
      }
    ],
    "faire": [
      {
        "t": "Se voiler devant les hommes étrangers",
        "detail": "Couvrir le corps et la parure (voir la divergence sur le visage).",
        "ref": "Coran 33:59",
        "page": "p. TK 55"
      },
      {
        "t": "Porter un vêtement ample et épais",
        "detail": "Ni moulant ni transparent.",
        "ref": "Muslim 2128",
        "page": "p. HJ 75-77"
      },
      {
        "t": "Parler dignement",
        "detail": "Sans voix langoureuse, quand elle a un besoin de parler.",
        "ref": "Coran 33:32",
        "page": "p. TK 56"
      },
      {
        "t": "Sortir pour un besoin",
        "detail": "« Restez dans vos maisons » : parole adressée d'abord aux épouses du Prophète ﷺ, que le cheikh étend aux croyantes.",
        "ref": "Coran 33:33",
        "page": "p. TK 56"
      },
      {
        "t": "Voyager avec un maḥram",
        "detail": "",
        "ref": "Muslim 1339",
        "page": "p. TK 57"
      },
      {
        "t": "Baisser le regard",
        "detail": "",
        "ref": "Coran 24:31",
        "page": "p. TK 58"
      },
      {
        "t": "Garder ses prières et l'obéissance à Allah",
        "detail": "",
        "ref": "Coran 33:33",
        "page": "p. TK 59"
      },
      {
        "t": "Devant les femmes et les maḥārim",
        "detail": "Ne laisser paraître que ce qui apparaît d'ordinaire à la maison : tête, mains, cou, pieds.",
        "page": "p. TK 70",
        "ref": "Coran 24:31"
      },
      {
        "t": "Les responsables de famille",
        "detail": "Craindre Allah au sujet des femmes à leur charge, et ne pas les laisser porter des vêtements qui dévoilent.",
        "page": "p. TK 72"
      }
    ],
    "eviter": [
      {
        "t": "Rester seule avec un homme étranger",
        "detail": "",
        "ref": "al-Bukhārī 5233",
        "page": "p. TK 57"
      },
      {
        "t": "Se mêler aux hommes",
        "detail": "",
        "ref": "Muslim 440",
        "page": "p. TK 57"
      },
      {
        "t": "Se parfumer pour sortir",
        "detail": "Même pour aller à la mosquée.",
        "ref": "Muslim 443",
        "page": "p. TK 58"
      },
      {
        "t": "Attirer l'attention",
        "detail": "Comme frapper des pieds pour faire connaître ses parures cachées.",
        "ref": "Coran 24:31",
        "page": "p. TK 58"
      },
      {
        "t": "Imiter la tenue des hommes",
        "detail": "",
        "ref": "al-Bukhārī 5885",
        "page": "p. HJ 77"
      },
      {
        "t": "Porter un vêtement propre aux non-musulmans",
        "detail": "",
        "ref": "Muslim 2077",
        "page": "p. HJ 77"
      },
      {
        "t": "Imiter un autre peuple",
        "detail": "« Celui qui imite un peuple en fait partie. »",
        "page": "p. TK 70",
        "ref": "Abū Dāwūd 4031"
      }
    ],
    "action": "Vérifier une de ses tenues avec ces conditions.",
    "divergence": "Le visage : les savants divergent. Aṭ-Ṭarīfī (p. 79) rapporte un accord sur le fait que la jeune femme le couvre quand on craint la tentation, et que le couvrir est légiféré ; hors de ce cas, le désaccord porte sur obligatoire ou recommandé. Il défend l'obligation, et al-Badr (Takrīm, p. 55) inclut tout le corps dans le ḥijāb. D'autres savants, dont al-Albānī (« Jilbāb al-marʾa al-muslima »), ne le jugent pas obligatoire (mention ajoutée, hors de ces deux livres, à vérifier).",
    "sources": [
      {
        "livre": "HJ",
        "pages": "p. 27-29, 75-79"
      },
      {
        "livre": "TK",
        "pages": "p. 55-59, 66-72"
      }
    ],
    "chapitre": "La protection de la femme : voile et convenances",
    "conditions": [
      {
        "t": "1. Épais",
        "detail": "Il ne laisse pas voir ce qui est dessous, et ne colle pas au corps. Cité par al-Badr d'après la fatwa du Comité permanent (Arabie saoudite).",
        "page": "p. TK 67"
      },
      {
        "t": "2. Ample et couvrant tout le corps",
        "detail": "Il ne dessine pas les formes.",
        "page": "p. TK 67"
      },
      {
        "t": "3. Ouvert seulement devant, avec des manches resserrées",
        "detail": "",
        "page": "p. TK 67"
      },
      {
        "t": "4. Sans parure qui attire le regard",
        "detail": "Ni dessins, ni ornements, ni inscriptions, ni signes.",
        "page": "p. TK 67"
      },
      {
        "t": "5. Ne pas ressembler à la tenue propre aux non-musulmanes ni à celle des hommes",
        "detail": "",
        "page": "p. TK 68"
      },
      {
        "t": "6. La ʿabāʾa se pose dès le haut de la tête",
        "detail": "Et non sur les épaules.",
        "page": "p. TK 68"
      }
    ]
  },
  {
    "id": "petits-gestes",
    "titre": "Les petits gestes du quotidien",
    "faire": [
      {
        "t": "Sourire",
        "detail": "Organiser son temps selon son retour et se préparer à l'accueillir avec un visage rayonnant.",
        "ref": "procédé 1",
        "page": "p. 9"
      },
      {
        "t": "Corriger avec finesse",
        "detail": "Éviter « tu fais n'importe quoi ! » ; parfois le silence vaut mieux que la parole.",
        "ref": "procédé 3",
        "page": "p. 11-12"
      },
      {
        "t": "Offrir des cadeaux",
        "detail": "Même sans occasion et même peu chers : ils effacent la rancune.",
        "ref": "procédé 4",
        "page": "p. 13"
      },
      {
        "t": "Prendre soin de la maison",
        "detail": "Un intérieur propre et un climat de repos, pour qu'il n'aille pas chercher ailleurs.",
        "ref": "procédé 5",
        "page": "p. 14"
      },
      {
        "t": "Lui citer ses qualités",
        "detail": "Féliciter d'abord pour ce qu'il fait de bien, puis demander le changement.",
        "ref": "procédé 9",
        "page": "p. 19"
      },
      {
        "t": "Exprimer son amour",
        "detail": "Même s'il le sait, le lui redire entretient l'amour.",
        "ref": "procédé 11",
        "page": "p. 22"
      },
      {
        "t": "Faire le premier pas après une dispute",
        "detail": "Aller vers lui et mettre sa main dans la sienne avant de dormir.",
        "ref": "procédé 16",
        "page": "p. 29-30"
      },
      {
        "t": "Être reconnaissante",
        "detail": "Remercier par la parole et par les actes, même pour ce qu'il doit.",
        "ref": "procédé 22",
        "page": "p. 38-39"
      },
      {
        "t": "Aider à son travail si c'est possible",
        "detail": "Partager un projet rapproche les époux.",
        "ref": "procédé 29",
        "page": "p. 51"
      },
      {
        "t": "Être économe",
        "detail": "Ni avare ni prodigue.",
        "ref": "procédé 33",
        "page": "p. 55"
      },
      {
        "t": "Le réconforter dans l'épreuve",
        "detail": "Comme Khadīja : l'apaiser et lui rappeler l'espoir.",
        "ref": "procédé 34",
        "page": "p. 56-57"
      },
      {
        "t": "Honorer sa famille et ses invités",
        "detail": "Les accueillir avec le sourire ; répondre au mal de la belle-mère par le bien.",
        "ref": "procédés 36-37",
        "page": "p. 59-62"
      },
      {
        "t": "L'aider à adorer Allah",
        "detail": "Lui rappeler le Coran, la prière à la mosquée, la prière de nuit.",
        "ref": "procédé 38",
        "page": "p. 63"
      },
      {
        "t": "L'écouter quand il rentre",
        "detail": "Le laisser parler de sa journée avant de lui parler de ses soucis.",
        "ref": "procédé 51",
        "page": "p. 79"
      },
      {
        "t": "Confier ses fatigues à Allah",
        "detail": "Le dhikr appris à Fāṭima avant de dormir.",
        "ref": "procédé 52",
        "page": "p. 80-82"
      }
    ],
    "eviter": [
      {
        "t": "L'accueillir par des réclamations",
        "detail": "Cela le pousse à fuir la maison.",
        "ref": "procédé 5",
        "page": "p. 14"
      },
      {
        "t": "Le soupçonner sans preuve",
        "detail": "La jalousie née du doute détruit les foyers.",
        "ref": "procédé 25",
        "page": "p. 44-45"
      },
      {
        "t": "Insister pour des dépenses",
        "detail": "Cela peut le pousser vers l'argent illicite.",
        "ref": "procédé 28",
        "page": "p. 49-50"
      },
      {
        "t": "Ressasser et refuser ses excuses",
        "detail": "Accepter même une excuse indirecte.",
        "ref": "procédé 30",
        "page": "p. 52"
      },
      {
        "t": "Se disputer devant les enfants",
        "detail": "Cela les déchire entre leurs deux parents.",
        "ref": "procédé 31",
        "page": "p. 53"
      },
      {
        "t": "Hausser la voix sur lui",
        "detail": "",
        "ref": "procédé 18",
        "page": "p. 33-34"
      },
      {
        "t": "Étaler les conflits à sa famille",
        "detail": "Au besoin, un seul proche honnête et discret.",
        "ref": "procédé 20",
        "page": "p. 36"
      },
      {
        "t": "Divulguer ses secrets",
        "detail": "",
        "ref": "procédé 45",
        "page": "p. 72-73"
      },
      {
        "t": "Le comparer à son père",
        "detail": "Chacun a sa personnalité.",
        "ref": "procédé 49",
        "page": "p. 77"
      },
      {
        "t": "Se refuser pour faire pression",
        "detail": "",
        "ref": "procédé 17",
        "page": "p. 31-32"
      }
    ],
    "preuves": [
      {
        "type": "hadith",
        "ar": "رَحِمَ اللَّهُ رَجُلاً قَامَ مِنَ اللَّيْلِ فَصَلَّى وَأَيْقَظَ امْرَأَتَهُ فَإِنْ أَبَتْ نَضَحَ فِي وَجْهِهَا الْمَاءَ رَحِمَ اللَّهُ امْرَأَةً قَامَتْ مِنَ اللَّيْلِ فَصَلَّتْ وَأَيْقَظَتْ زَوْجَهَا فَإِنْ أَبَى نَضَحَتْ فِي وَجْهِهِ الْمَاءَ",
        "fr": "Qu'Allah fasse miséricorde à un homme qui se lève la nuit, prie et réveille sa femme, et qui, si elle refuse, lui asperge le visage d'eau. Qu'Allah fasse miséricorde à une femme qui se lève la nuit, prie et réveille son mari, et qui, s'il refuse, lui asperge le visage d'eau.",
        "ref": "Abū Dāwūd 1308",
        "grade": "ḥasan ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "أَنَّ فَاطِمَةَ ـ عَلَيْهِمَا السَّلاَمُ ـ أَتَتِ النَّبِيَّ صلى الله عليه وسلم تَشْكُو إِلَيْهِ مَا تَلْقَى فِي يَدِهَا مِنَ الرَّحَى، وَبَلَغَهَا أَنَّهُ جَاءَهُ رَقِيقٌ فَلَمْ تُصَادِفْهُ، فَذَكَرَتْ ذَلِكَ لِعَائِشَةَ، فَلَمَّا جَاءَ أَخْبَرَتْهُ عَائِشَةُ ـ قَالَ ـ فَجَاءَنَا وَقَدْ أَخَذْنَا مَضَاجِعَنَا، فَذَهَبْنَا نَقُومُ فَقَالَ عَلَى مَكَانِكُمَا. فَجَاءَ فَقَعَدَ بَيْنِي وَبَيْنَهَا حَتَّى وَجَدْتُ بَرْدَ قَدَمَيْهِ عَلَى بَطْنِي فَقَالَ أَلاَ أَدُلُّكُمَا عَلَى خَيْرٍ مِمَّا سَأَلْتُمَا، إِذَا أَخَذْتُمَا مَضَاجِعَكُمَا ـ أَوْ أَوَيْتُمَا إِلَى فِرَاشِكُمَا ـ فَسَبِّحَا ثَلاَثًا وَثَلاَثِينَ، وَاحْمَدَا ثَلاَثًا وَثَلاَثِينَ، وَكَبِّرَا أَرْبَعًا وَثَلاَثِينَ، فَهْوَ خَيْرٌ لَكُمَا مِنْ خَادِمٍ",
        "fr": "ʿAlī : Fāṭima — que la paix soit sur eux — vint voir le Prophète ﷺ pour se plaindre de ce que la meule faisait à ses mains ; elle avait appris qu'il lui était arrivé des serviteurs, mais elle ne le trouva pas et en parla à ʿĀʾisha. Quand il rentra, ʿĀʾisha l'informa. Il vint chez nous alors que nous étions couchés ; nous voulûmes nous lever, mais il dit : « Restez à votre place. » Il s'assit entre elle et moi, au point que je sentis la fraîcheur de ses pieds sur mon ventre, et dit : « Voulez-vous que je vous indique mieux que ce que vous avez demandé ? Quand vous vous couchez, dites trente-trois fois “subḥān Allāh”, trente-trois fois “al-ḥamdu lillāh” et trente-quatre fois “Allāhu akbar” : c'est meilleur pour vous qu'un serviteur.",
        "ref": "al-Bukhārī 5361"
      },
      {
        "type": "hadith",
        "ar": "إِذَا الرَّجُلُ دَعَا زَوْجَتَهُ لِحَاجَتِهِ فَلْتَأْتِهِ وَإِنْ كَانَتْ عَلَى التَّنُّورِ",
        "fr": "Si l'homme appelle sa femme pour son besoin, qu'elle vienne, même si elle est au four.",
        "ref": "at-Tirmidhī 1160",
        "grade": "ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "لاَ تَحْقِرَنَّ مِنَ الْمَعْرُوفِ شَيْئًا وَلَوْ أَنْ تَلْقَى أَخَاكَ بِوَجْهٍ طَلْقٍ",
        "fr": "Ne méprise rien du bien, ne serait-ce que d'accueillir ton frère avec un visage souriant.",
        "ref": "Muslim 2626"
      },
      {
        "type": "hadith",
        "ar": "تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ",
        "fr": "Ton sourire au visage de ton frère est pour toi une aumône.",
        "ref": "at-Tirmidhī 1956",
        "grade": "ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "coran",
        "key": "3:159",
        "fr": "C'est par une miséricorde d'Allah que tu as été doux avec eux. Si tu avais été rude et dur de cœur, ils se seraient dispersés d'autour de toi…",
        "ar": "فَبِمَا رَحْمَةٍ مِّنَ ٱللَّهِ لِنتَ لَهُمْ ۖ وَلَوْ كُنتَ فَظًّا غَلِيظَ ٱلْقَلْبِ لَٱنفَضُّوا۟ مِنْ حَوْلِكَ ۖ فَٱعْفُ عَنْهُمْ وَٱسْتَغْفِرْ لَهُمْ وَشَاوِرْهُمْ فِى ٱلْأَمْرِ ۖ فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى ٱللَّهِ ۚ إِنَّ ٱللَّهَ يُحِبُّ ٱلْمُتَوَكِّلِينَ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "{ ولو كنت فظا } أي: سيئ الخلق { غليظ القلب } أي: قاسيه، { لانفضوا من حولك }",
            "fr": "« Si tu avais été rude » : de mauvais caractère, « au cœur dur », « ils se seraient dispersés d'autour de toi ».",
            "ref": "Tafsīr as-Saʿdī, Coran 3:159",
            "href": "https://quran.com/3:159/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      }
    ],
    "notes": [
      "Service à la maison : ʿĀdil Fatḥī ʿAbd-Allāh rapporte, d'après Ibn Taymiyya (citation relayée, p. 47-48), que l'épouse assure le service habituel pour une femme de sa condition et de sa santé. Il ajoute que le mari doit aider quand cela dépasse ses capacités (p. 83)."
    ],
    "action": "Choisir un de ces gestes et le faire chaque jour.",
    "sources": [
      {
        "livre": "MM",
        "pages": "p. 9-83"
      }
    ],
    "provenance": [
      "Chaque point renvoie au procédé et à la page chez ʿĀdil Fatḥī ʿAbd-Allāh, résumé avec d'autres mots."
    ],
    "chapitre": "Les procédés pour raffermir l'amour",
    "savants": [
      {
        "t": "As-Saʿdī : la douceur attire",
        "detail": "Son commentaire du verset 3:159.",
        "ref": "Tafsīr as-Saʿdī",
        "ar": "فالأخلاق الحسنة من الرئيس في الدين، تجذب الناس إلى دين الله، وترغبهم فيه",
        "href": "https://quran.com/3:159/tafsirs/ar-tafseer-al-saddi",
        "trad": "Les beaux caractères chez celui qui dirige en religion attirent les gens vers la religion d'Allah et la leur font désirer."
      }
    ]
  }
];
