/**
 * Fiche de sourate tirée du livre « أول مرة أتدبر القرآن » (عادل محمد خليل),
 * 2ᵉ éd., Koweït 2016 (PDF fourni par l'utilisateur, 13ᵉ tirage 1438/2017).
 * Arabe : recopié mot pour mot des pages du livre (vocalisation partielle du livre
 * conservée) ; les āyāt citées sont reprises du texte uthmānī (api.quran.com).
 * Français : brouillon à relire ; āyāt citées en français = traduction Hamidullah ;
 * hadiths de Bukhārī en français : d'après public/data/bukhari.json (n° vérifiés).
 * Sourates : 35 (p. 156-158), 36 (p. 159-161), 37 (p. 162-164), 38 (p. 165-167),
 * 39 (p. 168-170), Ḥawāmīm (p. 171-173), 40 (p. 174-176), 41 (p. 177-179), 42 (p. 180-182).
 */

export interface FicheItem {
  ar: string;
  fr: string;
  /** Références d'āyāt telles que le livre les donne (ex. « 3, 9, 11 »). */
  ayat?: string;
  /** Renvoi cité par le livre lui-même (ex. Aḍwāʾ al-Bayān). */
  refAr?: string;
  refFr?: string;
  /** Paragraphe d'introduction : non numéroté. */
  plain?: boolean;
}

export interface FicheSection {
  titleAr: string;
  titleFr: string;
  items: FicheItem[];
}

export interface SourateFicheLivre {
  surah: number;
  /** Pages du livre. */
  pages: string;
  headerAr: string;
  headerFr: string;
  sections: FicheSection[];
}

export const FICHE_LIVRE_SOURCE_AR = "أول مرة أتدبر القرآن — عادل محمد خليل";
export const FICHE_LIVRE_SOURCE_FR = "« أول مرة أتدبر القرآن » (Première fois que je médite le Coran) — ʿĀdil Muḥammad Khalīl";

/** Introduction commune aux Ḥawāmīm (Ghāfir à al-Aḥqāf), livre p. 171-173. */
const HAWAMIM: FicheSection = {
  titleAr: "الحواميم (ذوات: حم)",
  titleFr: "Les Ḥawāmīm (sourates ouvertes par Ḥā-Mīm)",
  items: [
    {
      ar: "(غافر – فصلت – الشورى – الزخرف – الدخان – الجاثية – الأحقاف)\nتقع هذه السور المباركة في جزأين من القرآن الكريم، وهي متتابعة بلا فواصل، وقد اشتركت هذه السور المباركة أو أغلبها في بعض المحاور كما يلي:",
      fr: "(Ghāfir – Fuṣṣilat – ash-Shūrā – az-Zukhruf – ad-Dukhān – al-Jāthiya – al-Aḥqāf)\nCes sourates bénies se trouvent dans deux juzʾ du Coran et se suivent sans interruption. Toutes, ou la plupart, ont en commun certains axes :",
      plain: true,
    },
    { ar: "كلها مكية.", fr: "Elles sont toutes mecquoises." },
    {
      ar: "جاء في بداياتها ذكر قيمة القرآن:\nغافر ﴿٢﴾، فصلت ﴿٢﴾، الشورى ﴿٣﴾، الزخرف ﴿٢﴾، الدخان ﴿٢﴾، الجاثية ﴿٢﴾، الأحقاف ﴿٢﴾.",
      fr: "Leur début mentionne la valeur du Coran :\nGhāfir 2, Fuṣṣilat 2, ash-Shūrā 3, az-Zukhruf 2, ad-Dukhān 2, al-Jāthiya 2, al-Aḥqāf 2.",
    },
    {
      ar: "ذِكر موسى عليه السلام ودعوته مع قومه:\nغافر ﴿٢٣﴾، فصلت ﴿٤٠﴾، الشورى ﴿١٣﴾، الزخرف ﴿٤٦﴾، الدخان ﴿١٨﴾، الجاثية ﴿١٦، ١٧﴾، الأحقاف ﴿١٢﴾.",
      fr: "La mention de Mūsā (paix sur lui) et de son appel auprès de son peuple :\nGhāfir 23, Fuṣṣilat 40, ash-Shūrā 13, az-Zukhruf 46, ad-Dukhān 18, al-Jāthiya 16-17, al-Aḥqāf 12.",
    },
    {
      ar: "خطورة التفرق في الدين:\nفصلت ﴿٤٥﴾، الشورى ﴿١٠﴾، الزخرف ﴿٦٣﴾، الجاثية ﴿١٧﴾.",
      fr: "La gravité de la division dans la religion :\nFuṣṣilat 45, ash-Shūrā 10, az-Zukhruf 63, al-Jāthiya 17.",
    },
    {
      ar: "انتقال النبوة والرسالة من بني إسرائيل إلى أمة النبي محمد ﷺ:\nالشورى ﴿١٣﴾، الجاثية ﴿١٨﴾، الأحقاف ﴿١٢﴾.",
      fr: "Le passage de la prophétie et du message des Banū Isrāʾīl à la communauté du Prophète Muḥammad ﷺ :\nash-Shūrā 13, al-Jāthiya 18, al-Aḥqāf 12.",
    },
    {
      ar: "الإمهال والصفح:\nالشورى ﴿٢٣﴾، الزخرف ﴿٨٩﴾، الدخان ﴿٥٩﴾، الجاثية ﴿١٤﴾، الأحقاف ﴿٣٥﴾.\nإذاً كل هذه السور السبع المباركات، تدور حول حَمْل أمة النبي ﷺ للرسالة، والدعوة ومسؤوليتها عنهما.\nولكن جاءت كل سورة ببعض أساليب الدعوة، وبعض التوصيات، لمن حُمِّل هذه المسؤولية.",
      fr: "Le délai accordé et le pardon :\nash-Shūrā 23, az-Zukhruf 89, ad-Dukhān 59, al-Jāthiya 14, al-Aḥqāf 35.\nAinsi ces sept sourates bénies tournent autour de la charge du message confiée à la communauté du Prophète ﷺ, de l'appel à Allah, et de sa responsabilité envers les deux.\nMais chaque sourate apporte certaines méthodes d'appel et certaines recommandations pour qui porte cette responsabilité.",
    },
  ],
};

