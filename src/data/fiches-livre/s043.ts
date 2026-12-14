import type { SourateFicheLivre } from "@/data/sourate-fiche-livre";
import { HAWAMIM } from "@/data/fiches-livre/hawamim";

const fiche: SourateFicheLivre = {
  surah: 43,
  pages: "171-173, 183-185",
  headerAr: "السورة (مكية) آياتها (٨٩)",
  headerFr: "Sourate mecquoise, 89 āyāt.",
  sections: [
    {
      titleAr: "اسم السورة المباركة",
      titleFr: "Nom de la sourate bénie",
      items: [{ ar: "الزخرف.", fr: "Az-Zukhruf (L'Ornement)." }],
    },
    {
      titleAr: "مناسبة التسمية",
      titleFr: "Raison de ce nom",
      items: [
        {
          ar: "لأنها تتكلم عن الترف في الدنيا، والتعلق والافتتان بما فيها من مظاهر وزينة.",
          fr: "Parce qu'elle parle du luxe de ce monde, de l'attachement à ses apparences et à ses parures, et de la séduction qu'elles exercent.",
        },
      ],
    },
    {
      titleAr: "موافقة أول السورة لآخرها",
      titleFr: "Accord entre le début et la fin de la sourate",
      items: [
        {
          ar: "بدأت السورة بتقرير أن الله خالق السموات والأرض\n﴿وَلَئِن سَأَلْتَهُم مَّنْ خَلَقَ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضَ لَيَقُولُنَّ خَلَقَهُنَّ ٱلْعَزِيزُ ٱلْعَلِيمُ ﴿٩﴾﴾.",
          fr: 'Elle commence en établissant qu\'Allah est le Créateur des cieux et de la terre : « Et si tu leur demandes : "Qui a créé les cieux et la terre ?" Ils diront très certainement : "Le Puissant, l\'Omniscient les a créés » (43:9).',
          ayat: "9",
        },
        {
          ar: "وختمت السورة بتقرير أن الله مالك السموات والأرض\n﴿وَقَالُوٓا۟ ءَأَـٰلِهَتُنَا خَيْرٌ أَمْ هُوَ ۚ مَا ضَرَبُوهُ لَكَ إِلَّا جَدَلًۢا ۚ بَلْ هُمْ قَوْمٌ خَصِمُونَ ﴿٥٨﴾﴾.\nوذلك لدعوة العباد إلى توحيد وعبادة الخالق والمالك لهذا الكون.",
          fr: "Elle se termine en établissant qu'Allah est le Possesseur des cieux et de la terre ; le livre cite ici : « en disant : \"Nos dieux sont-ils meilleurs, ou bien lui ?\" Ce n'est que par polémique qu'ils te le citent comme exemple. Ce sont plutôt des gens chicaniers » (43:58).\nCela, pour appeler les serviteurs à reconnaître l'unicité du Créateur et Possesseur de cet univers et à L'adorer.",
          ayat: "58",
        },
      ],
    },
    {
      titleAr: "المحور الرئيسي للسورة",
      titleFr: "Axe central de la sourate",
      items: [
        {
          ar: "التحذير من فتنة الدنيا وزينتها.",
          fr: "La mise en garde contre la tentation de ce monde et de ses parures.",
        },
      ],
    },
    {
      titleAr: "مواضيع السورة المباركة",
      titleFr: "Thèmes de la sourate bénie",
      items: [
        {
          ar: "بدأت السورة المباركة بتخويف وتهديد المشركين من عدم الإيمان بالنبي ﷺ، بتذكيرهم بمصير مَنْ قبلهم مِن المكذبين ﴿٥: ٨﴾.",
          fr: "La sourate commence par avertir et menacer les associateurs qui refusent de croire au Prophète ﷺ, en leur rappelant le sort de ceux qui ont démenti avant eux.",
          ayat: "5-8",
        },
        {
          ar: "عرضت دلائل قدرة الله تعالى في كونه، وفي خلقه (السماء والأرض والمطر، وتسخير المراكيب من السفن في البحر، والأنعام في الأرض)، وأنها من نِعم الله على عباده ﴿٩: ١٣﴾.",
          fr: "Elle présente les preuves de la puissance d'Allah dans Son univers et Sa création (le ciel, la terre, la pluie, les montures qu'Il a soumises : les navires sur la mer et les bestiaux sur la terre), qui sont des bienfaits d'Allah envers Ses serviteurs.",
          ayat: "9-13",
        },
        {
          ar: "عرضت شيئاً مما كان عليه المجتمع الجاهلي، من (جهل وخرافات وشرك)، كدعوتهم أن لله بنات (سبحانه عما يشركون ويصفون) ﴿١٥: ١٩﴾.",
          fr: "Elle expose une part de ce qu'était la société de l'ignorance (jāhiliyya) : ignorance, superstitions et associationnisme, comme leur prétention qu'Allah aurait des filles (gloire à Lui, au-dessus de ce qu'ils Lui associent et décrivent).",
          ayat: "15-19",
        },
        {
          ar: "عرضت تبرؤ (إبراهيم عليه السلام) من الشرك والأوثان ﴿٢٦: ٢٨﴾.",
          fr: "Elle rapporte le désaveu d'Ibrāhīm (paix sur lui) envers l'associationnisme et les idoles.",
          ayat: "26-28",
        },
        {
          ar: "بينت السورة المباركة أن فَضل الله تعالى يؤتيه من يشاء من عباده، وأن المال والجاه ليسا بميزان العطاء عند الله ﴿٣١، ٣٢﴾.",
          fr: "Elle montre qu'Allah accorde Sa grâce à qui Il veut parmi Ses serviteurs, et que l'argent et le prestige ne sont pas la mesure de Ses dons.",
          ayat: "31, 32",
        },
        {
          ar: "قصة موسى عليه السلام مع فرعون الطاغية، واغترار فرعون بالمال والجاه والمُلك ﴿٤٦: ٥٦﴾.",
          fr: "L'histoire de Mūsā (paix sur lui) avec Pharaon le tyran, et l'illusion de Pharaon, trompé par l'argent, le prestige et la royauté.",
          ayat: "46-56",
        },
        {
          ar: "بينت السورة المباركة فضل (عيسى عليه السلام)، واختلاف الناس فيه، وأنه من علامات الساعة (وذلك حين ينزل آخر الزمان) ﴿٥٧: ٦٥﴾.",
          fr: "Elle montre le mérite de ʿĪsā (paix sur lui), les divergences des gens à son sujet, et qu'il est l'un des signes de l'Heure (lorsqu'il descendra à la fin des temps).",
          ayat: "57-65",
        },
        {
          ar: "عرض نعيم الآخرة، وما أعده الله تعالى للمؤمنين، وعرض مصير الكافرين.",
          fr: "Les délices de l'au-delà, ce qu'Allah a préparé pour les croyants, et le sort des mécréants.",
        },
      ],
    },
    {
      titleAr: "فوائد ولطائف حول السورة المباركة",
      titleFr: "Enseignements et subtilités de la sourate",
      items: [
        {
          ar: "ذكر اسم خازن النار من الملائكة (مالِكْ) ﴿٧٧﴾.",
          fr: "Le nom de l'ange gardien du Feu est mentionné : Mālik.",
          ayat: "77",
        },
        {
          ar: "بدأت السورة بالتخويف، وختمت بالصفح؛ وذلك لأن رحمة الله سبقت غضبه.",
          fr: "La sourate commence par l'avertissement et se termine par le pardon, car la miséricorde d'Allah devance Sa colère.",
        },
        {
          ar: "التأسي جائز ونافع في الدنيا، أما في الآخرة فلن ينفع شيئاً ﴿٣٩﴾.",
          fr: "Se consoler en partageant le malheur avec d'autres est permis et utile dans ce monde ; dans l'au-delà, cela ne servira à rien.",
          ayat: "39",
        },
        {
          ar: "كل علاقة، وكل حب في الدنيا، ينتهي بموت أصحابه، إلا الحب في الله ﴿٦٧﴾.",
          fr: "Toute relation et tout amour de ce monde s'achève avec la mort de ceux qui les vivent, sauf l'amour en Allah.",
          ayat: "67",
        },
        {
          ar: "﴿أَوَمَن يُنَشَّؤُا۟ فِى ٱلْحِلْيَةِ وَهُوَ فِى ٱلْخِصَامِ غَيْرُ مُبِينٍ ﴿١٨﴾﴾\nالمراد: أن المرأة ناقصة، يَكْمُل نَقْصُها بِلِبْس الحُلِيّ منذ تكون طِفْلة، وإذا خاصمت أي جادلت؛ فإنها تكون ضعيفة، عاجزة عن الانتصار لنفسها، أي لا تستطيع توضيح حُجَّتَها، إنْ كانت مُحِقَّة، ولذلك كانت الوصية بالنساء؛ آخر ما وَصَّى به النبي ﷺ قبل وفاته.",
          fr: "« Quoi ! Cet être (la fille) élevé au milieu des parures et qui, dans la dispute, est incapable de se défendre par une argumentation claire et convaincante » (43:18)\nLe sens : la femme a un manque qu'elle comble par le port de parures dès l'enfance ; et quand elle se dispute, c'est-à-dire quand elle débat, elle est faible, incapable de se défendre, c'est-à-dire de bien exposer son argument même si elle a raison. C'est pourquoi la recommandation envers les femmes fut l'une des dernières recommandations du Prophète ﷺ avant sa mort.",
          ayat: "18",
          refAr: "ابن كثير بتصرف يسير",
          refFr: "D'après Ibn Kathīr, légèrement adapté par l'auteur du livre",
        },
      ],
    },
    HAWAMIM,
  ],
};

export default fiche;
