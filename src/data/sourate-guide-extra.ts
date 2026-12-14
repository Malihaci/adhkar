/**
 * Guide des sourates 87 et 88 : contexte, thème, axes et leçons.
 * Thème, axes et « فوائد ولطائف » : livre « أول مرة أتدبر القرآن » (عادل محمد خليل).
 * Extraits des tafsīrs : Ibn Kathīr, Saʿdī (spa5k/tafsir_api), repris mot pour mot.
 * Traductions françaises : brouillon à relire.
 * Généré par scripts/build-sourate-guide-extra.py.
 */
import type { SourateGuide } from "@/data/sourate-guide";

export const SOURATE_GUIDES_EXTRA: Record<number, SourateGuide> = {
  87: {
    surah: 87,
    name: "Al-Aʿlā",
    meaning: "Le Très-Haut",
    theme: "تذكير المؤمنين بالدار الآخرة",
    themeFr: "Le thème central : rappeler aux croyants la vie future.",
    nuzul: [
      {
        title: "Sourate mecquoise",
        ayat: "1",
        ar: 'وَهِيَ مَكِّيَّةٌ.\n\nوَالدَّلِيلُ عَلَى ذَلِكَ مَا رَوَاهُ الْبُخَارِيُّ: حَدَّثَنَا عَبْدَانُ: أَخْبَرَنِي أَبِي، عَنْ شُعْبَةَ، عَنْ أَبِي إِسْحَاقَ، عَنِ الْبَرَاءِ بْنِ عَازِبٍ قَالَ: أَوَّلُ مَنْ قَدِمَ عَلَيْنَا مِنْ أَصْحَابِ النَّبِيِّ ﷺ مُصْعَبُ بْنُ عُمَيْرٍ وَابْنُ أُمِّ مَكْتُومٍ، فَجَعَلَا يُقْرِئَانِنَا الْقُرْآنَ. ثُمَّ جَاءَ عَمَّارٌ وَبِلَالٌ وَسَعْدٌ. ثُمَّ جَاءَ عُمَرُ بْنُ الْخَطَّابِ فِي عِشْرِينَ. ثُمَّ جَاءَ النَّبِيُّ ﷺ فَمَا رَأَيْتُ أَهْلَ الْمَدِينَةِ فَرِحُوا بِشَيْءٍ فَرَحَهُمْ بِهِ، حَتَّى رَأَيْتُ الْوَلَائِدَ وَالصِّبْيَانَ يَقُولُونَ: هَذَا رَسُولُ اللَّهِ قَدْ جَاءَ، فَمَا جَاءَ حَتَّى قَرَأْتُ: " سَبِّحِ اسْمَ رَبِّكَ الأعْلَى " فِي سُوَرٍ مِثْلِهَا',
        fr: "Ibn Kathīr établit que la sourate est mecquoise par le hadith d'al-Barāʾ (Bukhārī) : Muṣʿab ibn ʿUmayr et Ibn Umm Maktūm, arrivés à Médine avant le Prophète ﷺ, enseignaient le Coran aux habitants en récitant « Sabbiḥ ism rabbika al-aʿlā ». La sourate était donc déjà connue avant l'arrivée du Prophète ﷺ à Médine.",
        source: "Tafsir Ibn Kathīr (ar) — hadith rapporté par Al-Bukhārī",
      },
    ],
    bookAxes: [
      {
        ar: "الخلق والتسوية",
        fr: "La création et son harmonie.",
        ayat: "2",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 290",
      },
      {
        ar: "التقدير والهداية",
        fr: "L'ordonnancement de toute chose et la guidance.",
        ayat: "3",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 290",
      },
      {
        ar: "البداية والنهاية (نموذج)",
        fr: "Le commencement et la fin, illustrés par l'exemple du pâturage qui verdit puis se dessèche.",
        ayat: "4, 5",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 290",
      },
      {
        ar: "بشرى حفظ القرآن للنبي ﷺ",
        fr: "La bonne nouvelle : le Prophète ﷺ ne l'oubliera pas, la mémorisation du Coran lui est garantie.",
        ayat: "6",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 290",
      },
      {
        ar: "الأمر بتذكير الناس",
        fr: "L'ordre de rappeler, lorsque le rappel est utile.",
        ayat: "9",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 290",
      },
      {
        ar: "طريق الفلاح",
        fr: "Le chemin de la réussite : se purifier et invoquer le nom de son Seigneur en priant.",
        ayat: "14, 15",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 290",
      },
    ],
    axes: [
      {
        title: "La purification, chemin de la réussite",
        ayat: "14",
        ar: "أي: قد فاز وربح من طهر نفسه ونقاها من الشرك والظلم ومساوئ الأخلاق.",
        fr: "Saʿdī : celui qui se purifie a réussi et gagné ; il s'est purifié de l'associationnisme, de l'injustice et des mauvais caractères.",
        source: "Tafsir As-Saʿdī (ar)",
      },
    ],
    lessons: [
      {
        ar: "لا ينبغي للعبد أن يغتر بعمله، ويعجب بنفسه؛ لأن الله تعالى هو الذي ييسّر له هذا العمل بفضله ورحمته.",
        fr: "Le serviteur ne doit pas se laisser tromper par ses œuvres ni s'en enorgueillir : c'est Allah qui les facilite, par Sa grâce et Sa miséricorde.",
        ayat: "8",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 291",
      },
      {
        ar: "يجب على العبد أن يحسن اختيار أهدافه، (فقد ذكر الله أن الآخرة خير وأبقى) ولو كانت الدنيا فيها خير، فكيفك أنها زائلة غير باقية، فلا تتعلق بها.",
        fr: "Bien choisir ses objectifs : Allah a dit que l'au-delà est meilleur et plus durable. Même si la vie d'ici-bas a du bien, elle passe ; on ne s'y attache pas.",
        ayat: "17",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 291",
      },
      {
        ar: "قال تعالى: ﴿فَذَكِّرْ إِن نَّفَعَتِ الذِّكْرَىٰ﴾. دلت الآية على الالتزام بالأدب في نشر العلم، وألا يوضع عند غير أهله.",
        fr: "Le verset « Rappelle, car le rappel profite » impose la bienséance dans la diffusion du savoir : on ne le confie pas à qui n'en est pas digne.",
        ayat: "9",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 291",
      },
      {
        ar: "المقصود بالهداية هنا: هداية كل مخلوق، إلى ما يُصلحه في مَعاشه.",
        fr: "La guidance visée ici est celle de chaque créature vers ce qui améliore sa vie.",
        ayat: "3",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 291",
      },
      {
        ar: "﴿وَالَّذِي أَخْرَجَ الْمَرْعَىٰ فَجَعَلَهُ غُثَاءً أَحْوَىٰ﴾ تشير الآية الكريمة، إلى قضية البعث والنشور، حيث أن المَرعى يصبح هشيماً ياباساً، ثم يخرجه الله مرة أخرى، ويعود مرعى (أخضر).",
        fr: "Le verset du pâturage devenu sec puis reverdi évoque la résurrection : l'herbe se dessèche, puis Allah la fait sortir à nouveau, verte.",
        ayat: "5",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 291",
      },
      {
        ar: "﴿سَنُقْرِئُكَ فَلَا تَنسَىٰ * إِلَّا مَا شَاءَ اللَّهُ﴾: إشارة إلى النَّسْخ، والنَّسْخ على نوعين: نَسخ تلاوة: أي تُحذَف الآيات من المصحف وقد يبقى العمل بالحكم وقد ينسخ أيضاً. ونَسخ حكم: أي تبقى الآيات كما هي في المصحف، لكن لا يُعمَل بمقتضاها.",
        fr: "Le verset « Tu ne l'oublieras pas, sauf ce qu'Allah voudra » évoque l'abrogation, qui est de deux sortes : l'abrogation de la récitation, où le verset est retiré du Mushaf (le jugement pouvant rester en vigueur ou être abrogé aussi) ; et l'abrogation du jugement, où le verset reste dans le Mushaf mais n'est plus appliqué.",
        ayat: "6-7",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 291",
      },
    ],
  },
  88: {
    surah: 88,
    name: "Al-Ghāshiya",
    meaning: "L'Enveloppante",
    theme: "التذكير بجزاء الأبرار وجزاء الكفار",
    themeFr: "Le thème central : rappeler la rétribution des justes et celle des mécréants.",
    nuzul: [
      {
        title: "Sourate mecquoise et récitation du Prophète ﷺ",
        ayat: "1",
        ar: 'وَهِيَ مَكِّيَّةٌ.\n\nقَدْ تَقَدَّمَ عَنِ النُّعْمَانِ بْنِ بَشير: أَنَّ رَسُولَ اللَّهِ ﷺ كَانَ يَقْرَأُ بِ " سَبِّحِ اسْمَ رَبِّكَ الأعْلَى " وَالْغَاشِيَةِ فِي صَلَاةِ الْعِيدِ وَيَوْمِ الْجُمُعَة',
        fr: "Ibn Kathīr indique que la sourate est mecquoise. Il rapporte que le Prophète ﷺ récitait « Sabbiḥ » et « Al-Ghāshiya » à la prière de l'Aïd et à celle du vendredi, d'après le hadith de Nuʿmān ibn Bashīr.",
        source: "Tafsir Ibn Kathīr (ar) — hadith de Nuʿmān ibn Bashīr",
      },
    ],
    bookAxes: [
      {
        ar: "بيان جزاء الكافرين",
        fr: "La rétribution des mécréants.",
        ayat: "2-7",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 292",
      },
      {
        ar: "بيان جزاء المؤمنين",
        fr: "La rétribution des croyants.",
        ayat: "8-16",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 292",
      },
      {
        ar: "لفت النظر للأدلة الكونية",
        fr: "Attirer l'attention vers les signes de la création.",
        ayat: "17-20",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 292",
      },
      {
        ar: "التذكير بيوم الحساب العظيم",
        fr: "Le rappel du grand jour du compte.",
        ayat: "21-26",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 292",
      },
    ],
    axes: [
      {
        title: "Le nom « Al-Ghāshiya »",
        ayat: "1",
        ar: "الْغَاشِيَةُ: مِنْ أَسْمَاءِ يَوْمِ الْقِيَامَةِ. قَالَهُ ابْنُ عَبَّاسٍ، وَقَتَادَةُ، وَابْنُ زَيْدٍ؛ لِأَنَّهَا تَغْشَى النَّاسَ وتَعُمّهم",
        fr: "Ibn Kathīr : « Al-Ghāshiya » est un des noms du Jour de la résurrection, rapporté d'Ibn ʿAbbās, Qatāda et Ibn Zayd, parce qu'elle couvre les gens et les englobe tous.",
        source: "Tafsir Ibn Kathīr (ar)",
      },
    ],
    lessons: [
      {
        ar: "لا يستطيع أحد مهما كان أن يتحكم في قلوب ومشاعر واعتقادات الآخرين.",
        fr: "Personne, quel qu'il soit, ne peut contrôler les cœurs, les sentiments et les convictions d'autrui.",
        ayat: "22",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 293",
      },
      {
        ar: "قال تعالى في سورة الأعلى: ﴿فَذَكِّرْ إِن نَّفَعَتِ الذِّكْرَىٰ﴾، وقال تعالى في سورة الغاشية ﴿فَذَكِّرْ إِنَّمَا أَنتَ مُذَكِّرٌ﴾، ولذلك فإن النبي ﷺ كان يقرأهما (الأعلى – الغاشية) كل جمعة. (رواه مسلم).",
        fr: "Les deux sourates se complètent : « Rappelle, car le rappel profite » (87) et « Rappelle : tu n'es qu'un rappeleur » (88). Le Prophète ﷺ les récitait chaque vendredi, selon le livre qui cite Muslim.",
        ayat: "",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 293",
      },
      {
        ar: "نقاء الجو من العبارات الخادشة، والمهاترات الفارغة، من أنواع النعيم.",
        fr: "Un environnement pur, sans propos grossiers ni disputes vaines, fait partie des plaisirs du Paradis.",
        ayat: "11",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 293",
      },
      {
        ar: "الفرق بين (أتى) و(جاء) في القرآن الكريم: (أتى) تستخدم في الشيء الذي فيه يُسر وسهولة، (جاء) تستخدم في الشيء الذي فيه مشقّة وصعوبة. ﴿فَإِذَا جَاءَتِ الطَّامَّةُ الْكُبْرَىٰ﴾ (النازعات 34)، ﴿فَإِذَا جَاءَتِ الصَّاخَّةُ﴾ (عبس 33)؛ عبرت الآيات السابقة عن يوم القيامة بـ(جاءت)، وحضوره. ﴿هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ﴾: عبَّرت الآية عن الكلام حول يوم القيامة، والكلام يسير، ولم تُعبَّر عن الحضور أو الوقوع، ولذلك عبَّرت بـ(أتاك).",
        fr: "Le livre distingue « atā » et « jāʾa » : « atā » pour ce qui est aisé, « jāʾa » pour ce qui est pénible. Les versets sur le Jour dernier emploient « jāʾat » parce que l'événement est présent et survient ; « hal atāka ḥadīthu al-ghāshiya » emploie « atāka » parce que c'est un récit facile.",
        ayat: "1",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 293",
      },
    ],
  },
};
