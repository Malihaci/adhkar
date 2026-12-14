/**
 * Guide de la sourate : contexte de révélation (asbāb al-nuzūl), grands axes,
 * leçons à retenir. Extraits arabes repris mot pour mot de Tafsir Ibn Kathīr,
 * Tafsir As-Saʿdī et Tafsir Ibn al-Qayyim (spa5k/tafsir_api). Traductions et
 * formulations françaises : brouillon à relire.
 * Généré par scripts/build-sourate-guide.py (pilote : sourate 33).
 */
export interface GuideExcerpt {
  title: string;
  ayat: string;
  ar: string;
  fr: string;
  source: string;
}
export interface GuideLesson {
  ar: string;
  fr: string;
  ayat: string;
  source: string;
}
export interface SourateGuide {
  surah: number;
  name: string;
  meaning: string;
  theme: string;
  themeFr: string;
  nuzul: GuideExcerpt[];
  bookAxes: GuideLesson[];
  axes: GuideExcerpt[];
  lessons: GuideLesson[];
}

export const SOURATE_GUIDES: Record<number, SourateGuide> = {
  33: {
    surah: 33,
    name: "Al-Aḥzāb",
    meaning: "Les coalisés",
    nuzul: [
      {
        title: "Sourate médinoise",
        ayat: "Sourate",
        ar: "مَدَنِيَّة",
        fr: "Ibn Kathīr indique que la sourate est médinoise.",
        source: "Tafsir Ibn Kathīr (ar)",
      },
      {
        title: "La bataille du Fossé (al-Khandaq)",
        ayat: "9-10",
        ar: "وَذَلِكَ عَامَ الْخَنْدَقِ، وَذَلِكَ فِي شَوَّالٍ سَنَةَ خَمْسٍ مِنَ الهجرة على الصحيح الْمَشْهُورِ.",
        fr: "La sourate rappelle la bataille du Fossé : Allah a repoussé les coalisés. Ibn Kathīr la situe au mois de Shawwāl de la 5ᵉ année de l'Hégire, selon l'avis le plus connu.",
        source: "Tafsir Ibn Kathīr (ar)",
      },
      {
        title: "Le verset du choix offert aux épouses",
        ayat: "28-29",
        ar: 'لَمَّا نَزَلَ الْخِيَارُ قَالَ لِي رَسُولُ اللَّهِ ﷺ: "إِنِّي أُرِيدُ أَنْ أَذْكُرَ لَكِ أَمْرًا، فَلَا تَقْضِي فِيهِ شَيْئًا حَتَّى تَسْتَأْمِرِي أَبَوَيْك',
        fr: "Lorsque le verset du choix fut révélé, le Prophète ﷺ dit à Aïcha : « Je veux te proposer une chose ; ne décide pas avant de consulter tes deux parents. »",
        source: "Tafsir Ibn Kathīr (ar) — récit rapporté d'après Aïcha",
      },
      {
        title: "Le verset du voile (hijāb)",
        ayat: "53",
        ar: "وأنزلت آية الحجاب",
        fr: "Le verset du voile a été révélé. Ibn Kathīr cite ce récit d'après Al-Bukhārī.",
        source: "Tafsir Ibn Kathīr (ar) — rapporté par Al-Bukhārī",
      },
      {
        title: "Le mariage de Zayd avec Zaynab",
        ayat: "37",
        ar: "وَكَانَ رَسُولُ اللَّهِ ﷺ قَدْ زَوّجه بِابْنَةِ عَمَّتِهِ زَيْنَبَ بِنْتِ جَحْشٍ الْأَسَدِيَّة",
        fr: "Le Prophète ﷺ avait marié Zayd à Zaynab bint Jaḥsh al-Asadiyya, la fille de sa tante paternelle.",
        source: "Tafsir Ibn Kathīr (ar)",
      },
      {
        title: "Comment prier sur le Prophète ﷺ",
        ayat: "56",
        ar: "قِيلَ: يَا رَسُولَ اللَّهِ، أَمَّا السَّلَامُ عَلَيْكَ فَقد عَرَفْنَاهُ، فَكَيْفَ الصَّلَاةُ؟",
        fr: "Des Compagnons demandèrent : « Ô Messager d'Allah, nous connaissons la façon de te saluer ; mais comment prier sur toi ? »",
        source: "Tafsir Ibn Kathīr (ar) — hadith de Kaʿb ibn ʿUjra",
      },
    ],
    axes: [
      {
        title: "La crainte d'Allah et la reconnaissance",
        ayat: "1",
        ar: "اشكر نعمة ربك عليك، باستعمال تقواه",
        fr: "Saʿdī explique que le Prophète ﷺ est invité à remercier son Seigneur et à le craindre, en obéissant à Ses ordres et en s'écartant de Ses interdits.",
        source: "Tafsir As-Saʿdī (ar)",
      },
      {
        title: "Le Prophète ﷺ, modèle à suivre",
        ayat: "21",
        ar: 'حيث حضر الهيجاء بنفسه الكريمة، وباشر موقف الحرب، وهو الشريف الكامل، والبطل الباسل، فكيف تشحون بأنفسكم، عن أمر جاد رسول اللّه صلى اللّه عليه وسلم، بنفسه فيه؟\\"فَتأَسَّوْا به في هذا الأمر وغيره',
        fr: "Saʿdī relève que le Prophète ﷺ a été présent au cœur du combat : les croyants doivent suivre son exemple dans cette affaire comme dans les autres.",
        source: "Tafsir As-Saʿdī (ar)",
      },
      {
        title: "Soumission à Allah et à Son Messager",
        ayat: "36",
        ar: "أي: لا ينبغي ولا يليق، ممن اتصف بالإيمان، إلا الإسراع في مرضاة اللّه ورسوله",
        fr: "Saʿdī : il ne convient pas à un croyant ou à une croyante, quand Allah et Son Messager ont décidé, de choisir autrement.",
        source: "Tafsir As-Saʿdī (ar)",
      },
      {
        title: "Ce que la suite du Messager apporte",
        ayat: "36",
        ar: "والمَقْصُودُ أنَّ بِحَسَبِ مُتابَعَةِ الرَّسُولِ تَكُونُ العِزَّةُ والكِفايَةُ والنُّصْرَة",
        fr: "Ibn al-Qayyim : selon la mesure dans laquelle on suit le Messager, on obtient la force, la suffisance et le secours.",
        source: "Tafsir Ibn al-Qayyim (ar)",
      },
      {
        title: "Adab avec le Prophète ﷺ et sa maison",
        ayat: "53",
        ar: "يأمر تعالى عباده المؤمنين، بالتأدب مع رسول اللّه صلى اللّه عليه وسلم، في دخول بيوته",
        fr: "Saʿdī : Allah ordonne aux croyants de se conduire avec adab envers le Prophète ﷺ, y compris lorsqu'ils entrent dans ses maisons.",
        source: "Tafsir As-Saʿdī (ar)",
      },
      {
        title: "L'honneur du Prophète ﷺ",
        ayat: "56",
        ar: "وهذا فيه تنبيه على كمال رسول اللّه صلى اللّه عليه وسلم، ورفعة درجته، وعلو منزلته عند اللّه وعند خلقه، ورفع ذكره",
        fr: "Saʿdī : ce verset rappelle la perfection du Prophète ﷺ, son rang auprès d'Allah et des créatures, et l'élévation de sa renommée.",
        source: "Tafsir As-Saʿdī (ar)",
      },
      {
        title: "L'amanah, la responsabilité confiée",
        ayat: "72",
        ar: "يعظم تعالى شأن الأمانة، التي ائتمن اللّه عليها المكلفين، التي هي امتثال الأوامر، واجتناب المحارم، في حال السر والخفية",
        fr: "Saʿdī : l'amanah est la responsabilité qu'Allah a confiée aux êtres responsables : accomplir les ordres et éviter les interdits, en secret comme en public.",
        source: "Tafsir As-Saʿdī (ar)",
      },
    ],
    theme: "الاستسلام لأمر الله وشرعه",
    themeFr: "Le thème central : la soumission à l'ordre d'Allah et à Sa législation.",
    bookAxes: [
      {
        ar: "تعظيم مكانة النبي ﷺ عند الله وعلو منزلته",
        fr: "La place élevée du Prophète ﷺ auprès d'Allah : on ne l'appelle pas sans respect, Allah et Ses anges prient sur lui, il est le modèle à suivre ; ne pas lui nuire, et menace contre ceux qui le blessent.",
        ayat: "1, 21, 28, 45, 50, 53, 56, 57, 69",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 150",
      },
      {
        ar: "الأمر الإلهي بالتقوى",
        fr: "L'ordre de craindre Allah, adressé au Prophète ﷺ, aux épouses des croyants et à l'ensemble des croyants.",
        ayat: "1, 55, 70",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 150",
      },
      {
        ar: "الاستسلام التام لأوامر الله تعالى",
        fr: "La soumission totale aux ordres d'Allah : lors de la coalition, lors du choix offert aux épouses du Prophète ﷺ entre Allah, Son Messager et la parure de la vie d'ici-bas ; refus de tout autre choix une fois la décision divine connue ; ce qu'Allah a prescrit à Son Prophète ﷺ ; la révélation du voile.",
        ayat: "22, 28, 29, 36, 38, 59",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 150",
      },
      {
        ar: "إبطال العادات القديمة والالتزام بمنهج الله سبحانه",
        fr: "Abolir les coutumes anciennes et s'engager dans la voie d'Allah : l'abolition de l'adoption, l'interdiction de l'étalage de la parure comme à l'époque préislamique, et les règles pour entrer dans les maisons du Prophète ﷺ.",
        ayat: "4, 5, 33, 53",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 150-151",
      },
      {
        ar: "المساواة بين الرجل والمرأة في التكاليف الشرعية",
        fr: "L'égalité entre l'homme et la femme dans les obligations religieuses.",
        ayat: "35",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 151",
      },
      {
        ar: "شهادة الله تعالى للمؤمنين",
        fr: "Allah témoigne en faveur des croyants qui ont tenu leur engagement.",
        ayat: "23",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 151",
      },
      {
        ar: "وعيد الكافرين بالعذاب الشديد",
        fr: "La menace d'un châtiment sévère pour les mécréants.",
        ayat: "64, 68",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 151",
      },
      {
        ar: "بيان ثقل المسؤولية الشرعية، ورفض السماوات والأرض والجبال حملها، وإقدام الإنسان على حملها",
        fr: "Le poids de la responsabilité religieuse : les cieux, la terre et les montagnes ont refusé de la porter, et l'être humain s'en est chargé.",
        ayat: "72",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 151",
      },
      {
        ar: "بيان حكمة الله سبحانه من الرسالة",
        fr: "La sagesse d'Allah dans la mission prophétique, à travers la responsabilité confiée à l'être humain.",
        ayat: "73",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 151",
      },
    ],
    lessons: [
      {
        ar: "الذنب الوحيد الذي ذكره الله في القرآن، ولم يقترفه أحد قط هو «نكاح أمهات المؤمنين»، وذلك لأنهن أزواج النبي ﷺ في الجنة، فحرم الله نكاحهن بعده، صونا لمقامه.",
        fr: "Le livre rapporte que le seul péché cité dans le Coran, et que personne n'a jamais commis, est d'épouser les mères des croyants : ce sont les épouses du Prophète ﷺ dans le Paradis, et Allah a interdit leur mariage après lui pour préserver son rang.",
        ayat: "53",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 151",
      },
      {
        ar: "من أهم عوامل تثبيت القلب عند الشدائد (حسن الظن بالله).",
        fr: "L'un des principaux appuis pour tenir ferme dans l'épreuve : le bon sentiment envers Allah.",
        ayat: "22",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 151",
      },
      {
        ar: "قال الفضيل بن عياض (رحمه الله): إذا كان الأنبياء عليهم السلام سَيُسألون عن صدقهم يوم القيامة، فكيف بنا؟ (اللهم استرنا ولا تفضحنا).",
        fr: "Al-Fuḍayl ibn ʿIyāḍ : si les prophètes seront interrogés sur leur sincérité le Jour de la résurrection, qu'en sera-t-il de nous ? Qu'Allah nous couvre et ne nous démasque pas.",
        ayat: "",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 152",
      },
      {
        ar: "قال القرطبي (رحمه الله): في الآية دليل على جواز ترك إنفاذ الوعيد، والدليل هو بقاء المنافقين مع النبي ﷺ حتى مات. والمعروف من أهل الفضل إتمام وعْدهم، وتأخير وعيدهم.",
        fr: "Al-Qurṭubī : le verset montre qu'il est permis de ne pas exécuter une menace aussitôt ; la preuve est que les hypocrites sont restés avec le Prophète ﷺ jusqu'à sa mort. Chez les gens de vertu, on tient sa promesse et on diffère sa menace.",
        ayat: "60",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 152",
      },
      {
        ar: "قال تعالى عن زيد: كان يقال (زيد بن محمد)، فلما حرّم الله التبنّي قالوا: زيد بن حارثة، فلما علِم الله وخشته بنزع هذا الشرف منه، عوّضه وشرّفه بخصيصة لم يَخُص بها أحد من أصحاب النبي ﷺ، وهي أنه سماه باسمه في القرآن.",
        fr: "Zayd : on l'appelait « Zayd ibn Muḥammad ». Quand Allah a interdit l'adoption, il est devenu « Zayd ibn Ḥāritha ». Allah l'a dédommagé de ce titre par un honneur que nul autre Compagnon n'a reçu : son nom est cité dans le Coran. (Ibn al-Qayyim, At-Tafsīr al-Qayyim.)",
        ayat: "37",
        source: "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. 152 ; Ibn al-Qayyim",
      },
    ],
  },
};