export const SOURATE_FICHES_LIVRE: Record<number, SourateFicheLivre> = {
  35: {
    surah: 35,
    pages: "156-158",
    headerAr: "السورة (مكية)، آياتها (٤٥)",
    headerFr: "Sourate mecquoise, 45 āyāt.",
    sections: [
      {
        titleAr: "أسماء السورة المباركة",
        titleFr: "Noms de la sourate bénie",
        items: [{ ar: "فاطر – الملائكة", fr: "Fāṭir (le Créateur) – al-Malāʾika (les Anges)." }],
      },
      {
        titleAr: "مناسبة التسمية",
        titleFr: "Raison de ces noms",
        items: [
          {
            ar: "فاطر: لأن السورة تدور حول نعم الله ورحمته بخلقه، ومنها بديع صُنعِه وجمال خَلْقِه، فبدأ السورة بهذا الاسم والنعت الجميل (فاطر)، وجعله اسمها...؛ وذلك لأن (فاطر) تعني: الخالق المبتدئ على غير مِثال.",
            fr: "Fāṭir : parce que la sourate tourne autour des bienfaits d'Allah et de Sa miséricorde envers Ses créatures, dont la merveille de Son œuvre et la beauté de Sa création. Il a ouvert la sourate par ce beau nom et ce bel attribut (Fāṭir) et en a fait son nom ; car « Fāṭir » signifie : le Créateur qui crée sans modèle préalable.",
          },
          {
            ar: "الملائكة: لأن الله ذكر خَلْق الملائكة، ووظيفتها في مطلع السورة.",
            fr: "Al-Malāʾika : parce qu'Allah mentionne, au début de la sourate, la création des anges et leur fonction.",
          },
        ],
      },
      {
        titleAr: "موافقة أول السورة لآخرها",
        titleFr: "Accord entre le début et la fin de la sourate",
        items: [
          {
            ar: "بدأت بذكر رحمة الله بعباده ﴿مَّا يَفْتَحِ ٱللَّهُ لِلنَّاسِ مِن رَّحْمَةٍ فَلَا مُمْسِكَ لَهَا ۖ وَمَا يُمْسِكْ فَلَا مُرْسِلَ لَهُۥ مِنۢ بَعْدِهِۦ ۚ وَهُوَ ٱلْعَزِيزُ ٱلْحَكِيمُ ﴿٢﴾﴾.",
            fr: "Elle commence par la miséricorde d'Allah envers Ses serviteurs : « Ce qu'Allah accorde en miséricorde aux gens, il n'est personne à pouvoir le retenir. Et ce qu'Il retient, il n'est personne à le relâcher après Lui. Et c'est Lui le Puissant, le Sage » (35:2).",
            ayat: "2",
          },
          {
            ar: "ختمت بذكر رحمة الله بعباده ﴿وَلَوْ يُؤَاخِذُ ٱللَّهُ ٱلنَّاسَ بِمَا كَسَبُوا۟ مَا تَرَكَ عَلَىٰ ظَهْرِهَا مِن دَآبَّةٍ وَلَـٰكِن يُؤَخِّرُهُمْ إِلَىٰٓ أَجَلٍ مُّسَمًّى ۖ فَإِذَا جَآءَ أَجَلُهُمْ فَإِنَّ ٱللَّهَ كَانَ بِعِبَادِهِۦ بَصِيرًۢا ﴿٤٥﴾﴾.\nوذلك لبيان أن الله تعالى أرحم بالعباد من كل أحد، ومن أي أحد، وهذا واضح لمن تأمل السورة المباركة.",
            fr: "Elle se termine par la miséricorde d'Allah envers Ses serviteurs : « Et si Allah s'en prenait aux gens pour ce qu'ils acquièrent, Il ne laisserait à la surface [de la terre] aucun être vivant. Mais Il leur donne un délai jusqu'à un terme fixé. Puis quand leur terme viendra… (Il se saisira d'eux) car Allah est Très Clairvoyant sur Ses serviteurs » (35:45).\nCela montre qu'Allah est plus miséricordieux envers les serviteurs que quiconque ; c'est clair pour qui médite cette sourate bénie.",
            ayat: "45",
          },
        ],
      },
      {
        titleAr: "المحور الرئيس للسورة",
        titleFr: "Axe central de la sourate",
        items: [{ ar: "رحمة الله بالعباد.", fr: "La miséricorde d'Allah envers les serviteurs." }],
      },
      {
        titleAr: "مواضيع السورة المباركة",
        titleFr: "Thèmes de la sourate bénie",
        items: [
          {
            ar: "تعداد نِعم الله عز وجل على خَلْقه في الدنيا ﴿٣، ٩، ١١، ١٢، ١٣، ٢٧، ٢٨، ٤١، ٤٥﴾.",
            fr: "L'énumération des bienfaits d'Allah, exalté et glorifié, sur Ses créatures dans ce monde.",
            ayat: "3, 9, 11, 12, 13, 27, 28, 41, 45",
          },
          {
            ar: "بيان أن (إرسال الرسل) أعظم نعمة، وأعظم رحمة بالعباد ﴿٢٤﴾.",
            fr: "L'envoi des messagers est le plus grand des bienfaits et la plus grande miséricorde envers les serviteurs.",
            ayat: "24",
          },
          {
            ar: "بيان أن العزة إنما تكون في طاعة الله تعالى ﴿١٠﴾.",
            fr: "La puissance (al-ʿizza) ne se trouve que dans l'obéissance à Allah.",
            ayat: "10",
          },
          {
            ar: "استعراض الدلائل الكونية لاستحقاق الوحدانية لله سبحانه ﴿٩، ١٢، ١٣، ٢٧، ٢٨﴾.",
            fr: "La présentation des signes de l'univers qui prouvent qu'Allah seul mérite l'unicité (d'être adoré).",
            ayat: "9, 12, 13, 27, 28",
          },
          {
            ar: "أقسام الناس في تَلَقِّي القرآن الكريم والعمل به ﴿٣٢﴾.",
            fr: "Les catégories de gens dans leur manière de recevoir le Noble Coran et de le mettre en pratique.",
            ayat: "32",
          },
          {
            ar: "جزاء الكافرين وجزاء المتقين ﴿٣٣: ٣٧﴾.",
            fr: "La rétribution des mécréants et celle des pieux.",
            ayat: "33-37",
          },
        ],
      },
      {
        titleAr: "فوائد ولطائف حول السورة المباركة",
        titleFr: "Enseignements et subtilités de la sourate",
        items: [
          {
            ar: "أهل الخشية من الله حقاً، هم العلماء، قال الله تعالى ﴿...إِنَّمَا يَخْشَى ٱللَّهَ مِنْ عِبَادِهِ ٱلْعُلَمَـٰٓؤُا۟ ۗ إِنَّ ٱللَّهَ عَزِيزٌ غَفُورٌ ﴿٢٨﴾﴾.\nأي: الذي يخشى الله من عباده حق الخشية هم العلماء.",
            fr: "Ceux qui craignent vraiment Allah sont les savants. Allah dit : « …Parmi Ses serviteurs, seuls les savants craignent Allah. Allah est, certes, Puissant et Pardonneur » (35:28).\nC'est-à-dire : parmi Ses serviteurs, ceux qui craignent Allah comme Il doit être craint sont les savants.",
            ayat: "28",
          },
          {
            ar: "كل التجارات في الدنيا قد تربح وقد تخسر، إلا التجارة مع الله فهي رابحة دوماً ولا تخسر قط. ﴿٢٩﴾.",
            fr: "Tout commerce dans ce monde peut gagner ou perdre, sauf le commerce avec Allah : il est toujours gagnant et ne perd jamais.",
            ayat: "29",
          },
          {
            ar: "قال بعض أهل العلم في قوله تعالى ﴿جَنَّـٰتُ عَدْنٍ يَدْخُلُونَهَا يُحَلَّوْنَ فِيهَا مِنْ أَسَاوِرَ مِن ذَهَبٍ وَلُؤْلُؤًا ۖ وَلِبَاسُهُمْ فِيهَا حَرِيرٌ ﴿٣٣﴾﴾ بعدما ذكر أصناف الأمَّة الثلاثة (ظالم لنفسه - مقتصد - سابق بالخيرات).\nهذه (الواو) في كلمة (يدخلونها) تكتب بماء العين، لأنها أدخلت أصناف الأمة الثلاثة في الجنة.\n(فاللهم لا تحرمنا فضلك).",
            fr: "Au sujet de la parole d'Allah : « Les jardins d'Eden où ils entreront, parés de bracelets en or ainsi que de perles ; et là, leurs vêtements sont de soie » (35:33), venue après la mention des trois catégories de la communauté (celui qui se fait tort à lui-même, le modéré, celui qui devance dans les bonnes œuvres), un savant a dit : ce « wāw » (le « ils » de « ils y entreront ») mériterait d'être écrit avec l'eau des yeux, car il fait entrer au Paradis les trois catégories de la communauté.\n(Ô Allah, ne nous prive pas de Ta grâce.)",
            ayat: "32-33",
            refAr: "أضواء البيان للشنقيطي",
            refFr: "Parole rapportée par l'auteur du livre, qui renvoie à Aḍwāʾ al-Bayān d'ash-Shinqīṭī",
          },
          {
            ar: "ما من أمة من الأمم عبر التاريخ من لدن آدم عليه السلام إلى أمتنا على نبيها الصلاة والسلام إلا وأرسل الله تعالى فيهم رسل وأنبياء كما قال سبحانه ﴿وَإِن مِّنْ أُمَّةٍ إِلَّا خَلَا فِيهَا نَذِيرٌ ﴿٢٤﴾﴾ (فاطر ٢٤)\nلكن الله تعالى قص علينا منهم ما يشاء، ولم يقصص علينا البعض الآخر، كما قال في كتابه الكريم ﴿وَلَقَدْ أَرْسَلْنَا رُسُلًا مِّن قَبْلِكَ مِنْهُم مَّن قَصَصْنَا عَلَيْكَ وَمِنْهُم مَّن لَّمْ نَقْصُصْ عَلَيْكَ ۗ وَمَا كَانَ لِرَسُولٍ أَن يَأْتِىَ بِـَٔايَةٍ إِلَّا بِإِذْنِ ٱللَّهِ ۚ فَإِذَا جَآءَ أَمْرُ ٱللَّهِ قُضِىَ بِٱلْحَقِّ وَخَسِرَ هُنَالِكَ ٱلْمُبْطِلُونَ ﴿٧٨﴾﴾",
            fr: "Il n'est aucune communauté, au fil de l'histoire, depuis Adam (paix sur lui) jusqu'à notre communauté (que la prière et la paix soient sur son Prophète), sans qu'Allah lui ait envoyé des messagers et des prophètes, comme Il le dit : « Il n'est pas une nation qui n'ait déjà eu un avertisseur » (35:24).\nMais Allah nous a raconté l'histoire de certains d'entre eux et pas des autres, comme Il le dit : « Certes, Nous avons envoyé avant toi des Messagers. Il en est dont Nous t'avons raconté l'histoire ; et il en est dont Nous ne t'avons pas raconté l'histoire… » (40:78).",
            ayat: "24 ; Ghāfir 78",
          },
        ],
      },
    ],
  },
  36: {
    surah: 36,
    pages: "159-161",
    headerAr: "السورة (مكية)، آياتها (٨٣)",
    headerFr: "Sourate mecquoise, 83 āyāt.",
    sections: [
      {
        titleAr: "اسم السورة المباركة",
        titleFr: "Nom de la sourate bénie",
        items: [{ ar: "يس.", fr: "Yā-Sīn." }],
      },
      {
        titleAr: "مناسبة التسمية",
        titleFr: "Raison de ce nom",
        items: [
          {
            ar: "لأن الله تعالى افتتح السورة بها.",
            fr: "Parce qu'Allah a ouvert la sourate par ces lettres.",
          },
        ],
      },
      {
        titleAr: "موافقة أول السورة لآخرها",
        titleFr: "Accord entre le début et la fin de la sourate",
        items: [
          {
            ar: "بدأت بذكر إحياء الله للموتى ﴿إِنَّا نَحْنُ نُحْىِ ٱلْمَوْتَىٰ وَنَكْتُبُ مَا قَدَّمُوا۟ وَءَاثَـٰرَهُمْ ۚ وَكُلَّ شَىْءٍ أَحْصَيْنَـٰهُ فِىٓ إِمَامٍ مُّبِينٍ ﴿١٢﴾﴾.",
            fr: "Elle commence par la mention de la résurrection des morts par Allah : « C'est Nous qui ressuscitons les morts et écrivons ce qu'ils ont fait [pour l'au-delà] ainsi que leurs traces. Et Nous avons dénombré toute chose dans un registre explicite » (36:12).",
            ayat: "12",
          },
          {
            ar: "وختمت بذكر إحياء الله للموتى ﴿قُلْ يُحْيِيهَا ٱلَّذِىٓ أَنشَأَهَآ أَوَّلَ مَرَّةٍ ۖ وَهُوَ بِكُلِّ خَلْقٍ عَلِيمٌ ﴿٧٩﴾﴾.\nوذلك لإثبات البعث والنشور يوم القيامة.",
            fr: "Elle se termine par la mention de la résurrection des morts par Allah : « Dis : Celui qui les a créés une première fois leur redonnera la vie. Il connaît parfaitement toute la création » (36:79).\nCela, pour établir la résurrection et le rassemblement au Jour de la Résurrection.",
            ayat: "79",
          },
        ],
      },
      {
        titleAr: "المحور الرئيسي للسورة",
        titleFr: "Axe central de la sourate",
        items: [{ ar: "تقرير عقيدة البعث والنشور.", fr: "Affermir la croyance en la résurrection et au rassemblement." }],
      },
      {
        titleAr: "مواضيع السورة المباركة",
        titleFr: "Thèmes de la sourate bénie",
        items: [
          {
            ar: "إحصاء الله تعالى لأعمال العباد، ومجازاتهم بها ﴿١٢﴾.",
            fr: "Allah dénombre les œuvres des serviteurs et les rétribue selon elles.",
            ayat: "12",
          },
          {
            ar: "عرض نموذج من الفريقين (المؤمن والمكذِّب) وبيان جزاءهم ﴿١٣: ٢٩﴾.",
            fr: "Un exemple des deux camps (le croyant et celui qui dément) et leur rétribution.",
            ayat: "13-29",
          },
          {
            ar: "إثبات البعث بالأدلة العقلية ﴿٣٣، ٧٨، ٧٩، ٨١﴾.",
            fr: "Preuves rationnelles de la résurrection.",
            ayat: "33, 78, 79, 81",
          },
          {
            ar: "بيان جزاء المؤمنين ﴿٥٥: ٥٨﴾.",
            fr: "La rétribution des croyants.",
            ayat: "55-58",
          },
          {
            ar: "بيان جزاء الكافرين ﴿٦٣: ٦٥﴾.",
            fr: "La rétribution des mécréants.",
            ayat: "63-65",
          },
          {
            ar: "إثبات وحدانية الله تعالى، عن طريق التأمل في الآيات الكونية ﴿٣٣: ٤٢، ٧١: ٧٣، ٨٠﴾.",
            fr: "Établir l'unicité d'Allah par la méditation des signes de l'univers.",
            ayat: "33-42, 71-73, 80",
          },
        ],
      },
      {
        titleAr: "فوائد ولطائف حول السورة المباركة",
        titleFr: "Enseignements et subtilités de la sourate",
        items: [
          {
            ar: "الرجل الذي آمن بالرسل وصدَّقهم (عاش داعياً إلى الله ناصحاً لقومه ومات ناصحاً لقومه) ﴿٢٠، ٢٦، ٢٧﴾.",
            fr: "L'homme qui a cru aux messagers et les a crus vrais a vécu en appelant à Allah et en conseillant son peuple, et il est mort en conseillant son peuple.",
            ayat: "20, 26, 27",
          },
          {
            ar: "ليس أحد أحب إليه العُذر من الله، ولذلك أرسل الرسل ﴿٦﴾.",
            fr: "Nul n'aime plus qu'Allah ôter toute excuse ; c'est pourquoi Il a envoyé les messagers.",
            ayat: "6",
          },
          {
            ar: "المؤمن قوي بإخوانه، يشدوا من أَزْره ويساندوه ﴿١٤﴾.",
            fr: "Le croyant est fort par ses frères : ils le renforcent et le soutiennent.",
            ayat: "14",
          },
          {
            ar: "دقة نظام الكون وكمال ترتيبه ﴿٣٨: ٤٠﴾ والأمثلة كثيرة.",
            fr: "La précision de l'ordre de l'univers et la perfection de son agencement ; les exemples sont nombreux.",
            ayat: "38-40",
          },
          {
            ar: "تقوم الساعة على الناس وهم يتبايعون في الأسواق، وذلك كما في الآيات ﴿٤٩، ٥٠﴾.",
            fr: "L'Heure surprendra les gens alors qu'ils commercent dans les marchés, comme dans ces āyāt.",
            ayat: "49, 50",
          },
          {
            ar: "لا ينتفع بالقرآن إلا الأحياء ﴿٧٠﴾.",
            fr: "Seuls les vivants (de cœur) tirent profit du Coran.",
            ayat: "70",
          },
          {
            ar: "هناك نفختان ذكرهما الله في كتابه:\n- الأولى نفخة الفزع وتسمى أيضاً نفخة الصعق كما جاءت في سورة النمل ﴿وَيَوْمَ يُنفَخُ فِى ٱلصُّورِ فَفَزِعَ مَن فِى ٱلسَّمَـٰوَٰتِ وَمَن فِى ٱلْأَرْضِ إِلَّا مَن شَآءَ ٱللَّهُ ۚ وَكُلٌّ أَتَوْهُ دَٰخِرِينَ﴾.\nوسورة الزمر ﴿وَنُفِخَ فِى ٱلصُّورِ فَصَعِقَ مَن فِى ٱلسَّمَـٰوَٰتِ وَمَن فِى ٱلْأَرْضِ إِلَّا مَن شَآءَ ٱللَّهُ ۖ ثُمَّ نُفِخَ فِيهِ أُخْرَىٰ فَإِذَا هُمْ قِيَامٌ يَنظُرُونَ﴾.\n- الثانية نفخة البعث كما جاءت في سورة يس ﴿فَلَا يَسْتَطِيعُونَ تَوْصِيَةً وَلَآ إِلَىٰٓ أَهْلِهِمْ يَرْجِعُونَ ﴿٥٠﴾ وَنُفِخَ فِى ٱلصُّورِ فَإِذَا هُم مِّنَ ٱلْأَجْدَاثِ إِلَىٰ رَبِّهِمْ يَنسِلُونَ ﴿٥١﴾﴾.",
            fr: "Allah mentionne deux souffles dans Son Livre :\n- Le premier, le souffle de l'effroi, appelé aussi souffle du foudroiement, comme dans la sourate an-Naml : « Et le jour où l'on soufflera dans la Trompe, tous ceux qui sont dans les cieux et ceux qui sont dans la Terre seront effrayés, - sauf ceux qu'Allah a voulu [préserver] ! - Et tous viendront à Lui en s'humiliant » (27:87) ; et dans la sourate az-Zumar : « Et on soufflera dans la Trompe, et voilà que ceux qui seront dans les cieux et ceux qui seront sur la terre seront foudroyés, sauf ceux qu'Allah voudra [épargner]. Puis on y soufflera de nouveau, et les voilà debout à regarder » (39:68).\n- Le second, le souffle de la résurrection, comme dans la sourate Yā-Sīn : « Ils ne pourront donc ni faire de testament, ni retourner chez leurs familles. Et on soufflera dans la Trompe, et voilà que, des tombes, ils se précipiteront vers leur Seigneur » (36:50-51).",
            ayat: "50-51 ; an-Naml 87 ; az-Zumar 68",
          },
          {
            ar: "قال رسول الله ﷺ لأبي ذر حين غربت الشمس (أتدري أين تذهب)، قلت: الله ورسوله أعلم، قال (فإنها تذهب حتى تسجد تحت العرش، فتستأذن فيؤذن لها، ويوشك أن تسجد فلا يقبل منها، وتستأذن فلا يؤذن لها، يقال لها: ارجعي من حيث جئت، فتطلع من مغربها، فذلك قوله تعالى ﴿وَٱلشَّمْسُ تَجْرِى لِمُسْتَقَرٍّ لَّهَا ۚ ذَٰلِكَ تَقْدِيرُ ٱلْعَزِيزِ ٱلْعَلِيمِ ﴿٣٨﴾﴾",
            fr: "Le Messager d'Allah ﷺ dit à Abū Dharr au coucher du soleil : « Sais-tu où il va ? » Il répondit : « Allah et Son Messager savent mieux. » Il dit : « Il va jusqu'à se prosterner sous le Trône ; il demande la permission et on la lui accorde. Bientôt il se prosternera et cela ne sera pas accepté de lui, il demandera la permission et elle ne lui sera pas accordée ; on lui dira : Retourne d'où tu es venu. Il se lèvera alors à l'ouest. C'est la parole d'Allah : “et le soleil court vers un gîte qui lui est assigné ; telle est la détermination du Tout-Puissant, de l'Omniscient” (36:38). »",
            ayat: "38",
            refAr: "البخاري",
            refFr: "Ṣaḥīḥ al-Bukhārī, n° 3199",
          },
        ],
      },
    ],
  },
  37: {
    surah: 37,
    pages: "162-164",
    headerAr: "السورة (مكية)، آياتها (١٨٢)",
    headerFr: "Sourate mecquoise, 182 āyāt.",
    sections: [
      {
        titleAr: "اسم السورة المباركة",
        titleFr: "Nom de la sourate bénie",
        items: [{ ar: "الصافات.", fr: "Aṣ-Ṣāffāt (Ceux qui sont rangés en rangs)." }],
      },
      {
        titleAr: "مناسبة التسمية",
        titleFr: "Raison de ce nom",
        items: [
          {
            ar: "لأن الله تعالى بدأ القسم بهم في مطلعها.\nوالصافات: جند الله من الملائكة.",
            fr: "Parce qu'Allah ouvre la sourate en jurant par eux.\nAṣ-Ṣāffāt : les troupes d'Allah parmi les anges.",
          },
        ],
      },
      {
        titleAr: "موافقة أول السورة لآخرها",
        titleFr: "Accord entre le début et la fin de la sourate",
        items: [
          {
            ar: "بدأت بالقسم بأولياء الله من الملائكة ﴿وَٱلصَّـٰٓفَّـٰتِ صَفًّا ﴿١﴾ فَٱلزَّٰجِرَٰتِ زَجْرًا ﴿٢﴾ فَٱلتَّـٰلِيَـٰتِ ذِكْرًا ﴿٣﴾﴾.",
            fr: "Elle commence par un serment sur les alliés d'Allah parmi les anges : « Par ceux qui sont rangés en rangs, par ceux qui poussent (les nuages) avec force, par ceux qui récitent, en rappel » (37:1-3).",
            ayat: "1-3",
          },
          {
            ar: "وختمت باعتزاز أولياء الله بطاعته وولايته ﴿وَإِنَّا لَنَحْنُ ٱلصَّآفُّونَ ﴿١٦٥﴾ وَإِنَّا لَنَحْنُ ٱلْمُسَبِّحُونَ ﴿١٦٦﴾﴾.\nوذلك لبيان منزلة أولياء الله سبحانه، وأنه ناصرهم ومؤيدهم على عدوهم.",
            fr: "Elle se termine par la fierté des alliés d'Allah de Lui obéir et d'être sous Sa protection : « nous sommes certes, les rangés en rangs, et c'est nous certes, qui célébrons la gloire [d'Allah] » (37:165-166).\nCela montre le rang des alliés d'Allah : Il les secourt et les soutient contre leur ennemi.",
            ayat: "165-166",
          },
        ],
      },
      {
        titleAr: "المحور الرئيسي للسورة",
        titleFr: "Axe central de la sourate",
        items: [
          {
            ar: "عزة أولياء الله، وذُل وصَغَار أعداء الله.",
            fr: "La dignité des alliés d'Allah, et l'humiliation et l'abaissement des ennemis d'Allah.",
          },
        ],
      },
      {
        titleAr: "مواضيع السورة المباركة",
        titleFr: "Thèmes de la sourate bénie",
        items: [
          {
            ar: "مكانة أولياء الله سبحانه وأنه أقسم بهم.",
            fr: "Le rang des alliés d'Allah : Il a juré par eux.",
          },
          {
            ar: "أسباب هلكة الكافرين ﴿١٢: ١٧، ٣٥، ٣٦، ٦٩، ٧٠﴾.\n- السخرية بآيات الله.\n- الإعراض عن النصيحة.\n- ادعاء الأباطيل على الرسالة.\n- إنكار البعث.\n- التكبر.\n- وصف النبي ﷺ بالجنون وأنه شاعر.\n- التقليد الأعمى لأسلافهم.",
            fr: "Les causes de la perte des mécréants :\n- se moquer des signes d'Allah ;\n- se détourner du conseil ;\n- prêter des faussetés au message ;\n- nier la résurrection ;\n- l'orgueil ;\n- traiter le Prophète ﷺ de fou et de poète ;\n- imiter aveuglément leurs ancêtres.",
            ayat: "12-17, 35, 36, 69, 70",
          },
          {
            ar: "عرض نماذج لنصرة الله لأوليائه من الأنبياء وأتباعهم ﴿٧٥: ١٤٨﴾.",
            fr: "Des exemples du secours d'Allah à Ses alliés, prophètes et ceux qui les ont suivis.",
            ayat: "75-148",
          },
          {
            ar: "سفاهة وقِلة عَقْل المشركين ﴿١٥١: ١٥٣، ١٥٨﴾.",
            fr: "La sottise et le peu de raison des associateurs.",
            ayat: "151-153, 158",
          },
          {
            ar: "بيان ما أعده الله تعالى للكافرين ﴿٦٢: ٦٨﴾.",
            fr: "Ce qu'Allah a préparé pour les mécréants.",
            ayat: "62-68",
          },
          {
            ar: "وعد الله الأزلي لأوليائه المؤمنين بالنصر والغَلَبة ﴿١٧١: ١٨٢﴾.",
            fr: "La promesse éternelle d'Allah à Ses alliés croyants : la victoire et le dessus.",
            ayat: "171-182",
          },
        ],
      },
      {
        titleAr: "فوائد ولطائف حول السورة المباركة",
        titleFr: "Enseignements et subtilités de la sourate",
        items: [
          {
            ar: "قد تأتي (أو) بمعنى (بل) في اللغة وذلك كما قال الله تعالى ﴿وَأَرْسَلْنَـٰهُ إِلَىٰ مِا۟ئَةِ أَلْفٍ أَوْ يَزِيدُونَ ﴿١٤٧﴾﴾.\nولمَّا كان يستحيل على الله الشَّك في العدد، لزم تأويلُها إلى (بل) وهذا معروف عند أهل اللغة.\nوأيضاً كما في الحديث «كن في الدنيا كأنك غريب أو عابر سبيل» (رواه البخاري).\n(أو) هنا بمعنى (بل)؛ لأن ذلك أدعى لعدم التعلق بالدنيا.",
            fr: "Dans la langue arabe, « aw » (ou) peut avoir le sens de « bal » (bien plus). Ainsi la parole d'Allah : « et l'envoyâmes ensuite (comme prophète) vers cent mille hommes ou plus » (37:147). Comme il est impossible qu'Allah ait un doute sur un nombre, il faut comprendre « aw » au sens de « bal » ; c'est connu des spécialistes de la langue.\nDe même dans le hadith : « Sois dans ce monde comme un étranger ou un voyageur » (rapporté par al-Bukhārī) : « ou » a ici le sens de « bien plus », car cela pousse davantage à ne pas s'attacher à ce monde.",
            ayat: "147",
            refFr: "Hadith : Ṣaḥīḥ al-Bukhārī, n° 6416",
          },
          {
            ar: "تكرر وصف المحسنين والمخلصين والمؤمنين في السورة كثيراً.\n- المخلصين ﴿٤٠، ٧٤، ١٢٨، ١٦٠، ١٦٩﴾.\n- المحسنين ﴿٨٠، ١٠٥، ١١٠، ١٢١، ١٣١﴾.\n- المؤمنين ﴿٨١، ١١١، ١٢٢، ١٣٢﴾.\nوذلك ليحث المؤمنين على الاتصاف بهذه الصفات؛ لينالوا ولاية الله، وَمعيَّته، وتأييده، ونصره سبحانه.",
            fr: "La sourate répète souvent la description des bienfaisants (al-muḥsinīn), des sincères purifiés (al-mukhlaṣīn) et des croyants :\n- les sincères : āyāt 40, 74, 128, 160, 169 ;\n- les bienfaisants : āyāt 80, 105, 110, 121, 131 ;\n- les croyants : āyāt 81, 111, 122, 132.\nC'est pour inciter les croyants à prendre ces qualités, afin d'obtenir la protection d'Allah, Sa présence à leurs côtés, Son soutien et Son secours.",
          },
          {
            ar: "رؤيا الأنبياء (وحي) إمَّا خبر وإمَّا أمر ﴿١٠٢﴾.",
            fr: "Le rêve des prophètes est une révélation : soit une information, soit un ordre.",
            ayat: "102",
          },
          {
            ar: "ليس عمل تلقى به الله يوم القيامة أفضل من (سلامة القلب).\n- وقد أثنى الله على نبيه إبراهيم عليه السلام ﴿٨٤﴾.\n- وقال سبحانه ﴿يَوْمَ لَا يَنفَعُ مَالٌ وَلَا بَنُونَ ﴿٨٨﴾ إِلَّا مَنْ أَتَى ٱللَّهَ بِقَلْبٍ سَلِيمٍ ﴿٨٩﴾﴾ الشعراء.",
            fr: "Il n'est pas d'œuvre meilleure à présenter à Allah le Jour de la Résurrection qu'un cœur sain.\n- Allah a fait l'éloge de Son prophète Ibrāhīm (paix sur lui) : « Quand il vint à son Seigneur avec un cœur sain » (37:84).\n- Et Il dit : « le jour où ni les biens, ni les enfants ne seront d'aucune utilité, sauf celui qui viendra à Allah avec un cœur sain » (26:88-89).",
            ayat: "84 ; ash-Shuʿarāʾ 88-89",
          },
          {
            ar: "قال ﷺ: «أشد الناس بلاء الأنبياء ثم الأمثل فالأمثل» رواه الترمذي (الصحيحة: ١٤٣)\nوقد ابتلى اللهُ عبدَه إبراهيم عليه السلام بذبح وَلدِه بعد بلوغه وشدة حاجته له، وذلك ليرى أي الحُبين أعظم في قلبه (حب الله) أم (حب ولده).",
            fr: "Le Prophète ﷺ a dit : « Les gens les plus durement éprouvés sont les prophètes, puis les meilleurs, puis les meilleurs après eux. »\nAllah a éprouvé Son serviteur Ibrāhīm (paix sur lui) par l'ordre d'immoler son fils, alors que celui-ci avait grandi et qu'il avait grand besoin de lui, pour que paraisse lequel des deux amours était le plus grand dans son cœur : l'amour d'Allah ou l'amour de son fils.",
            refFr: "Hadith rapporté par at-Tirmidhī ; le livre renvoie à as-Silsila aṣ-Ṣaḥīḥa d'al-Albānī, n° 143",
          },
        ],
      },
    ],
  },
  38: {
    surah: 38,
    pages: "165-167",
    headerAr: "السورة (مكية)، آياتها (٨٨)",
    headerFr: "Sourate mecquoise, 88 āyāt.",
    sections: [
      {
        titleAr: "اسم السورة المباركة",
        titleFr: "Nom de la sourate bénie",
        items: [{ ar: "ص.", fr: "Ṣād." }],
      },
      {
        titleAr: "مناسبة التسمية",
        titleFr: "Raison de ce nom",
        items: [
          {
            ar: "لأن الله تعالى افتتح السورة الكريمة بهذا الحرف (ص)، والله أعلم بمراده منه.",
            fr: "Parce qu'Allah a ouvert la noble sourate par cette lettre (Ṣād) ; et Allah sait mieux ce qu'Il veut dire par elle.",
          },
        ],
      },
      {
        titleAr: "موافقة أول السورة لآخرها",
        titleFr: "Accord entre le début et la fin de la sourate",
        items: [
          {
            ar: "بدأت بذكر القرآن الكريم ﴿صٓ ۚ وَٱلْقُرْءَانِ ذِى ٱلذِّكْرِ ﴿١﴾﴾.",
            fr: "Elle commence par la mention du Noble Coran : « Ṣād. Par le Coran, au renom glorieux (Dhikr) » (38:1).",
            ayat: "1",
          },
          {
            ar: "ختمت بذكر القرآن الكريم ﴿إِنْ هُوَ إِلَّا ذِكْرٌ لِّلْعَـٰلَمِينَ ﴿٨٧﴾﴾.\nوذلك لأن القرآن الكريم حق من عند الله، فمن أراد الحق فعليه بالرجوع إلى القرآن.",
            fr: "Elle se termine par la mention du Noble Coran : « Ceci [le Coran] n'est qu'un rappel à l'Univers » (38:87).\nCar le Noble Coran est la vérité venue d'Allah : qui veut la vérité doit revenir au Coran.",
            ayat: "87",
          },
        ],
      },
      {
        titleAr: "المحور الرئيسي للسورة",
        titleFr: "Axe central de la sourate",
        items: [{ ar: "الرجوع إلى الحق.", fr: "Le retour à la vérité." }],
      },
      {
        titleAr: "مواضيع السورة المباركة",
        titleFr: "Thèmes de la sourate bénie",
        items: [
          {
            ar: "ذكر استكبار الكافرين، عن الحق ومخاصمتهم فيه بالباطل ﴿٢: ٨﴾.",
            fr: "L'orgueil des mécréants face à la vérité, et leur dispute à son sujet avec le faux.",
            ayat: "2-8",
          },
          {
            ar: "ذكر عاقبة المستكبرين والمكذبين السابقين ﴿١٢: ١٥﴾.",
            fr: "Le sort des orgueilleux et de ceux qui ont démenti avant eux.",
            ayat: "12-15",
          },
          {
            ar: "شدة عناد الكافرين واستخفافهم بالوعيد ﴿١٦﴾.",
            fr: "L'obstination des mécréants et leur mépris de la menace.",
            ayat: "16",
          },
          {
            ar: "عرض نماذج مؤمنة رجعت إلى الحق وأنابت إلى الله:\n- نبي الله داود (عليه الصلاة والسلام) ﴿١٧: ٢٥﴾.\n- نبي الله سليمان (عليه الصلاة والسلام) ﴿٣٠: ٣٥﴾.\n- نبي الله أيوب (عليه الصلاة والسلام) ﴿٤١: ٤٤﴾.",
            fr: "Des exemples de croyants revenus à la vérité et repentis vers Allah :\n- le prophète Dāwūd (paix sur lui), āyāt 17-25 ;\n- le prophète Sulaymān (paix sur lui), āyāt 30-35 ;\n- le prophète Ayyūb (paix sur lui), āyāt 41-44.",
          },
          {
            ar: "بيان ما أعده الله للمؤمنين ﴿٤٩: ٥٤﴾.",
            fr: "Ce qu'Allah a préparé pour les croyants.",
            ayat: "49-54",
          },
          {
            ar: "بيان ما أعده الله للكافرين ﴿٥٥: ٥٨﴾.",
            fr: "Ce qu'Allah a préparé pour les mécréants.",
            ayat: "55-58",
          },
          {
            ar: "ذكر تخاصم أهل النار ﴿٥٩: ٦٤﴾.",
            fr: "La dispute entre les gens du Feu.",
            ayat: "59-64",
          },
          {
            ar: "عرض نموذج استكبر عن الحق، ولم يرجع إليه، وبيان عاقبته وعاقبة من اتبعه ﴿٧١: ٨٥﴾.",
            fr: "L'exemple de celui qui s'est enorgueilli face à la vérité et n'y est pas revenu, et son sort et celui de ceux qui le suivent.",
            ayat: "71-85",
          },
        ],
      },
      {
        titleAr: "فوائد ولطائف حول السورة المباركة",
        titleFr: "Enseignements et subtilités de la sourate",
        items: [
          {
            ar: "رد الحق باتهام أناس آخرين بأنهم يتآمرون، ولا يريدون بنا الخير.\nهي التهمة التي تتوارثها الأمم الكافرة وأهل الباطل دائماً ﴿إِنَّ هَـٰذَا لَشَىْءٌ يُرَادُ﴾ ﴿٦﴾.",
            fr: "Rejeter la vérité en accusant d'autres gens de comploter et de ne pas nous vouloir de bien : c'est l'accusation que les nations mécréantes et les gens du faux se transmettent toujours : « c'est là vraiment une chose souhaitable » (38:6).",
            ayat: "6",
          },
          {
            ar: "لا تجعل الخلافات، والتنازع، والمشاكل، تُنْسيك رابطة الأخوة ومودتها ﴿إِنَّ هَـٰذَآ أَخِى﴾ ﴿٢٣﴾.",
            fr: "Ne laisse pas les désaccords, les disputes et les problèmes te faire oublier le lien de fraternité et son affection : « Celui-ci est mon frère » (38:23).",
            ayat: "23",
          },
          {
            ar: "قبل الدخول على علاَّم الغيوب، تَخفَّف من حِمْل الذنوب، ثم افتح قلبك، وأطلق لسانك بالدعاء ﴿٣٥﴾.",
            fr: "Avant de te présenter devant le Connaisseur de l'invisible, allège-toi du poids des péchés (par le repentir), puis ouvre ton cœur et laisse ta langue invoquer.",
            ayat: "35",
          },
          {
            ar: "ثبت علمياً أن (الماء البارد) سبب لشفاء كثير من الأمراض ﴿٤٢﴾.",
            fr: "Selon l'auteur, il est établi scientifiquement que l'eau froide est une cause de guérison de nombreuses maladies.",
            ayat: "42",
          },
          {
            ar: "أهم ما يشغل بال المخلصين والعارفين، هو ما اختص الله تعالى به أنبياءه (ذكرى الدار الآخرة) ﴿٤٦﴾.",
            fr: "Ce qui occupe le plus l'esprit des sincères et de ceux qui connaissent Allah, c'est ce qu'Allah a réservé à Ses prophètes : le rappel de la Demeure dernière.",
            ayat: "46",
          },
          {
            ar: "الدنيا (دار عناء وبلاء)، والآخرة لمن اتقى (دار نعيم واتكاء) ﴿٥١﴾ فاتعب هنا لتستريح هناك.",
            fr: "Ce monde est une demeure de peine et d'épreuve ; l'au-delà, pour qui craint Allah, une demeure de délices où l'on est accoudé. Fatigue-toi donc ici pour te reposer là-bas.",
            ayat: "51",
          },
          {
            ar: "﴿...وَءَاتَيْنَـٰهُ ٱلْحِكْمَةَ وَفَصْلَ ٱلْخِطَابِ ﴿٢٠﴾﴾\nفصل الخطاب:\n- قال أبو موسى الأشعري (رضي الله عنه): أول من قال: «أمَّا بعد» داود عليه السلام، وهو فصل الخطاب.\n- وقيل: أن المراد من فصل الخطاب؛ هو الفصل في الكلام؛ وفي الحُكْم.",
            fr: "« …et lui donnâmes la sagesse et la faculté de bien juger (faṣl al-khiṭāb) » (38:20).\nFaṣl al-khiṭāb :\n- Abū Mūsā al-Ashʿarī (qu'Allah l'agrée) a dit : le premier à avoir dit « ammā baʿd » (quant à ce qui suit) est Dāwūd (paix sur lui), et c'est cela faṣl al-khiṭāb.\n- On a dit aussi : c'est la parole tranchée, claire, et le jugement tranché.",
            ayat: "20",
            refAr: "الطبري / ابن كثير",
            refFr: "Paroles rapportées par l'auteur du livre, qui renvoie à al-Ṭabarī et Ibn Kathīr",
          },
        ],
      },
    ],
  },
  39: {
    surah: 39,
    pages: "168-170",
    headerAr: "السورة (مكية)، آياتها (٧٥)",
    headerFr: "Sourate mecquoise, 75 āyāt.",
    sections: [
      {
        titleAr: "اسم السورة المباركة",
        titleFr: "Nom de la sourate bénie",
        items: [{ ar: "الزمر.", fr: "Az-Zumar (Les Groupes)." }],
      },
      {
        titleAr: "مناسبة التسمية",
        titleFr: "Raison de ce nom",
        items: [
          {
            ar: "لأن الله تعالى ذكر أن أهل الجنة وأهل النار يدخلون زمراً، أي (جماعات).",
            fr: "Parce qu'Allah mentionne que les gens du Paradis et les gens du Feu y entreront par « zumar », c'est-à-dire par groupes.",
          },
        ],
      },
      {
        titleAr: "موافقة أول السورة لآخرها",
        titleFr: "Accord entre le début et la fin de la sourate",
        items: [
          {
            ar: "بدأت ﴿إِنَّ ٱللَّهَ يَحْكُمُ بَيْنَهُمْ فِى مَا هُمْ فِيهِ يَخْتَلِفُونَ﴾.",
            fr: "Elle commence par : « En vérité, Allah jugera parmi eux sur ce en quoi ils divergent » (39:3).",
            ayat: "3",
          },
          {
            ar: "ختمت ﴿وَقُضِىَ بَيْنَهُم بِٱلْحَقِّ...﴾.\nوذلك لأن الحكم لله وحده، وهذا من أهم لوازم التوحيد.",
            fr: "Elle se termine par : « Et il sera jugé entre eux en toute équité… » (39:75).\nCar le jugement appartient à Allah seul, et c'est l'une des conséquences les plus importantes du tawḥīd.",
            ayat: "75",
          },
        ],
      },
      {
        titleAr: "المحور الرئيسي للسورة",
        titleFr: "Axe central de la sourate",
        items: [{ ar: "التوحيد الخالص.", fr: "Le tawḥīd pur (l'unicité d'Allah, sans mélange)." }],
      },
      {
        titleAr: "مواضيع السورة المباركة",
        titleFr: "Thèmes de la sourate bénie",
        items: [
          {
            ar: "الأمر بالتوحيد الخالص لله وحده لا شريك له.",
            fr: "L'ordre du tawḥīd pur : adorer Allah seul, sans associé.",
          },
          {
            ar: "استعراض الأدلة من الكون، لبيان استحقاق الله الوحدانية ﴿٥، ٦، ٢١﴾.",
            fr: "Les preuves tirées de l'univers, montrant qu'Allah seul mérite l'unicité.",
            ayat: "5, 6, 21",
          },
          {
            ar: "استعراض الأدلة العقلية، وضرب الأمثلة، لبيان استحقاق الله الوحدانية ﴿٤، ٨، ٢٧: ٢٩، ٣٨، ٤٢﴾.",
            fr: "Les preuves rationnelles et les paraboles, montrant qu'Allah seul mérite l'unicité.",
            ayat: "4, 8, 27-29, 38, 42",
          },
          {
            ar: "التحذير من الشرك ﴿٦٤، ٦٥﴾.",
            fr: "La mise en garde contre l'associationnisme.",
            ayat: "64, 65",
          },
          {
            ar: "استنكار سلوك المشركين ﴿٨، ٢٥، ٤٣، ٤٥، ٤٩﴾.",
            fr: "La réprobation du comportement des associateurs.",
            ayat: "8, 25, 43, 45, 49",
          },
          {
            ar: "باب التوبة مفتوح لكل العباد (المؤمنين - الكافرين) ﴿٥٣﴾.",
            fr: "La porte du repentir est ouverte à tous les serviteurs (croyants et mécréants).",
            ayat: "53",
          },
          {
            ar: "أحوال المؤمنين يوم القيامة ﴿٧٣، ٧٤﴾.",
            fr: "L'état des croyants le Jour de la Résurrection.",
            ayat: "73, 74",
          },
          {
            ar: "أحوال الكافرين يوم القيامة ﴿٧١، ٧٢﴾.",
            fr: "L'état des mécréants le Jour de la Résurrection.",
            ayat: "71, 72",
          },
        ],
      },
      {
        titleAr: "فوائد ولطائف حول السورة المباركة",
        titleFr: "Enseignements et subtilités de la sourate",
        items: [
          {
            ar: "لما كثر الناس في الإسلام بعد الفتوحات، وجدوا مشقة في الصلاة عند الكعبة صفوفاً خلف الإمام من جهة واحدة، فهدى الله تعالى أحد عمَّال بني أمية (خالد القسري)، للاستدلال بهذه الآية الكريمة، فالتف الناس حول الكعبة في الصلاة، من كل الجهات خلف إمام واحد ﴿٧٥﴾.",
            fr: "Quand les musulmans devinrent nombreux après les conquêtes, il leur fut pénible de prier auprès de la Kaʿba en rangs derrière l'imam d'un seul côté. Allah guida alors l'un des gouverneurs omeyyades (Khālid al-Qasrī) à s'appuyer sur ce noble verset (« Et tu verras les Anges faisant cercle autour du Trône… ») : les gens prirent place tout autour de la Kaʿba, de tous les côtés, derrière un seul imam.",
            ayat: "75",
            refAr: "ابن كثير - البداية والنهاية",
            refFr: "Récit rapporté par l'auteur du livre, qui renvoie à Ibn Kathīr, al-Bidāya wa-n-Nihāya",
          },
          {
            ar: "أرجى آية في القرآن الكريم ﴿٥٣﴾.",
            fr: "L'āyah 53 (« Ô Mes serviteurs qui avez commis des excès à votre propre détriment… ») est l'āyah du Coran qui donne le plus d'espoir.",
            ayat: "53",
            refAr: "رواه ابن أبي حاتم عن علي ابن أبي طالب",
            refFr: "Parole attribuée à ʿAlī ibn Abī Ṭālib, rapportée par Ibn Abī Ḥātim (selon le livre)",
          },
          {
            ar: "ما من عبادة إلا ولها ظاهر وباطن، فطوبى لمن أصلح باطنه ﴿٩﴾.\nونزلت هذه الآية في (عثمان بن عفان) رضي الله عنه، حيث كان يقيم الليل بالقرآن كاملاً، فظاهره (ساجداً أو قائماً)، وباطنه (يحذر الآخرة ويرجو رحمة ربه).",
            fr: "Toute adoration a un aspect apparent et un aspect intérieur : heureux celui qui a réformé son intérieur.\nCette āyah a été révélée au sujet de ʿUthmān ibn ʿAffān (qu'Allah l'agrée), qui priait la nuit en récitant tout le Coran : son apparence, « prosterné ou debout » ; son intérieur, « il prend garde à l'au-delà et espère la miséricorde de son Seigneur ».",
            ayat: "9",
            refAr: "رواه ابن أبي حاتم عن ابن عمر",
            refFr: "Rapporté par Ibn Abī Ḥātim d'après Ibn ʿUmar (selon le livre)",
          },
          {
            ar: "ليس أكرم من الله تعالى في الحساب ﴿٣٥﴾.",
            fr: "Nul n'est plus généreux qu'Allah dans le jugement des comptes.",
            ayat: "35",
          },
          {
            ar: "قال أحدهم (لا ينبغي لعبد أن يخاف من مخلوق بعد هذه الآية) ﴿٣٦﴾.",
            fr: "Quelqu'un a dit : « Après cette āyah (« Allah ne suffit-Il pas à Son esclave [comme soutien] ? »), un serviteur ne devrait plus craindre aucune créature. »",
            ayat: "36",
            refFr: "Parole citée sans nom par l'auteur du livre",
          },
          {
            ar: "من علامات صحة وسلامة القلب (الفرح والاستبشار بذكر الله).\nومن علامات فساد وخراب القلب (الفرح والاستبشار بذكر الذين من دون الله) ﴿٤٥﴾.",
            fr: "Un signe de santé du cœur : se réjouir quand Allah est mentionné.\nUn signe de corruption du cœur : se réjouir quand on mentionne ceux qu'on adore en dehors d'Allah.",
            ayat: "45",
          },
          {
            ar: "حذر الله تعالى جميع الأنبياء من الشرك وعاقبته، فَمَنْ هُم دونهم أولى بهذا التحذير ﴿٦٥﴾.",
            fr: "Allah a mis en garde tous les prophètes contre l'associationnisme et ses conséquences ; ceux qui leur sont inférieurs sont donc encore plus concernés par cette mise en garde.",
            ayat: "65",
          },
        ],
      },
    ],
  },
  40: {
    surah: 40,
    pages: "171-176",
    headerAr: "السورة (مكية) آياتها (٨٥)",
    headerFr: "Sourate mecquoise, 85 āyāt.",
    sections: [
      {
        titleAr: "أسماء السورة المباركة",
        titleFr: "Noms de la sourate bénie",
        items: [{ ar: "غافر – حم المؤمن – الطَّول", fr: "Ghāfir (Celui qui pardonne) – Ḥā-Mīm al-Muʾmin – aṭ-Ṭawl." }],
      },
      {
        titleAr: "مناسبة التسمية",
        titleFr: "Raison de ces noms",
        items: [
          {
            ar: "غافر: لأنها أول صفة وصف الله بها نفسه في هذه السورة.",
            fr: "Ghāfir : c'est le premier attribut par lequel Allah se décrit dans cette sourate.",
          },
          {
            ar: "حم المؤمن: ذكرت قصة مؤمن آل فرعون، ولم تُذْكَر في سورة غيرها قط.",
            fr: "Ḥā-Mīm al-Muʾmin : elle rapporte l'histoire du croyant de la famille de Pharaon, qui n'est mentionnée dans aucune autre sourate.",
          },
          {
            ar: "الطَّول: أي (الإنعام والفضل)؛ وذلك للتنبيه على فضل الله الواسع على عباده.",
            fr: "Aṭ-Ṭawl : c'est-à-dire la libéralité et la grâce ; pour attirer l'attention sur l'immense grâce d'Allah envers Ses serviteurs.",
          },
        ],
      },
      {
        titleAr: "موافقة السورة أولها لآخرها",
        titleFr: "Accord entre le début et la fin de la sourate",
        items: [
          {
            ar: "بدأت السورة: بذكر مجادلة الكافرين وبيان عاقبتهم.\n﴿كَذَّبَتْ قَبْلَهُمْ قَوْمُ نُوحٍ وَٱلْأَحْزَابُ مِنۢ بَعْدِهِمْ ۖ وَهَمَّتْ كُلُّ أُمَّةٍۭ بِرَسُولِهِمْ لِيَأْخُذُوهُ ۖ وَجَـٰدَلُوا۟ بِٱلْبَـٰطِلِ لِيُدْحِضُوا۟ بِهِ ٱلْحَقَّ فَأَخَذْتُهُمْ ۖ فَكَيْفَ كَانَ عِقَابِ ﴿٥﴾﴾.",
            fr: "Elle commence par la dispute des mécréants et leur sort : « Avant eux, le peuple de Noé a traité (Son Messager) de menteur, et les coalisés après eux (ont fait de même), et chaque communauté a conçu le dessein de s'emparer de Son Messager. Et ils ont discuté de faux arguments pour rejeter la vérité. Alors Je les ai saisis. Et quelle punition fut la Mienne » (40:5).",
            ayat: "5",
          },
          {
            ar: "وختمت السورة: بذكر غرور الكافرين وبيان عاقبتهم. ﴿فَلَمَّا جَآءَتْهُمْ رُسُلُهُم بِٱلْبَيِّنَـٰتِ فَرِحُوا۟ بِمَا عِندَهُم مِّنَ ٱلْعِلْمِ وَحَاقَ بِهِم مَّا كَانُوا۟ بِهِۦ يَسْتَهْزِءُونَ ﴿٨٣﴾﴾.\nليكون ذلك عبرة لِمَن بَعْدهم، ألا يتجاهلوا الرسل، ويردوا الحق الذي معهم.",
            fr: "Elle se termine par l'illusion des mécréants et leur sort : « Lorsque leurs Messagers leur apportaient les preuves évidentes, ils exultaient des connaissances qu'ils avaient. Et ce dont ils se moquaient les enveloppa » (40:83).\nPour que ce soit une leçon pour ceux qui viennent après eux : ne pas ignorer les messagers ni rejeter la vérité qu'ils apportent.",
            ayat: "83",
          },
        ],
      },
      {
        titleAr: "المحور الرئيسي للسورة",
        titleFr: "Axe central de la sourate",
        items: [{ ar: "أهمية الدعوة إلى الله، وتنوع أساليبها.", fr: "L'importance de l'appel à Allah (daʿwa) et la diversité de ses méthodes." }],
      },
      {
        titleAr: "مواضيع السورة المباركة",
        titleFr: "Thèmes de la sourate bénie",
        items: [
          {
            ar: "دعوة موسى عليه السلام لقومه، وكيف واجه التهديد بتفويض أمره لله سبحانه ﴿٢٦﴾.",
            fr: "L'appel de Mūsā (paix sur lui) à son peuple, et comment il fit face à la menace en remettant son affaire à Allah.",
            ayat: "26",
          },
          {
            ar: "دعوة مؤمن آل فرعون، وتنوع أسلوبه معهم في الجدال:\n- المنطق ﴿٢٨، ٤١﴾.\n- العاطفة ﴿٢٩﴾.\n- التخويف المغلَّف بالحب والحرص ﴿٣٠، ٣١﴾.\n- استعراض تاريخ المكذبين قبلهم ﴿٣٤﴾.\n- التذكير باليوم الآخر ولقاء الله عز وجل ﴿٣٢، ٣٣﴾.\n- الخاتمة (التفويض لله سبحانه) ﴿٤٤﴾.",
            fr: "L'appel du croyant de la famille de Pharaon, et la variété de sa manière de débattre avec eux :\n- la logique (āyāt 28, 41) ;\n- l'émotion (āyah 29) ;\n- l'avertissement enveloppé d'amour et de sollicitude (āyāt 30, 31) ;\n- le rappel de l'histoire de ceux qui ont démenti avant eux (āyah 34) ;\n- le rappel du Jour dernier et de la rencontre avec Allah (āyāt 32, 33) ;\n- la conclusion : s'en remettre à Allah (āyah 44).",
          },
          {
            ar: "ذكر نِعم الرحمن (جل جلاله) على العباد ليستدلوا عليه ويتوجهوا إليه ﴿١٣، ٥٧، ٦١: ٦٥، ٧٩: ٨١﴾.",
            fr: "Les bienfaits du Tout-Miséricordieux envers les serviteurs, pour qu'ils Le reconnaissent par eux et se tournent vers Lui.",
            ayat: "13, 57, 61-65, 79-81",
          },
        ],
      },
      {
        titleAr: "فوائد ولطائف حول السورة المباركة",
        titleFr: "Enseignements et subtilités de la sourate",
        items: [
          {
            ar: "إذا فوَّض العبدُ أمره لله، نجَّاه من الكروب ﴿٤٥﴾.",
            fr: "Quand le serviteur remet son affaire à Allah, Il le sauve des angoisses.",
            ayat: "45",
          },
          {
            ar: "هذه السورة المباركة من أكثر سور القرآن التي ذُكر فيها الدعاء:\n- دعوة الملائكة للمؤمنين ﴿٧: ٩﴾.\n- دعوة الله تعالى لعباده أن يدعوه، ووعدهم بالإجابة ﴿٦٠﴾.\n- أمر الله تعالى بالاستغفار ﴿٥٥﴾.",
            fr: "Cette sourate est l'une de celles du Coran où l'invocation est le plus mentionnée :\n- l'invocation des anges pour les croyants (āyāt 7-9) ;\n- Allah appelle Ses serviteurs à L'invoquer et leur promet la réponse (āyah 60) ;\n- l'ordre d'Allah de demander pardon (āyah 55).",
          },
          {
            ar: "فضل التوبة الكبير، وأنها سبب في دعاء الملائكة للتائبين ﴿٧: ٩﴾.",
            fr: "Le grand mérite du repentir : il amène les anges à invoquer pour ceux qui se repentent.",
            ayat: "7-9",
          },
          {
            ar: "قال تعالى: ﴿وَيَسْتَغْفِرُونَ لِلَّذِينَ ءَامَنُوا۟...﴾.\nقال (خلف بن هشام البزار): كنت أقرأ على (سليم بن عيسى) فلما بلغت ﴿وَيَسْتَغْفِرُونَ لِلَّذِينَ ءَامَنُوا۟﴾ بكى، ثم قال: يا خلف، ما أكرم المؤمن على الله، يبيتُ نائماً على فراشه والملائكة يستغفرون له.",
            fr: "Allah dit : « …et implorent le pardon pour ceux qui croient… » (40:7).\nKhalaf ibn Hishām al-Bazzār a dit : « Je récitais devant Sulaym ibn ʿĪsā ; quand j'arrivai à « et implorent le pardon pour ceux qui croient », il pleura puis dit : Ô Khalaf, combien le croyant est honoré auprès d'Allah ! Il dort dans son lit, et les anges demandent pardon pour lui. »",
            ayat: "7",
            refAr: "تفسير القرطبي",
            refFr: "Récit rapporté par l'auteur du livre, qui renvoie au Tafsīr d'al-Qurṭubī",
          },
        ],
      },
      HAWAMIM,
    ],
  },
  41: {
    surah: 41,
    pages: "171-173, 177-179",
    headerAr: "السورة (مكية) آياتها (٥٤)",
    headerFr: "Sourate mecquoise, 54 āyāt.",
    sections: [
      {
        titleAr: "أسماء السورة المباركة",
        titleFr: "Noms de la sourate bénie",
        items: [{ ar: "فُصِّلت – حم السجدة – المصابيح – الأقوات.", fr: "Fuṣṣilat (Détaillées) – Ḥā-Mīm as-Sajda – al-Maṣābīḥ (les Lampes) – al-Aqwāt (les Subsistances)." }],
      },
      {
        titleAr: "مناسبة التسمية",
        titleFr: "Raison de ces noms",
        items: [
          {
            ar: "فُصِّلت: لأن الله تعالى ذكر في مطلع السورة أنه فصَّل آيات القرآن.",
            fr: "Fuṣṣilat : parce qu'Allah mentionne au début de la sourate qu'Il a détaillé les versets du Coran.",
          },
          {
            ar: "حم السجدة: لأنها السورة الوحيدة بين الحواميم التي بها سجدة.",
            fr: "Ḥā-Mīm as-Sajda : c'est la seule des Ḥawāmīm qui contienne une prosternation.",
          },
          {
            ar: "المصابيح: لقوله تعالى ﴿وَزَيَّنَّا ٱلسَّمَآءَ ٱلدُّنْيَا بِمَصَـٰبِيحَ﴾.",
            fr: "Al-Maṣābīḥ : à cause de la parole d'Allah « Et Nous avons décoré le ciel le plus proche de lampes [étoiles] » (41:12).",
            ayat: "12",
          },
          {
            ar: "الأقوات: لقوله تعالى ﴿وَقَدَّرَ فِيهَآ أَقْوَٰتَهَا﴾.",
            fr: "Al-Aqwāt : à cause de la parole d'Allah « et lui assigna ses ressources alimentaires » (41:10).",
            ayat: "10",
          },
        ],
      },
      {
        titleAr: "موافقة أول السورة لآخرها",
        titleFr: "Accord entre le début et la fin de la sourate",
        items: [
          {
            ar: "بدأت السورة بذكر الكتاب وأنه فُصِّل من الله للعباد ﴿تَنزِيلٌ مِّنَ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ ﴿٢﴾ كِتَـٰبٌ فُصِّلَتْ ءَايَـٰتُهُۥ قُرْءَانًا عَرَبِيًّا لِّقَوْمٍ يَعْلَمُونَ ﴿٣﴾﴾.",
            fr: "Elle commence par le Livre, détaillé par Allah pour les serviteurs : « [C'est] une Révélation descendue de la part du Tout Miséricordieux, du Très Miséricordieux. Un Livre dont les versets sont détaillés (et clairement exposés), un Coran [lecture] arabe pour des gens qui savent » (41:2-3).",
            ayat: "2-3",
          },
          {
            ar: "وختمت السورة بذكر من أعرض عن الكتاب المفصَّل ﴿قُلْ أَرَءَيْتُمْ إِن كَانَ مِنْ عِندِ ٱللَّهِ ثُمَّ كَفَرْتُم بِهِۦ مَنْ أَضَلُّ مِمَّنْ هُوَ فِى شِقَاقٍۭ بَعِيدٍ ﴿٥٢﴾﴾.\nوذلك لبيان فضل الله العظيم على عباده، متمثلاً في القرآن الكريم، وأن فيه تفصيل كل شيء.",
            fr: "Elle se termine par ceux qui se détournent du Livre détaillé : « Dis : Voyez-vous ? Si ceci (le Coran) émane d'Allah et qu'ensuite vous le reniez ; qui se trouvera plus égaré que celui qui s'éloigne dans la dissidence ? » (41:52).\nCela montre l'immense grâce d'Allah envers Ses serviteurs, incarnée dans le Noble Coran, où toute chose est détaillée.",
            ayat: "52",
          },
        ],
      },
      {
        titleAr: "المحور الرئيسي للسورة",
        titleFr: "Axe central de la sourate",
        items: [
          {
            ar: "إقامة الأدلة والبراهين على ألوهية الله سبحانه، ووحدانيته وقدرته، عن طريق آيات الله المفصَّلات الواضحات.",
            fr: "Établir les preuves de la divinité d'Allah, de Son unicité et de Sa puissance, par Ses versets détaillés et clairs.",
          },
        ],
      },
      {
        titleAr: "مواضيع السورة المباركة",
        titleFr: "Thèmes de la sourate bénie",
        items: [
          {
            ar: "إثبات بشرية النبي ﷺ، وتفضيله على البشر بالوحي ﴿٦﴾.",
            fr: "Le Prophète ﷺ est un être humain, distingué des autres hommes par la révélation.",
            ayat: "6",
          },
          {
            ar: "الاستدلال على الله سبحانه بآياته في كونه وخلقه ﴿٩: ١٢، ٣٧، ٣٩، ٥٣﴾.",
            fr: "Reconnaître Allah par Ses signes dans l'univers et dans Sa création.",
            ayat: "9-12, 37, 39, 53",
          },
          {
            ar: "استعراض لتاريخ المكذبين وعاقبتهم ﴿١٣: ١٨﴾.",
            fr: "L'histoire de ceux qui ont démenti, et leur sort.",
            ayat: "13-18",
          },
          {
            ar: "فساد اعتقاد المشركين في الله تعالى، وأنهم لم يَقْدروه سبحانه حقَّ قَدْره ﴿٢١: ٢٣﴾.",
            fr: "La croyance corrompue des associateurs au sujet d'Allah : ils ne L'ont pas estimé à Sa juste valeur.",
            ayat: "21-23",
          },
          {
            ar: "فضل الإستقامة على أمر الله، وبيان صفات أهلها ﴿٣٠: ٣٥﴾.",
            fr: "Le mérite de la droiture (al-istiqāma) dans l'ordre d'Allah, et les qualités de ceux qui la pratiquent.",
            ayat: "30-35",
          },
          {
            ar: "أحوال الإنسان عند (الخير و الشر) ﴿٤٩: ٥١﴾.",
            fr: "L'état de l'homme face au bien et au mal.",
            ayat: "49-51",
          },
        ],
      },
      {
        titleAr: "فوائد ولطائف حول السورة المباركة",
        titleFr: "Enseignements et subtilités de la sourate",
        items: [
          {
            ar: "لا ينتفع بالقرآن الكريم ويحصل على بركته إلا (من آمن به)، أما من لم يؤمن به فليس له نصيب في نَفْعه وبركته ﴿٤٤﴾.",
            fr: "Seul celui qui croit au Noble Coran en tire profit et obtient sa bénédiction ; celui qui n'y croit pas n'a aucune part à son profit ni à sa bénédiction.",
            ayat: "44",
          },
          {
            ar: "حول الآيات المباركات ﴿١٩: ٢٣﴾.\nعن أنس (رضي الله عنه) قال: كنا عند رسول الله ﷺ فضحك، فقال: هل تدرون مما أضحك؟ قال: قلنا: الله ورسوله أعلم، قال: «من مخاطبة العبد ربَّه، يقول: يا رب ألم تُجِرْني من الظلم؟ قال: يقول: بلى، قال: فيقول: فإني لا أُجيزُ على نفسي إلا شاهداً مني، قال: فيقول: كفى بنفسك اليوم عليك شهيداً وبالكرام الكاتبين شهوداً، قال: فَيُخْتم على فِيهِ، فيقال لأركانه: انطقي، قال: فتنطق بأعماله، ثم يُخلَّى بينه وبين الكلام، قال: فيقول: بُعْداً لَكُنَّ وسُحْقاً، فَعَنكُنَّ كنت أُناضِل».",
            fr: "Au sujet des āyāt 19 à 23 (les membres qui témoignent) :\nAnas (qu'Allah l'agrée) rapporte : Nous étions auprès du Messager d'Allah ﷺ ; il rit et dit : « Savez-vous de quoi je ris ? » Nous dîmes : « Allah et Son Messager savent mieux. » Il dit : « De la façon dont le serviteur s'adressera à son Seigneur. Il dira : Seigneur, ne m'as-Tu pas protégé de l'injustice ? Il répondra : Si. Il dira : Alors je n'accepte contre moi qu'un témoin venant de moi-même. Il répondra : Il te suffit aujourd'hui d'être ton propre témoin, et d'avoir les nobles scribes pour témoins. Puis sa bouche sera scellée et l'on dira à ses membres : Parlez ! Ils parleront de ses actes. Puis on le laissera parler, et il dira : Loin de moi, malheur à vous ! C'est pour vous que je me défendais. »",
            ayat: "19-23",
            refAr: "رواه مسلم",
            refFr: "Ṣaḥīḥ Muslim, n° 2969",
          },
          {
            ar: "قال الزمخشري في الكشَّاف: فإن قلت لِمَ خُصَّ مِنْ بين أوصاف المشركين مَنْعُ الزكاةِ، مقروناً بالكفر بالآخرة؟ قلت: لأن أَحبَّ شيء إلى الإنسان مَالُهُ، وهو شقيق رُوحه، فإذا بذله في سبيل الله؛ فذلك أقوى دليل على ثباته، واستقامته، وصدق نيته، ألا ترى أن أهل الردة بعد رسول الله ﷺ؛ لم يُنْكِروا شيئاً من الدِّين؛ وإنما جحدوا فريضة الزكاة، فَتَأَمَّل واعْتَبِر.\nوقانا اللهُ وإياكم الشُّحَّ وجعلنا من المحُسِنين.",
            fr: "Az-Zamakhsharī dit dans al-Kashshāf : « Si tu demandes pourquoi, parmi les traits des associateurs, le refus de la zakāt est seul mentionné, associé à la négation de l'au-delà (āyah 7), je réponds : parce que ce que l'homme aime le plus, c'est son argent, frère de son âme. S'il le dépense dans le sentier d'Allah, c'est la plus forte preuve de sa fermeté, de sa droiture et de la sincérité de son intention. Ne vois-tu pas que les apostats, après le Messager d'Allah ﷺ, n'ont renié aucune chose de la religion, sinon l'obligation de la zakāt ? Médite et tires-en leçon. »\nQu'Allah nous préserve, vous et nous, de l'avarice et fasse de nous des bienfaisants.",
            ayat: "6-7",
            refFr: "Citation d'az-Zamakhsharī (al-Kashshāf) rapportée par l'auteur du livre",
          },
        ],
      },
      HAWAMIM,
    ],
  },
  42: {
    surah: 42,
    pages: "171-173, 180-182",
    headerAr: "السورة (مكية) آياتها (٥٣)",
    headerFr: "Sourate mecquoise, 53 āyāt.",
    sections: [
      {
        titleAr: "أسماء السورة المباركة",
        titleFr: "Noms de la sourate bénie",
        items: [{ ar: "الشورى – حم عسق.", fr: "Ash-Shūrā (La Consultation) – Ḥā-Mīm ʿAyn-Sīn-Qāf." }],
      },
      {
        titleAr: "مناسبة التسمية",
        titleFr: "Raison de ces noms",
        items: [
          {
            ar: "الشورى: لأن الشورى بين المسلمين من أهم دعائم تثبيت مُلْكهم، ومن أهم وسائل تحقيق مصالحهم.",
            fr: "Ash-Shūrā : parce que la consultation entre musulmans est l'un des plus importants piliers de la stabilité de leur pouvoir, et l'un des plus importants moyens de réaliser leurs intérêts.",
          },
          {
            ar: "حم عسق: لأن الله تعالى افتتح السورة الكريمة بها.",
            fr: "Ḥā-Mīm ʿAyn-Sīn-Qāf : parce qu'Allah a ouvert la noble sourate par ces lettres.",
          },
        ],
      },
      {
        titleAr: "موافقة أول السورة لآخرها",
        titleFr: "Accord entre le début et la fin de la sourate",
        items: [
          {
            ar: "بدأت السورة بالكلام على الوحي، وأنه من لدن عزيز حكيم ﴿كَذَٰلِكَ يُوحِىٓ إِلَيْكَ وَإِلَى ٱلَّذِينَ مِن قَبْلِكَ ٱللَّهُ ٱلْعَزِيزُ ٱلْحَكِيمُ ﴿٣﴾﴾.",
            fr: "Elle commence par la révélation, qui vient du Puissant, du Sage : « C'est ainsi qu'Allah, le Puissant, le Sage, te fait des révélations, comme à ceux qui ont vécu avant toi » (42:3).",
            ayat: "3",
          },
          {
            ar: "وختمت السورة بالكلام على الوحي، وأنه سبب الهداية والتوفيق، ﴿وَكَذَٰلِكَ أَوْحَيْنَآ إِلَيْكَ رُوحًا مِّنْ أَمْرِنَا ۚ مَا كُنتَ تَدْرِى مَا ٱلْكِتَـٰبُ وَلَا ٱلْإِيمَـٰنُ وَلَـٰكِن جَعَلْنَـٰهُ نُورًا نَّهْدِى بِهِۦ مَن نَّشَآءُ مِنْ عِبَادِنَا ۚ وَإِنَّكَ لَتَهْدِىٓ إِلَىٰ صِرَٰطٍ مُّسْتَقِيمٍ ﴿٥٢﴾﴾.\nوذلك لبيان فضل الله العظيم على عباده، متمثلاً في الوحي المبارك.",
            fr: "Elle se termine par la révélation, cause de la bonne direction et de la réussite : « Et c'est ainsi que Nous t'avons révélé un esprit [le Coran] provenant de Notre ordre. Tu n'avais aucune connaissance du Livre ni de la foi ; mais Nous en avons fait une lumière par laquelle Nous guidons qui Nous voulons parmi Nos serviteurs. Et en vérité tu guides vers un chemin droit » (42:52).\nCela montre l'immense grâce d'Allah envers Ses serviteurs, incarnée dans la révélation bénie.",
            ayat: "52",
          },
        ],
      },
      {
        titleAr: "المحور الرئيسي للسورة",
        titleFr: "Axe central de la sourate",
        items: [{ ar: "وجوب وحدة الأمة، وفضل الشورى بينهم", fr: "L'obligation de l'unité de la communauté, et le mérite de la consultation entre ses membres." }],
      },
      {
        titleAr: "مواضيع السورة المباركة",
        titleFr: "Thèmes de la sourate bénie",
        items: [
          { ar: "بيان أن (مكة) هي مركز الأرض ﴿٧﴾.", fr: "La Mecque est le centre de la terre.", ayat: "7" },
          { ar: "الحسد والظلم سبب الفرقة والهلاك ﴿١٤﴾.", fr: "La jalousie et l'injustice sont causes de division et de perte.", ayat: "14" },
          { ar: "فضل النية الصالحة، وإرادة الدار الآخرة ﴿٢٠﴾.", fr: "Le mérite de la bonne intention et de la recherche de la Demeure dernière.", ayat: "20" },
          { ar: "المعاصي سبب الشر والبلاء ﴿٣٠﴾.", fr: "Les péchés sont cause de mal et d'épreuves.", ayat: "30" },
          { ar: "بيان أنواع الوحي الإلهي ﴿٥١﴾.", fr: "Les différents modes de la révélation divine.", ayat: "51" },
          {
            ar: "بيان صفات المؤمنين الذين يريدون إقامة دين الله تعالى:\n- صلاح العقيدة ﴿٣٦﴾.\n- اجتناب المعاصي ﴿٣٧﴾.\n- التحلي بالأخلاق الطيبة خاصة العفو ﴿٣٧﴾.\n- الاستجابة والاستقامة على أمر الله ﴿٣٨﴾.\n- العناية والحفاظ على إقامة الصلاة (حق الله)، و(إيتاء الزكاة) حق الناس ﴿٣٨﴾.\n- تحقيق الشورى بينهم ﴿٣٨﴾.",
            fr: "Les qualités des croyants qui veulent établir la religion d'Allah :\n- une croyance saine (āyah 36) ;\n- éviter les péchés (āyah 37) ;\n- se parer de bons caractères, en particulier le pardon (āyah 37) ;\n- répondre à l'ordre d'Allah et s'y tenir droit (āyah 38) ;\n- veiller à accomplir la prière (droit d'Allah) et à donner la zakāt (droit des gens) (āyah 38) ;\n- pratiquer la consultation entre eux (āyah 38).",
          },
        ],
      },
      {
        titleAr: "فوائد ولطائف حول السورة المباركة",
        titleFr: "Enseignements et subtilités de la sourate",
        items: [
          {
            ar: "جمع الله تعالى أولي العزم من الرسل الخمسة (عليهم الصلاة والسلام) في آية واحدة ﴿١٣﴾.",
            fr: "Allah a réuni dans une seule āyah les cinq messagers doués de ferme résolution (paix sur eux) : Nūḥ, Muḥammad, Ibrāhīm, Mūsā et ʿĪsā.",
            ayat: "13",
          },
          {
            ar: "يحمي الله عز وجل عبده المؤمن من الدنيا، كما يحمي أحدُنا مريضَه من الطعام والشراب، رأفةً ورحمةً به ﴿٢٧﴾.",
            fr: "Allah protège Son serviteur croyant de ce monde, comme l'un de nous préserve son malade de certains aliments et boissons, par bonté et miséricorde envers lui.",
            ayat: "27",
          },
          {
            ar: "سنة الله تعالى في الفرج، وأنه يكون بعد شدة البلاء ﴿٢٨﴾.",
            fr: "La loi d'Allah dans le soulagement : il vient après la dureté de l'épreuve.",
            ayat: "28",
          },
          {
            ar: "لا مجال لأحد أن يعترض، أو يحزن في أمر الذرية؛ لأنها (هِبةٌ من الله)، فمن وهبه الله ذَكراً فليحمد الله، ومن وهبه أنثى فليحمد الله، ومن جمع الله له الاثنين، فليحمد الله، ومن لم يهبه الله تعالى فليحمد الله ﴿٤٩، ٥٠﴾.",
            fr: "Personne n'a à protester ni à s'attrister au sujet de la descendance, car c'est un don d'Allah : à qui Allah donne un garçon, qu'il loue Allah ; à qui Il donne une fille, qu'il loue Allah ; à qui Il donne les deux, qu'il loue Allah ; et à qui Il ne donne rien, qu'il loue Allah.",
            ayat: "49, 50",
          },
          {
            ar: "ذكر اللهُ استغفار الملائكة مرتين، مرة في سورة الشورى ﴿وَيَسْتَغْفِرُونَ لِمَن فِى ٱلْأَرْضِ﴾ (٥).\nومرة في سورة غافر ﴿وَيَسْتَغْفِرُونَ لِلَّذِينَ ءَامَنُوا۟﴾ (٧).\nأمَّا سورة غافر: فالملائكة هَمْ حَمَلةُ العرش، ويستغفرون، أي يطلبون المغفرة من الله تعالى، لعباده المؤمنين فقط.\nوأمَّا سورة الشورى: فهم ملائكة السماء، دون حملة العرش، يستغفرون لأهل الأرض، مؤمنهم، وكافِرهم، والمراد بالاستغفار هنا: طلب الرزقِ لَهُم، والسَّعَةُ عليهم.",
            fr: "Allah mentionne deux fois la demande de pardon des anges : dans ash-Shūrā, « et implorent le pardon pour ceux qui sont sur la terre » (42:5), et dans Ghāfir, « et implorent le pardon pour ceux qui croient » (40:7).\nDans Ghāfir, ce sont les porteurs du Trône : ils demandent à Allah le pardon pour Ses serviteurs croyants seulement.\nDans ash-Shūrā, ce sont les anges du ciel, autres que les porteurs du Trône : ils demandent pardon pour les habitants de la terre, croyants et mécréants ; la demande de pardon signifie ici demander pour eux la subsistance et l'aisance.",
            ayat: "5 ; Ghāfir 7",
            refAr: "القرطبي",
            refFr: "Explication rapportée par l'auteur du livre, qui renvoie à al-Qurṭubī",
          },
        ],
      },
      HAWAMIM,
    ],
  },
};
