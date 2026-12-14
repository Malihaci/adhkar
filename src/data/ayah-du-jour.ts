/**
 * Āyah du jour (accueil) : āyāt d'al-Baqara pour lesquelles la source
 * « القرآن تدبر وعمل » (مركز المنهاج, QUL 517) donne À LA FOIS au moins une
 * méditation (الوقفات التدبرية), une action (العمل بالآيات) et un conseil
 * (التوجيهات) rattachés à cette āyah par sa citation ﴿ ﴾.
 *
 * Texte arabe des points : celui de la source, inchangé. Traductions
 * françaises des points : celles de `src/data/ta517-fr/s002.ts` (brouillon de
 * l'application, à relire). Āyah : texte uthmani (quran.com) et traduction de
 * Muhammad Hamidullah (QuranEnc), sans les appels de note.
 *
 * Généré le 13/12/2026 (script hors dépôt) ; dans le code pour être disponible
 * hors connexion.
 */
export interface AyahPoint {
  ar: string;
  fr: string;
  questionAr?: string;
  questionFr?: string;
}

export interface AyahDuJour {
  /** Ex. « 2:255 ». */
  key: string;
  /** Page du Mushaf. */
  page: number;
  ar: string;
  /** Traduction de Muhammad Hamidullah. */
  fr: string;
  tadabbur: AyahPoint[];
  amal: AyahPoint[];
  tawjihat: AyahPoint[];
}

export const AYAT_DU_JOUR: AyahDuJour[] = [
  {
    key: "2:25",
    page: 5,
    ar: "وَبَشِّرِ ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّـٰلِحَـٰتِ أَنَّ لَهُمْ جَنَّـٰتٍ تَجْرِى مِن تَحْتِهَا ٱلْأَنْهَـٰرُ ۖ كُلَّمَا رُزِقُوا۟ مِنْهَا مِن ثَمَرَةٍ رِّزْقًا ۙ قَالُوا۟ هَـٰذَا ٱلَّذِى رُزِقْنَا مِن قَبْلُ ۖ وَأُتُوا۟ بِهِۦ مُتَشَـٰبِهًا ۖ وَلَهُمْ فِيهَآ أَزْوَٰجٌ مُّطَهَّرَةٌ ۖ وَهُمْ فِيهَا خَـٰلِدُونَ",
    fr: 'Annonce à ceux qui croient et pratiquent de bonnes œuvres qu’ils auront pour demeures des jardins sous lesquels coulent les ruisseaux; chaque fois qu’ils seront gratifiés d’un fruit des jardins ils diront: "C’est bien là ce qui nous avait été servi auparavant". Or c’est quelque chose de semblable (seulement dans la forme); ils auront là des épouses pures, et là ils demeureront éternellement.',
    tadabbur: [
      {
        ar: "وفيه استحباب بشارة المؤمنين وتنشيطهم على الأعمال بذكر جزائها ومثيراتها؛ فإنها بذلك تخف وتسهل. [السعدي: ٤٧]",
        fr: "On y trouve qu'il est recommandé d'annoncer la bonne nouvelle aux croyants et de les stimuler aux œuvres en mentionnant leur rétribution et ce qui y incite ; car par là elles deviennent légères et faciles. [as-Saʿdī : 47]",
        questionFr:
          "Question : quelle est l'importance de la bonne nouvelle dans la vie des croyants ?",
        questionAr: "السؤال: ما أهمية البشارة في حياة المؤمنين؟",
      },
      {
        ar: "قال معاذ رضي الله عنه: العمل الصالح: الذي فيه أربعة أشياء: العلم، والنية، والصبر، والإخلاص. [البغوي: ١/٢٧]",
        fr: "Muʿādh (qu'Allah l'agrée) a dit : l'œuvre vertueuse est celle qui réunit quatre choses : la science, l'intention, la patience et la sincérité. [al-Baghawī : 1/27]",
        questionFr: "Question : comment une œuvre devient-elle vertueuse ?",
        questionAr: "السؤال: كيف يكون العمل صالحاًً؟",
      },
      {
        ar: "أكمل محاسن الجنات جريان المياه في خلالها؛ وذلك شيء اجتمع البشر كلهم على أنه من أنفس المناظر. [ابن عاشور: ١/٣٥٤]",
        fr: "La plus parfaite beauté des jardins est l'eau qui y coule en leur sein ; et c'est une chose sur laquelle tous les hommes s'accordent : elle compte parmi les plus précieux des spectacles. [Ibn ʿĀshūr : 1/354]",
        questionFr:
          "Question : pourquoi la noble āyah mentionne-t-elle les rivières coulant sous les jardins ?",
        questionAr: "السؤال: لماذا ذكرت الآية الكريمة جريان الأنهار من تحت الجنان؟",
      },
      {
        ar: "فلم يقل: «مطهرة من العيب الفلاني» ليشمل جميع أنواع التطهير؛ فهن مطهرات الأخلاق، مطهرات الخَلْق، مطهرات اللسان، مطهرات الأبصار. [السعدي: ٤٦]",
        fr: "Il n'a pas dit : « purifiées de tel défaut », afin d'englober toutes les sortes de purification : elles sont pures de caractère, pures de constitution, pures de langue, pures de regard. [as-Saʿdī : 46]",
        questionFr:
          "Question : pourquoi le Glorieux a-t-Il décrit les ḥūr al-ʿīn comme « purifiées » sans restreindre ce qualificatif ?",
        questionAr: "السؤال: لماذا أطلق سبحانه وصف «مطهرات» للحور العين ولم يقيده؟",
      },
      {
        ar: "هذا هو تمام السعادة؛ فإنهم مع هذا النعيم في مقام أمين من الموت والانقطاع، فلا آخر له ولا انقضاء، بل في نعيم سرمدي أبدي على الدوام. [ابن كثير: ١/٦١]",
        fr: "C'est là le comble du bonheur : avec ces délices, ils sont en un séjour à l'abri de la mort et de l'interruption ; il n'a ni fin ni terme, mais ils sont dans des délices éternels et perpétuels, pour toujours. [Ibn Kathīr : 1/61]",
        questionFr:
          "Question : pourquoi la mention des délices des gens du Paradis se termine-t-elle par le fait qu'ils y demeureront éternellement ?",
        questionAr: "السؤال: لماذا ختم ذكر نعيم أهل الجنة بأنهم خالدون فيها؟",
      },
    ],
    amal: [
      {
        ar: "اكتب ثلاث صفات تتمناها وقد ذكرها القرآن في الجنة، ﴿ۖ كُلَّمَا رُزِقُوا۟ مِنْهَا مِن ثَمَرَةٍ رِّزْقًا ۙ قَالُوا۟ هَٰذَا ٱلَّذِى رُزِقْنَا مِن قَبْلُ ۖ وَأُتُوا۟ بِهِۦ مُتَشَٰبِهًا ۖ وَلَهُمْ فِيهَآ أَزْوَٰجٌ مُّطَهَّرَةٌ ۖ وَهُمْ فِيهَا خَٰلِدُونَ﴾",
        fr: "Écris trois qualités que tu souhaites et que le Coran a mentionnées au sujet du Paradis.",
      },
    ],
    tawjihat: [
      {
        ar: "السكن، والرزق، والزوجة، والأمن من الموت؛ هذه أمنيات الإنسان، واكتمالها و دوامها لا يكون إلا في الجنة، ﴿لَهُمْ جَنَّٰتٍ تَجْرِى مِن تَحْتِهَا ٱلْأَنْهَٰرُ ۖ كُلَّمَا رُزِقُوا۟ مِنْهَا مِن ثَمَرَةٍ رِّزْقًا ۙ قَالُوا۟ هَٰذَا ٱلَّذِى رُزِقْنَا مِن قَبْلُ ۖ وَأُتُوا۟ بِهِۦ مُتَشَٰبِهًا ۖ وَلَهُمْ فِيهَآ أَزْوَٰجٌ مُّطَهَّرَةٌ ۖ وَهُمْ فِيهَا خَٰلِدُونَ﴾",
        fr: "Le logement, la subsistance, l'épouse et la sécurité face à la mort : tels sont les souhaits de l'homme ; leur achèvement et leur permanence ne se trouvent qu'au Paradis.",
      },
    ],
  },
  {
    key: "2:61",
    page: 9,
    ar: "وَإِذْ قُلْتُمْ يَـٰمُوسَىٰ لَن نَّصْبِرَ عَلَىٰ طَعَامٍ وَٰحِدٍ فَٱدْعُ لَنَا رَبَّكَ يُخْرِجْ لَنَا مِمَّا تُنۢبِتُ ٱلْأَرْضُ مِنۢ بَقْلِهَا وَقِثَّآئِهَا وَفُومِهَا وَعَدَسِهَا وَبَصَلِهَا ۖ قَالَ أَتَسْتَبْدِلُونَ ٱلَّذِى هُوَ أَدْنَىٰ بِٱلَّذِى هُوَ خَيْرٌ ۚ ٱهْبِطُوا۟ مِصْرًا فَإِنَّ لَكُم مَّا سَأَلْتُمْ ۗ وَضُرِبَتْ عَلَيْهِمُ ٱلذِّلَّةُ وَٱلْمَسْكَنَةُ وَبَآءُو بِغَضَبٍ مِّنَ ٱللَّهِ ۗ ذَٰلِكَ بِأَنَّهُمْ كَانُوا۟ يَكْفُرُونَ بِـَٔايَـٰتِ ٱللَّهِ وَيَقْتُلُونَ ٱلنَّبِيِّـۧنَ بِغَيْرِ ٱلْحَقِّ ۗ ذَٰلِكَ بِمَا عَصَوا۟ وَّكَانُوا۟ يَعْتَدُونَ",
    fr: 'Et [rappelez-vous], quand vous dîtes: " Ô Moïse, nous ne pouvons plus tolérer une seule nourriture. Prie donc ton Seigneur pour qu’Il nous fasse sortir de la terre ce qu’elle fait pousser, de ses légumes, ses concombres, son ail (ou blé), ses lentilles et ses oignons!" Il vous répondit:" Voulez-vous échanger le meilleur pour le moins bon? Descendez donc à n’importe quelle ville; vous y trouverez certainement ce que vous demandez!". L’avilissement et la misère s’abattirent sur eux; et ils encoururent la colère d’Allah. Cela est parce qu’ils reniaient les révélations d’Allah, et qu’ils tuaient sans droit les prophètes. Cela parce qu’ils désobéissaient et transgressaient.',
    tadabbur: [
      {
        ar: "فيه تهديد لهذه الأمة بما غلب على أهل الدنيا منهم من مثل أحوالهم باستبدال الأدنى في المعنى من الحرام والمتشابه بالأعلى من الطيب. [البقاعي: ١/١٤٩]",
        fr: "Il y a là une menace pour cette communauté, à cause de ce qui a dominé chez les gens de ce monde parmi elle, dans des situations semblables aux leurs : échanger ce qui est inférieur en valeur, l'illicite et le douteux, contre ce qui est supérieur, le bon et pur. [al-Biqāʿī : 1/149]",
        questionFr:
          "Question : quel profit cette communauté tire-t-elle de ce qui est arrivé aux Juifs et de ce qui leur arrive ?",
        questionAr: "السؤال: ماذا تفيد هذه الأمة مما حصل لليهود، وما يحصل لهم؟",
      },
      {
        ar: "ولما كان الذي جرى منهم فيه أكبر دليل على قلة صبرهم، واحتقارهم لأوامر الله ونعمه؛ جازاهم من جنس عملهم، فقال: ﴿وضربت عليهم الذلة﴾ التي تشاهد على ظاهر أبدانهم، ﴿والمسكنة﴾ بقلوبهم. [السعدي: ٥٣]",
        fr: "Comme ce qu'ils avaient fait était la plus grande preuve de leur manque de patience et de leur mépris pour les ordres et les bienfaits d'Allah, Il les a rétribués selon la nature de leurs actes, en disant : « Et l'humiliation fut posée sur eux », celle qui se voit sur l'extérieur de leurs corps, « ainsi que la misère », dans leurs cœurs. [as-Saʿdī : 53]",
        questionFr:
          "Question : pourquoi l'humiliation et la misère étaient-elles un châtiment adapté aux péchés des fils d'Isrāʾīl ?",
        questionAr: "السؤال: لماذا كانت الذلة والمسكنة عقوبة مناسبة لمعاصي بني إسرائيل؟",
      },
      {
        ar: "ومعنى لزوم الذلة والمسكنة لليهود أنهم فقدوا البأس والشجاعة، وبدا عليهم سيما الفقر والحاجة مع وفرة ما أنعم الله عليهم؛ فإنهم لما سئموها صارت لديهم كالعدم، ولذلك صار الحرص لهم سجية باقية في أعقابهم. [ابن عاشور: ١/٥٢٨]",
        fr: "Le sens de l'attachement de l'humiliation et de la misère aux Juifs est qu'ils ont perdu la force et le courage, et que les marques de la pauvreté et du besoin sont apparues sur eux malgré l'abondance des bienfaits qu'Allah leur avait accordés : comme ils s'en étaient lassés, ces bienfaits sont devenus pour eux comme inexistants. C'est pourquoi l'avidité est devenue chez eux un trait de caractère qui s'est perpétué dans leur descendance. [Ibn ʿĀshūr : 1/528]",
        questionFr:
          "Question : l'avidité et la convoitise sont un trait des Juifs : comment la noble āyah indique-t-elle qu'ils en sont caractérisés ?",
        questionAr: "السؤال: الحرص والطمع صفة يهودية، كيف دلت الآية الكريمة على اتصاف اليهود بها؟",
      },
      {
        ar: "﴿ذلك بما عصوا﴾ بأن ارتكبوا معاصي الله، ﴿وكانوا يعتدون﴾ على عباد الله؛ فإن المعاصي يجر بعضها بعضا، فالغفلة ينشأ عنها الذنب الصغير، ثم ينشأ عنه الذنب الكبير، ثم ينشأ عنها أنواع البدع والكفر وغير ذلك، فنسأل الله العافية من كل بلاء. [السعدي: ٥٣]",
        fr: "« Cela parce qu'ils ont désobéi », en commettant des péchés contre Allah, « et qu'ils transgressaient » contre les serviteurs d'Allah. Car les péchés s'entraînent les uns les autres : l'insouciance engendre le petit péché, puis celui-ci engendre le grand péché, puis celui-ci engendre toutes sortes d'innovations, la mécréance, etc. Nous demandons à Allah la préservation de toute épreuve. [as-Saʿdī : 53]",
        questionFr:
          "Question : si l'insouciant s'abandonne aux petits péchés, ceux-ci le font tomber dans les grands, puis dans la mécréance ; explique cela à partir de l'āyah.",
        questionAr:
          "السؤال: إذا استسلم الغافل للصغائر؛ أوقعته بالكبائر، ثم الكفر, وضح ذلك من الآية.",
      },
      {
        ar: "دمان المعاصي يفضي إلى التغلغل فيها، والتنقل من أصغرها إلى أكبرها. [ابن عاشور: ١/٥٣٠]",
        fr: "L'accoutumance aux péchés conduit à s'y enfoncer, et à passer des plus petits aux plus grands. [Ibn ʿĀshūr : 1/530]",
        questionFr:
          "Question : les fils d'Isrāʾīl sont passés des petits péchés à la mécréance et au meurtre des prophètes : qu'en retenir ?",
        questionAr:
          "السؤال: انتقل بنو اسرائيل من المعاصي الصغيرة إلى الكفر وقتل الأنبياء؛ ماذا يفيد هذا ؟",
      },
      {
        ar: "والمعنى: أن الذي حملهم على الكفر بآيات الله تعالى وقتلهم الأنبياء إنما هو تقدم عصيانهم، واعتدائهم، ومجاوزتهم الحدود، والذنب يجر الذنب. [الألوسي: ١/٢٧٧]",
        fr: "Le sens : ce qui les a poussés à mécroire aux signes d'Allah le Très-Haut et à tuer les prophètes, c'est leur désobéissance antérieure, leur transgression et leur dépassement des limites ; et le péché entraîne le péché. [al-Ālūsī : 1/277]",
        questionFr:
          "Question : qu'est-ce qui a poussé les Juifs à mécroire aux signes d'Allah le Très-Haut et à tuer les prophètes ?",
        questionAr: "السؤال: ما الذي حمل اليهود على الكفر بآيات الله تعالى وقتلهم الأنبياء؟",
      },
    ],
    amal: [
      {
        ar: "ذكّر أسرتك بنعمة يستقلونها بينما تفتقدها كثير من الأسر، ﴿وَإِذْ قُلْتُمْ يَٰمُوسَىٰ لَن نَّصْبِرَ عَلَىٰ طَعَامٍ وَٰحِدٍ فَٱدْعُ لَنَا رَبَّكَ يُخْرِجْ لَنَا مِمَّا تُنۢبِتُ ٱلْأَرْضُ مِنۢ بَقْلِهَا وَقِثَّآئِهَا وَفُومِهَا وَعَدَسِهَا وَبَصَلِهَا﴾",
        fr: "Rappelle à ta famille un bienfait qu'elle trouve insignifiant, alors que beaucoup de familles en sont privées.",
      },
    ],
    tawjihat: [
      {
        ar: "لا تستقل رزق الله لك فيبدلك الله ما ظاهره الخير وهو شر لك، ﴿ۖ قَالَ أَتَسْتَبْدِلُونَ ٱلَّذِى هُوَ أَدْنَىٰ بِٱلَّذِى هُوَ خَيْرٌ﴾",
        fr: "Ne trouve pas insuffisante la subsistance qu'Allah t'accorde, de peur qu'Allah ne te la remplace par ce qui a l'apparence du bien alors que c'est un mal pour toi.",
      },
      {
        ar: "من عاقبة المعصية: الذل، والفقر، وغضب الله، ﴿ۗ وَضُرِبَتْ عَلَيْهِمُ ٱلذِّلَّةُ وَٱلْمَسْكَنَةُ وَبَآءُو بِغَضَبٍ مِّنَ ٱللَّهِ ۗ ذَٰلِكَ بِأَنَّهُمْ كَانُوا۟ يَكْفُرُونَ بِـَٔايَٰتِ ٱللَّهِ وَيَقْتُلُونَ ٱلنَّبِيِّۦنَ بِغَيْرِ ٱلْحَقِّ ۗ ذَٰلِكَ بِمَا عَصَوا۟ وَّكَانُوا۟ يَعْتَدُونَ﴾",
        fr: "Parmi les conséquences du péché : l'humiliation, la pauvreté et la colère d'Allah.",
      },
    ],
  },
  {
    key: "2:63",
    page: 10,
    ar: "وَإِذْ أَخَذْنَا مِيثَـٰقَكُمْ وَرَفَعْنَا فَوْقَكُمُ ٱلطُّورَ خُذُوا۟ مَآ ءَاتَيْنَـٰكُم بِقُوَّةٍ وَٱذْكُرُوا۟ مَا فِيهِ لَعَلَّكُمْ تَتَّقُونَ",
    fr: "Et (rappelez-vous), quand Nous avons contracté un engagement avec vous et brandi sur vous le Mont -: “Tenez ferme ce que Nous vous avons donné et souvenez-vous de ce qui s’y trouve afin que vous soyez pieux! ”",
    tadabbur: [
      {
        ar: "المراد بالقوة الجد والاجتهاد وعدم التكاسل والتغافل. [الألوسي: ١/٢٨١]",
        fr: "Par la « force », il faut entendre le sérieux, l'effort, et l'absence de paresse et de négligence. [al-Ālūsī : 1/281]",
        questionFr:
          "Question : à quoi renvoie, dans l'āyah, le fait de prendre avec force ce qu'Allah a révélé ?",
        questionAr: "السؤال: إلى ماذا يشير أخذ ما أنزل الله بقوة في الآية؟",
      },
    ],
    amal: [
      {
        ar: "اخرج اليوم إلى أعمالك الدينية والدنيوية مبكراً, وحاول أن تكون أكثر جدية، وأعلى همةً، ثم تأمل الفرق في النتائج ﴿خُذُوا۟ مَآ ءَاتَيْنَٰكُم بِقُوَّةٍ وَٱذْكُرُوا۟ مَا فِيهِ لَعَلَّكُمْ تَتَّقُونَ ﴿﴾",
        fr: "Pars tôt aujourd'hui à tes occupations religieuses et mondaines, essaie d'être plus sérieux et plus résolu, puis observe la différence dans les résultats.",
      },
    ],
    tawjihat: [
      {
        ar: "على المسلم أن يتمسك بدينه بقوة، وأن لا يكون سريع التنازل عن شيءٍ منه أمام الأحداث والمصائب، ﴿خُذُوا۟ مَآ ءَاتَيْنَٰكُم بِقُوَّةٍ﴾",
        fr: "Le musulman doit s'attacher fermement à sa religion, et ne pas être prompt à en céder quoi que ce soit face aux événements et aux malheurs.",
      },
    ],
  },
  {
    key: "2:74",
    page: 11,
    ar: "ثُمَّ قَسَتْ قُلُوبُكُم مِّنۢ بَعْدِ ذَٰلِكَ فَهِىَ كَٱلْحِجَارَةِ أَوْ أَشَدُّ قَسْوَةً ۚ وَإِنَّ مِنَ ٱلْحِجَارَةِ لَمَا يَتَفَجَّرُ مِنْهُ ٱلْأَنْهَـٰرُ ۚ وَإِنَّ مِنْهَا لَمَا يَشَّقَّقُ فَيَخْرُجُ مِنْهُ ٱلْمَآءُ ۚ وَإِنَّ مِنْهَا لَمَا يَهْبِطُ مِنْ خَشْيَةِ ٱللَّهِ ۗ وَمَا ٱللَّهُ بِغَـٰفِلٍ عَمَّا تَعْمَلُونَ",
    fr: "Puis, et en dépit de tout cela, vos cœurs se sont endurcis; ils sont devenus comme des pierres ou même plus durs encore; car il y a des pierres d’où jaillissent les ruisseaux, d’autres se fendent pour qu’en surgisse l’eau, et d’autres [encore] s’affaissent par crainte d’Allah. Et Allah n’est certainement pas inattentif à ce que vous faites.",
    tadabbur: [
      {
        ar: "ثم وصف قسوتها بأنها كالحجارة، التي هي أشد قسوة من الحديد؛ لأن الحديد والرصاص إذا أُذِيب في النار ذاب، بخلاف الأحجار. [السعدي: ٥٥]",
        fr: "Puis Il a décrit leur dureté comme celle des pierres, plus dures que le fer : car le fer et le plomb fondent quand on les met au feu, à la différence des pierres. [as-Saʿdī : 55]",
        questionFr:
          "Question : pourquoi leurs cœurs endurcis ont-ils été comparés aux pierres et non, par exemple, au fer ?",
        questionAr: "السؤال: لماذا شُبِّهَت قلوبهم القاسية بالحجارة، ولم تشبه بالحديد مثلاً؟",
      },
      {
        ar: "وقوة القلب المحمودة غير قسوته المذمومة، فإنه ينبغي أن يكون قويا من غير عنف، ولينا من غير ضعف. [ابن تيمية: ١/٢٤٣]",
        fr: "La force du cœur, qui est louable, est autre chose que sa dureté, qui est blâmable : il doit être fort sans brutalité, et doux sans faiblesse. [Ibn Taymiyya : 1/243]",
        questionFr: "Question : quelle est la différence entre la force du cœur et sa dureté ?",
        questionAr: "السؤال: ما الفرق بين قوة القلب وقسوته؟",
      },
      {
        ar: "إن من الحجارة ما هو أنفع من قلوبكم؛ لخروج الماء منها، وترديها، قال مجاهد: ما تردى حجر من رأس جبل، ولا تفجر نهر من حجر، ولا خرج منه ماء إلا من خشية الله؛ نزل بذلك القرآن. [القرطبي: ٢/٢٠٨]",
        fr: "Il y a des pierres plus utiles que vos cœurs, puisque l'eau en jaillit et qu'elles dévalent. Mujāhid a dit : aucune pierre ne dévale du sommet d'une montagne, aucune rivière ne jaillit d'une pierre et aucune eau n'en sort, si ce n'est par crainte d'Allah ; c'est ce que le Coran a révélé. [al-Qurṭubī : 2/208]",
        questionFr:
          "Question : montre à partir de l'āyah comment certaines pierres sont plus utiles que les cœurs endurcis.",
        questionAr: "السؤال: بين من خلال الآية كيف تكون بعض الحجارة أنفع من القلوب القاسية.",
      },
    ],
    amal: [
      {
        ar: "احذر طول العهد بمرققات القلوب، واعمل اليوم عملاً يرقق قلبك؛ كتغسيل ميت، أو دفنه، أو زيارة لقسم الطوارئ، أو لأحد العُبَّاد أو الزهاد، ﴿ثُمَّ قَسَتْ قُلُوبُكُم مِّنۢ بَعْدِ ذَٰلِكَ فَهِىَ كَٱلْحِجَارَةِ أَوْ أَشَدُّ قَسْوَةً﴾",
        fr: "Prends garde à rester longtemps éloigné de ce qui attendrit les cœurs ; fais aujourd'hui une action qui attendrisse ton cœur : laver un mort, l'enterrer, visiter un service des urgences, ou rendre visite à un homme d'adoration ou de renoncement.",
      },
    ],
    tawjihat: [
      {
        ar: "المعاصي هي سبب قسوة القلب، ﴿ثُمَّ قَسَتْ قُلُوبُكُم مِّنۢ بَعْدِ ذَٰلِكَ﴾",
        fr: "Les péchés sont la cause de la dureté du cœur.",
      },
    ],
  },
  {
    key: "2:85",
    page: 13,
    ar: "ثُمَّ أَنتُمْ هَـٰٓؤُلَآءِ تَقْتُلُونَ أَنفُسَكُمْ وَتُخْرِجُونَ فَرِيقًا مِّنكُم مِّن دِيَـٰرِهِمْ تَظَـٰهَرُونَ عَلَيْهِم بِٱلْإِثْمِ وَٱلْعُدْوَٰنِ وَإِن يَأْتُوكُمْ أُسَـٰرَىٰ تُفَـٰدُوهُمْ وَهُوَ مُحَرَّمٌ عَلَيْكُمْ إِخْرَاجُهُمْ ۚ أَفَتُؤْمِنُونَ بِبَعْضِ ٱلْكِتَـٰبِ وَتَكْفُرُونَ بِبَعْضٍ ۚ فَمَا جَزَآءُ مَن يَفْعَلُ ذَٰلِكَ مِنكُمْ إِلَّا خِزْىٌ فِى ٱلْحَيَوٰةِ ٱلدُّنْيَا ۖ وَيَوْمَ ٱلْقِيَـٰمَةِ يُرَدُّونَ إِلَىٰٓ أَشَدِّ ٱلْعَذَابِ ۗ وَمَا ٱللَّهُ بِغَـٰفِلٍ عَمَّا تَعْمَلُونَ",
    fr: "Quoique ainsi engagés, voilà que vous vous entre-tuez, que vous expulsez de leurs maisons une partie d’entre vous contre qui vous prêtez main forte par péché et agression. Si vos coreligionnaires vous viennent captifs vous les rançonnez alors qu’il vous était interdit de les expulser (de chez eux). Croyez-vous donc en une partie du Livre et rejetez-vous le reste? Ceux d’entre vous qui agissent de la sorte ne méritent que l’ignominie dans cette vie, et au Jour de la Résurrection ils seront refoulés au plus dur châtiment. Et Allah n’est  pas inattentif à ce que vous faites.",
    tadabbur: [
      {
        ar: "وردت الآثار عن النبي ﷺ أنه فك الأُسارى، وأمر بفكهم، وجرى بذلك عمل المسلمين، وانعقد به الإجماع، ويجب فك الأسارى من بيت المال، فإن لم يكن فهو فرض على كافة المسلمين، ومن قام به منهم أسقط الفرض عن الباقين.\n[القرطبي: ٢/٢٤٢]",
        fr: "Des récits rapportent que le Prophète ﷺ a libéré des captifs et ordonné de les libérer ; la pratique des musulmans s'est établie ainsi et le consensus s'est fait sur cela. La libération des captifs doit être prise sur le Trésor public ; à défaut, c'est une obligation pour l'ensemble des musulmans, et celui d'entre eux qui s'en acquitte en décharge les autres. [al-Qurṭubī : 2/242]",
        questionFr: "Question : quel est notre devoir envers les captifs musulmans dans le monde ?",
        questionAr: "السؤال: ما واجبنا تجاه أسارى المسلمين في العالم؟",
      },
      {
        ar: "وفيها أكبر دليل على أن الإيمان يقتضي فعل الأوامر واجتناب النواهي، وأن المأمورات من الإيمان. [السعدي: ٥٨]",
        fr: "On y trouve la plus grande preuve que la foi implique d'accomplir les ordres et d'éviter les interdits, et que les actes ordonnés font partie de la foi. [as-Saʿdī : 58]",
        questionFr:
          "Question : comment réponds-tu, par cette āyah, à celui qui prétend avoir la foi sans agir ?",
        questionAr: "السؤال: كيف ترد بهذه الآية على من يزعم الإيمان وهو لا يعمل؟",
      },
    ],
    amal: [
      {
        ar: "اسع في فك أسير أو سجين بشفاعة، أو بتقديم مال, أو بدعوة صالحة في جوف الليل، أو في ساعة إجابة، ﴿وَإِن يَأْتُوكُمْ أُسَٰرَىٰ تُفَٰدُوهُمْ﴾",
        fr: "Efforce-toi de faire libérer un captif ou un prisonnier, par une intercession, par une contribution financière, ou par une bonne invocation au cœur de la nuit ou à un moment où les invocations sont exaucées.",
      },
    ],
    tawjihat: [
      {
        ar: "تأمل كيف سمى الله تعالى قتل بعضهم بعضًاً قتلاً لأنفسهم؛ لأن المؤمن مع أخيه كالنفس الواحدة؛ يحزنه ما أحزنه، ويفرحه ما أفرحه، ﴿ثُمَّ أَنتُمْ هَٰٓؤُلَآءِ تَقْتُلُونَ أَنفُسَكُمْ﴾",
        fr: "Médite comment Allah le Très-Haut a appelé le fait qu'ils s'entretuent « vous tuer vous-mêmes » : car le croyant est avec son frère comme une seule âme ; ce qui attriste son frère l'attriste, et ce qui le réjouit le réjouit.",
      },
      {
        ar: "الإيمان بالله سبحانه هو الرضى بالدين كاملا، أما انتقاء بعض الأحكام ورد البعض الآخر فنوع من النفاق والعياذ بالله، ﴿أَفَتُؤْمِنُونَ بِبَعْضِ ٱلْكِتَٰبِ وَتَكْفُرُونَ بِبَعْضٍ﴾",
        fr: "La foi en Allah, gloire à Lui, c'est l'agrément de la religion tout entière ; choisir certains de ses jugements et rejeter les autres est une forme d'hypocrisie, qu'Allah nous en préserve.",
      },
      {
        ar: "اليهود غير مؤتمنين على التوراة التي بين أيديهم؛ فكيف يؤتمنون على غيرها من المعاهدات والمواثيق، ﴿أَفَتُؤْمِنُونَ بِبَعْضِ ٱلْكِتَٰبِ وَتَكْفُرُونَ بِبَعْضٍ﴾",
        fr: "Les Juifs n'ont pas été dignes de confiance à l'égard de la Torah qu'ils avaient entre les mains : comment le seraient-ils pour d'autres traités et engagements ?",
      },
    ],
  },
  {
    key: "2:90",
    page: 14,
    ar: "بِئْسَمَا ٱشْتَرَوْا۟ بِهِۦٓ أَنفُسَهُمْ أَن يَكْفُرُوا۟ بِمَآ أَنزَلَ ٱللَّهُ بَغْيًا أَن يُنَزِّلَ ٱللَّهُ مِن فَضْلِهِۦ عَلَىٰ مَن يَشَآءُ مِنْ عِبَادِهِۦ ۖ فَبَآءُو بِغَضَبٍ عَلَىٰ غَضَبٍ ۚ وَلِلْكَـٰفِرِينَ عَذَابٌ مُّهِينٌ",
    fr: "Comme est vil ce contre quoi ils ont troqué leurs âmes! Ils ne croient pas en ce qu’Allah a fait descendre, révoltés à l’idée qu’Allah, de par Sa grâce, fasse descendre la révélation sur ceux de Ses serviteurs qu’Il veut. Ils ont donc acquis colère sur colère, et un châtiment avilissement attend les infidèles.",
    tadabbur: [
      {
        ar: "لما كان كفرهم سببه البغي والحسد، ومنشأ ذلك التكبر؛ قوبلوا بالإهانة والصغار في الدنيا والآخرة. [ابن كثير: ١/١٢٠]",
        fr: "Comme leur mécréance avait pour cause l'injustice et l'envie, dont l'origine est l'orgueil, ils ont été rétribués par l'humiliation et l'avilissement dans ce monde et dans l'au-delà. [Ibn Kathīr : 1/120]",
        questionFr:
          "Question : la rétribution est de même nature que l'acte : explique-le à partir de l'āyah.",
        questionAr: "السؤال: الجزاء من جنس العمل, وضح ذلك من الآية.",
      },
      {
        ar: "فلعنهم الله، وغضب عليهم غضباًً بعد غضب؛ لكثرة كفرهم، وتوالي شكهم وشركهم. [السعدي: ٥٩]",
        fr: "Allah les a donc maudits, et s'est courroucé contre eux, colère sur colère, à cause de l'abondance de leur mécréance et de la succession de leurs doutes et de leur associationnisme. [as-Saʿdī : 59]",
        questionFr: "Question : pourquoi les Juifs ont-ils encouru colère sur colère ?",
        questionAr: "السؤال: لماذا باء اليهود بغضب بعد غضب؟",
      },
    ],
    amal: [
      {
        ar: "استعذ بالله من البغي والحسد، ﴿بِئْسَمَا ٱشْتَرَوْا۟ بِهِۦٓ أَنفُسَهُمْ أَن يَكْفُرُوا۟ بِمَآ أَنزَلَ ٱللَّهُ بَغْيًا أَن يُنَزِّلَ ٱللَّهُ مِن فَضْلِهِۦ عَلَىٰ مَن يَشَآءُ مِنْ عِبَادِهِ﴾",
        fr: "Demande la protection d'Allah contre l'injustice et l'envie.",
      },
      {
        ar: "اسأل الله سبحانه أن يرزقك التواضع، ودرِّب نفسك عليه؛ فإنه مفتاح الخير، كما أن الكبر مفتاح الشر، ﴿بِئْسَمَا ٱشْتَرَوْا۟ بِهِۦٓ أَنفُسَهُمْ أَن يَكْفُرُوا۟ بِمَآ أَنزَلَ ٱللَّهُ بَغْيًا أَن يُنَزِّلَ ٱللَّهُ مِن فَضْلِهِۦ عَلَىٰ مَن يَشَآءُ مِنْ عِبَادِهِ﴾",
        fr: "Demande à Allah, gloire à Lui, de t'accorder l'humilité, et exerce-toi à elle : elle est la clé du bien, comme l'orgueil est la clé du mal.",
      },
    ],
    tawjihat: [
      {
        ar: "حسد الآخرين على فضل الله عليهم عاقبته غضب الله تعالى، والعذاب المهين، ﴿بِئْسَمَا ٱشْتَرَوْا۟ بِهِۦٓ أَنفُسَهُمْ أَن يَكْفُرُوا۟ بِمَآ أَنزَلَ ٱللَّهُ بَغْيًا أَن يُنَزِّلَ ٱللَّهُ مِن فَضْلِهِۦ عَلَىٰ مَن يَشَآءُ مِنْ عِبَادِهِۦ ۖ فَبَآءُو بِغَضَبٍ عَلَىٰ غَضَبٍ ۚ وَلِلْكَٰفِرِينَ عَذَابٌ مُّهِينٌ﴾",
        fr: "Envier les autres pour la grâce qu'Allah leur a accordée a pour conséquence la colère d'Allah le Très-Haut et un châtiment avilissant.",
      },
    ],
  },
  {
    key: "2:93",
    page: 14,
    ar: "وَإِذْ أَخَذْنَا مِيثَـٰقَكُمْ وَرَفَعْنَا فَوْقَكُمُ ٱلطُّورَ خُذُوا۟ مَآ ءَاتَيْنَـٰكُم بِقُوَّةٍ وَٱسْمَعُوا۟ ۖ قَالُوا۟ سَمِعْنَا وَعَصَيْنَا وَأُشْرِبُوا۟ فِى قُلُوبِهِمُ ٱلْعِجْلَ بِكُفْرِهِمْ ۚ قُلْ بِئْسَمَا يَأْمُرُكُم بِهِۦٓ إِيمَـٰنُكُمْ إِن كُنتُم مُّؤْمِنِينَ",
    fr: "Et rappelez-vous, lorsque Nous avons pris l’engagement de vous, et brandi sur vous Aṭ-Ṭūr (le Mont Sinaï) en vous disant: “Tenez ferme à ce que Nous vous avons donné, et écoutez! ” Ils dirent: “Nous avons écouté et désobéi.” Dans leur impiété, leurs cœurs étaient passionnément épris du Veau (objet de leur culte). Dis [-leur]: “Quelles mauvaises prescriptions ordonnées par votre foi, si vous êtes croyants.”.",
    tadabbur: [
      {
        ar: "﴿ورفعنا فوقكم الطور﴾: الجبل العظيم؛ الذي جعلناه زاجرا لكم عن الرضا بالإقامة في حضيض الجهل، ورافعا إلى أوج العلم ... ومن سمع فلم يقبل كان كمن لم يسمع. قال: ﴿واسمعوا﴾: وإلا دفناكم به؛ وذلك حيث يكفي غيركم في التأديب رفع الدرة والسوط عليه فينبعث للتعلم. [البقاعي: ١/١٩٨]",
        fr: "« Et Nous avons élevé au-dessus de vous le Mont » : la montagne immense, dont Nous avons fait un moyen de vous détourner de vous satisfaire de demeurer au plus bas de l'ignorance, et de vous élever au sommet de la science… Celui qui entend sans accepter est comme celui qui n'a pas entendu. Il a dit : « Et écoutez », sinon Nous vous ensevelirons sous elle ; et cela alors que, pour d'autres que vous, il suffit pour l'éducation de lever sur eux le fouet de cuir ou la cravache pour qu'ils se mettent à apprendre. [al-Biqāʿī : 1/198]",
        questionFr:
          "Question : la correction de l'obstiné est à la mesure de son obstination : jusqu'où est allée la correction des Juifs ?",
        questionAr: "السؤال: تأديب المعاند على قدر عناده, إلى أي مدى بلغ تأديب اليهود؟",
      },
      {
        ar: "أي: سماع قبول، وطاعة، واستجابة. [السعدي: ٥٩]",
        fr: "C'est-à-dire une écoute d'acceptation, d'obéissance et de réponse. [as-Saʿdī : 59]",
        questionFr:
          "Question : quel genre d'écoute Allah, gloire à Lui, a-t-Il voulu de nous envers le noble Coran ?",
        questionAr: "السؤال: ما نوع السماع الذي أراده الله سبحانه منا للقرآن الكريم؟",
      },
    ],
    amal: [
      {
        ar: "قل هذا الدعاء وحافظ عليه: «اللهم إني أعوذ برضاك من سخطك، وبمعافاتك من عقوبتك»؛ فإن اليهود لما سخط الله عليهم فضح عيوبهم وأسرارهم على رؤوس الخلائق ﴿قَالُوا۟ سَمِعْنَا وَعَصَيْنَا وَأُشْرِبُوا۟ فِى قُلُوبِهِمُ ٱلْعِجْلَ بِكُفْرِهِمْ﴾",
        fr: "Dis cette invocation et garde-la : « Ô Allah, je cherche refuge dans Ton agrément contre Ton courroux, et dans Ta préservation contre Ton châtiment » ; car lorsqu'Allah S'est courroucé contre les Juifs, Il a dévoilé leurs défauts et leurs secrets devant toutes les créatures.",
      },
    ],
    tawjihat: [
      {
        ar: "عليك أن تتمسك بدينك بقوة؛ فإن المؤمن القوي المتمسك بدينه خيرٌ من المؤمن الضعيف، ﴿خُذُوا۟ مَآ ءَاتَيْنَٰكُم بِقُوَّةٍ﴾",
        fr: "Tu dois t'attacher fermement à ta religion : le croyant fort, attaché à sa religion, vaut mieux que le croyant faible.",
      },
      {
        ar: "الإصرار على العناد يؤدي إلى أن يتشربه قلب المعاند، ويصبح كأنه حقيقة لديه، ﴿قَالُوا۟ سَمِعْنَا وَعَصَيْنَا وَأُشْرِبُوا۟ فِى قُلُوبِهِمُ ٱلْعِجْلَ بِكُفْرِهِمْ ۚ قُلْ بِئْسَمَا يَأْمُرُكُم بِهِۦٓ إِيمَٰنُكُمْ إِن كُنتُم مُّؤْمِنِينَ﴾",
        fr: "Persister dans l'obstination finit par en imprégner le cœur de l'obstiné, au point qu'elle devient pour lui comme une vérité.",
      },
    ],
  },
  {
    key: "2:98",
    page: 15,
    ar: "مَن كَانَ عَدُوًّا لِّلَّهِ وَمَلَـٰٓئِكَتِهِۦ وَرُسُلِهِۦ وَجِبْرِيلَ وَمِيكَىٰلَ فَإِنَّ ٱللَّهَ عَدُوٌّ لِّلْكَـٰفِرِينَ",
    fr: '[Dis:] "Quiconque est ennemi d’Allah, de Ses Anges, de Ses Messagers, de Gabriel et de Michaël, alors [Allah sera son ennemi car] Allah est l’ennemi des infidèles."',
    tadabbur: [
      {
        ar: "من عادى ولياً لله فقد عادى الله، ومن عادى الله فإن الله عدوٌ له، ومن كان الله عدوه فقد خسر الدنيا والآخرة. [ابن كثير: ١/١٢٧]",
        fr: "Celui qui se fait l'ennemi d'un allié d'Allah s'est fait l'ennemi d'Allah ; celui qui se fait l'ennemi d'Allah, Allah est son ennemi ; et celui dont Allah est l'ennemi a perdu ce monde et l'au-delà. [Ibn Kathīr : 1/127]",
        questionFr:
          "Question : quel est le danger de se faire l'ennemi des alliés d'Allah, gloire à Lui ?",
        questionAr: "السؤال: ما خطورة معاداة أولياء الله سبحانه؟",
      },
    ],
    amal: [
      {
        ar: "راجع قائمة زملائك وأصدقائك، وحاول أن تدخل فيهم من تظن أنه من أولياء الله سبحانه، ﴿مَن كَانَ عَدُوًّا لِّلَّهِ وَمَلَٰٓئِكَتِهِۦ وَرُسُلِهِۦ وَجِبْرِيلَ وَمِيكَىٰلَ فَإِنَّ ٱللَّهَ عَدُوٌّ لِّلْكَٰفِرِينَ﴾",
        fr: "Passe en revue la liste de tes collègues et de tes amis, et essaie d'y faire entrer quelqu'un que tu penses être parmi les alliés d'Allah, gloire à Lui.",
      },
    ],
    tawjihat: [
      {
        ar: "احذر أن تكون عدواً لأولياء الله؛ فإن الله تعالى يعادي من يعادي أولياءه، ﴿مَن كَانَ عَدُوًّا لِّلَّهِ وَمَلَٰٓئِكَتِهِۦ وَرُسُلِهِۦ وَجِبْرِيلَ وَمِيكَىٰلَ فَإِنَّ ٱللَّهَ عَدُوٌّ لِّلْكَٰفِرِينَ﴾",
        fr: "Prends garde à ne pas être l'ennemi des alliés d'Allah, car Allah le Très-Haut est l'ennemi de quiconque est l'ennemi de Ses alliés.",
      },
    ],
  },
  {
    key: "2:102",
    page: 16,
    ar: "وَٱتَّبَعُوا۟ مَا تَتْلُوا۟ ٱلشَّيَـٰطِينُ عَلَىٰ مُلْكِ سُلَيْمَـٰنَ ۖ وَمَا كَفَرَ سُلَيْمَـٰنُ وَلَـٰكِنَّ ٱلشَّيَـٰطِينَ كَفَرُوا۟ يُعَلِّمُونَ ٱلنَّاسَ ٱلسِّحْرَ وَمَآ أُنزِلَ عَلَى ٱلْمَلَكَيْنِ بِبَابِلَ هَـٰرُوتَ وَمَـٰرُوتَ ۚ وَمَا يُعَلِّمَانِ مِنْ أَحَدٍ حَتَّىٰ يَقُولَآ إِنَّمَا نَحْنُ فِتْنَةٌ فَلَا تَكْفُرْ ۖ فَيَتَعَلَّمُونَ مِنْهُمَا مَا يُفَرِّقُونَ بِهِۦ بَيْنَ ٱلْمَرْءِ وَزَوْجِهِۦ ۚ وَمَا هُم بِضَآرِّينَ بِهِۦ مِنْ أَحَدٍ إِلَّا بِإِذْنِ ٱللَّهِ ۚ وَيَتَعَلَّمُونَ مَا يَضُرُّهُمْ وَلَا يَنفَعُهُمْ ۚ وَلَقَدْ عَلِمُوا۟ لَمَنِ ٱشْتَرَىٰهُ مَا لَهُۥ فِى ٱلْـَٔاخِرَةِ مِنْ خَلَـٰقٍ ۚ وَلَبِئْسَ مَا شَرَوْا۟ بِهِۦٓ أَنفُسَهُمْ ۚ لَوْ كَانُوا۟ يَعْلَمُونَ",
    fr: 'Et ils suivirent ce que les diables racontent contre le règne de Salomon. Alors que Salomon n’a jamais été mécréant mais bien les diables: ils enseignent aux gens la magie ainsi que ce qui est descendu aux deux anges Hârût et Mârût, à Babylone; mais ceux-ci n’enseignaient rien à personne, qu’ils n’aient dit d’abord: "Nous ne sommes rien qu’une tentation: ne soit pas mécréant!"Ils apprennent auprès d’eux ce qui sème la désunion entre l’homme et son épouse. Or ils ne sont capables de ne nuire à personne qu’avec la permission d’Allah. Et les gens apprennent ce qui leur nuit et ne leur est pas profitable. Et ils savent, très certainement, que celui qui acquiert [ce pouvoir] n’aura aucune part dans l’au-delà. Certes, quelle détestable marchandise pour laquelle ils ont vendu leurs âmes! Si seulement ils savaient!',
    tadabbur: [
      {
        ar: "ويستعان في تحصيله بالتقرب إلى الشيطان بارتكاب القبائح؛ قولا؛ كالرقى التي فيها ألفاظ الشرك، ومدح الشيطان، وتسخيره، وعملا؛ كعبادة الكواكب، والتزام الجناية، وسائر الفسوق. [الألوسي: ١/٣٣٨]",
        fr: "Pour l'obtenir (la sorcellerie), on s'aide en se rapprochant du diable par la commission de turpitudes : en paroles, comme les incantations contenant des formules d'associationnisme, l'éloge du diable et le fait de le soumettre à son service ; et en actes, comme l'adoration des astres, l'attachement au crime et toutes les formes de perversité. [al-Ālūsī : 1/338]",
        questionFr:
          "Question : la sorcellerie ne s'apprend que par l'associationnisme et la mécréance : explique-le à partir de l'āyah.",
        questionAr: "السؤال: لا يتعلم السحر إلا بشرك وكفر، وضح ذلك من الآية؟",
      },
      {
        ar: "كما أن الملائكة لا تعاون إلا أخيار الناس المشبهين بهم في المواظبة على العبادة، والتقرب إلى الله تعالى بالقول والفعل؛ كذلك الشياطين لا تعاون إلا الأشرار المشبهين بهم في الخباثة والنجاسة قولا، وفعلا، واعتقادا؛ وبهذا يتميز الساحر عن النبي والولي. [الألوسي: ١/٣٣٨]",
        fr: "De même que les anges n'aident que les meilleurs des hommes, qui leur ressemblent par leur assiduité dans l'adoration et le rapprochement d'Allah le Très-Haut en paroles et en actes, de même les diables n'aident que les méchants, qui leur ressemblent par l'ignominie et l'impureté en paroles, en actes et en croyance. C'est par là que le sorcier se distingue du prophète et de l'allié d'Allah (walī). [al-Ālūsī : 1/338]",
        questionFr:
          "Question : quel est le rapport des anges et des diables avec les êtres humains ?",
        questionAr: "السؤال: ما علاقة كل من الملائكة والشياطين بالبشر؟",
      },
      {
        ar: "وفي هذه الآية وما أشبهها: أن الأسباب مهما بلغت في قوة التأثير فإنها تابعة للقضاء والقدر، ليست مستقلة في التأثير. [السعدي: ٦١]",
        fr: "Dans cette āyah et celles qui lui ressemblent : les causes, quelle que soit la force de leur effet, restent soumises au décret et à la prédestination ; elles n'ont pas d'effet indépendant. [as-Saʿdī : 61]",
        questionFr: "Question : quel regard juste le musulman doit-il porter sur les causes ?",
        questionAr: "السؤال: ما النظرة السليمة التي يجب أن يكون عليها المسلم تجاه الأسباب؟",
      },
      {
        ar: "يتعلمون منهما السحر الذي يضرهم في دينهم، ولا ينفعهم في معادهم. [الطبري: ٢/٤٥٠]",
        fr: "Ils apprennent d'eux deux la sorcellerie, qui leur nuit dans leur religion et ne leur profite pas dans leur vie future. [aṭ-Ṭabarī : 2/450]",
        questionFr: "Question : quel est le profit nié dans l'āyah ?",
        questionAr: "السؤال: ما المراد بالنفع المنفي من الآية؟",
      },
      {
        ar: "السحر لا ينفع في الآخرة، ولا يُقرّب إلى الله، وأنّ من اشتراه ما له في الآخرة من خلاق؛ فإنّ مبناه على الشرك، والكذب، والظلم، مقصود صاحبه الظلم، والفواحش. [ابن تيمية: ٢/٢٨٧]",
        fr: "La sorcellerie ne profite pas dans l'au-delà et ne rapproche pas d'Allah ; et celui qui l'achète n'a aucune part dans l'au-delà, car elle repose sur l'associationnisme, le mensonge et l'injustice, et le but de celui qui la pratique est l'injustice et les turpitudes. [Ibn Taymiyya : 2/287]",
        questionFr:
          "Question : pourquoi la sorcellerie ne profite-t-elle pas et ne rapproche-t-elle pas d'Allah le Très-Haut ?",
        questionAr: "السؤال: لماذا السحر لا ينفع، ولا يقرب إلى الله تعالى؟",
      },
    ],
    amal: [
      {
        ar: "استـعذ بالله من شـر حـاسـد إذا حسـد، ومن شـر النفـاثات في العقد، ﴿ۖ فَيَتَعَلَّمُونَ مِنْهُمَا مَا يُفَرِّقُونَ بِهِۦ بَيْنَ ٱلْمَرْءِ وَزَوْجِهِۦ ۚ وَمَا هُم بِضَآرِّينَ بِهِۦ مِنْ أَحَدٍ إِلَّا بِإِذْنِ ٱللَّهِ﴾",
        fr: "Demande la protection d'Allah contre le mal de l'envieux quand il envie, et contre le mal de celles qui soufflent sur les nœuds.",
      },
      {
        ar: "اسعَ في صلح بين اثنين؛ وخاصة زوجين، واعلم أن الشيطان وجنده يسعون للإفساد بين الناس والأزواج، فكن أنت مصلحاًً، ﴿فَيَتَعَلَّمُونَ مِنْهُمَا مَا يُفَرِّقُونَ بِهِۦ بَيْنَ ٱلْمَرْءِ وَزَوْجِهِ﴾",
        fr: "Efforce-toi de réconcilier deux personnes, en particulier deux époux, et sache que le diable et ses troupes s'efforcent de semer la discorde entre les gens et entre les époux : sois, toi, un artisan de réconciliation.",
      },
      {
        ar: "حذر المجتمع من وجود السحرة فيه، ووضح خطرهم عليه ووجوب السعي والتعاون لكف شرهم، ﴿ۚ وَلَقَدْ عَلِمُوا۟ لَمَنِ ٱشْتَرَىٰهُ مَا لَهُۥ فِى ٱلْءَاخِرَةِ مِنْ خَلَٰقٍ ۚ وَلَبِئْسَ مَا شَرَوْا۟ بِهِۦٓ أَنفُسَهُمْ ۚ لَوْ كَانُوا۟ يَعْلَمُونَ﴾",
        fr: "Mets la société en garde contre la présence de sorciers en son sein, montre le danger qu'ils représentent et l'obligation de s'efforcer ensemble de repousser leur mal.",
      },
    ],
    tawjihat: [
      {
        ar: "كفر الساحر وتحريم تعلم السحر، واستعماله، ﴿ۖ وَمَا كَفَرَ سُلَيْمَٰنُ وَلَٰكِنَّ ٱلشَّيَٰطِينَ كَفَرُوا۟ يُعَلِّمُونَ ٱلنَّاسَ ٱلسِّحْرَ﴾",
        fr: "La mécréance du sorcier, et l'interdiction d'apprendre la sorcellerie et de la pratiquer.",
      },
      {
        ar: "من تعلق بالله كفاه الله شر كل ذي شر، ﴿وَمَا هُم بِضَآرِّينَ بِهِۦ مِنْ أَحَدٍ إِلَّا بِإِذْنِ ٱللَّهِ﴾",
        fr: "Celui qui s'attache à Allah, Allah lui suffit contre le mal de tout malfaisant.",
      },
    ],
  },
  {
    key: "2:109",
    page: 17,
    ar: "وَدَّ كَثِيرٌ مِّنْ أَهْلِ ٱلْكِتَـٰبِ لَوْ يَرُدُّونَكُم مِّنۢ بَعْدِ إِيمَـٰنِكُمْ كُفَّارًا حَسَدًا مِّنْ عِندِ أَنفُسِهِم مِّنۢ بَعْدِ مَا تَبَيَّنَ لَهُمُ ٱلْحَقُّ ۖ فَٱعْفُوا۟ وَٱصْفَحُوا۟ حَتَّىٰ يَأْتِىَ ٱللَّهُ بِأَمْرِهِۦٓ ۗ إِنَّ ٱللَّهَ عَلَىٰ كُلِّ شَىْءٍ قَدِيرٌ",
    fr: "Nombre de gens du Livre aimeraient par jalousie de leur part, pouvoir vous rendre mécréants après que vous ayez cru. Et après que la vérité s’est manifestée à eux? Pardonnez et oubliez jusqu’à ce qu’Allah fasse venir Son commandement. Allah est très certainement Omnipotent!",
    tadabbur: [
      {
        ar: "﴿ود كثير من أهل الكتاب﴾؛ أي: تمنوا. ونزلت الآية في حيي بن أخطب وأخيه أبي ياسر، وأشباههما من اليهود؛ الذين كانوا يحرصون على فتنة المسلمين، ويطمعون أن يردّوهم عن الإسلام حَسَداً. [ابن جزي: ١/٧٨]",
        fr: "« Beaucoup parmi les gens du Livre aimeraient » : c'est-à-dire ont souhaité. L'āyah est descendue au sujet de Ḥuyayy ibn Akhṭab, de son frère Abū Yāsir et de leurs semblables parmi les Juifs, qui s'acharnaient à éprouver les musulmans et espéraient, par envie, les détourner de l'islam. [Ibn Juzayy : 1/78]",
        questionFr:
          "Question : que penses-tu de celui qui minimise l'hostilité des gens du Livre envers les musulmans et accuse les musulmans de « théorie du complot » ?",
        questionAr:
          "السؤال: ما رأيك فيمن يهوّن من عداوة أهل الكتاب للمسلمين, ويتهم المسلمين بنظرية المؤامرة؟",
      },
    ],
    amal: [
      {
        ar: "استعذ بالله من الحسد، وكن على حذر من أهله ﴿وَدَّ كَثِيرٌ مِّنْ أَهْلِ ٱلْكِتَٰبِ لَوْ يَرُدُّونَكُم مِّنۢ بَعْدِ إِيمَٰنِكُمْ كُفَّارًا حَسَدًا مِّنْ عِندِ أَنفُسِهِم﴾",
        fr: "Demande la protection d'Allah contre l'envie, et méfie-toi des envieux.",
      },
      {
        ar: "أرسل رسالة، أو اكتب مقالةً تبين فيها أن كثيراً من اليهود والنصارى يودون انحراف المسلمين عن دينهم؛ كما أخبر القرآن بذلك، ﴿وَدَّ كَثِيرٌ مِّنْ أَهْلِ ٱلْكِتَٰبِ لَوْ يَرُدُّونَكُم مِّنۢ بَعْدِ إِيمَٰنِكُمْ كُفَّارًا حَسَدًا مِّنْ عِندِ أَنفُسِهِم﴾",
        fr: "Envoie un message, ou écris un article, montrant que beaucoup de Juifs et de Chrétiens aimeraient que les musulmans dévient de leur religion, comme le Coran l'a annoncé.",
      },
    ],
    tawjihat: [
      {
        ar: "العفو والصفح من أخلاق المسلمين العظيمة، سواء مع المسلمين، أو مع غيرهم،﴿فَٱعْفُوا۟ وَٱصْفَحُوا۟﴾",
        fr: "Le pardon et l'indulgence font partie des grandes vertus des musulmans, aussi bien envers les musulmans qu'envers les autres.",
      },
    ],
  },
  {
    key: "2:114",
    page: 18,
    ar: "وَمَنْ أَظْلَمُ مِمَّن مَّنَعَ مَسَـٰجِدَ ٱللَّهِ أَن يُذْكَرَ فِيهَا ٱسْمُهُۥ وَسَعَىٰ فِى خَرَابِهَآ ۚ أُو۟لَـٰٓئِكَ مَا كَانَ لَهُمْ أَن يَدْخُلُوهَآ إِلَّا خَآئِفِينَ ۚ لَهُمْ فِى ٱلدُّنْيَا خِزْىٌ وَلَهُمْ فِى ٱلْـَٔاخِرَةِ عَذَابٌ عَظِيمٌ",
    fr: "Qui est plus injuste que celui qui empêche que dans les mosquées d’Allah, on mentionne Son Nom, et qui s’efforce à les détruire? De tels gens ne devraient y entrer qu’apeurés. Pour eux, ignominie ici-bas, et dans l’au-delà un énorme châtiment.",
    tadabbur: [
      {
        ar: "وإذا كان لا أظلم ممن منع مساجد الله أن يذكر فيها اسمه؛ فلا أعظم إيمانا ممن سعى في عمارة المساجد بالعمارة الحسية والمعنوية؛ كما قال تعالى: ﴿إنما يعمر مساجد الله من آمن بالله واليوم الآخر﴾ [التوبة: ١٨]. [السعدي: ٦٣]",
        fr: "S'il n'y a pas plus injuste que celui qui empêche que le nom d'Allah soit invoqué dans Ses mosquées, il n'y a pas plus grand en foi que celui qui s'efforce de faire vivre les mosquées, matériellement et spirituellement, comme le Très-Haut a dit : « Ne peuplent les mosquées d'Allah que ceux qui croient en Allah et au Jour dernier » [at-Tawba : 18]. [as-Saʿdī : 63]",
        questionFr:
          "Question : faire vivre les mosquées ou les ruiner a, dans les deux cas, une grande importance auprès d'Allah, gloire à Lui : explique cela.",
        questionAr:
          "السؤال: كلٌ من عمارة المساجد، أوتخريبها له شأن عظيم عند الله سبحانه, وضِّح ذلك.",
      },
      {
        ar: "من أعلام قيام الساعة: تضييع المساجد؛ لذلك كل أمة وكل طائفة وكل شخص معين تطرق بجُرم في مسجد يكون فعله سبباً لخلائه فإن الله عز وجل يعاقبه بروعة ومخافة تناله في الدنيا. [البقاعي: ١/٢٢٥]",
        fr: "Parmi les signes de l'approche de l'Heure : l'abandon des mosquées. C'est pourquoi toute communauté, tout groupe et toute personne qui commet un crime dans une mosquée, et dont l'acte est cause que la mosquée se vide, Allah, le Puissant et Majestueux, le punit par un effroi et une peur qui l'atteignent en ce monde. [al-Biqāʿī : 1/225]",
        questionFr:
          "Question : parmi les signes de l'approche de l'Heure figure l'abandon des mosquées : comment se fait cet abandon ?",
        questionAr: "السؤال: من علامات قيام الساعة تضييع المساجد، فكيف يكون تضييعها؟",
      },
      {
        ar: "﴿وسعى﴾؛ أي: اجتهد وبذل وسعه. ﴿في خرابها﴾: الحسي والمعنوي؛ فالخراب الحسي: هدمها وتخريبها، وتقذيرها، والخراب المعنوي: منع الذاكرين لاسم الله فيها. وهذا عام لكل من اتصف بهذه الصفة. [السعدي: ٦٣]",
        fr: "« Et s'efforce » : c'est-à-dire déploie ses efforts et fait tout ce qu'il peut, « à leur ruine » matérielle et spirituelle. La ruine matérielle : les démolir, les détruire et les salir ; la ruine spirituelle : empêcher ceux qui invoquent le nom d'Allah de le faire en elles. Cela concerne en général quiconque présente cette caractéristique. [as-Saʿdī : 63]",
        questionFr:
          "Question : quelles sont les formes de ruine des mosquées, et laquelle est la plus répandue dans la communauté aujourd'hui ?",
        questionAr: "السؤال: ما أنواع تخريب المساجد؟ وأيهما أكثر انتشاراً في الأمة اليوم؟",
      },
    ],
    amal: [
      {
        ar: "تعاون مع إخوانك في ترتيب المسجد، وتهيئة أسباب الترغيب فيه؛ فذلك من تعظيم شعائر الله، ﴿وَمَنْ أَظْلَمُ مِمَّن مَّنَعَ مَسَٰجِدَ ٱللَّهِ أَن يُذْكَرَ فِيهَا ٱسْمُهُۥ وَسَعَىٰ فِى خَرَابِهَآ﴾",
        fr: "Collabore avec tes frères pour ranger la mosquée et préparer ce qui donne envie de s'y rendre : cela fait partie de la vénération des rites d'Allah.",
      },
      {
        ar: "اجلس في المسجد ذاكراً الله تعالى من الصلاة إلى الصلاة، ﴿وَمَنْ أَظْلَمُ مِمَّن مَّنَعَ مَسَٰجِدَ ٱللَّهِ أَن يُذْكَرَ فِيهَا ٱسْمُهُۥ﴾",
        fr: "Assieds-toi à la mosquée en invoquant Allah le Très-Haut, d'une prière à l'autre.",
      },
    ],
    tawjihat: [
      {
        ar: "احذر أن تكون سبباً في منع إقامة طاعةٍ من الطاعات في بيوت الله، فهذا من أشد الظلم، ﴿وَمَنْ أَظْلَمُ مِمَّن مَّنَعَ مَسَٰجِدَ ٱللَّهِ أَن يُذْكَرَ فِيهَا ٱسْمُهُۥ وَسَعَىٰ فِى خَرَابِهَآ ۚ أُو۟لَٰٓئِكَ مَا كَانَ لَهُمْ أَن يَدْخُلُوهَآ إِلَّا خَآئِفِينَ﴾",
        fr: "Prends garde à être une cause qui empêche l'accomplissement d'une obéissance dans les maisons d'Allah : c'est l'une des plus graves injustices.",
      },
    ],
  },
  {
    key: "2:120",
    page: 19,
    ar: "وَلَن تَرْضَىٰ عَنكَ ٱلْيَهُودُ وَلَا ٱلنَّصَـٰرَىٰ حَتَّىٰ تَتَّبِعَ مِلَّتَهُمْ ۗ قُلْ إِنَّ هُدَى ٱللَّهِ هُوَ ٱلْهُدَىٰ ۗ وَلَئِنِ ٱتَّبَعْتَ أَهْوَآءَهُم بَعْدَ ٱلَّذِى جَآءَكَ مِنَ ٱلْعِلْمِ ۙ مَا لَكَ مِنَ ٱللَّهِ مِن وَلِىٍّ وَلَا نَصِيرٍ",
    fr: "Ni les Juifs, ni les Chrétiens ne seront jamais satisfaits de toi, jusqu’à ce que tu suives leur religion. - Dis: “Certes, c’est la direction d’Allah qui est la vraie direction.” Mais si tu suivais leurs passions après ce que tu as reçu de science, tu n’aurais contre Allah ni protecteur ni secoureur.",
    tadabbur: [
      {
        ar: "فدع طلب ما يرضيهم ويوافقهم، وأقبل على طلب رضا الله في دعائهم إلى ما بعثك الله به من الحق. [ابن كثير: ١/١٥٥]",
        fr: "Laisse donc la recherche de ce qui pourrait les satisfaire et s'accorder avec eux, et tourne-toi vers la recherche de l'agrément d'Allah, en les appelant à la vérité avec laquelle Allah t'a envoyé. [Ibn Kathīr : 1/155]",
        questionFr:
          "Question : si les Juifs et les Chrétiens ne seront jamais satisfaits de toi, quel est ton devoir envers eux ?",
        questionAr: "السؤال: إذا كان اليهود والنصارى لن يرضوا عنك، فما الواجب عليك تجاههم؟",
      },
      {
        ar: "ليس غرضهم يا محمد بما يقترحون من الآيات أن يؤمنوا، بل لو أتيتهم بكل ما يسألون لم يرضوا عنك، وإنما يرضيهم ترك ما أنت عليه من الإسلام واتباعهم. [القرطبي: ٢/٣٤٥]",
        fr: "Ô Muḥammad, leur but, par les signes qu'ils réclament, n'est pas de croire : même si tu leur apportais tout ce qu'ils demandent, ils ne seraient pas satisfaits de toi. Seul les satisferait que tu abandonnes l'islam sur lequel tu es et que tu les suives. [al-Qurṭubī : 2/345]",
        questionFr:
          "Question : quel est le but des Juifs et des Chrétiens dans leurs demandes envers les musulmans ?",
        questionAr: "السؤال: ما هدف اليهود والنصارى في طلباتهم من المسلمين؟",
      },
    ],
    amal: [
      {
        ar: "اكتب رسالة، أو مقالاً تبين فيه شدة عداء عموم اليهود والنصارى، وأن غاية رغبتهم تركنا للدين، مستدلاً بالآية وشواهد الواقع المعاصر، ﴿وَلَن تَرْضَىٰ عَنكَ ٱلْيَهُودُ وَلَا ٱلنَّصَٰرَىٰ حَتَّىٰ تَتَّبِعَ مِلَّتَهُمْ﴾",
        fr: "Écris un message ou un article montrant la force de l'hostilité de la plupart des Juifs et des Chrétiens, et que leur plus grand souhait est que nous abandonnions la religion, en t'appuyant sur l'āyah et sur des faits de la réalité contemporaine.",
      },
    ],
    tawjihat: [
      {
        ar: "لا يمكن للمسلم أن يحصل على الرضا التام من غير المسلمين إلا بأن يدخل في دينهم؛ فليبحث عن رضا الله سبحانه فقط، ﴿وَلَن تَرْضَىٰ عَنكَ ٱلْيَهُودُ وَلَا ٱلنَّصَٰرَىٰ حَتَّىٰ تَتَّبِعَ مِلَّتَهُمْ﴾",
        fr: "Le musulman ne peut obtenir la pleine satisfaction des non-musulmans qu'en entrant dans leur religion ; qu'il ne recherche donc que l'agrément d'Allah, gloire à Lui.",
      },
      {
        ar: "ليس هناك هدىً إلا في كلام الله سبحانه وكلام رسوله ﷺ، فاجتهد في تأملهما، ﴿إِنَّ هُدَى ٱللَّهِ هُوَ ٱلْهُدَىٰ﴾",
        fr: "Il n'y a de guidance que dans la parole d'Allah, gloire à Lui, et dans la parole de Son Messager ﷺ ; efforce-toi donc de les méditer.",
      },
    ],
  },
  {
    key: "2:124",
    page: 19,
    ar: "۞ وَإِذِ ٱبْتَلَىٰٓ إِبْرَٰهِـۧمَ رَبُّهُۥ بِكَلِمَـٰتٍ فَأَتَمَّهُنَّ ۖ قَالَ إِنِّى جَاعِلُكَ لِلنَّاسِ إِمَامًا ۖ قَالَ وَمِن ذُرِّيَّتِى ۖ قَالَ لَا يَنَالُ عَهْدِى ٱلظَّـٰلِمِينَ",
    fr: "Et [rappelle-toi], quand ton Seigneur eut éprouvé Abraham par certains commandements, et qu’il les eut accomplis, le Seigneur lui dit: “Je vais faire de toi un exemple à suivre pour les gens.”- “Et parmi ma descendance?”, demanda-t-il. - “Mon engagement, dit Allah, ne s’applique pas aux injustes.”",
    tadabbur: [
      {
        ar: "استدل جماعة من العلماء بهذه الآية على أن الإمام يكون من أهل العدل والإحسان والفضل مع القوة على القيام بذلك ....فأما أهل الفسوق والجور والظلم فليسوا له بأهل؛ لقوله تعالى: ﴿لا ينال عهدي الظالمين﴾. [القرطبي: ٢/٣٧٠]",
        fr: "Un groupe de savants a déduit de cette āyah que le dirigeant (imām) doit être parmi les gens de justice, de bienfaisance et de mérite, avec la capacité d'assumer cette charge… Quant aux gens de perversité, d'oppression et d'injustice, ils n'en sont pas dignes, en vertu de la parole du Très-Haut : « Mon engagement n'atteint pas les injustes ». [al-Qurṭubī : 2/370]",
        questionFr:
          "Question : quelle est la condition pour assumer les fonctions de direction chez les musulmans ?",
        questionAr: "السؤال: ما شرط تولي المناصب القيادية للمسلمين؟",
      },
    ],
    amal: [
      {
        ar: "قل: «ربنا هب لنا من أزواجنا وذرياتنا قرة أعين واجعلنا للمتقين إمـامـا»، ﴿ۖ قَالَ إِنِّى جَاعِلُكَ لِلنَّاسِ إِمَامًا ۖ قَالَ وَمِن ذُرِّيَّتِى ۖ قَالَ لَا يَنَالُ عَهْدِى ٱلظَّٰلِمِينَ﴾",
        fr: "Dis : « Notre Seigneur, fais que nos épouses et nos descendants soient la joie de nos yeux, et fais de nous un guide pour les pieux. »",
      },
    ],
    tawjihat: [
      {
        ar: "كان إبراهيمُ إماماً للمصلحين والمهتدين بسبب قيامه بشريعة الله أتم قيام، فمن أراد أن يكون إماماً فليعمل بعلمه، ﴿وَإِذِ ٱبْتَلَىٰٓ إِبْرَٰهِۦمَ رَبُّهُۥ بِكَلِمَٰتٍ فَأَتَمَّهُنَّ ۖ قَالَ إِنِّى جَاعِلُكَ لِلنَّاسِ إِمَامًا﴾",
        fr: "Ibrāhīm est devenu un guide pour les réformateurs et les gens bien guidés parce qu'il a accompli la Loi d'Allah de la manière la plus complète ; que celui qui veut être un guide mette en pratique ce qu'il sait.",
      },
    ],
  },
  {
    key: "2:127",
    page: 20,
    ar: "وَإِذْ يَرْفَعُ إِبْرَٰهِـۧمُ ٱلْقَوَاعِدَ مِنَ ٱلْبَيْتِ وَإِسْمَـٰعِيلُ رَبَّنَا تَقَبَّلْ مِنَّآ ۖ إِنَّكَ أَنتَ ٱلسَّمِيعُ ٱلْعَلِيمُ",
    fr: 'Et quand Abraham et Ismaël élevaient les assises de la Maison: "Ô notre Seigneur! Accepte ceci de notre part! Car c’est Toi l’Audient, l’Omniscient.',
    tadabbur: [
      {
        ar: "﴿تقبل منا﴾؛ أي: عاملنا بفضلك، ولا ترده علينا؛ إشعاراً بالاعتراف بالتقصير؛ لحقارة العبد -وإن اجتهد- في جنب عظمة مولاه. [البقاعي: ١/٢٤٢]",
        fr: "« Accepte de notre part » : c'est-à-dire traite-nous par Ta grâce, et ne nous renvoie pas notre œuvre ; c'est une manière de reconnaître leur insuffisance, car le serviteur, même s'il fait des efforts, n'est rien face à la grandeur de son Maître. [al-Biqāʿī : 1/242]",
        questionFr:
          "Question : pourquoi Ibrāhīm et Ismāʿīl ont-ils demandé l'acceptation (de leur œuvre) ?",
        questionAr: "السؤال: لماذا دعى إبراهيم وإسماعيل بالقبول؟",
      },
      {
        ar: "وآثر صيغة المضارع مع أن القصة ماضية استحضارا لهذا الأمر؛ ليقتدي الناس به في إتيان الطاعات الشاقة مع الابتهال في قبولها، وليعلموا عظمة البيت المبني فيعظموه. [الألوسي: ١/٣٨٣]",
        fr: "Il a préféré la forme de l'inaccompli (« élève »), bien que l'histoire soit passée, pour rendre la scène présente : afin que les gens les prennent pour modèle en accomplissant les actes d'obéissance pénibles tout en implorant leur acceptation, et qu'ils connaissent la grandeur de la Maison bâtie et la vénèrent. [al-Ālūsī : 1/383]",
        questionFr:
          "Question : pourquoi a-t-Il préféré la forme de l'inaccompli « yarfaʿu » (élève) alors que l'histoire est passée ?",
        questionAr: "السؤال: لماذا آثر صيغة المضارع ﴿يرفع﴾ مع أن القصة ماضية؟",
      },
    ],
    amal: [
      {
        ar: "تذكر أعمال خير عملتها، ومع تذكر كل عمل كرر قول: ﴿رَبَّنَا تَقَبَّلْ مِنَّآ ۖ إِنَّكَ أَنتَ ٱلسَّمِيعُ ٱلْعَلِيمُ﴾",
        fr: "Rappelle-toi de bonnes œuvres que tu as accomplies, et pour chacune répète : « Notre Seigneur, accepte de notre part ; c'est Toi certes l'Audient, l'Omniscient. »",
      },
    ],
    tawjihat: [
      {
        ar: "كلما عملت عملا تتعبد الله فيه فادعُ بهذا الدعاء: ﴿رَبَّنَا تَقَبَّلْ مِنَّآ ۖ إِنَّكَ أَنتَ ٱلسَّمِيعُ ٱلْعَلِيمُ﴾",
        fr: "Chaque fois que tu accomplis une œuvre par laquelle tu adores Allah, fais cette invocation : « Notre Seigneur, accepte de notre part ; c'est Toi certes l'Audient, l'Omniscient. »",
      },
    ],
  },
  {
    key: "2:128",
    page: 20,
    ar: "رَبَّنَا وَٱجْعَلْنَا مُسْلِمَيْنِ لَكَ وَمِن ذُرِّيَّتِنَآ أُمَّةً مُّسْلِمَةً لَّكَ وَأَرِنَا مَنَاسِكَنَا وَتُبْ عَلَيْنَآ ۖ إِنَّكَ أَنتَ ٱلتَّوَّابُ ٱلرَّحِيمُ",
    fr: "Notre Seigneur! Fais de nous Tes Soumis, et de notre descendance une communauté soumise à Toi. Et montre nous nos rites et accepte de nous le repentir. Car c’est Toi certes l’Accueillant au repentir, le Miséricordieux.",
    tadabbur: [
      {
        ar: "ولما كان العبد –مهما كان- لا بد أن يعتريه التقصير ويحتاج إلى التوبة، قالا: ﴿وتب علينا إنك أنت التواب الرحيم﴾. [السعدي: ٦٦]",
        fr: "Et comme le serviteur, quel qu'il soit, est nécessairement atteint par l'insuffisance et a besoin du repentir, ils ont dit : « Et accepte notre repentir, c'est Toi certes l'Accueillant au repentir, le Très Miséricordieux. » [as-Saʿdī : 66]",
        questionFr:
          "Question : pourquoi ont-ils demandé le repentir à Allah, gloire à Lui, le Très-Haut, malgré leur rang élevé dans la religion ?",
        questionAr: "السؤال: لماذا طلبا التوبة من الله سبحانه وتعالى مع مكانتهما العلية في الدين؟",
      },
      {
        ar: "التوبة تختلف باختلاف التائبين: فتوبة سائر المسلمين: الندم، والعزم على عدم العود، ورد المظالم إذا أمكن، ونية الرد إذا لم يمكن، وتوبة الخواص: الرجوع عن المكروهات من خواطر السوء، والفتور في الأعمال، والإتيان بالعبادة على غير وجه الكمال، وتوبة خواص الخواص لرفع الدرجات والترقي في المقامات. [الألوسي: ١/٣٨٦]",
        fr: "Le repentir diffère selon les repentants. Le repentir de l'ensemble des musulmans : le regret, la résolution de ne pas recommencer, la restitution des torts si c'est possible, et l'intention de les restituer si ce n'est pas possible. Le repentir de l'élite : se détourner de ce qui est réprouvé, comme les mauvaises pensées, le relâchement dans les œuvres et l'accomplissement de l'adoration d'une manière imparfaite. Le repentir de l'élite de l'élite : pour l'élévation des degrés et la progression dans les stations. [al-Ālūsī : 1/386]",
        questionFr: "Question : le repentir diffère-t-il selon les personnes ? Explique.",
        questionAr: "السؤال: هل تختلف التوبة باختلاف الأشخاص؟ وضح ذلك.",
      },
    ],
    amal: [
      {
        ar: "ادعُ اليوم بدعاء واشمل به ذريتك، وأشركهم فيه، ﴿رَبَّنَا وَٱجْعَلْنَا مُسْلِمَيْنِ لَكَ وَمِن ذُرِّيَّتِنَآ أُمَّةً مُّسْلِمَةً لَّكَ وَأَرِنَا مَنَاسِكَنَا وَتُبْ عَلَيْنَآ ۖ إِنَّكَ أَنتَ ٱلتَّوَّابُ ٱلرَّحِيمُ﴾",
        fr: "Fais aujourd'hui une invocation où tu inclus ta descendance, et associe-la à cette invocation.",
      },
    ],
    tawjihat: [
      {
        ar: "الدعاء بالصلاح والاستقامة للذرية شأن الأنبياء والصالحين بعدهم، ﴿رَبَّنَا وَٱجْعَلْنَا مُسْلِمَيْنِ لَكَ وَمِن ذُرِّيَّتِنَآ أُمَّةً مُّسْلِمَةً لَّكَ وَأَرِنَا مَنَاسِكَنَا وَتُبْ عَلَيْنَآ ۖ إِنَّكَ أَنتَ ٱلتَّوَّابُ ٱلرَّحِيمُ﴾",
        fr: "Invoquer pour sa descendance la droiture et la rectitude est le propre des prophètes et des vertueux après eux.",
      },
      {
        ar: "لقد كانت الأنبياء تسأل الله التوبة؛ فنحن أولى منهم بذلك،﴿وَتُبْ عَلَيْنَآ ۖ إِنَّكَ أَنتَ ٱلتَّوَّابُ ٱلرَّحِيمُ﴾",
        fr: "Les prophètes demandaient à Allah le repentir : nous en avons plus besoin qu'eux.",
      },
    ],
  },
  {
    key: "2:136",
    page: 21,
    ar: "قُولُوٓا۟ ءَامَنَّا بِٱللَّهِ وَمَآ أُنزِلَ إِلَيْنَا وَمَآ أُنزِلَ إِلَىٰٓ إِبْرَٰهِـۧمَ وَإِسْمَـٰعِيلَ وَإِسْحَـٰقَ وَيَعْقُوبَ وَٱلْأَسْبَاطِ وَمَآ أُوتِىَ مُوسَىٰ وَعِيسَىٰ وَمَآ أُوتِىَ ٱلنَّبِيُّونَ مِن رَّبِّهِمْ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّنْهُمْ وَنَحْنُ لَهُۥ مُسْلِمُونَ",
    fr: "Dites : “Nous croyons en Allah et en ce qu’on nous a révélé, et en ce qu’on a fait descendre vers Abraham et Ismaël et Isaac et Jacob et les Tribus, et en ce qui a été donné à Moïse et à Jésus, et en ce qui a été donné aux Prophètes, venant de leur Seigneur: Nous ne faisons aucune distinction entre eux. Et à Lui nous sommes Soumis.”",
    tadabbur: [
      {
        ar: "أي: بألسنتكم متواطئة عليها قلوبكم، وهذا هو القول التام المترتب عليه الثواب والجزاء؛ فكما أن النطق باللسان بدون اعتقاد القلب نفاق وكفر، فالقول الخالي من العمل-عمل القلب- عديم التأثير، قليل الفائدة. [السعدي: ٦٧]",
        fr: "C'est-à-dire : (dites-le) avec vos langues, en accord avec vos cœurs. C'est là la parole complète, à laquelle sont attachées la récompense et la rétribution. De même que prononcer avec la langue sans la croyance du cœur est hypocrisie et mécréance, la parole dépourvue d'œuvre, l'œuvre du cœur, est sans effet et de peu d'utilité. [as-Saʿdī : 67]",
        questionFr: "Question : la foi n'est-elle qu'une simple parole ?",
        questionAr: "السؤال: هل المراد بالإيمان مجرد القول؟",
      },
      {
        ar: "وقدم الإيمان بالله لأنه لا يختلف باختلاف الشرائع الحق، ثم عطف عليه الإيمان بما أنزل من الشرائع. [ابن عاشور: ١/٧٣٩]",
        fr: "Il a placé en premier la foi en Allah, car elle ne varie pas selon les législations véridiques, puis Il y a joint la foi en ce qui a été révélé comme législations. [Ibn ʿĀshūr : 1/739]",
        questionFr:
          "Question : pourquoi la foi en Allah le Très-Haut est-elle placée avant la foi dans les législations ?",
        questionAr: "السؤال: لماذا قدم الإيمان بالله تعالى على الإيمان بالشرائع؟",
      },
      {
        ar: "دلالة على أن عطية الدين هي العطية الحقيقية المتصلة بالسعادة الدنيوية والأخروية؛ لم يأمرنا أن نؤمن بما أوتي الأنبياء من الملك والمال ونحو ذلك، بل أمرنا أن نؤمن بما أعطوا من الكتب والشرائع. [السعدي: ٦٨]",
        fr: "Cela indique que le don de la religion est le véritable don, lié au bonheur de ce monde et de l'au-delà. Il ne nous a pas ordonné de croire en ce qui a été donné aux prophètes comme royauté, richesses et autres, mais Il nous a ordonné de croire en ce qui leur a été donné comme Livres et législations. [as-Saʿdī : 68]",
        questionFr: "Question : qui a la plus grande part des dons d'Allah, gloire à Lui ?",
        questionAr: "السؤال: من أكثر الناس حظاً في عطايا الله سبحانه؟",
      },
    ],
    amal: [
      {
        ar: "اقرأ في الركعة الأولى من سنة الفجر هذه الآية: ﴿ولُوٓا۟ ءَامَنَّا بِٱللَّهِ وَمَآ أُنزِلَ إِلَيْنَا وَمَآ أُنزِلَ إِلَىٰٓ إِبْرَٰهِۦمَ وَإِسْمَٰعِيلَ وَإِسْحَٰقَ وَيَعْقُوبَ وَٱلْأَسْبَاطِ﴾",
        fr: "Récite cette āyah dans la première rakʿa de la prière surérogatoire de l'aube (sunnat al-fajr).",
      },
    ],
    tawjihat: [
      {
        ar: "لا بد للمسلم أن يظهر عقيدته الصحيحة، ويصدع بها، ويدعو لها؛ إذ هي أصل الدين وأساسه، ﴿قُولُوٓا۟ ءَامَنَّا بِٱللَّهِ﴾",
        fr: "Le musulman doit montrer sa croyance correcte, la proclamer et y appeler, car elle est le fondement et la base de la religion.",
      },
    ],
  },
  {
    key: "2:142",
    page: 22,
    ar: "۞ سَيَقُولُ ٱلسُّفَهَآءُ مِنَ ٱلنَّاسِ مَا وَلَّىٰهُمْ عَن قِبْلَتِهِمُ ٱلَّتِى كَانُوا۟ عَلَيْهَا ۚ قُل لِّلَّهِ ٱلْمَشْرِقُ وَٱلْمَغْرِبُ ۚ يَهْدِى مَن يَشَآءُ إِلَىٰ صِرَٰطٍ مُّسْتَقِيمٍ",
    fr: 'Les faibles d’esprit parmi les gens vont dire : "Qui les a détournés de la direction (Qiblah) vers laquelle ils s’orientaient auparavant?" - Dis : "C’est à Allah qu’appartiennent le Levant et le Couchant. Il guide qui Il veut vers un droit chemin."',
    tadabbur: [
      {
        ar: "العاقل لا يبالي باعتراض السفيه، ولا يلقي له ذهنه، ودلت الآية على أنه لا يعترض على أحكام الله إلا سفيه جاهل معاند، وأما الرشيد المؤمن العاقل فيتلقى أحكام ربه بالقبول والانقياد والتسليم؛ كما قال تعالى: ﴿وما كان لمؤمن ولا مؤمنة إذا قضى الله ورسوله أمراً أن يكون لهم الخيرة من أمرهم﴾ [الأحزاب:٣٦]، ﴿فلا وربك لا يؤمنون حتى يحكموك فيما شجر بينهم﴾ [النساء:٦٥]. [السعدي: ٧٠]",
        fr: "L'homme sensé ne se soucie pas de l'objection du sot et n'y prête pas attention. L'āyah montre que seul le sot, ignorant et obstiné, conteste les jugements d'Allah ; quant au croyant raisonnable et bien guidé, il reçoit les jugements de son Seigneur avec acceptation, soumission et abandon, comme l'a dit le Très-Haut : « Il n'appartient pas à un croyant ni à une croyante, une fois qu'Allah et Son Messager ont décidé d'une chose, d'avoir encore le choix dans leur affaire » [al-Aḥzāb : 36], et : « Non ! Par ton Seigneur ! Ils ne seront pas croyants tant qu'ils ne t'auront pas demandé de juger leurs disputes » [an-Nisāʾ : 65]. [as-Saʿdī : 70]",
        questionFr:
          "Question : quelle est l'attitude du vrai croyant envers les jugements religieux ?",
        questionAr: "السؤال: ما موقف المؤمن الحقيقي من الأحكام الشرعية؟",
      },
      {
        ar: "وتقديم الإخبار بالقول على الوقوع لتوطين النفس به؛ فإن مفاجأة المكروه أشد إيلاما، والعلم به قبل الوقوع أبعد من الاضطراب، ولما أن فيها إعداد الجواب؛ والجواب المعد قبل الحاجة إليه أقطع للخصم. [الألوسي: ٢/٢]",
        fr: "Annoncer leur parole avant qu'elle ne se produise sert à y préparer l'âme : l'irruption soudaine de ce qui déplaît est plus douloureuse, et le savoir avant qu'il n'arrive éloigne davantage du trouble ; cela permet aussi de préparer la réponse, et la réponse préparée avant d'en avoir besoin réduit mieux l'adversaire au silence. [al-Ālūsī : 2/2]",
        questionFr:
          "Question : pourquoi leur parole a-t-elle été annoncée avant que l'événement ne se produise ?",
        questionAr: "السؤال: لماذا قدم الإخبار بقولهم قبل وقوع الحادثة؟",
      },
      {
        ar: "وقد كان في قوله: ﴿السفهاء﴾ ما يغني عن رد قولهم، وعدم المبالاة به، ولكنه تعالى مع هذا لم يترك هذه الشبهة حتى أزالها وكشفها مما سيعرض لبعض القلوب من الاعتراض، فقال تعالى: ﴿قل﴾ لهم مجيبًا: ﴿لله المشرق والمغرب﴾. [السعدي: ٧٠. ]",
        fr: "Le mot « les sots » suffisait à répondre à leur parole et à montrer qu'on ne s'en soucie pas ; mais malgré cela, le Très-Haut n'a pas laissé ce doute sans le dissiper et le dévoiler, à cause des objections qui pourraient venir à certains cœurs. Il a dit : « Dis » en leur répondant : « À Allah appartiennent le Levant et le Couchant ». [as-Saʿdī : 70]",
        questionFr:
          "Question : suffit-il de qualifier de sots ceux qui contestent les jugements religieux pour se dispenser de leur répondre ?",
        questionAr: "السؤال: هل يكفي وصف المعترضين على الأحكام الشرعية بالسفاهة عن الرد عليهم؟",
      },
    ],
    amal: [
      {
        ar: "افتعال الأزمات وتضخيم القضايا شأن المنافقين والكفار، حذر المجتمع برسالة فيها ثلاث قضايا استخدم الإعلام فيها هذه الأساليب، ﴿سَيَقُولُ ٱلسُّفَهَآءُ مِنَ ٱلنَّاسِ مَا وَلَّىٰهُمْ عَن قِبْلَتِهِمُ ٱلَّتِى كَانُوا۟ عَلَيْهَا﴾",
        fr: "Créer des crises et grossir les affaires est le propre des hypocrites et des mécréants : mets la société en garde par un message citant trois affaires dans lesquelles les médias ont employé ces procédés.",
      },
      {
        ar: "حدد فتنة التبس فيها الحق على المسلمين، واسأل الله تعالى الهداية والتوفيق فيها، ﴿ۚ يَهْدِى مَن يَشَآءُ إِلَىٰ صِرَٰطٍ مُّسْتَقِيمٍ﴾",
        fr: "Identifie une épreuve (fitna) dans laquelle la vérité est devenue confuse pour les musulmans, et demande à Allah le Très-Haut la bonne direction et l'assistance à son sujet.",
      },
    ],
    tawjihat: [
      {
        ar: "السفيه هو الذي يعترض على حكم الله تعالى، ﴿سَيَقُولُ ٱلسُّفَهَآءُ مِنَ ٱلنَّاسِ مَا وَلَّىٰهُمْ عَن قِبْلَتِهِمُ ٱلَّتِى كَانُوا۟ عَلَيْهَا﴾",
        fr: "Le sot est celui qui conteste le jugement d'Allah le Très-Haut.",
      },
    ],
  },
  {
    key: "2:143",
    page: 22,
    ar: "وَكَذَٰلِكَ جَعَلْنَـٰكُمْ أُمَّةً وَسَطًا لِّتَكُونُوا۟ شُهَدَآءَ عَلَى ٱلنَّاسِ وَيَكُونَ ٱلرَّسُولُ عَلَيْكُمْ شَهِيدًا ۗ وَمَا جَعَلْنَا ٱلْقِبْلَةَ ٱلَّتِى كُنتَ عَلَيْهَآ إِلَّا لِنَعْلَمَ مَن يَتَّبِعُ ٱلرَّسُولَ مِمَّن يَنقَلِبُ عَلَىٰ عَقِبَيْهِ ۚ وَإِن كَانَتْ لَكَبِيرَةً إِلَّا عَلَى ٱلَّذِينَ هَدَى ٱللَّهُ ۗ وَمَا كَانَ ٱللَّهُ لِيُضِيعَ إِيمَـٰنَكُمْ ۚ إِنَّ ٱللَّهَ بِٱلنَّاسِ لَرَءُوفٌ رَّحِيمٌ",
    fr: "Et aussi Nous avons fait de vous une communauté de justes pour que vous soyez témoins aux gens, comme le Messager sera témoin à vous. Et Nous n’avions établi la direction (Qiblah) vers laquelle tu te tournais que pour savoir qui suit le Messager (Moḥammad) et qui s’en retourne sur ses talons. C’était un changement difficile, mais pas pour ceux qu’Allah guide. Et ce n’est pas Allah qui vous fera perdre [la récompense de] votre foi, car Allah, certes est Compatissant et Miséricordieux pour les hommes.",
    tadabbur: [
      {
        ar: "والوسط ههنا الخيار والأجود ... ولما جعل الله هذه الأمة وسطاً خَصَّها بأكمل الشرائع، وأقوم المناهج، وأوضح المذاهب. [ابن كثير:١/١٨١]",
        fr: "Le « juste milieu » (wasaṭ) signifie ici les meilleurs et les plus excellents… Et comme Allah a fait de cette communauté une communauté du juste milieu, Il lui a réservé la plus parfaite des législations, la plus droite des voies et la plus claire des doctrines. [Ibn Kathīr : 1/181]",
        questionFr:
          "Question : comment l'āyah montre-t-elle la supériorité de la religion de l'islam sur les autres religions ?",
        questionAr: "السؤال: كيف تدل الآية على أفضلية دين الإسلام على غيره من الأديان؟",
      },
    ],
    amal: [
      {
        ar: "انصح أحد المقصرين في صلاتهم، وبين له أن الله سمى الصلاة إيماناً، وأنه قد كتب واقع كل مسلم مع الصلاة ليحاسبه عليها، ﴿وَمَا كَانَ ٱللَّهُ لِيُضِيعَ إِيمَٰنَكُمْ﴾",
        fr: "Conseille quelqu'un de négligent dans sa prière, et montre-lui qu'Allah a appelé la prière « foi », et qu'Il a consigné l'attitude de chaque musulman envers la prière pour lui en demander compte.",
      },
    ],
    tawjihat: [
      {
        ar: "اختبار إيمانك هو أن تعمل بما أمرك الله تسليماً له، راضيا بحكمه، عرفت الحكمة أو لم تعرف، ﴿وَمَا جَعَلْنَا ٱلْقِبْلَةَ ٱلَّتِى كُنتَ عَلَيْهَآ إِلَّا لِنَعْلَمَ مَن يَتَّبِعُ ٱلرَّسُولَ مِمَّن يَنقَلِبُ عَلَىٰ عَقِبَيْهِ ۚ وَإِن كَانَتْ لَكَبِيرَةً إِلَّا عَلَى ٱلَّذِينَ هَدَى ٱللَّهُ﴾",
        fr: "L'épreuve de ta foi, c'est d'appliquer ce qu'Allah t'a ordonné en te soumettant à Lui, satisfait de Son jugement, que tu en connaisses la sagesse ou non.",
      },
    ],
  },
  {
    key: "2:148",
    page: 23,
    ar: "وَلِكُلٍّ وِجْهَةٌ هُوَ مُوَلِّيهَا ۖ فَٱسْتَبِقُوا۟ ٱلْخَيْرَٰتِ ۚ أَيْنَ مَا تَكُونُوا۟ يَأْتِ بِكُمُ ٱللَّهُ جَمِيعًا ۚ إِنَّ ٱللَّهَ عَلَىٰ كُلِّ شَىْءٍ قَدِيرٌ",
    fr: "A chacun une orientation vers laquelle il se tourne. Rivalisez donc dans les bonnes œuvres. Où que vous soyez, Allah vous ramènera tous vers Lui, car Allah est, certes Omnipotent.",
    tadabbur: [
      {
        ar: "من سبق في الدنيا إلى الخيرات فهو السابق في الآخرة إلى الجنات؛ فالسابقون أعلى الخلق درجة، ... ويستدل بهذه الآية الشريفة على الإتيان بكل فضيلة يتصف بها العمل؛ كالصلاة في أول وقتها، والمبادرة إلى إبراء الذمة من الصيام، والحج، والعمرة، وإخراج الزكاة، والإتيان بسنن العبادات وآدابها؛ فلله ما أجمعها وأنفعها من آية!!. [السعدي: ٧٣]",
        fr: "Celui qui devance les autres vers les bonnes œuvres en ce monde est celui qui les devancera vers les Jardins dans l'au-delà ; les devanciers sont les créatures du plus haut degré… Cette noble āyah sert de preuve pour accomplir tout mérite qui qualifie une œuvre : prier au début de son temps, s'empresser de s'acquitter du jeûne, du pèlerinage et de la ʿumra, verser l'aumône obligatoire (zakāt), accomplir les pratiques recommandées des adorations et leurs convenances. Qu'elle est complète et utile, cette āyah ! [as-Saʿdī : 73]",
        questionFr:
          "Question : cette āyah a peu de mots et beaucoup de sens : explique-le brièvement.",
        questionAr: "السؤال: هذه الآية قليلة الألفاظ كثيرة المعاني، وضح ذلك باختصار.",
      },
    ],
    amal: [
      {
        ar: "سابق اليوم إلى الصف الأول، أو كن أول من يتصدق بصدقة، أو أول من يقرأ قرآنا؛ فإن للسابقين منزلة ليست لغيرهم، ﴿فَٱسْتَبِقُوا۟ ٱلْخَيْرَٰتِ﴾",
        fr: "Sois aujourd'hui le premier au premier rang, ou le premier à donner une aumône, ou le premier à lire le Coran : les devanciers ont un rang que les autres n'ont pas.",
      },
    ],
    tawjihat: [
      {
        ar: "من اكتفى بالحد الأدنى من فعل الخيرات ضعف نشاطه إلى حد العجز والكسل، ومن ألزم نفسه بسباق غيره ثبت وزادت منزلته عند ربه، ﴿فَٱسْتَبِقُوا۟ ٱلْخَيْرَٰتِ﴾",
        fr: "Celui qui se contente du minimum dans les bonnes œuvres voit son énergie faiblir jusqu'à l'incapacité et la paresse ; et celui qui s'astreint à devancer les autres reste ferme, et son rang auprès de son Seigneur s'élève.",
      },
      {
        ar: "لا يظن العبد أنه يستطيع الهرب من قدرة الله بالأسباب التي يفعلها؛ فالله تعالى قادر عليه على كل حال، وفي كل مكان، ﴿أَيْنَ مَا تَكُونُوا۟ يَأْتِ بِكُمُ ٱللَّهُ جَمِيعًا ۚ إِنَّ ٱللَّهَ عَلَىٰ كُلِّ شَىْءٍ قَدِيرٌ﴾",
        fr: "Que le serviteur ne pense pas pouvoir échapper au pouvoir d'Allah par les moyens qu'il emploie : Allah le Très-Haut a pouvoir sur lui en tout état et en tout lieu.",
      },
    ],
  },
  {
    key: "2:165",
    page: 25,
    ar: "وَمِنَ ٱلنَّاسِ مَن يَتَّخِذُ مِن دُونِ ٱللَّهِ أَندَادًا يُحِبُّونَهُمْ كَحُبِّ ٱللَّهِ ۖ وَٱلَّذِينَ ءَامَنُوٓا۟ أَشَدُّ حُبًّا لِّلَّهِ ۗ وَلَوْ يَرَى ٱلَّذِينَ ظَلَمُوٓا۟ إِذْ يَرَوْنَ ٱلْعَذَابَ أَنَّ ٱلْقُوَّةَ لِلَّهِ جَمِيعًا وَأَنَّ ٱللَّهَ شَدِيدُ ٱلْعَذَابِ",
    fr: "Et parmi les hommes, il en est qui prennent, en dehors d’Allah, des égaux à Lui, en les aimant comme on aime Allah. Or, les croyants sont les plus ardents en l’amour d'Allah. Ah! Si les injustes pouvaient entrevoir le châtiment, ils verraient alors que la force tout entière est à Allah et qu’Allah est dur en châtiment!",
    tadabbur: [
      {
        ar: "واعلم أنّ محبة الله إذا تمكنت من القلب ظهرت آثارها على الجوارح من الجدّ في طاعته، والنشاط لخدمته، والحرص على مرضاته، والتلذذ بمناجاته، والرضا بقضائه، والشوق إلى لقائه، والأنس بذكره، والاستيحاش من غيره، والفرار من الناس، والانفراد في الخلوات، وخروج الدنيا من القلب، ومحبة كل من يحبه الله، وإيثاره على كل من سواه. [ابن جزي: ١/٩٢]",
        fr: "Sache que lorsque l'amour d'Allah s'établit dans le cœur, ses effets apparaissent sur les membres : sérieux dans Son obéissance, ardeur à Le servir, souci de Son agrément, délice de s'entretenir avec Lui, satisfaction de Son décret, désir de Le rencontrer, joie de L'invoquer, malaise loin de Lui, fuite des gens, retraite dans la solitude, sortie de ce bas monde hors du cœur, amour de tous ceux qu'Allah aime, et préférence pour Lui sur tout ce qui est autre que Lui. [Ibn Juzayy : 1/92]",
        questionFr: "Question : quel est le signe que l'amour s'est établi dans le cœur ?",
        questionAr: "السؤال: ما علامة تمكن المحبة من القلب؟",
      },
    ],
    amal: [
      {
        ar: "استخرج من القرآن ثلاثة أعمال يحبها الله سبحانه، واعمل بها اليوم، ﴿وَٱلَّذِينَ ءَامَنُوٓا۟ أَشَدُّ حُبًّا لِّلَّهِ﴾",
        fr: "Relève dans le Coran trois œuvres qu'Allah, gloire à Lui, aime, et mets-les en pratique aujourd'hui.",
      },
    ],
    tawjihat: [
      {
        ar: "محبة المخلوقين إن زادت عن حدها قد تصل إلى شرك المحبة؛ فلا تتجاوز الحد في محبتهم مهما كانت منزلتهم، ﴿وَمِنَ ٱلنَّاسِ مَن يَتَّخِذُ مِن دُونِ ٱللَّهِ أَندَادًا يُحِبُّونَهُمْ كَحُبِّ ٱللَّهِ﴾",
        fr: "L'amour des créatures, s'il dépasse sa limite, peut aboutir à l'associationnisme dans l'amour ; ne dépasse donc pas la limite dans ton amour pour elles, quel que soit leur rang.",
      },
      {
        ar: "كثرة ذكر المحبوب دليل على شدة حبه؛ فذكر العبد لربه كثيرا يدل على أن حبه لربه كبير، ﴿وَٱلَّذِينَ ءَامَنُوٓا۟ أَشَدُّ حُبًّا لِّلَّهِ﴾",
        fr: "Évoquer souvent l'être aimé est la preuve d'un grand amour : que le serviteur invoque beaucoup son Seigneur montre que son amour pour Lui est grand.",
      },
    ],
  },
  {
    key: "2:172",
    page: 26,
    ar: "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ كُلُوا۟ مِن طَيِّبَـٰتِ مَا رَزَقْنَـٰكُمْ وَٱشْكُرُوا۟ لِلَّهِ إِن كُنتُمْ إِيَّاهُ تَعْبُدُونَ",
    fr: "Ô les croyants! Mangez des bonnes choses licites que Nous vous avons attribuées. Et remerciez Allah, si c’est Lui que vous adorez.",
    tadabbur: [
      {
        ar: "والأمر بالشكر عقيب النعم لأن الشكر يحفظ النعم الموجودة، ويجلب النعم المفقودة، كما أن الكفر ينفر النعم المفقودة ويزيل النعم الموجودة. [السعدي: ٨١]",
        fr: "L'ordre de remercier vient à la suite des bienfaits, car la reconnaissance préserve les bienfaits présents et attire les bienfaits absents, de même que l'ingratitude fait fuir les bienfaits absents et fait disparaître les bienfaits présents. [as-Saʿdī : 81]",
        questionFr: "Question : quel est le lien entre la reconnaissance et les bienfaits ?",
        questionAr: "السؤال: ما علاقة الشكر بالنعم؟",
      },
      {
        ar: "الشكر حقيقته: البذل من الطيب؛ فشكر كل نعمة إظهارها على حدها من مال أو جاه أو علم أو طعام أو شراب أو غيره، وإنفاق فضلها والاقتناع منها بالأدنى، والتجارة بفضلها لمبتغي الأجر، وإبلاغها إلى أهلها لمؤدي الأمانة؛ لأن أيدي العباد خزائن الملك الجواد. [البقاعي: ١/٣١٦]",
        fr: "La réalité de la reconnaissance : donner de ce qui est bon. La reconnaissance de chaque bienfait consiste à le manifester selon sa mesure (biens, rang, science, nourriture, boisson ou autre), à en dépenser le surplus, à se contenter du moindre, à faire fructifier son surplus pour celui qui recherche la récompense, et à le faire parvenir à ceux qui y ont droit pour celui qui s'acquitte du dépôt ; car les mains des serviteurs sont les trésors du Roi généreux. [al-Biqāʿī : 1/316]",
        questionFr: "Question : quelle est la réalité de la reconnaissance ?",
        questionAr: "السؤال: ما حقيقة الشكر؟",
      },
    ],
    amal: [
      {
        ar: "احمد الله تعالى بعد الأكل؛ فكم من إنسان يتمنى مثل طعامك ولا يجده، ﴿يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ كُلُوا۟ مِن طَيِّبَٰتِ مَا رَزَقْنَٰكُمْ وَٱشْكُرُوا۟ لِلَّهِ إِن كُنتُمْ إِيَّاهُ تَعْبُدُونَ﴾",
        fr: "Loue Allah le Très-Haut après avoir mangé : combien de gens souhaiteraient avoir une nourriture comme la tienne sans la trouver !",
      },
      {
        ar: "أرسل رسالة فيها أسماء أطعمة مشتبه فيها، وأسماء أطعمة حلال بديلا عنها، ﴿يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ كُلُوا۟ مِن طَيِّبَٰتِ مَا رَزَقْنَٰكُمْ﴾",
        fr: "Envoie un message citant des aliments douteux, et des aliments licites pour les remplacer.",
      },
    ],
    tawjihat: [
      {
        ar: "الشكر عبادة، فاحرص عليها، ﴿وَٱشْكُرُوا۟ لِلَّهِ إِن كُنتُمْ إِيَّاهُ تَعْبُدُونَ﴾",
        fr: "La reconnaissance est une adoration : veille sur elle.",
      },
    ],
  },
  {
    key: "2:177",
    page: 27,
    ar: "۞ لَّيْسَ ٱلْبِرَّ أَن تُوَلُّوا۟ وُجُوهَكُمْ قِبَلَ ٱلْمَشْرِقِ وَٱلْمَغْرِبِ وَلَـٰكِنَّ ٱلْبِرَّ مَنْ ءَامَنَ بِٱللَّهِ وَٱلْيَوْمِ ٱلْـَٔاخِرِ وَٱلْمَلَـٰٓئِكَةِ وَٱلْكِتَـٰبِ وَٱلنَّبِيِّـۧنَ وَءَاتَى ٱلْمَالَ عَلَىٰ حُبِّهِۦ ذَوِى ٱلْقُرْبَىٰ وَٱلْيَتَـٰمَىٰ وَٱلْمَسَـٰكِينَ وَٱبْنَ ٱلسَّبِيلِ وَٱلسَّآئِلِينَ وَفِى ٱلرِّقَابِ وَأَقَامَ ٱلصَّلَوٰةَ وَءَاتَى ٱلزَّكَوٰةَ وَٱلْمُوفُونَ بِعَهْدِهِمْ إِذَا عَـٰهَدُوا۟ ۖ وَٱلصَّـٰبِرِينَ فِى ٱلْبَأْسَآءِ وَٱلضَّرَّآءِ وَحِينَ ٱلْبَأْسِ ۗ أُو۟لَـٰٓئِكَ ٱلَّذِينَ صَدَقُوا۟ ۖ وَأُو۟لَـٰٓئِكَ هُمُ ٱلْمُتَّقُونَ",
    fr: "La bonté pieuse ne consiste pas à tourner vos visages vers le Levant ou le Couchant. Mais la bonté pieuse est de croire en Allah, au Jour Dernier, aux Anges, au Livre et aux Prophètes, de donner de son bien, quel qu’amour qu’on en ait, aux proches, aux orphelins, aux nécessiteux, aux voyageurs indigents et à ceux qui demandent l’aide et pour délier les jougs, d’accomplir la prière (As-Salât) et d’acquitter l'aumône (Az-Zakât). Et ceux qui remplissent leurs engagements lorsqu’ils se sont engagés, ceux qui sont endurants dans la misère, la maladie et quand les combats font rage, les voilà les véridiques et les voilà les vrais pieux !",
    tadabbur: [
      {
        ar: "﴿ذوي القربى﴾ وما بعده ترتيب بتقديم الأهم فالأهم والأفضل؛ لأنّ الصدقة على القرابة صدقة وصلة؛ بخلاف من بعدهم, ثم اليتامى لصغرهم وحاجتهم، ثم المساكين للحاجة خاصة، وابن السبيل الغريب، وقيل: الضعيف، والسائلين وإن كانوا غير محتاجين. [ابن جزي: ١/٩٥]",
        fr: "« Aux proches » et ce qui suit est un ordre qui fait passer le plus important avant l'important, et le meilleur en premier : l'aumône faite aux proches est à la fois une aumône et un maintien des liens de parenté, à la différence de ceux qui viennent après eux ; puis les orphelins, à cause de leur jeune âge et de leur besoin ; puis les pauvres, pour le seul besoin ; le voyageur (ibn as-sabīl), l'étranger, et on a dit : le faible ; et ceux qui demandent, même s'ils ne sont pas dans le besoin. [Ibn Juzayy : 1/95]",
        questionFr:
          "Question : l'āyah montre le souci des priorités, du plus important à l'important : explique-le.",
        questionAr: "السؤال: في الآية الاهتمام بالأولويات وبالأهم فالمهم، وضح ذلك.",
      },
      {
        ar: "فمن أخرجه مع حبه له تقرباً إلى الله تعالى كان هذا برهاناًً لإيمانه. ومن إيتاء المال على حبه: أن يتصدق وهو صحيح شحيح، يأمل الغنى، ويخشى الفقر, وكذلك إذا كانت الصدقة عن قلة كانت أفضل؛ لأنه في هذه الحال يحب إمساكه لما يتوهمه من العدم والفقر, وكذلك إخراج النفيس من المال، وما يحبه من ماله. [السعدي: ٨٣]",
        fr: "Celui qui le donne (l'argent) malgré l'amour qu'il lui porte, pour se rapprocher d'Allah le Très-Haut, en fait une preuve de sa foi. Parmi les manières de donner l'argent malgré l'amour qu'on lui porte : faire l'aumône étant en bonne santé et avare, espérant la richesse et craignant la pauvreté. De même, l'aumône faite en ayant peu est meilleure, car dans cet état on aime retenir son bien par crainte du dénuement et de la pauvreté. De même, donner la part précieuse de ses biens, et ce que l'on aime de son bien. [as-Saʿdī : 83]",
        questionFr:
          "Question : cite quelques formes du don de l'argent malgré l'amour qu'on lui porte.",
        questionAr: "السؤال: اذكر شيئاً من صور إيتاء المال على حبه.",
      },
      {
        ar: "أي: هؤلاء الذين اتصفوا بهذه الصفات هم الذين صدقوا في إيمانهم؛ لأنهم حققوا الإيمان القلبي بالأقوال والأفعال، فهؤلاء هم الذين صدقوا، وأولئك هم المتقون؛ لأنهم اتقوا المحارم، وفعلوا الطاعات. [ابن كثير: ١/١٩٨]",
        fr: "C'est-à-dire : ceux qui ont ces qualités sont ceux qui ont été véridiques dans leur foi, car ils ont réalisé la foi du cœur par les paroles et les actes ; ce sont eux les véridiques, et ce sont eux les pieux, car ils se sont gardés des interdits et ont accompli les actes d'obéissance. [Ibn Kathīr : 1/198]",
        questionFr: "Question : quel est le signe de la sincérité de la foi ?",
        questionAr: "السؤال: ما علامة صدق الإيمان؟",
      },
      {
        ar: "وهذا من باب الترقي في الصبر من الشديد إلى الأشد؛ لأن الصبر على المرض فوق الصبر على الفقر، والصبر على القتال فوق الصبر على المرض. [الألوسي: ٢/٤٨]",
        fr: "C'est une gradation dans la patience, du difficile au plus difficile : la patience face à la maladie dépasse la patience face à la pauvreté, et la patience au combat dépasse la patience face à la maladie. [al-Ālūsī : 2/48]",
        questionFr: "Question : les degrés de la patience sont-ils différents ?",
        questionAr: "السؤال: هل تتفاوت درجات الصبر؟",
      },
    ],
    amal: [
      {
        ar: "ضع جدولاً زمنياً لتوزيع صدقاتك وهداياك مما تحب على الأصناف المذكورة في الآية، ﴿وَءَاتَى ٱلْمَالَ عَلَىٰ حُبِّهِۦ ذَوِى ٱلْقُرْبَىٰ وَٱلْيَتَٰمَىٰ وَٱلْمَسَٰكِينَ وَٱبْنَ ٱلسَّبِيلِ وَٱلسَّآئِلِينَ﴾",
        fr: "Établis un calendrier pour répartir tes aumônes et tes cadeaux, de ce que tu aimes, entre les catégories mentionnées dans l'āyah.",
      },
      {
        ar: "اذهب إلى الصلاة مبكراًً، ﴿وَأَقَامَ ٱلصَّلَوٰةَ﴾",
        fr: "Va tôt à la prière.",
      },
    ],
    tawjihat: [
      {
        ar: "اجمع بعض أعمال القلوب، ثم تعرف على كيفية تحقيقها في قلبك، ﴿لَّيْسَ ٱلْبِرَّ أَن تُوَلُّوا۟ وُجُوهَكُمْ قِبَلَ ٱلْمَشْرِقِ وَٱلْمَغْرِبِ وَلَٰكِنَّ ٱلْبِرَّ مَنْ ءَامَنَ بِٱللَّهِ وَٱلْيَوْمِ ٱلْءَاخِرِ﴾",
        fr: "Rassemble quelques œuvres des cœurs, puis apprends comment les réaliser dans ton cœur.",
      },
      {
        ar: "المؤمن وفي بالعهد لا يخلفه، بل هو أحرص شيء عليه، وإنما ينقض العهد المنافق، ﴿وَٱلْمُوفُونَ بِعَهْدِهِمْ إِذَا عَٰهَدُوا۟﴾",
        fr: "Le croyant est fidèle à l'engagement et ne le trahit pas ; il y tient au contraire plus que tout ; seul l'hypocrite rompt l'engagement.",
      },
    ],
  },
  {
    key: "2:183",
    page: 28,
    ar: "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ كُتِبَ عَلَيْكُمُ ٱلصِّيَامُ كَمَا كُتِبَ عَلَى ٱلَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
    fr: "Ô les croyants! On vous a prescrit le jeûne (aṣ-Ṣiyām) comme on l’a prescrit à ceux d’avant vous, ainsi atteindrez-vous la piété,",
    tadabbur: [
      {
        ar: "والقصد بقوله: ﴿كما كتب على الذين من قبلكم﴾، وبقوله: ﴿أياما معدودات﴾: تسهيل الصيام على المسلمين، وملاطفة جميلة. [ابن جزي: ١/٩٥]",
        fr: "Le but de Sa parole « comme il a été prescrit à ceux qui vous ont précédés » et de Sa parole « des jours comptés » : faciliter le jeûne aux musulmans, avec une belle douceur. [Ibn Juzayy : 1/95]",
        questionFr:
          "Question : le Glorieux a réuni dans Sa Loi la sagesse et la miséricorde : explique-le à travers l'āyah.",
        questionAr: "السؤال: جمع سبحانه في شرعه بين الحكمة والرحمة، وضح ذلك من خلال الآية.",
      },
      {
        ar: "لأنه من الشرائع والأوامر التي هي مصلحة للخلق في كل زمان, وفيه تنشيط لهذه الأمة بأنه ينبغي لكم أن تنافسوا غيركم في تكميل الأعمال، والمسارعة إلى صالح الخصال، وأنه ليس من الأمور الثقيلة التي اختصيتم بها. [السعدي: ٨٦]",
        fr: "Car il fait partie des législations et des ordres qui sont dans l'intérêt des créatures en tout temps. Il y a là aussi un encouragement pour cette communauté : vous devez rivaliser avec les autres dans le perfectionnement des œuvres et la hâte vers les bonnes qualités ; et ce n'est pas une charge lourde qui vous serait réservée. [as-Saʿdī : 86]",
        questionFr:
          "Question : que retenir du fait d'apprendre que ce jeûne a été prescrit à ceux qui nous ont précédés ?",
        questionAr: "السؤال: ما الذي يُفاد من الإخبار بأن هذا الصيام كان فرضاً على من قبلنا؟",
      },
      {
        ar: "أي: كي تحذروا المعاصي؛ فإن الصوم يعقم الشهوة التي هي أمها، أو يكسرها، ... قال لنا رسول الله صلى الله تعالى عليه وسلم: ﴿يا معشر الشباب من استطاع منكم الباءة فليتزوج؛ فإنه أغض للبصر، وأحصن للفرج، ومن لم يستطع فعليه بالصوم؛ فإنه له وجاء﴾. [الألوسي: ٢/٥٧]",
        fr: "C'est-à-dire : afin que vous vous gardiez des péchés ; car le jeûne rend stérile le désir, qui en est la mère, ou bien le brise… Le Messager d'Allah ﷺ nous a dit : « Ô assemblée de jeunes gens ! Que celui d'entre vous qui en a les moyens se marie, car cela baisse davantage le regard et préserve mieux la chasteté ; et que celui qui ne le peut pas jeûne, car ce sera pour lui une protection. » [al-Ālūsī : 2/57]",
        questionFr: "Question : comment le jeûne mène-t-il à la piété ?",
        questionAr: "السؤال: كيف يؤدي الصيام إلى التقوى؟",
      },
      {
        ar: "﴿يَقُولُ اللَّهُ تَبَارَكَ وَتَعَالَى: كُلُّ عَمَلِ ابْنِ آدَمَ لَهُ إِلا الصَّوْمُ فَإِنَّهُ لِي وَأَنَا أَجْزِي بِهِ...﴾ الْحَدِيثَ؛ خص الصوم بأنه له –وإن كانت العبادات كلها له- لأمرين باين الصوم بهما سائر العبادات؛ أحدهما: أن الصوم يمنع من ملاذ النفس وشهواتها ما لا يمنع منه سائر العبادات إلا الصلاة. الثاني: أن الصوم سر بين العبد وربه، لا يظهر إلا له، فلذلك صار مختصاً به، وما سواه من العبادات ظاهر، ربما فعله تصنعاً ورياء، فلهذا صار أخص بالصوم من غيره. [القرطبي: ٣/١٢٣]",
        fr: "« Allah, béni et exalté soit-Il, dit : Toute œuvre du fils d'Ādam est pour lui, sauf le jeûne : il est pour Moi, et c'est Moi qui en donne la rétribution… » (le hadith). Il a réservé le jeûne comme étant pour Lui, bien que toutes les adorations soient pour Lui, pour deux raisons par lesquelles le jeûne se distingue des autres adorations. Premièrement : le jeûne prive l'âme de plaisirs et de désirs dont aucune autre adoration ne la prive, sauf la prière. Deuxièmement : le jeûne est un secret entre le serviteur et son Seigneur, qui n'apparaît qu'à Lui ; c'est pourquoi il Lui est réservé. Les autres adorations sont apparentes, et on peut les accomplir par affectation et ostentation ; c'est pourquoi le jeûne Lui est plus particulièrement réservé. [al-Qurṭubī : 3/123]",
        questionFr:
          "Question : montre le mérite de l'adoration du jeûne sur les autres adorations.",
        questionAr: "السؤال: بين فضل عبادة الصوم على غيرها من العبادات.",
      },
    ],
    amal: [
      {
        ar: "تعاهد نفسك بصيام ثلاثة أيام من كل شهر ولو متفرقة؛ لأن ذلك ضرورة لصلاح القلب ونماء التقوى فيه، ﴿كُتِبَ عَلَيْكُمُ ٱلصِّيَامُ كَمَا كُتِبَ عَلَى ٱلَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ﴾",
        fr: "Engage-toi à jeûner trois jours chaque mois, même séparés, car c'est nécessaire à la bonne santé du cœur et à la croissance de la piété en lui.",
      },
    ],
    tawjihat: [
      {
        ar: "من حكم الصيام: الإعانة والتدريب على تقوى الله تعالى، ﴿كُتِبَ عَلَيْكُمُ ٱلصِّيَامُ كَمَا كُتِبَ عَلَى ٱلَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ﴾",
        fr: "Parmi les sagesses du jeûne : aider et entraîner à la piété envers Allah le Très-Haut.",
      },
    ],
  },
  {
    key: "2:186",
    page: 28,
    ar: "وَإِذَا سَأَلَكَ عِبَادِى عَنِّى فَإِنِّى قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ ٱلدَّاعِ إِذَا دَعَانِ ۖ فَلْيَسْتَجِيبُوا۟ لِى وَلْيُؤْمِنُوا۟ بِى لَعَلَّهُمْ يَرْشُدُونَ",
    fr: "Et quand Mes serviteurs t’interrogent sur Moi, alors Je suis tout proche: Je réponds à l’appel de celui qui M’invoque quand il M’invoque. Qu’ils répondent donc à Mon appel, et qu’ils croient en Moi, afin qu’ils soient bien guidés.",
    tadabbur: [
      {
        ar: "ذكر في هذه الآية أنه جل وعلا قريب يجيب دعوة الداعي، وبين في آية أخرى تعليق ذلك على مشيئته جل وعلا؛ وهي قوله: ﴿فيكشف ما تدعون إليه إن شاء وتنسون ما تشركون﴾ [الأنعام: ٤١], وقال بعضهم: التعليق بالمشيئة في دعاء الكفار كما هو ظاهر سياق الآية، والوعد المطلق في دعاء المؤمنين، وعليه فدعاؤهم لا يُرد؛ إما أن يعطوا ما سألوا, أو يدخر لهم خير منه, أو يدفع عنهم من السوء بقدره. [الشنقيطي: ١/٧٤]",
        fr: "Il a mentionné dans cette āyah qu'Il est, majestueux et élevé soit-Il, proche et qu'Il répond à l'invocation de celui qui L'invoque ; et Il a montré dans une autre āyah que cela est subordonné à Sa volonté : « Il dissipera ce pour quoi vous L'invoquez, s'Il veut, et vous oublierez ce que vous associez » [al-Anʿām : 41]. Certains ont dit : la subordination à la volonté concerne l'invocation des mécréants, comme le montre le contexte de l'āyah, et la promesse absolue concerne l'invocation des croyants. Leur invocation n'est donc pas rejetée : soit on leur donne ce qu'ils ont demandé, soit on leur réserve mieux, soit on écarte d'eux un mal équivalent. [ash-Shinqīṭī : 1/74]",
        questionFr:
          "Question : quelle est la différence entre l'invocation du croyant et celle du mécréant quant à l'exaucement ?",
        questionAr: "السؤال: ما الفرق بين دعاء المؤمن ودعاء الكافر من حيث الإجابة؟",
      },
      {
        ar: "وفي هذه الآية إيماء إلى أن الصائم مرجو الإجابة، وإلى أن شهر رمضان مرجوة دعواته، وإلى مشروعية الدعاء عند انتهاء كل يوم من رمضان. [ابن عاشور: ٢/١٧٩]",
        fr: "Cette āyah suggère que le jeûneur a de bonnes chances d'être exaucé, que les invocations du mois de Ramadan ont de bonnes chances d'être exaucées, et qu'il est légiféré d'invoquer à la fin de chaque journée de Ramadan. [Ibn ʿĀshūr : 2/179]",
        questionFr:
          "Question : quelle est la sagesse de l'insertion de l'āyah de l'invocation au milieu des āyāt du jeûne ?",
        questionAr: "السؤال: ما الحكمة من دخول آية الدعاء بين آيات الصيام؟",
      },
    ],
    amal: [
      {
        ar: "حدد مطلباً كبيراً ترجوه في حياتك، ثم صم يوما، وألح على الله بالدعاء فيه، محسناً الظن بالله تعالى، ﴿وَإِذَا سَأَلَكَ عِبَادِى عَنِّى فَإِنِّى قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ ٱلدَّاعِ إِذَا دَعَانِ﴾",
        fr: "Détermine une grande demande que tu espères dans ta vie, puis jeûne un jour et insiste auprès d'Allah dans l'invocation ce jour-là, en ayant une bonne opinion d'Allah le Très-Haut.",
      },
    ],
    tawjihat: [
      {
        ar: "بالدعاء تحصل الهداية والرشاد، ﴿وَإِذَا سَأَلَكَ عِبَادِى عَنِّى فَإِنِّى قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ ٱلدَّاعِ إِذَا دَعَانِ ۖ فَلْيَسْتَجِيبُوا۟ لِى وَلْيُؤْمِنُوا۟ بِى لَعَلَّهُمْ يَرْشُدُونَ﴾",
        fr: "Par l'invocation, on obtient la guidance et la droiture.",
      },
    ],
  },
  {
    key: "2:188",
    page: 29,
    ar: "وَلَا تَأْكُلُوٓا۟ أَمْوَٰلَكُم بَيْنَكُم بِٱلْبَـٰطِلِ وَتُدْلُوا۟ بِهَآ إِلَى ٱلْحُكَّامِ لِتَأْكُلُوا۟ فَرِيقًا مِّنْ أَمْوَٰلِ ٱلنَّاسِ بِٱلْإِثْمِ وَأَنتُمْ تَعْلَمُونَ",
    fr: "Et ne dévorez pas mutuellement et illicitement vos biens, et ne vous en servez pas pour corrompre des juges pour vous permettre de dévorer une partie des biens des gens, injustement et sciemment.",
    tadabbur: [
      {
        ar: "لما ذكر سبحانه الصيام وما فيه؛ عقبه بالنهي عن الأكل الحرام المفضي إلى عدم قبول عبادته من صيامه واعتكافه. [الألوسي: ٢/٦٩]",
        fr: "Après avoir mentionné le jeûne et ce qui s'y rapporte, le Glorieux l'a fait suivre de l'interdiction de manger de l'illicite, ce qui conduit à ce que son adoration (son jeûne et sa retraite) ne soit pas acceptée. [al-Ālūsī : 2/69]",
        questionFr:
          "Question : quel est le lien entre l'interdiction de manger de l'illicite et le jeûne ?",
        questionAr: "السؤال: ما علاقة النهي عن أكل الحرام بالصيام؟",
      },
      {
        ar: "لا تصانعوا بأموالكم الحكام وترشوهم؛ ليقضوا لكم على أكثر منها... اتفق أهل السنة على أن من أخذ ما وقع عليه اسم مال- قل أو كثر- أنه يفسق بذلك، وأنه محرم عليه أخذه. [القرطبي: ٣/٢٢٦]",
        fr: "N'achetez pas les juges avec vos biens et ne les soudoyez pas pour qu'ils vous attribuent davantage… Les gens de la Sunna sont d'accord pour dire que celui qui prend (illicitement) ce qu'on appelle un bien, peu ou beaucoup, devient pervers par cela, et qu'il lui est interdit de le prendre. [al-Qurṭubī : 3/226]",
        questionFr:
          "Question : préserver son jeûne, c'est aussi s'éloigner de la corruption : explique-le à partir du contexte des āyāt.",
        questionAr: "السؤال: من محافظة الصائم على صومه ابتعاده عن الرشوة، وضح ذلك من سياق الآيات؟",
      },
    ],
    amal: [
      {
        ar: "اكتب خمسة من أضرار الرشوة على الفرد والمجتمع، وأرسلها في رسالة، ﴿وَلَا تَأْكُلُوٓا۟ أَمْوَٰلَكُم بَيْنَكُم بِٱلْبَٰطِلِ وَتُدْلُوا۟ بِهَآ إِلَى ٱلْحُكَّامِ لِتَأْكُلُوا۟ فَرِيقًا مِّنْ أَمْوَٰلِ ٱلنَّاسِ بِٱلْإِثْمِ وَأَنتُمْ تَعْلَمُونَ﴾",
        fr: "Écris cinq méfaits de la corruption pour l'individu et la société, et envoie-les dans un message.",
      },
      {
        ar: "تعاون مع غيرك لاسترداد حق مسلم أخذ بسبب الرشوة، ﴿وَلَا تَأْكُلُوٓا۟ أَمْوَٰلَكُم بَيْنَكُم بِٱلْبَٰطِلِ وَتُدْلُوا۟ بِهَآ إِلَى ٱلْحُكَّامِ لِتَأْكُلُوا۟ فَرِيقًا مِّنْ أَمْوَٰلِ ٱلنَّاسِ بِٱلْإِثْمِ وَأَنتُمْ تَعْلَمُونَ﴾",
        fr: "Collabore avec d'autres pour récupérer le droit d'un musulman, pris à cause de la corruption.",
      },
    ],
    tawjihat: [
      {
        ar: "احذر أكل أموال الناس بالباطل، ﴿وَلَا تَأْكُلُوٓا۟ أَمْوَٰلَكُم بَيْنَكُم بِٱلْبَٰطِلِ وَتُدْلُوا۟ بِهَآ إِلَى ٱلْحُكَّامِ لِتَأْكُلُوا۟ فَرِيقًا مِّنْ أَمْوَٰلِ ٱلنَّاسِ بِٱلْإِثْمِ وَأَنتُمْ تَعْلَمُونَ﴾",
        fr: "Prends garde à manger les biens des gens injustement.",
      },
    ],
  },
  {
    key: "2:195",
    page: 30,
    ar: "وَأَنفِقُوا۟ فِى سَبِيلِ ٱللَّهِ وَلَا تُلْقُوا۟ بِأَيْدِيكُمْ إِلَى ٱلتَّهْلُكَةِ ۛ وَأَحْسِنُوٓا۟ ۛ إِنَّ ٱللَّهَ يُحِبُّ ٱلْمُحْسِنِينَ",
    fr: "Et dépensez dans le sentier d’Allah. Et ne vous jetez pas par vos propres mains dans la destruction. Et faites le bien. Car Allah aime les bienfaisants.",
    tadabbur: [
      {
        ar: "قال أبو أيوب رضي الله عنه: نزلت فينا معشر الأنصار؛ وذلك أن الله تعالى لما أعز دينه، ونصر رسوله قلنا فيما بيننا: إنا قد تركنا أهلنا وأموالنا حتى فشا الإسلام، ونصر الله نبيه، فلو رجعنا إلى أهلينا وأموالنا فأقمنا فيها، فأصلحنا ما ضاع منها، فأنزل الله تعالى: ﴿وأنفقوا في سبيل الله ولا تلقوا بأيديكم إلى التهلكة﴾؛ فالتهلكة: الإقامة في الأهل والمال، وترك الجهاد. [البغوي: ١/١٧١]",
        fr: "Abū Ayyūb (qu'Allah l'agrée) a dit : elle est descendue à notre sujet, nous les Anṣār. Lorsqu'Allah le Très-Haut eut rendu Sa religion puissante et donné la victoire à Son Messager, nous avons dit entre nous : « Nous avons délaissé nos familles et nos biens jusqu'à ce que l'islam se répande et qu'Allah donne la victoire à Son Prophète ; si nous retournions à nos familles et à nos biens pour y rester et remettre en état ce qui s'en est perdu ? » Allah le Très-Haut révéla alors : « Et dépensez dans le chemin d'Allah, et ne vous jetez pas de vos propres mains dans la destruction ». La destruction, c'est de rester auprès de sa famille et de ses biens et de délaisser le combat (jihād). [al-Baghawī : 1/171]",
        questionFr: "Question : que faut-il entendre par « la destruction » ?",
        questionAr: "السؤال: ما المقصود بالتهلكة؟",
      },
      {
        ar: "لما كانت النفقة من أعظم دعائم الجهاد، وكان العيش في أول الإسلام ضيقاًً، والمال قليلاً؛ فكان ذلك موجباًً لكل أحد أن يتمسك بما في يده، ظناً أن في التمسك به النجاة، وفي إنفاقه الهلاك؛ أخبرهم أن الأمر على غير ما يسول به الشيطان من ذلك؛ ﴿الشيطان يعدكم الفقر﴾ [البقرة: ٢٦٨]. [البقاعي: ١/٣٦٧]",
        fr: "Comme la dépense était l'un des plus grands piliers du jihād, que la vie était difficile au début de l'islam et l'argent rare, chacun était amené à retenir ce qu'il avait en main, pensant que le retenir était le salut et le dépenser la perte. Il les a donc informés que la chose n'est pas comme le diable le leur suggère : « Le diable vous promet la pauvreté » [al-Baqara : 268]. [al-Biqāʿī : 1/367]",
        questionFr:
          "Question : en quoi consistent le salut et la perte quand l'appel au jihād est lancé ?",
        questionAr: "السؤال: بِمَ تكون النجاة، وبِمَ يكون الهلاك إذا دعا داعي الجهاد؟",
      },
    ],
    amal: [
      {
        ar: "اهد هدية لعائلة أحد المشتغلين في خدمة هذا الدين، ﴿﴾﴿وَأَحْسِنُوٓا۟ ۛ إِنَّ ٱللَّهَ يُحِبُّ ٱلْمُحْسِنِينَ﴾",
        fr: "Offre un cadeau à la famille de l'un de ceux qui se consacrent au service de cette religion.",
      },
      {
        ar: "أحسن اليوم إلى فقير، أو عاجز؛ فإن الله تعالى يحب منك هذا،﴿وَأَحْسِنُوٓا۟ ۛ إِنَّ ٱللَّهَ يُحِبُّ ٱلْمُحْسِنِينَ﴾",
        fr: "Fais du bien aujourd'hui à un pauvre ou à une personne dans l'incapacité : Allah le Très-Haut aime cela de ta part.",
      },
    ],
    tawjihat: [
      {
        ar: "الإنفاق في سبيل الله أمان للفرد والمجتمع، والإمساك عن النفقة هلاك، ﴿وَأَنفِقُوا۟ فِى سَبِيلِ ٱللَّهِ وَلَا تُلْقُوا۟ بِأَيْدِيكُمْ إِلَى ٱلتَّهْلُكَةِ﴾",
        fr: "Dépenser dans le chemin d'Allah est une sécurité pour l'individu et la société, et s'abstenir de dépenser est une perte.",
      },
      {
        ar: "أتـقن الأعمـال الخيـريـة التي تعملها لتنـال محبة الله تعالى، ﴿وَأَحْسِنُوٓا۟ ۛ إِنَّ ٱللَّهَ يُحِبُّ ٱلْمُحْسِنِينَ﴾",
        fr: "Accomplis avec excellence les bonnes œuvres que tu fais, pour obtenir l'amour d'Allah le Très-Haut.",
      },
    ],
  },
  {
    key: "2:208",
    page: 32,
    ar: "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱدْخُلُوا۟ فِى ٱلسِّلْمِ كَآفَّةً وَلَا تَتَّبِعُوا۟ خُطُوَٰتِ ٱلشَّيْطَـٰنِ ۚ إِنَّهُۥ لَكُمْ عَدُوٌّ مُّبِينٌ",
    fr: "Ô les croyants! Entrez en plein dans l’Islam, et ne suivez point les pas du Diable [Satan], car il est certes pour vous un ennemi déclaré.",
    tadabbur: [
      {
        ar: "﴿ادخلوا في السلم كافة﴾؛ أي: في جميع شرائع الدين، ولا يتركوا منها شيئا، وأن لا يكونوا ممن اتخذ إلهه هواه: إن وافق الأمر المشروع هواه فعله، وإن خالفه تركه، بل الواجب أن يكون الهوى تبعا للدين، وأن يفعل كل ما يقدر عليه من أفعال الخير. [السعدي: ٩٤]",
        fr: "« Entrez dans la paix (as-silm) en totalité » : c'est-à-dire dans toutes les lois de la religion, sans en délaisser aucune, et qu'ils ne soient pas de ceux qui ont pris leur passion pour divinité : s'il trouve que l'ordre légiféré s'accorde avec sa passion, il l'accomplit, et s'il la contredit, il le délaisse. Il faut au contraire que la passion suive la religion, et qu'il accomplisse toutes les bonnes actions dont il est capable. [as-Saʿdī : 94]",
        questionFr:
          "Question : pourquoi nous a-t-il été ordonné d'entrer dans la paix (l'islam) en totalité ?",
        questionAr: "السؤال: لماذا أمرنا بالدخول في السلم كافة؟",
      },
      {
        ar: "ولما كان الدخول في السلم كافة لا يمكن ولا يتصور إلا بمخالفة طرق الشيطان، قال: ﴿ولا تتبعوا خطوات الشيطان﴾. [السعدي: ٩٤]",
        fr: "Comme il n'est ni possible ni concevable d'entrer en totalité dans la paix (l'islam) sans s'opposer aux voies du diable, Il a dit : « Et ne suivez pas les pas du diable ». [as-Saʿdī : 94]",
        questionFr:
          "Question : pourquoi l'ordre de ne pas suivre les pas du diable vient-il après l'ordre d'entrer en totalité dans la paix ?",
        questionAr: "السؤال: لماذا أمر بعدم اتباع خطوات الشيطان بعد الأمر بالدخول في السلم كافة؟",
      },
    ],
    amal: [
      {
        ar: "تذكر معصية وقعت منك أكثر من مرة، ثم حدد خطوات الشيطان عليك فيها لتكـون أكثر حذراً من أول خطواته، ﴿وَلَا تَتَّبِعُوا۟ خُطُوَٰتِ ٱلشَّيْطَٰنِ ۚ إِنَّهُۥ لَكُمْ عَدُوٌّ مُّبِينٌ﴾",
        fr: "Rappelle-toi un péché que tu as commis plus d'une fois, puis identifie les pas par lesquels le diable t'y a mené, afin de te méfier davantage de son premier pas.",
      },
    ],
    tawjihat: [
      {
        ar: "احذر الشيطان ووساوسه، وتذكر دائما أن له خطوات يستدرج بها المؤمن فأكثر من الاستعاذة بالله منه ﴿وَلَا تَتَّبِعُوا۟ خُطُوَٰتِ ٱلشَّيْطَٰنِ ۚ إِنَّهُۥ لَكُمْ عَدُوٌّ مُّبِينٌ﴾",
        fr: "Méfie-toi du diable et de ses insinuations, et rappelle-toi toujours qu'il a des « pas » par lesquels il attire peu à peu le croyant ; demande donc souvent la protection d'Allah contre lui.",
      },
    ],
  },
  {
    key: "2:211",
    page: 33,
    ar: "سَلْ بَنِىٓ إِسْرَٰٓءِيلَ كَمْ ءَاتَيْنَـٰهُم مِّنْ ءَايَةٍۭ بَيِّنَةٍ ۗ وَمَن يُبَدِّلْ نِعْمَةَ ٱللَّهِ مِنۢ بَعْدِ مَا جَآءَتْهُ فَإِنَّ ٱللَّهَ شَدِيدُ ٱلْعِقَابِ",
    fr: "Demande aux enfants d’Israël combien de signes évidents Nous leur avons apportés! Or, quiconque altère le bienfait d’Allah après qu’il lui soit parvenu... alors, Allah est vraiment dur en punition.",
    tadabbur: [
      {
        ar: "أصل هذا التبديل: رد علم العالم عليه، ورد صلاح الصالح إليه، وعدم الاقتداء بعلم العالم والاهتداء بصلاح الصالح. [البقاعي: ١/٣٩٠]",
        fr: "L'origine de ce changement : rejeter la science du savant et la droiture de l'homme vertueux, et ne pas suivre l'exemple de la science du savant ni se laisser guider par la droiture de l'homme vertueux. [al-Biqāʿī : 1/390]",
        questionFr: "Question : quelle est l'origine du changement (des bienfaits) dans l'āyah ?",
        questionAr: "السؤال: ما أصل التبديل في الآية؟",
      },
      {
        ar: "من أنعم الله عليه بنعمةٍ دينية أو دنيوية فلم يشكرها، ولم يقم بواجبها اضمحلت عنه وذهبت، وتبدلت بالكفر والمعاصي، فصار الكفر بدل النعمة، وأما من شكر الله تعالى وقام بحقها فإنها تثبت وتستمر، ويزيده الله منها. [السعدي: ٩٥]",
        fr: "Celui à qui Allah accorde un bienfait religieux ou mondain sans le remercier ni s'acquitter de ce qu'il implique, ce bienfait s'amenuise et disparaît, et se change en mécréance et en péchés : la mécréance prend la place du bienfait. Quant à celui qui remercie Allah le Très-Haut et s'acquitte de son droit, le bienfait demeure et dure, et Allah l'accroît. [as-Saʿdī : 95]",
        questionFr:
          "Question : comment les bienfaits demeurent-ils, et comment disparaissent-ils ?",
        questionAr: "السؤال: كيف تثبت النعم؟ وكيف تزول؟",
      },
    ],
    amal: [
      {
        ar: "أرسل رسالة تبين فيها أن لباس النساء المتبرج من كفر النعمة، ﴿ۗ وَمَن يُبَدِّلْ نِعْمَةَ ٱللَّهِ مِنۢ بَعْدِ مَا جَآءَتْهُ فَإِنَّ ٱللَّهَ شَدِيدُ ٱلْعِقَابِ﴾",
        fr: "Envoie un message montrant que la tenue indécente des femmes fait partie de l'ingratitude envers le bienfait.",
      },
    ],
    tawjihat: [
      {
        ar: "الثبات على الدين والقيم والمبادئ أمان للفرد والمجتمع، ﴿ۗ وَمَن يُبَدِّلْ نِعْمَةَ ٱللَّهِ مِنۢ بَعْدِ مَا جَآءَتْهُ فَإِنَّ ٱللَّهَ شَدِيدُ ٱلْعِقَابِ﴾",
        fr: "La constance dans la religion, les valeurs et les principes est une sécurité pour l'individu et la société.",
      },
    ],
  },
  {
    key: "2:213",
    page: 33,
    ar: "كَانَ ٱلنَّاسُ أُمَّةً وَٰحِدَةً فَبَعَثَ ٱللَّهُ ٱلنَّبِيِّـۧنَ مُبَشِّرِينَ وَمُنذِرِينَ وَأَنزَلَ مَعَهُمُ ٱلْكِتَـٰبَ بِٱلْحَقِّ لِيَحْكُمَ بَيْنَ ٱلنَّاسِ فِيمَا ٱخْتَلَفُوا۟ فِيهِ ۚ وَمَا ٱخْتَلَفَ فِيهِ إِلَّا ٱلَّذِينَ أُوتُوهُ مِنۢ بَعْدِ مَا جَآءَتْهُمُ ٱلْبَيِّنَـٰتُ بَغْيًۢا بَيْنَهُمْ ۖ فَهَدَى ٱللَّهُ ٱلَّذِينَ ءَامَنُوا۟ لِمَا ٱخْتَلَفُوا۟ فِيهِ مِنَ ٱلْحَقِّ بِإِذْنِهِۦ ۗ وَٱللَّهُ يَهْدِى مَن يَشَآءُ إِلَىٰ صِرَٰطٍ مُّسْتَقِيمٍ",
    fr: "Les gens formaient (à l’origine) une seule communauté (croyante). Puis, (après leurs divergences),  Allah envoya des Prophètes comme annonciateurs et avertisseurs; et Il fit descendre avec eux le Livre contenant la vérité, pour régler parmi les gens leurs divergences. Mais, ce sont ceux-là mêmes à qui il avait été apporté, qui se mirent à en disputer, après que les preuves (évidentes) leur furent venues, par esprit de rivalité ! Puis, de par Sa Grâce, Allah guida ceux qui crurent vers cette Vérité sur laquelle les autres disputaient. Et Allah guide qui Il veut vers le chemin droit.",
    tadabbur: [
      {
        ar: "عن عائشة أنّ النبيّ ﷺ كان إذا قام يُصلّي من اللّيْل يقول: ﴿اللهمّ ربّ جبريل وميكائيل وإسرافيل، فاطرَ السموات والأرض، عالم الغيب والشهادة، أنت تحكم بين عبادك فيما كانوا فيه يختلفون، اهدني لما اختُلف فيه من الحقّ بإذنك؛ إنّك تهدي من تشاء إلى صراط مستقيم﴾. [ابن تيمية: ١/٤٩٣]",
        fr: "D'après ʿĀʾisha, lorsque le Prophète ﷺ se levait pour prier la nuit, il disait : « Ô Allah, Seigneur de Jibrīl, de Mīkāʾīl et d'Isrāfīl, Créateur des cieux et de la terre, Connaisseur de l'invisible et du visible, c'est Toi qui juges entre Tes serviteurs sur ce en quoi ils divergeaient ; guide-moi, par Ta permission, vers la vérité au sujet de laquelle on a divergé ; Tu guides qui Tu veux vers un droit chemin. » [Ibn Taymiyya : 1/493]",
        questionFr:
          "Question : le Prophète ﷺ demandait à Allah la guidance sur ce qui faisait l'objet de divergences : quelle était son invocation ?",
        questionAr: "السؤال: كان ﷺ يطلب الهداية من الله فيما اختلف فيه، فما دعاؤه؟",
      },
    ],
    amal: [
      {
        ar: "احمد الله كثيرا على إنزال القرآن وحفظه؛ فبحفظه بقي الدين ثابتا، ولم يُحرَّف كما حُرِّفت الديانات الأخرى، ﴿وَأَنزَلَ مَعَهُمُ ٱلْكِتَٰبَ بِٱلْحَقِّ لِيَحْكُمَ بَيْنَ ٱلنَّاسِ فِيمَا ٱخْتَلَفُوا۟ فِيهِ﴾",
        fr: "Loue abondamment Allah pour avoir révélé le Coran et l'avoir préservé : grâce à sa préservation, la religion est restée intacte et n'a pas été altérée comme l'ont été les autres religions.",
      },
    ],
    tawjihat: [
      {
        ar: "بداية خذلان الأمة وتعرضها للخسارة والدمار أن تختلف في كتابها ودينها طلبا للرئاسة، وجريا وراء الأهواء أو العصبيات، ﴿ۚ وَمَا ٱخْتَلَفَ فِيهِ إِلَّا ٱلَّذِينَ أُوتُوهُ مِنۢ بَعْدِ مَا جَآءَتْهُمُ ٱلْبَيِّنَٰتُ بَغْيًۢا بَيْنَهُمْ﴾",
        fr: "Le début de l'abandon d'une communauté et de son exposition à la perte et à la ruine, c'est qu'elle diverge au sujet de son Livre et de sa religion, pour rechercher le pouvoir ou en courant derrière les passions ou l'esprit partisan.",
      },
    ],
  },
  {
    key: "2:216",
    page: 34,
    ar: "كُتِبَ عَلَيْكُمُ ٱلْقِتَالُ وَهُوَ كُرْهٌ لَّكُمْ ۖ وَعَسَىٰٓ أَن تَكْرَهُوا۟ شَيْـًٔا وَهُوَ خَيْرٌ لَّكُمْ ۖ وَعَسَىٰٓ أَن تُحِبُّوا۟ شَيْـًٔا وَهُوَ شَرٌّ لَّكُمْ ۗ وَٱللَّهُ يَعْلَمُ وَأَنتُمْ لَا تَعْلَمُونَ",
    fr: "Le combat vous a été prescrit alors qu’il vous est désagréable. Or, il se peut que vous ayez de l’aversion pour une chose alors qu’elle vous est un bien. Et il se peut que vous aimiez une chose alors qu’elle vous est mauvaise. Allah sait, tandis que vous, vous ne savez pas.",
    tadabbur: [
      {
        ar: "هذا الكره من حيث نفور الطبع عنه؛ لما فيه من مؤنة المال، ومشقة النفس، وخطر الروح، لا أنهم كرهوا أمر الله تعالى. [البغوي: ١/٢٠٣]",
        fr: "Cette aversion vient de la répulsion de la nature humaine, à cause de ce qu'il (le combat) coûte en biens, de la fatigue de l'âme et du danger pour la vie ; non pas qu'ils aient détesté l'ordre d'Allah le Très-Haut. [al-Baghawī : 1/203]",
        questionFr:
          "Question : comment le combat dans le chemin d'Allah le Très-Haut peut-il être détesté par les croyants ?",
        questionAr: "السؤال: كيف يكون القتال في سبيل الله تعالى مكروهاً للمؤمنين؟",
      },
      {
        ar: "لأن القتال يعقبه النصر والظفر على الأعداء، والاستيلاء على بلادهم وأموالهم وذرياتهم وأولادهم. [ابن كثير: ١/٢٣٩]",
        fr: "Car le combat est suivi de la victoire et du triomphe sur les ennemis, et de la prise de leurs terres, de leurs biens et de leurs descendants. [Ibn Kathīr : 1/239]",
        questionFr:
          "Question : comment le combat peut-il être un bien, alors qu'il présente en apparence peine et douleur ?",
        questionAr: "السؤال: كيف يكون القتال خيراًً مع أن ظاهره المشقة والألم؟",
      },
      {
        ar: "القعود عن القتال قد يعقبه استيلاء العدو على البلاد والحكم. [ابن كثير: ١/٢٣٩]",
        fr: "Renoncer au combat peut être suivi de la prise du pays et du pouvoir par l'ennemi. [Ibn Kathīr : 1/239]",
        questionFr:
          "Question : la société peut se réjouir de l'abandon du combat, alors que c'est un mal pour elle : comment cela ?",
        questionAr: "السؤال: قد يفرح المجتمع بترك القتال، ويكون ذلك شراًً له؛ فكيف ذلك؟",
      },
    ],
    amal: [
      {
        ar: "تذكر شيئاً تعلقت به نفسك فصرفه الله عنك، أو كرهته فقُُدِّر عليك، واحمد الله؛ فقد يكون في ذلك خير لك، ﴿وَعَسَىٰٓ أَن تُحِبُّوا۟ شَيْـًٔا وَهُوَ شَرٌّ لَّكُمْ ۗ وَٱللَّهُ يَعْلَمُ وَأَنتُمْ لَا تَعْلَمُونَ﴾",
        fr: "Rappelle-toi une chose à laquelle ton âme s'était attachée et qu'Allah a écartée de toi, ou une chose que tu détestais et qui t'a été décrétée, et loue Allah : il se peut qu'il y ait eu là un bien pour toi.",
      },
      {
        ar: "اكتب ثلاث فوائد من هذه الآية القرآنية العظيمة، ﴿وَعَسَىٰٓ أَن تَكْرَهُوا۟ شَيْـًٔا وَهُوَ خَيْرٌ لَّكُمْ ۖ وَعَسَىٰٓ أَن تُحِبُّوا۟ شَيْـًٔا وَهُوَ شَرٌّ لَّكُمْ﴾",
        fr: "Écris trois enseignements tirés de cette immense āyah coranique.",
      },
    ],
    tawjihat: [
      {
        ar: "الجهاد في سبيل الله شريعة ماضية إلى يوم القيامة، ﴿كُتِبَ عَلَيْكُمُ ٱلْقِتَالُ وَهُوَ كُرْهٌ لَّكُمْ ۖ وَعَسَىٰٓ أَن تَكْرَهُوا۟ شَيْـًٔا وَهُوَ خَيْرٌ لَّكُمْ﴾",
        fr: "Le jihād dans le chemin d'Allah est une législation qui continue jusqu'au Jour de la Résurrection.",
      },
      {
        ar: "المسلم الصادق يسلم أمره لله؛ ولو خالف هواه، ﴿وَعَسَىٰٓ أَن تَكْرَهُوا۟ شَيْـًٔا وَهُوَ خَيْرٌ لَّكُمْ ۖ وَعَسَىٰٓ أَن تُحِبُّوا۟ شَيْـًٔا وَهُوَ شَرٌّ لَّكُمْ﴾",
        fr: "Le musulman sincère remet son affaire à Allah, même si cela contredit sa passion.",
      },
    ],
  },
  {
    key: "2:217",
    page: 34,
    ar: "يَسْـَٔلُونَكَ عَنِ ٱلشَّهْرِ ٱلْحَرَامِ قِتَالٍ فِيهِ ۖ قُلْ قِتَالٌ فِيهِ كَبِيرٌ ۖ وَصَدٌّ عَن سَبِيلِ ٱللَّهِ وَكُفْرٌۢ بِهِۦ وَٱلْمَسْجِدِ ٱلْحَرَامِ وَإِخْرَاجُ أَهْلِهِۦ مِنْهُ أَكْبَرُ عِندَ ٱللَّهِ ۚ وَٱلْفِتْنَةُ أَكْبَرُ مِنَ ٱلْقَتْلِ ۗ وَلَا يَزَالُونَ يُقَـٰتِلُونَكُمْ حَتَّىٰ يَرُدُّوكُمْ عَن دِينِكُمْ إِنِ ٱسْتَطَـٰعُوا۟ ۚ وَمَن يَرْتَدِدْ مِنكُمْ عَن دِينِهِۦ فَيَمُتْ وَهُوَ كَافِرٌ فَأُو۟لَـٰٓئِكَ حَبِطَتْ أَعْمَـٰلُهُمْ فِى ٱلدُّنْيَا وَٱلْـَٔاخِرَةِ ۖ وَأُو۟لَـٰٓئِكَ أَصْحَـٰبُ ٱلنَّارِ ۖ هُمْ فِيهَا خَـٰلِدُونَ",
    fr: "Ils t’interrogent sur le mois sacré et s’il est permis d’y combattre. Dis: “Y combattre est un péché grave, mais plus grave encore auprès d’Allah est de faire obstacle au sentier d’Allah, d’être impie envers Lui et la Mosquée Sacrée, et d’expulser de là ses habitants. L’association est plus grave que le meurtre.” Or, ils ne cesseront de vous combattre jusqu’à, s’ils peuvent, vous détourner de votre religion. Et ceux parmi vous qui adjureront leur religion et mourront infidèles, vaines seront pour eux leurs actions dans la vie immédiate et la vie future. Voilà les gens du Feu: ils y demeureront éternellement.",
    tadabbur: [
      {
        ar: "إن كان قتل النفوس فيه شر، فالفتنة الحاصلة بالكفر وظهور أهله أعظم من ذلك؛ فيدفع أعظم الفسادين بالتزام أدناهما. [ابن تيمية: ١/٥٠١]",
        fr: "Si tuer des âmes est un mal, la persécution (fitna) qui résulte de la mécréance et du triomphe de ses partisans est plus grave encore ; on repousse donc le plus grand des deux maux en acceptant le moindre. [Ibn Taymiyya : 1/501]",
        questionFr:
          "Question : que la société aille vers la mécréance ou qu'elle aille vers le jihād, lequel est le plus grand mal ?",
        questionAr: "السؤال: سير المجتمع إلى الكفر، أو سيره إلى الجهاد، أيهما أعظم مفسدة؟",
      },
    ],
    amal: [
      {
        ar: "كرر اليوم هذا الدعاء: «يا مقلب القلوب ثبت قلبي على دينك»، ﴿وَمَن يَرْتَدِدْ مِنكُمْ عَن دِينِهِۦ فَيَمُتْ وَهُوَ كَافِرٌ فَأُو۟لَٰٓئِكَ حَبِطَتْ أَعْمَٰلُهُمْ فِى ٱلدُّنْيَا وَٱلْءَاخِرَةِ ۖ وَأُو۟لَٰٓئِكَ أَصْحَٰبُ ٱلنَّارِ ۖ هُمْ فِيهَا خَٰلِدُونَ﴾",
        fr: "Répète aujourd'hui cette invocation : « Ô Toi qui retournes les cœurs, affermis mon cœur sur Ta religion. »",
      },
    ],
    tawjihat: [
      {
        ar: "السبب الأول للحرب على بلاد المسلمين هو الدين؛ مهما لبسوا الحرب بلباس آخر، ﴿وَلَا يَزَالُونَ يُقَٰتِلُونَكُمْ حَتَّىٰ يَرُدُّوكُمْ عَن دِينِكُمْ إِنِ ٱسْتَطَٰعُوا۟﴾",
        fr: "La première cause de la guerre contre les pays musulmans est la religion, quel que soit le vêtement dont on habille cette guerre.",
      },
    ],
  },
  {
    key: "2:221",
    page: 35,
    ar: "وَلَا تَنكِحُوا۟ ٱلْمُشْرِكَـٰتِ حَتَّىٰ يُؤْمِنَّ ۚ وَلَأَمَةٌ مُّؤْمِنَةٌ خَيْرٌ مِّن مُّشْرِكَةٍ وَلَوْ أَعْجَبَتْكُمْ ۗ وَلَا تُنكِحُوا۟ ٱلْمُشْرِكِينَ حَتَّىٰ يُؤْمِنُوا۟ ۚ وَلَعَبْدٌ مُّؤْمِنٌ خَيْرٌ مِّن مُّشْرِكٍ وَلَوْ أَعْجَبَكُمْ ۗ أُو۟لَـٰٓئِكَ يَدْعُونَ إِلَى ٱلنَّارِ ۖ وَٱللَّهُ يَدْعُوٓا۟ إِلَى ٱلْجَنَّةِ وَٱلْمَغْفِرَةِ بِإِذْنِهِۦ ۖ وَيُبَيِّنُ ءَايَـٰتِهِۦ لِلنَّاسِ لَعَلَّهُمْ يَتَذَكَّرُونَ",
    fr: "Et n’épousez pas les femmes polythéistes  tant qu’elles n’auront pas la foi, et certes, une esclave croyante vaut mieux qu’une polythéiste, même si elle vous enchante. Et ne donnez pas d’épouses aux polythéistes tant qu’ils n’auront pas la foi, et certes, un esclave croyant vaut mieux qu’un polythéiste même s’il vous enchante. Car ceux-là [les polythéistes] invitent au Feu; tandis qu’Allah invite, de par Sa Grâce, au Paradis et au pardon. Et Il expose aux gens Ses enseignements afin qu’ils se souviennent !",
    tadabbur: [
      {
        ar: "﴿أولئك يدعون إلى النار﴾ أي: في أقوالهم أو أفعالهم وأحوالهم؛ [فمخالِطهم] على خطر منهم، والخطر ليس من الأخطار الدنيوية، إنما هو من الشقاء الأبدي. ويستفاد من تعليل الآية: النهي عن مخالطة كل مشرك ومبتدع؛ لأنه إذا لم يجز التزوج مع أن فيه مصالح كثيرة فالخلطة المجردة من باب أولى، وخصوصاًً الخلطة التي فيها ارتفاع المشرك ونحوه على المسلم. [السعدي: ٩٩]",
        fr: "« Ceux-là appellent au Feu » : c'est-à-dire par leurs paroles, leurs actes ou leurs états ; celui qui se mêle à eux est donc en danger, et ce danger n'est pas un danger de ce monde, mais celui du malheur éternel. On tire de la justification donnée dans l'āyah l'interdiction de se mêler à tout associateur et à tout innovateur : si le mariage n'est pas permis malgré ses nombreux intérêts, la simple fréquentation l'est encore moins, surtout celle où l'associateur ou son semblable est placé au-dessus du musulman. [as-Saʿdī : 99]",
        questionFr:
          "Question : comment tires-tu de l'āyah la gravité, pour le musulman, de fréquenter les innovateurs et les associateurs ?",
        questionAr: "السؤال: كيف تستفيد من الآية خطورة مخالطة المسلم للمبتدعة والمشركين؟",
      },
      {
        ar: "المقصود من الآية أن المؤمن يجب أن يكون حذرا عما يضره في الآخرة وأن لا يحوم حول حمى ذلك ويتجنب عما فيه الاحتمال، مع أن النفس والشيطان يعاونان على ما يؤدي إلى النار. [الألوسي: ٢/١٢٠]",
        fr: "Le sens visé par l'āyah est que le croyant doit se garder de ce qui lui nuit dans l'au-delà, ne pas rôder autour de ses limites et éviter ce qui comporte un risque, d'autant que l'âme et le diable s'entraident pour mener à ce qui conduit au Feu. [al-Ālūsī : 2/120]",
        questionFr: "Question : quand le musulman est-il le plus exposé à la perdition ?",
        questionAr: "السؤال: متى يكون المسلم أكثر عرضة للهلاك؟",
      },
    ],
    amal: [
      {
        ar: "يختبر الله سبحانه كل مجتمع بإيجاد دعاة إلى الخير، ودعاة إلى الشر, فحدد دعاة الخير في مجتمعك, واسعَ في مساعدتهم، والدعاء لهم،﴿ۗ أُو۟لَٰٓئِكَ يَدْعُونَ إِلَى ٱلنَّارِ ۖ وَٱللَّهُ يَدْعُوٓا۟ إِلَى ٱلْجَنَّةِ وَٱلْمَغْفِرَةِ بِإِذْنِهِ﴾",
        fr: "Allah, gloire à Lui, éprouve chaque société en y suscitant des appelants au bien et des appelants au mal : identifie les appelants au bien dans ta société, aide-les et invoque Allah en leur faveur.",
      },
    ],
    tawjihat: [
      {
        ar: "وصية الله سبحانه للمؤمن أن يبحث عن الزوجة المؤمنة، صاحبة الدين، ﴿وَلَا تَنكِحُوا۟ ٱلْمُشْرِكَٰتِ حَتَّىٰ يُؤْمِنَّ ۚ وَلَأَمَةٌ مُّؤْمِنَةٌ خَيْرٌ مِّن مُّشْرِكَةٍ وَلَوْ أَعْجَبَتْكُمْ﴾",
        fr: "Recommandation d'Allah, gloire à Lui, au croyant : chercher une épouse croyante, attachée à la religion.",
      },
    ],
  },
  {
    key: "2:222",
    page: 35,
    ar: "وَيَسْـَٔلُونَكَ عَنِ ٱلْمَحِيضِ ۖ قُلْ هُوَ أَذًى فَٱعْتَزِلُوا۟ ٱلنِّسَآءَ فِى ٱلْمَحِيضِ ۖ وَلَا تَقْرَبُوهُنَّ حَتَّىٰ يَطْهُرْنَ ۖ فَإِذَا تَطَهَّرْنَ فَأْتُوهُنَّ مِنْ حَيْثُ أَمَرَكُمُ ٱللَّهُ ۚ إِنَّ ٱللَّهَ يُحِبُّ ٱلتَّوَّٰبِينَ وَيُحِبُّ ٱلْمُتَطَهِّرِينَ",
    fr: 'Et ils t’interrogent sur la menstruation des femmes. - Dis : "C’est un mal. Eloignez-vous donc des femmes pendant les menstrues, et ne les approchez que quand elles sont pures. Quand elles se sont purifiées, alors cohabitez avec elles suivant les prescriptions d’Allah car Allah aime ceux qui se repentent, et Il aime ceux qui se purifient."',
    tadabbur: [
      {
        ar: "تأنيساًً لقلوب المتحرجين من معاودة الذنب بعد توبة منه, أي: ومن معاودة التوبة بعد الوقوع في ذنب ثان؛ لما يخشى العاصي من أن يكتب عليه كذبة كلما أحدث توبة وزل بعدها فيعد مستهزئاًً، فيسقط من عين الله ثم لا يبالي به، فيوقفه ذلك عن التوبة. [البقاعي: ١/٤٢٢]",
        fr: "Pour apaiser les cœurs de ceux qui se sentent gênés de retomber dans le péché après s'en être repentis, c'est-à-dire de renouveler le repentir après être tombés dans un second péché ; car le pécheur craint qu'on ne lui inscrive un mensonge chaque fois qu'il se repent puis rechute, et qu'il soit compté comme un moqueur, tombe ainsi aux yeux d'Allah qui ne se soucierait plus de lui ; cela l'arrêterait de se repentir. [al-Biqāʿī : 1/422]",
        questionFr:
          "Question : pourquoi a-t-Il employé la forme « at-tawwābīn » (ceux qui se repentent sans cesse), qui exprime la continuité ?",
        questionAr: "السؤال: لماذا عبر بصيغة التوابين التي تفيد الاستمرار ؟",
      },
    ],
    amal: [
      {
        ar: "جدد وضوءك اليوم لكل صلاة؛ ولو كنت على وضوء، ﴿ۚ إِنَّ ٱللَّهَ يُحِبُّ ٱلتَّوَّٰبِينَ وَيُحِبُّ ٱلْمُتَطَهِّرِينَ﴾",
        fr: "Renouvelle aujourd'hui tes ablutions pour chaque prière, même si tu es déjà en état d'ablution.",
      },
    ],
    tawjihat: [
      {
        ar: "الإسلام عنوان النظافة والطهر، وقد بين أدق تفاصيل الطهارة في كتابه الكريم، ﴿وَيَسْـَٔلُونَكَ عَنِ ٱلْمَحِيضِ ۖ قُلْ هُوَ أَذًى فَٱعْتَزِلُوا۟ ٱلنِّسَآءَ فِى ٱلْمَحِيضِ ۖ وَلَا تَقْرَبُوهُنَّ حَتَّىٰ يَطْهُرْنَ﴾",
        fr: "L'islam est synonyme de propreté et de pureté ; il a exposé dans son noble Livre les détails les plus fins de la purification.",
      },
    ],
  },
  {
    key: "2:228",
    page: 36,
    ar: "وَٱلْمُطَلَّقَـٰتُ يَتَرَبَّصْنَ بِأَنفُسِهِنَّ ثَلَـٰثَةَ قُرُوٓءٍ ۚ وَلَا يَحِلُّ لَهُنَّ أَن يَكْتُمْنَ مَا خَلَقَ ٱللَّهُ فِىٓ أَرْحَامِهِنَّ إِن كُنَّ يُؤْمِنَّ بِٱللَّهِ وَٱلْيَوْمِ ٱلْـَٔاخِرِ ۚ وَبُعُولَتُهُنَّ أَحَقُّ بِرَدِّهِنَّ فِى ذَٰلِكَ إِنْ أَرَادُوٓا۟ إِصْلَـٰحًا ۚ وَلَهُنَّ مِثْلُ ٱلَّذِى عَلَيْهِنَّ بِٱلْمَعْرُوفِ ۚ وَلِلرِّجَالِ عَلَيْهِنَّ دَرَجَةٌ ۗ وَٱللَّهُ عَزِيزٌ حَكِيمٌ",
    fr: "Et les femmes divorcées doivent observer un délai d’attente de trois menstrues; et il ne leur est pas permis de taire ce qu’Allah a créé dans leurs ventres, si elles croient en Allah et au Jour Dernier. Et leurs époux seront plus en droit de les reprendre pendant cette période, s’ils veulent la réconciliation. Quant à elles, elles ont des droits équivalents à leurs obligations, conformément à la bienséance. Mais les hommes ont cependant une prédominance sur elles. Et Allah est Puissant et Sage.",
    tadabbur: [
      {
        ar: "قال ابن عباس رضي الله عنهما: إني أحب أن أتزين لامرأتي كما تحب امرأتي أن تتزين لي؛ لأن الله تعالى يقول: ﴿ولهن مثل الذي عليهن بالمعروف﴾ [البغوي: ١/٢٢٥]",
        fr: "Ibn ʿAbbās (qu'Allah les agrée) a dit : « J'aime me parer pour ma femme comme ma femme aime se parer pour moi, car Allah le Très-Haut dit : « Elles ont des droits équivalents à leurs obligations, conformément à l'usage. » » [al-Baghawī : 1/225]",
        questionFr:
          "Question : la Loi n'a pas seulement voulu écarter les causes du divorce ; elle a voulu le bonheur entre les époux : explique-le.",
        questionAr:
          "السؤال: لم يُرِد الشرع دفع أسباب الطلاق فقط؛ بل أراد وجود السعادة بين الزوجين, وضح ذلك.",
      },
      {
        ar: "ما يوجبه العقد لكل واحد من الزوجين على الآخر ... ليس بمقدر؛ بل المرجع في ذلك إلى العرف؛ كما دل عليه الكتاب في مثل قوله تعالى: ﴿ولهن مثل الذي عليهن بالمعروف﴾. [ابن تيمية: ١/٥٢٣]",
        fr: "Ce que le contrat impose à chacun des deux époux envers l'autre… n'est pas fixé par une mesure ; on s'en remet pour cela à l'usage, comme l'indique le Livre dans des paroles du Très-Haut telles que : « Elles ont des droits équivalents à leurs obligations, conformément à l'usage. » [Ibn Taymiyya : 1/523]",
        questionFr: "Question : à quoi se réfère-t-on pour la mesure des droits conjugaux ?",
        questionAr: "السؤال: ما المعتبر في مقدار حقوق الزوجية؟",
      },
      {
        ar: "ولا يخفى على لبيب فضل الرجال على النساء؛ ولو لم يكن إلا أن المرأة خُلقت من الرجل؛ فهو أصلها، وله أن يمنعها من التصرف إلا بإذنه، فلا تصوم إلا بإذنه، ولا تحج إلا معه. [القرطبي: ٤/٥٣]",
        fr: "La supériorité des hommes sur les femmes n'échappe à aucune personne sensée, ne serait-ce que parce que la femme a été créée à partir de l'homme : il est son origine. Il peut l'empêcher d'agir sans sa permission : elle ne jeûne qu'avec sa permission et ne fait le pèlerinage qu'avec lui. [al-Qurṭubī : 4/53]",
        questionFr:
          "Question : les mécréants et les hypocrites proclament l'égalité de l'homme et de la femme : comment leur répondre ?",
        questionAr: "السؤال: ينادي الكفار و المنافقون بتساوي الرجل مع المرأة، فكيف ترد على ذلك؟",
      },
    ],
    amal: [
      {
        ar: "اشتر اليوم هدية، وقدمها لزوجتك، أو أعطها والدك ليقدمها لوالدتك باسمه، ﴿وَلَهُنَّ مِثْلُ ٱلَّذِى عَلَيْهِنَّ بِٱلْمَعْرُوفِ﴾",
        fr: "Achète aujourd'hui un cadeau et offre-le à ton épouse, ou donne-le à ton père pour qu'il l'offre à ta mère en son nom.",
      },
      {
        ar: "أرسل رسالة تحذر فيها من التحريف في حقوق المرأة، ثم اتخاذها ذريعة لإفسادها من قبل المنافقين ومن خُدِع بمنهجهم، ﴿ۚ وَلَهُنَّ مِثْلُ ٱلَّذِى عَلَيْهِنَّ بِٱلْمَعْرُوفِ ۚ وَلِلرِّجَالِ عَلَيْهِنَّ دَرَجَةٌ﴾",
        fr: "Envoie un message mettant en garde contre la déformation des droits de la femme, utilisée ensuite comme prétexte pour la corrompre par les hypocrites et ceux qui ont été trompés par leur méthode.",
      },
    ],
    tawjihat: [
      {
        ar: "من حكم العدة أن الزوجين يختبران فيها عواطفهما ومصالحهما قبل الفرقة؛ ﴿وَٱلْمُطَلَّقَٰتُ يَتَرَبَّصْنَ بِأَنفُسِهِنَّ ثَلَٰثَةَ قُرُوٓءٍ﴾",
        fr: "Parmi les sagesses du délai de viduité (ʿidda) : les deux époux y éprouvent leurs sentiments et leurs intérêts avant la séparation.",
      },
      {
        ar: "لكل من الزوجين حقـــــوق وواجبات لا تسعــــد الأسرة إلا بتحقيقها جميعا، ﴿وَلَهُنَّ مِثْلُ ٱلَّذِى عَلَيْهِنَّ بِٱلْمَعْرُوفِ﴾",
        fr: "Chacun des époux a des droits et des devoirs ; la famille n'est heureuse que lorsqu'ils sont tous accomplis.",
      },
      {
        ar: "للرجل منزلة زائدة على المرأة؛ فمن زعم أنهما متساويان فقد أخطأ وخالف كلام خالقهما الأعلم بحالهما، ﴿وَلِلرِّجَالِ عَلَيْهِنَّ دَرَجَةٌ﴾",
        fr: "L'homme a un degré de plus que la femme ; celui qui prétend qu'ils sont égaux s'est trompé et a contredit la parole de leur Créateur, qui connaît le mieux leur état.",
      },
    ],
  },
  {
    key: "2:231",
    page: 37,
    ar: "وَإِذَا طَلَّقْتُمُ ٱلنِّسَآءَ فَبَلَغْنَ أَجَلَهُنَّ فَأَمْسِكُوهُنَّ بِمَعْرُوفٍ أَوْ سَرِّحُوهُنَّ بِمَعْرُوفٍ ۚ وَلَا تُمْسِكُوهُنَّ ضِرَارًا لِّتَعْتَدُوا۟ ۚ وَمَن يَفْعَلْ ذَٰلِكَ فَقَدْ ظَلَمَ نَفْسَهُۥ ۚ وَلَا تَتَّخِذُوٓا۟ ءَايَـٰتِ ٱللَّهِ هُزُوًا ۚ وَٱذْكُرُوا۟ نِعْمَتَ ٱللَّهِ عَلَيْكُمْ وَمَآ أَنزَلَ عَلَيْكُم مِّنَ ٱلْكِتَـٰبِ وَٱلْحِكْمَةِ يَعِظُكُم بِهِۦ ۚ وَٱتَّقُوا۟ ٱللَّهَ وَٱعْلَمُوٓا۟ أَنَّ ٱللَّهَ بِكُلِّ شَىْءٍ عَلِيمٌ",
    fr: "Et quand vous divorcez d’avec vos épouses, et que leur délai expire, alors, reprenez-les conformément à la bienséance, ou libérez-les conformément à la bienséance. Mais ne les retenez pas pour leur faire du tort: vous transgresseriez alors et quiconque agit ainsi se fait du tort à lui-même. Ne prenez pas en moquerie les versets d’Allah. Et rappelez-vous le bienfait d’Allah envers vous, ainsi que le Livre et la Sagesse qu’Il vous a fait descendre, par lesquels Il vous exhorte. Et craignez Allah, et sachez qu’Allah est Omniscient.",
    tadabbur: [
      {
        ar: "بأن تعرضوا عنها، وتتهاونوا في المحافظة عليها؛ فجدُّوا في الأخذ بها، والعمل بما فيها، وارعوها حق رعايتها. [الألوسي: ٢/١٤٣]",
        fr: "En vous en détournant et en négligeant de les observer ; appliquez-vous donc à les prendre, à mettre en pratique ce qu'elles contiennent, et veillez sur elles comme il se doit. [al-Ālūsī : 2/143]",
        questionFr:
          "Question : jouer avec les règles du mariage mène à jouer avec les règles du divorce et à se moquer des règles de la Loi : explique-le.",
        questionAr:
          "السؤال: التلاعب بأحكام الزواج يؤدي إلى التلاعب بأحكام الطلاق والاستهزاء بأحكام الشرع، وضح ذلك؟",
      },
      {
        ar: "الاستهزاء بدين الله من الكبائر، والاستهزاء هو السخرية؛ وهو حمل الأقوال والأفعال على الهزل واللعب. [ابن تيمية: ١/٥٤٣]",
        fr: "Se moquer de la religion d'Allah fait partie des grands péchés. La moquerie, c'est la raillerie : prendre les paroles et les actes comme une plaisanterie et un jeu. [Ibn Taymiyya : 1/543]",
        questionFr:
          "Question : quel est le jugement de la moquerie envers la religion d'Allah le Très-Haut ?",
        questionAr: "السؤال: ما حكم الاستهزاء بدين الله تعالى؟",
      },
    ],
    amal: [
      {
        ar: "أرسل رسالة تبين فيها أن من تلاعب بأحكام الزواج تلاعب بأحكام الطلاق، وهذا من الاستهزاء بحدود الله، ﴿ۚ وَلَا تَتَّخِذُوٓا۟ ءَايَٰتِ ٱللَّهِ هُزُوًا﴾",
        fr: "Envoie un message montrant que celui qui joue avec les règles du mariage joue avec les règles du divorce, et que cela fait partie de la moquerie envers les limites d'Allah.",
      },
      {
        ar: "إذا أصبحت فقل: ﴿اللهم ما أصبح بي من نعمة أو بأحد من خلقك فمنك وحدك لا شريك لك، فلك الحمد، ولك الشكر﴾، وإذا أمسيت فقل: ﴿اللهم ما أمسى...﴾، ﴿وَٱذْكُرُوا۟ نِعْمَتَ ٱللَّهِ عَلَيْكُمْ﴾",
        fr: "Le matin, dis : « Ô Allah, tout bienfait dont je bénéficie ce matin, moi ou l'une de Tes créatures, vient de Toi seul, sans associé ; à Toi la louange et à Toi la reconnaissance. » Et le soir, dis : « Ô Allah, tout bienfait dont je bénéficie ce soir… »",
      },
    ],
    tawjihat: [
      {
        ar: "الغضب والخلاف لا يجيزان الاستهزاء بالأحكام الشرعية،﴿ۚ وَلَا تَتَّخِذُوٓا۟ ءَايَٰتِ ٱللَّهِ هُزُوًا﴾",
        fr: "La colère et le désaccord ne permettent pas de se moquer des règles de la Loi.",
      },
    ],
  },
  {
    key: "2:237",
    page: 38,
    ar: "وَإِن طَلَّقْتُمُوهُنَّ مِن قَبْلِ أَن تَمَسُّوهُنَّ وَقَدْ فَرَضْتُمْ لَهُنَّ فَرِيضَةً فَنِصْفُ مَا فَرَضْتُمْ إِلَّآ أَن يَعْفُونَ أَوْ يَعْفُوَا۟ ٱلَّذِى بِيَدِهِۦ عُقْدَةُ ٱلنِّكَاحِ ۚ وَأَن تَعْفُوٓا۟ أَقْرَبُ لِلتَّقْوَىٰ ۚ وَلَا تَنسَوُا۟ ٱلْفَضْلَ بَيْنَكُمْ ۚ إِنَّ ٱللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ",
    fr: "Et si vous divorcez d’avec elles sans les avoir touchées, mais après fixation de leur dot (Al Mahr), versez-leur alors la moitié de ce que vous avez fixé, à moins qu’elles ne s’en désistent, ou que ne se désiste celui entre les mains de qui est la conclusion du mariage. Le désistement est plus proche de la piété. Et n’oubliez pas votre faveur mutuelle. Car Allah voit parfaitement ce que vous faites.",
    tadabbur: [
      {
        ar: "معاملة الناس فيما بينهم على درجتين: إما عدل وإنصاف واجب؛ وهو: أخذ الواجب، وإعطاء الواجب، وإما فضل وإحسان؛ وهو: إعطاء ما ليس بواجب، والتسامح في الحقوق، والغض مما في النفس؛ فلا ينبغي للإنسان أن ينسى هذه الدرجة، ولو في بعض الأوقات. [السعدي: ١٠٥]",
        fr: "Les relations entre les gens sont de deux degrés : soit la justice et l'équité obligatoires, c'est-à-dire prendre ce qui est dû et donner ce qui est dû ; soit la générosité et la bienfaisance, c'est-à-dire donner ce qui n'est pas obligatoire, être indulgent sur ses droits et passer sur ce qu'on a sur le cœur. L'homme ne doit pas oublier ce degré, ne serait-ce qu'à certains moments. [as-Saʿdī : 105]",
        questionFr:
          "Question : il nous a été interdit d'oublier la générosité (al-faḍl) entre nous : qu'entend-on par là ?",
        questionAr: "السؤال: نهينا عن نسيان الفضل بيننا، فما المقصود به؟",
      },
      {
        ar: "والفضل بمعنى الإحسان؛ أي: لا تنسوا الإحسان الكائن بينكم من قبل، وليكن منكم على ذكر؛ حتى يرغب كل في العفو مقابلة لإحسان صاحبه عليه. [الألوسي: ٣/١٥٥]",
        fr: "Al-faḍl a le sens de bienfaisance : n'oubliez pas la bienfaisance qui existait entre vous auparavant, et gardez-la en mémoire, afin que chacun désire pardonner en retour de la bienfaisance de l'autre envers lui. [al-Ālūsī : 3/155]",
        questionFr:
          "Question : pourquoi a-t-il été demandé aux deux époux de se rappeler la générosité qui existait entre eux ?",
        questionAr: "السؤال: لماذا طلب من الزوجين تذكر الفضل بينهما؟",
      },
      {
        ar: "من حق الزوج الذي له فضل الرجولة أن يكون هو العافـي، وأن لا يؤاخذ النساء بالعفو, ولذلك لم يأت في الخطاب أمر لهن ولا تحريض, فمن أقبح ما يكون حمل الرجل على المرأة في استرجاع ما آتاها ... فينبغي أن لا تنسوا ذلك الفضل. [البقاعي: ١/٤٤٨]",
        fr: "Il revient au mari, qui a le mérite de la virilité, d'être celui qui pardonne, et de ne pas exiger des femmes le pardon ; c'est pourquoi le discours ne contient pour elles ni ordre ni incitation. Rien n'est plus laid que l'homme qui s'acharne sur la femme pour reprendre ce qu'il lui a donné… Il ne faut donc pas oublier cette générosité. [al-Biqāʿī : 1/448]",
        questionFr:
          "Question : qu'indique la parole du Très-Haut : « Et n'oubliez pas la générosité entre vous » ?",
        questionAr: "السؤال: ما دلالة قوله تعالى: ﴿ولا تنسوا الفضل بينكم﴾؟",
      },
    ],
    amal: [
      {
        ar: "تذكر أحداًً أخطأ عليك، واعف عنه محتسباًً على ربك أن يعوضك التقوى في قلبك، ﴿ۚ وَأَن تَعْفُوٓا۟ أَقْرَبُ لِلتَّقْوَىٰ﴾",
        fr: "Rappelle-toi quelqu'un qui t'a fait du tort, et pardonne-lui en espérant de ton Seigneur qu'Il t'en dédommage par la piété dans ton cœur.",
      },
    ],
    tawjihat: [
      {
        ar: "اجعل معاملتك للناس قائمة على الفضل والإحسان إليهم، ﴿ۚ وَأَن تَعْفُوٓا۟ أَقْرَبُ لِلتَّقْوَىٰ ۚ وَلَا تَنسَوُا۟ ٱلْفَضْلَ بَيْنَكُمْ﴾",
        fr: "Fonde tes relations avec les gens sur la générosité et la bienfaisance envers eux.",
      },
      {
        ar: "وصى الإسلام بحفظ الجميل والفضل؛ فذلك أدعى للعفو عن الناس، ﴿وَلَا تَنسَوُا۟ ٱلْفَضْلَ بَيْنَكُمْ ۚ إِنَّ ٱللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ﴾",
        fr: "L'islam a recommandé de garder le souvenir du bien et de la générosité : cela incite davantage à pardonner aux gens.",
      },
    ],
  },
  {
    key: "2:238",
    page: 39,
    ar: "حَـٰفِظُوا۟ عَلَى ٱلصَّلَوَٰتِ وَٱلصَّلَوٰةِ ٱلْوُسْطَىٰ وَقُومُوا۟ لِلَّهِ قَـٰنِتِينَ",
    fr: "Soyez assidus aux prières (Aṣ-Ṣalawāt) et surtout la prière médiane (As-Salât Al Wustâ); et tenez-vous debout devant Allah, avec humilité.",
    tadabbur: [
      {
        ar: "إن الله سبحانه وتعالى يعطي الدنيا على نية الآخرة، وأبى أن يعطي الآخرة على نية الدنيا؛ خلل حال المرء في دنياه ومعاده إنما هو عن خلل حال دينه، وملاك دينه وأساسه إيمانه وصلاته؛ فمن حافظ على الصلوات أصلح الله حال دنياه وأخراه. [البقاعي: ١/٤٥٠]",
        fr: "Allah, gloire à Lui, le Très-Haut, donne ce monde sur l'intention de l'au-delà, et refuse de donner l'au-delà sur l'intention de ce monde. Le désordre de l'état de l'homme dans sa vie d'ici-bas et dans son retour (vers Allah) ne vient que du désordre de l'état de sa religion ; et le pilier et le fondement de sa religion sont sa foi et sa prière. Celui qui préserve les prières, Allah améliore l'état de sa vie d'ici-bas et de son au-delà. [al-Biqāʿī : 1/450]",
        questionFr:
          "Question : la mention de l'āyah sur la prière au milieu des āyāt du divorce suggère un lien entre la bonne santé de la famille et la prière : quel est ce lien ?",
        questionAr:
          "السؤال: ذكر آية الصلاة بين آيات الطلاق يوحي بعلاقة بين صلاح الأسرة والصلاة، فما هذه العلاقة؟",
      },
      {
        ar: "قال بعضهم: هي إحدى الصلوات الخمس لا بعينها؛ أبهمها الله تعالى تحريضا للعباد على المحافظة على أداء جميعها؛ كما أخفى ليلة القدر في شهر رمضان، وساعة إجابة الدعوة في يوم الجمعة، وأخفى اسمه الأعظم في الأسماء؛ ليحافظوا على جميعها. [البغوي: ١/٢٥٢]",
        fr: "Certains ont dit : c'est l'une des cinq prières, sans qu'elle soit précisée ; Allah le Très-Haut l'a laissée imprécise pour inciter les serviteurs à préserver l'accomplissement de toutes, de même qu'Il a caché la Nuit du Destin dans le mois de Ramaḍān, l'heure de l'exaucement de l'invocation le vendredi, et Son Nom le plus grand parmi les noms, afin qu'ils les préservent tous. [al-Baghawī : 1/252]",
        questionFr:
          "Question : parfois, un mérite est attaché à une adoration sans que celle-ci soit précisée : quelle est la sagesse de cela ?",
        questionAr: "السؤال: أحياناً يرد فضل لعبادة ولا تحدد العبادة بعينها، فما الحكمة من ذلك؟",
      },
    ],
    amal: [
      {
        ar: "اذهب إلى صلاة العصر مبكراً، ﴿حَٰفِظُوا۟ عَلَى ٱلصَّلَوَٰتِ وَٱلصَّلَوٰةِ ٱلْوُسْطَىٰ وَقُومُوا۟ لِلَّهِ قَٰنِتِينَ﴾",
        fr: "Va tôt à la prière de ʿaṣr.",
      },
    ],
    tawjihat: [
      {
        ar: "في ذكر الصلاة ضمن آيات الطلاق دليل على أن محافظة الأسرة على الصلاة من أهم أسباب استقرارها و سعادتها، ﴿حَٰفِظُوا۟ عَلَى ٱلصَّلَوَٰتِ وَٱلصَّلَوٰةِ ٱلْوُسْطَىٰ وَقُومُوا۟ لِلَّهِ قَٰنِتِينَ﴾",
        fr: "La mention de la prière au milieu des āyāt du divorce indique que l'attachement de la famille à la prière est l'une des plus importantes causes de sa stabilité et de son bonheur.",
      },
      {
        ar: "حافظ على جميع الصلوات في وقتها؛ وخصوصا صلاة العصر، ﴿حَٰفِظُوا۟ عَلَى ٱلصَّلَوَٰتِ وَٱلصَّلَوٰةِ ٱلْوُسْطَىٰ وَقُومُوا۟ لِلَّهِ قَٰنِتِينَ﴾",
        fr: "Préserve toutes les prières à leur heure, surtout la prière de ʿaṣr.",
      },
    ],
  },
  {
    key: "2:246",
    page: 40,
    ar: "أَلَمْ تَرَ إِلَى ٱلْمَلَإِ مِنۢ بَنِىٓ إِسْرَٰٓءِيلَ مِنۢ بَعْدِ مُوسَىٰٓ إِذْ قَالُوا۟ لِنَبِىٍّ لَّهُمُ ٱبْعَثْ لَنَا مَلِكًا نُّقَـٰتِلْ فِى سَبِيلِ ٱللَّهِ ۖ قَالَ هَلْ عَسَيْتُمْ إِن كُتِبَ عَلَيْكُمُ ٱلْقِتَالُ أَلَّا تُقَـٰتِلُوا۟ ۖ قَالُوا۟ وَمَا لَنَآ أَلَّا نُقَـٰتِلَ فِى سَبِيلِ ٱللَّهِ وَقَدْ أُخْرِجْنَا مِن دِيَـٰرِنَا وَأَبْنَآئِنَا ۖ فَلَمَّا كُتِبَ عَلَيْهِمُ ٱلْقِتَالُ تَوَلَّوْا۟ إِلَّا قَلِيلًا مِّنْهُمْ ۗ وَٱللَّهُ عَلِيمٌۢ بِٱلظَّـٰلِمِينَ",
    fr: 'N’as-tu pas su l’histoire des notables, parmi les enfants d’Israël, lorsqu’après Moïse ils dirent à un prophète à eux : "Désigne-nous un roi, pour que nous combattions dans le sentier d’Allah". Il dit: "Et si vous ne combattez pas, quand le combat vous sera prescrit ?" Ils dirent : "Et qu’aurions-nous à ne pas combattre dans le sentier d’Allah, alors qu’on nous a expulsés de nos maisons et qu’on a capturé nos enfants ?" Et quand le combat leur fut prescrit, ils tournèrent le dos, sauf un petit nombre d’entre eux. Et Allah connaît bien les injustes.',
    tadabbur: [
      {
        ar: "وموضع العبرة هو التحذير من الوقوع في مثل حالهم بعد الشروع في القتال، أو بعد كتبه عليهم. [ابن عاشور: ٢/٤٨٤]",
        fr: "La leçon à en tirer est la mise en garde contre le fait de tomber dans un état semblable au leur, après avoir commencé le combat ou après qu'il leur a été prescrit. [Ibn ʿĀshūr : 2/484]",
        questionFr: "Question : quelle est la leçon à tirer de cette āyah ?",
        questionAr: "السؤال: ما موضع العبرة من هذه الآية؟",
      },
      {
        ar: "فيه إشعار لهذه الأمة بأن لا تطلب الحرب ابتداء، وإنما تدافع عن منعها من إقامة دينها؛ كما قال سبحانه وتعالى: ﴿أُذِن للذين يقاتَلون بأنهم ظلموا﴾ [الحج: ٣٩]، فحق المؤمن أن يأبى الحرب ولا يطلبه؛ فإنه إن طلبه فأوتيه عجز كما عجز هؤلاء حين تولوا إلا قليلاً. [البقاعي: ١/٤٧٠]",
        fr: "Il y a là une indication pour cette communauté : qu'elle ne recherche pas la guerre d'emblée, mais qu'elle se défende lorsqu'on l'empêche d'établir sa religion, comme l'a dit le Glorieux, le Très-Haut : « Autorisation est donnée à ceux qui sont attaqués de se défendre, parce qu'ils ont été lésés » [al-Ḥajj : 39]. Il convient donc au croyant de refuser la guerre et de ne pas la rechercher ; car s'il la recherche et l'obtient, il faiblira comme ont faibli ceux-là lorsqu'ils se sont détournés, sauf un petit nombre. [al-Biqāʿī : 1/470]",
        questionFr:
          "Question : le principe est de commencer par l'appel (daʿwa) ; quand donc le jihād est-il légiféré ?",
        questionAr: "السؤال: الأصل أن نبدأ بالدعوة، فمتى إذاً يشرع الجهاد؟",
      },
      {
        ar: "فأنبأ سبحانه وتعالى أنهم أسندوا ذلك إلى غضب الأنفس على الإخراج، وإنما يقاتل في سبيل الله من قاتل لتكون كلمة الله هي العليا. [البقاعي: ١/٤٧٢]",
        fr: "Le Glorieux, le Très-Haut, a annoncé qu'ils attribuaient cela à la colère de leurs âmes contre leur expulsion ; or seul combat dans le chemin d'Allah celui qui combat pour que la parole d'Allah soit la plus haute. [al-Biqāʿī : 1/472]",
        questionFr:
          "Question : parmi les causes de l'abandon par Allah, gloire à Lui, de celui qui combat, il y a une intention qui n'est pas pour Lui : explique-le.",
        questionAr:
          "السؤال: من أسباب خذلان الله سبحانه للمقاتل أن تكون نيته ليست لله سبحانه, وضح ذلك.",
      },
      {
        ar: "لما فرض عليهم القتال، ورأوا الحقيقة، ورجعت أفكارهم إلى مباشرة الحرب: ﴿تولوا﴾ أي: اضطربت نياتهم، وفترت عزائمهم. وهذا شأن الأمم المتنعمة، المائلة إلى الدعة؛ تتمنى الحرب أوقات الأنفة، فإذا حضرت الحرب كَعّت وانقادت لطبعها. [ابن عطية: ١/٣٣١]",
        fr: "Quand le combat leur a été prescrit, qu'ils ont vu la réalité et que leurs pensées sont revenues à l'engagement effectif dans la guerre, « ils se détournèrent » : leurs intentions se troublèrent et leurs résolutions faiblirent. C'est le propre des peuples habitués au confort et enclins à la tranquillité : ils souhaitent la guerre aux moments de fierté, et quand la guerre arrive, ils reculent et cèdent à leur nature. [Ibn ʿAṭiyya : 1/331]",
        questionFr: "Question : quel est le danger d'élever une société dans le confort ?",
        questionAr: "السؤال: ما خطورة تربية المجتمع على التنعم؟",
      },
    ],
    amal: [
      {
        ar: "لا تتمنَّ لقاء العدو، وإن لقيته فاصبر واثبت، ﴿ۖ قَالُوا۟ وَمَا لَنَآ أَلَّا نُقَٰتِلَ فِى سَبِيلِ ٱللَّهِ وَقَدْ أُخْرِجْنَا مِن دِيَٰرِنَا وَأَبْنَآئِنَا ۖ فَلَمَّا كُتِبَ عَلَيْهِمُ ٱلْقِتَالُ تَوَلَّوْا۟ إِلَّا قَلِيلًا مِّنْهُمْ﴾",
        fr: "Ne souhaite pas rencontrer l'ennemi ; et si tu le rencontres, sois patient et tiens bon.",
      },
    ],
    tawjihat: [
      {
        ar: "الثبات عند الابتلاء من صفات المؤمنين، ﴿فَلَمَّا كُتِبَ عَلَيْهِمُ ٱلْقِتَالُ تَوَلَّوْا۟ إِلَّا قَلِيلًا مِّنْهُمْ ۗ وَٱللَّهُ عَلِيمٌۢ بِٱلظَّٰلِمِينَ﴾",
        fr: "La fermeté face à l'épreuve est une qualité des croyants.",
      },
    ],
  },
  {
    key: "2:247",
    page: 40,
    ar: "وَقَالَ لَهُمْ نَبِيُّهُمْ إِنَّ ٱللَّهَ قَدْ بَعَثَ لَكُمْ طَالُوتَ مَلِكًا ۚ قَالُوٓا۟ أَنَّىٰ يَكُونُ لَهُ ٱلْمُلْكُ عَلَيْنَا وَنَحْنُ أَحَقُّ بِٱلْمُلْكِ مِنْهُ وَلَمْ يُؤْتَ سَعَةً مِّنَ ٱلْمَالِ ۚ قَالَ إِنَّ ٱللَّهَ ٱصْطَفَىٰهُ عَلَيْكُمْ وَزَادَهُۥ بَسْطَةً فِى ٱلْعِلْمِ وَٱلْجِسْمِ ۖ وَٱللَّهُ يُؤْتِى مُلْكَهُۥ مَن يَشَآءُ ۚ وَٱللَّهُ وَٰسِعٌ عَلِيمٌ",
    fr: 'Et leur prophète leur dit : "Voici qu’Allah vous a envoyé Saül (Tâlût)  pour roi." Ils dirent : "Comment régnerait-il sur nous ? Nous avons plus de droit que lui à la royauté. On ne lui a même pas prodigué beaucoup de richesses !" Il dit : "Allah, vraiment l’a élu sur vous, et a accru sa part quant au savoir et à la condition physique." - Et Allah alloue Son pouvoir à qui Il veut. Allah a la grâce immense et Il est Omniscient.',
    tadabbur: [
      {
        ar: "أي: أتم علماًً وقامة منكم؛ ومن ههنا ينبغي أن يكون الملك ذا علم، وشكل حسن، وقوة شديدة في بدنه ونفسه. [ابن كثير: ١/٢٨٥]",
        fr: "C'est-à-dire plus complet que vous en science et en stature. On en déduit que le roi doit être doté de science, d'une belle apparence, et d'une grande force dans son corps et dans son âme. [Ibn Kathīr : 1/285]",
        questionFr:
          "Question : cette āyah contient certaines qualités que doit avoir le roi : lesquelles ?",
        questionAr: "السؤال: في هذه الآية بعض الصفات التي ينبغي أن يتصف بها الملك، فما هي؟",
      },
      {
        ar: "في تقديم البسطة في العلم على البسطة في الجسم إيماء إلى أن الفضائل النفسانية أعلى وأشرف من الفضائل الجسمانية، بل يكاد لا يكون بينهما نسبة. [الألوسي: ٢/١٦٧]",
        fr: "Le fait d'avoir placé l'ampleur dans la science avant l'ampleur dans le corps indique que les qualités de l'âme sont plus élevées et plus nobles que les qualités du corps ; il n'y a même presque pas de comparaison entre elles. [al-Ālūsī : 2/167]",
        questionFr:
          "Question : pourquoi a-t-Il placé l'ampleur dans la science avant l'ampleur dans le corps ?",
        questionAr: "السؤال: لماذا قدم البسطة في العلم على البسطة في الجسم؟",
      },
      {
        ar: "لا تستبعدوا تملكه عليكم لفقره وانحطاط نسبه عنكم؛ أما أولا: فلأن ملاك الأمر هو اصطفاء الله تعالى، وقد اصطفاه واختاره، وهو سبحانه أعلم بالمصالح لكم، وأما ثانيا: فلأن العمدة وفور العلم ليتمكن به من معرفة الأمور السياسية، وجسامة البدن ليكون أعظم خطرا في القلوب، وأقوى على كفاح الأعداء ومكابدة الحروب. [الألوسي: ٢/١٦٧]",
        fr: "Ne trouvez pas invraisemblable qu'il règne sur vous à cause de sa pauvreté et de sa lignée inférieure à la vôtre. Premièrement, parce que l'essentiel en cette affaire est le choix d'Allah le Très-Haut : Il l'a élu et choisi, et Lui, gloire à Lui, connaît le mieux ce qui est bon pour vous. Deuxièmement, parce que ce qui compte, c'est l'abondance de science, pour qu'il puisse connaître les affaires politiques, et la robustesse du corps, pour qu'il inspire davantage de respect dans les cœurs et soit plus fort pour lutter contre les ennemis et endurer les guerres. [al-Ālūsī : 2/167]",
        questionFr:
          "Question : quelle est la différence entre les critères divins et les critères humains dans le choix des hommes ?",
        questionAr: "السؤال: ما الفرق بين المقاييس الربانية والمقاييس البشرية في اصطفاء البشر؟",
      },
    ],
    amal: [
      {
        ar: "ألح على الله بالدعاء أن يجعلك ممن اصطفاه ربنا سبحانه في الدنيا والآخرة، ﴿ۚ قَالَ إِنَّ ٱللَّهَ ٱصْطَفَىٰهُ عَلَيْكُمْ﴾",
        fr: "Insiste auprès d'Allah dans l'invocation pour qu'Il fasse de toi l'un de ceux que notre Seigneur, gloire à Lui, a élus dans ce monde et dans l'au-delà.",
      },
      {
        ar: "أكثر اليوم من دعاء: «رب زدني علما»، ﴿وَزَادَهُۥ بَسْطَةً فِى ٱلْعِلْمِ وَٱلْجِسْمِ﴾",
        fr: "Multiplie aujourd'hui l'invocation : « Seigneur, accrois ma science. »",
      },
    ],
    tawjihat: [
      {
        ar: "قد يصطفي الله من عباده علماء، ودعاة، وعبادا، وفقراء، وتجارا وملوكا؛ فلا تكن حاسداً لأحد منهم، ﴿ۚ قَالُوٓا۟ أَنَّىٰ يَكُونُ لَهُ ٱلْمُلْكُ عَلَيْنَا وَنَحْنُ أَحَقُّ بِٱلْمُلْكِ مِنْهُ وَلَمْ يُؤْتَ سَعَةً مِّنَ ٱلْمَالِ﴾",
        fr: "Allah peut élire parmi Ses serviteurs des savants, des prédicateurs, des adorateurs, des pauvres, des commerçants et des rois : ne sois envieux d'aucun d'eux.",
      },
      {
        ar: "احذر التطلع إلى المناصب إرضاءً لنفسك فإنها فتنة وإن ابتليت بها فاستعن بالله عليها، واقترب من الله أكثر، ﴿ۚ قَالُوٓا۟ أَنَّىٰ يَكُونُ لَهُ ٱلْمُلْكُ عَلَيْنَا وَنَحْنُ أَحَقُّ بِٱلْمُلْكِ مِنْهُ وَلَمْ يُؤْتَ سَعَةً مِّنَ ٱلْمَالِ﴾",
        fr: "Garde-toi d'aspirer aux postes pour satisfaire ton âme, car c'est une épreuve ; et si tu y es éprouvé, demande l'aide d'Allah et rapproche-toi davantage de Lui.",
      },
    ],
  },
  {
    key: "2:249",
    page: 41,
    ar: "فَلَمَّا فَصَلَ طَالُوتُ بِٱلْجُنُودِ قَالَ إِنَّ ٱللَّهَ مُبْتَلِيكُم بِنَهَرٍ فَمَن شَرِبَ مِنْهُ فَلَيْسَ مِنِّى وَمَن لَّمْ يَطْعَمْهُ فَإِنَّهُۥ مِنِّىٓ إِلَّا مَنِ ٱغْتَرَفَ غُرْفَةًۢ بِيَدِهِۦ ۚ فَشَرِبُوا۟ مِنْهُ إِلَّا قَلِيلًا مِّنْهُمْ ۚ فَلَمَّا جَاوَزَهُۥ هُوَ وَٱلَّذِينَ ءَامَنُوا۟ مَعَهُۥ قَالُوا۟ لَا طَاقَةَ لَنَا ٱلْيَوْمَ بِجَالُوتَ وَجُنُودِهِۦ ۚ قَالَ ٱلَّذِينَ يَظُنُّونَ أَنَّهُم مُّلَـٰقُوا۟ ٱللَّهِ كَم مِّن فِئَةٍ قَلِيلَةٍ غَلَبَتْ فِئَةً كَثِيرَةًۢ بِإِذْنِ ٱللَّهِ ۗ وَٱللَّهُ مَعَ ٱلصَّـٰبِرِينَ",
    fr: "Puis, au moment de partir avec les troupes, Saül  (Ṭālūt) dit: “Voici: Allah va vous éprouver par une rivière: quiconque y boira ne sera plus des miens; et quiconque n’y goûtera pas sera des miens; - passe pour celui qui y puisera un coup dans le creux de sa main.” Ils en burent, sauf un petit nombre d’entre eux. Puis, lorsqu’ils l’eurent traversée, lui et ceux des croyants qui l’accompagnaient, ils dirent: “Nous voilà sans force aujourd’hui contre Goliath (Jālūt) et ses troupes! ” Ceux qui étaient convaincus qu’ils auront à rencontrer Allah dirent: “Combien de fois une troupe peu nombreuse a, par la grâce d’Allah, vaincu une troupe très nombreuse! Et Allah est avec les endurants.”",
    tadabbur: [
      {
        ar: "الآية تحريض على القتال واستشعار للصبر، واقتداء بمن صدق ربه، قلت : هكذا يجب علينا نحن أن نفعل، لكن الأعمال القبيحة والنيات الفاسدة منعت من ذلك حتى ينكسر العدد الكثير منا قدام اليسير من العدو؛ كما شاهدناه غير مرة؛ وذلك بما كسبت أيدينا؛ قال أبو الدرداء: إنما تقاتلون بأعمالكم. [القرطبي: ٤/٢٤٥]",
        fr: "L'āyah est une incitation au combat, un appel à se pénétrer de patience et à suivre l'exemple de ceux qui ont été sincères envers leur Seigneur. Je dis : c'est ainsi que nous devons agir ; mais les actes laids et les intentions corrompues nous en ont empêchés, au point que notre grand nombre est mis en déroute devant un petit nombre d'ennemis, comme nous l'avons vu plus d'une fois ; et cela à cause de ce que nos mains ont acquis. Abū d-Dardāʾ a dit : « Vous ne combattez qu'avec vos œuvres. » [al-Qurṭubī : 4/245]",
        questionFr:
          "Question : l'āyah expose l'une des causes de la victoire sur les ennemis : laquelle ?",
        questionAr: "السؤال: بينت الآية سببا من أسباب النصر على الأعداء فما هو ؟",
      },
      {
        ar: "فأعظم جالب لمعونة الله: صبر العبد لله. [السعدي: ١٠٨]",
        fr: "Ce qui attire le plus l'aide d'Allah, c'est la patience du serviteur pour Allah. [as-Saʿdī : 108]",
        questionFr:
          "Question : qu'est-ce qui attire le plus la compagnie (maʿiyya) d'Allah pour le serviteur ?",
        questionAr: "السؤال: ما أعظم جالب لمعية الله للعبد؟",
      },
    ],
    amal: [
      {
        ar: "اقرأ قصة طالوت من أحد كتب التفسير، ثم استخـرج منها ثـلاث فوائد، ﴿فَلَمَّا فَصَلَ طَالُوتُ بِٱلْجُنُودِ قَالَ إِنَّ ٱللَّهَ مُبْتَلِيكُم بِنَهَرٍ﴾",
        fr: "Lis le récit de Ṭālūt dans un livre de tafsīr, puis tires-en trois enseignements.",
      },
      {
        ar: "أكثر من الدعاء بالثبات، ثم درب نفسك اليوم بترك محبوب مباح؛ كأن تصوم يوما نافلة حتى لا تنهزم عند الابتلاء، ﴿فَشَرِبُوا۟ مِنْهُ إِلَّا قَلِيلًا مِّنْهُمْ﴾",
        fr: "Multiplie l'invocation de fermeté, puis exerce-toi aujourd'hui à renoncer à une chose aimée et permise — par exemple jeûner un jour surérogatoire —, afin de ne pas être vaincu au moment de l'épreuve.",
      },
    ],
    tawjihat: [
      {
        ar: "طول التفكير فـي الآخرة يورث الثبات واليقين بالله وبنصره، ﴿ۚ قَالَ ٱلَّذِينَ يَظُنُّونَ أَنَّهُم مُّلَٰقُوا۟ ٱللَّهِ كَم مِّن فِئَةٍ قَلِيلَةٍ غَلَبَتْ فِئَةً كَثِيرَةًۢ بِإِذْنِ ٱللَّهِ﴾",
        fr: "Réfléchir longuement à l'au-delà donne la fermeté, et la certitude en Allah et en Sa victoire.",
      },
    ],
  },
  {
    key: "2:250",
    page: 41,
    ar: "وَلَمَّا بَرَزُوا۟ لِجَالُوتَ وَجُنُودِهِۦ قَالُوا۟ رَبَّنَآ أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَٱنصُرْنَا عَلَى ٱلْقَوْمِ ٱلْكَـٰفِرِينَ",
    fr: 'Et quand ils affrontèrent Goliath et ses troupes, ils dirent : "Seigneur! Déverse sur nous l’endurance, affermis nos pas et donne-nous la victoire sur ce peuple infidèle !"',
    tadabbur: [
      {
        ar: "فيه حسن الترتيب؛ حيث طلبوا أولا: إفراغ الصبر على قلوبهم عند اللقاء، وثانيا: ثبات القدم والقوة على مقاومة العدو؛ حيث إن الصبر قد يحصل لمن لا مقاومة له، وثالثا: العمدة والمقصود من المحاربة؛ وهو النصرة على الخصم. [الألوسي: ٢/١٧٢]",
        fr: "Il y a là un bel ordre : ils ont demandé d'abord que la patience soit déversée sur leurs cœurs lors de la rencontre ; ensuite l'affermissement des pas et la force de résister à l'ennemi, car la patience peut exister chez celui qui n'a pas de force de résistance ; et enfin l'essentiel et le but du combat : la victoire sur l'adversaire. [al-Ālūsī : 2/172]",
        questionFr:
          "Question : la meilleure invocation est celle qui embrasse le plus les besoins du serviteur : explique-le à partir de l'āyah.",
        questionAr: "السؤال: أفضل الدعاء أشمله لحاجة العبد, وضح ذلك من الآية.",
      },
    ],
    amal: [
      {
        ar: "ادع بهذا الدعاء لنفسك، وانصح به أهل الابتلاء، ﴿قَالُوا۟ رَبَّنَآ أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَٱنصُرْنَا عَلَى ٱلْقَوْمِ ٱلْكَٰفِرِينَ﴾",
        fr: "Invoque par cette invocation pour toi-même, et conseille-la aux gens éprouvés : « Seigneur, déverse sur nous la patience, affermis nos pas et donne-nous la victoire sur le peuple mécréant. »",
      },
    ],
    tawjihat: [
      {
        ar: "الذي يفرغ الصبر، ويثبت الأقدام، وينصر على أهل الكفر هو الله سبحانه، ﴿قَالُوا۟ رَبَّنَآ أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَٱنصُرْنَا عَلَى ٱلْقَوْمِ ٱلْكَٰفِرِينَ﴾",
        fr: "Celui qui déverse la patience, affermit les pas et donne la victoire sur les gens de la mécréance, c'est Allah, gloire à Lui.",
      },
      {
        ar: "الدعاء عند الشدائد، وإظهار الافتقار والحاجة لله من أهم أسباب النصر، ﴿وَلَمَّا بَرَزُوا۟ لِجَالُوتَ وَجُنُودِهِۦ قَالُوا۟ رَبَّنَآ أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَٱنصُرْنَا عَلَى ٱلْقَوْمِ ٱلْكَٰفِرِينَ (٢٥٠) فَهَزَمُوهُم بِإِذْنِ ٱللَّهِ﴾",
        fr: "L'invocation dans les moments difficiles, et la manifestation de son besoin et de sa pauvreté devant Allah, sont parmi les plus importantes causes de la victoire.",
      },
    ],
  },
  {
    key: "2:254",
    page: 42,
    ar: "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ أَنفِقُوا۟ مِمَّا رَزَقْنَـٰكُم مِّن قَبْلِ أَن يَأْتِىَ يَوْمٌ لَّا بَيْعٌ فِيهِ وَلَا خُلَّةٌ وَلَا شَفَـٰعَةٌ ۗ وَٱلْكَـٰفِرُونَ هُمُ ٱلظَّـٰلِمُونَ",
    fr: "Ô les croyants ! Dépensez de ce que Nous vous avons attribué, avant que vienne le jour où il n’y aura ni rançon ni amitié ni intercession. Et ce sont les mécréants qui sont les injustes.",
    tadabbur: [
      {
        ar: "قال عطاء بن دينار: والحمد لله الذي قال: ﴿والكافرون هم الظالمون﴾ ولم يقل: «والظالمون هم الكافرون». [القرطبي: ٤/٢٦٢]",
        fr: "ʿAṭāʾ ibn Dīnār a dit : « Louange à Allah qui a dit : « Et les mécréants, ce sont eux les injustes », et n'a pas dit : « Et les injustes, ce sont eux les mécréants ». » [al-Qurṭubī : 4/262]",
        questionFr: "Question : explique comment ʿAṭāʾ ibn Dīnār a médité cette noble āyah.",
        questionAr: "السؤال: بين كيف تدبر عطاء بن دينار هذه الآية الكريمة.",
      },
    ],
    amal: [
      {
        ar: "لتكن لك هذا اليوم صدقة -ولو قليلة- تحاج لك عند الله في يوم ﴿لَّا بَيْعٌ فِيهِ وَلَا خُلَّةٌ وَلَا شَفَٰعَةٌ﴾",
        fr: "Fais aujourd'hui une aumône, même petite, qui plaidera pour toi auprès d'Allah en un jour « où il n'y aura ni commerce, ni amitié, ni intercession ».",
      },
    ],
    tawjihat: [
      {
        ar: "لا ينفع العبد يوم القيامة إلا عمله الصالح، ومن أعظمه الصدقة، ﴿يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ أَنفِقُوا۟ مِمَّا رَزَقْنَٰكُم مِّن قَبْلِ أَن يَأْتِىَ يَوْمٌ لَّا بَيْعٌ فِيهِ وَلَا خُلَّةٌ وَلَا شَفَٰعَةٌ﴾",
        fr: "Rien ne profitera au serviteur le Jour de la Résurrection sinon ses bonnes œuvres, et parmi les plus grandes, l'aumône.",
      },
    ],
  },
  {
    key: "2:255",
    page: 42,
    ar: "ٱللَّهُ لَآ إِلَـٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ ۚ لَا تَأْخُذُهُۥ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُۥ مَا فِى ٱلسَّمَـٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ۗ مَن ذَا ٱلَّذِى يَشْفَعُ عِندَهُۥٓ إِلَّا بِإِذْنِهِۦ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَىْءٍ مِّنْ عِلْمِهِۦٓ إِلَّا بِمَا شَآءَ ۚ وَسِعَ كُرْسِيُّهُ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضَ ۖ وَلَا يَـُٔودُهُۥ حِفْظُهُمَا ۚ وَهُوَ ٱلْعَلِىُّ ٱلْعَظِيمُ",
    fr: "Allah! Point de divinité à part Lui, le Vivant, Celui qui subsiste par Lui-même (Al Qayyum). Ni somnolence ni sommeil ne Le saisissent. A Lui appartient tout ce qui est dans les cieux et sur la terre. Qui peut intercéder auprès de Lui sans Sa permission? Il connaît leur passé et leur futur. Et, de Sa science, ils n’embrassent que ce qu’Il veut. Son Trône « Kursîy » déborde les cieux et la terre, dont la garde ne Lui coûte aucune peine. Et Il est le Très-Haut, le Très-Grand.",
    tadabbur: [
      {
        ar: "نفى الله تعالى عن نفسه النوم لأنه آفة، وهو منزه عن الآفات. [البغوي: ١/٢٦٩]",
        fr: "Allah le Très-Haut a nié de Lui-même le sommeil, car c'est une imperfection, et Il est exempt des imperfections. [al-Baghawī : 1/269]",
        questionFr:
          "Question : pourquoi Allah le Très-Haut a-t-Il nié de Lui-même même le moindre sommeil ?",
        questionAr: "السؤال: لم نفى الله تعالى عن نفسه أقل النوم؟",
      },
      {
        ar: "هذه الآية الكريمة أعظم آيات القرآن، وأفضلها وأجلها؛ وذلك لما اشتملت عليه من الأمور العظيمة والصفات الكريمة؛ فلهذا كثرت الأحاديث في الترغيب في قراءتها، وجعلها ورداًً للإنسان في أوقاته: صباحاً، ومساءً، وعند نومه، وأدبار الصلوات المكتوبات. [السعدي: ١١٠]",
        fr: "Cette noble āyah est la plus grande des āyāt du Coran, la meilleure et la plus majestueuse, en raison des choses immenses et des nobles attributs qu'elle contient. C'est pourquoi les hadiths sont nombreux à encourager sa lecture et à en faire une litanie (wird) pour l'homme à ses différents moments : le matin, le soir, au coucher et après les prières prescrites. [as-Saʿdī : 110]",
        questionFr:
          "Question : pourquoi la lecture d'Āyat al-Kursī est-elle légiférée à différents moments du jour et de la nuit ? Et pourquoi est-elle la plus grande āyah du Livre d'Allah ?",
        questionAr:
          "السؤال: لماذا شرعت قراءة آية الكرسي في أوقات مختلفة من الليل والنهار؟ ولماذا كانت أعظم آية في كتاب الله؟",
      },
      {
        ar: "وهذا من عظمته وجلاله وكبريائه عز وجل؛ أنه لا يتجاسر أحدٌ على أن يشفع لأحد عنده إلا بإذنه له في الشفاعة. [ابن كثير: ١/٢٩٢]",
        fr: "Cela fait partie de Sa grandeur, de Sa majesté et de Sa magnificence, à Lui la puissance et la majesté : nul n'ose intercéder pour quelqu'un auprès de Lui sans qu'Il lui ait permis d'intercéder. [Ibn Kathīr : 1/292]",
        questionFr:
          "Question : qu'indique la condition de Sa permission, gloire à Lui, le Très-Haut, pour qui veut intercéder ?",
        questionAr: "السؤال: على ماذا يدل اشتراط إذنه سبحانه وتعالى لمن أراد الشفاعة؟",
      },
    ],
    amal: [
      {
        ar: "اقرأ آية الكرسي بعد الصلوات المفروضة؛ فإنه لا يكون بينك وبين الجنة إلا أن تموت، ﴿ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ ۚ لَا تَأْخُذُهُۥ سِنَةٌ وَلَا نَوْمٌ﴾",
        fr: "Lis Āyat al-Kursī après les prières prescrites : il n'y aura alors entre toi et le Paradis que la mort.",
      },
      {
        ar: "اقرأ آية الكرسي في الصباح والمساء وعند النوم يحفظك الله بها من الشيطان، ﴿ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ ۚ لَا تَأْخُذُهُۥ سِنَةٌ وَلَا نَوْمٌ﴾",
        fr: "Lis Āyat al-Kursī le matin, le soir et au coucher : Allah te protège par elle du diable.",
      },
    ],
    tawjihat: [
      {
        ar: "تذكرك الدائم أن الله يراقبك في السر والعلن، ويعلم ما تخفي وما تعلن يساعدك على التقليل من المعاصي، ﴿ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ﴾",
        fr: "Te rappeler sans cesse qu'Allah t'observe en secret et en public, et qu'Il sait ce que tu caches et ce que tu montres, t'aide à diminuer les péchés.",
      },
    ],
  },
  {
    key: "2:257",
    page: 43,
    ar: "ٱللَّهُ وَلِىُّ ٱلَّذِينَ ءَامَنُوا۟ يُخْرِجُهُم مِّنَ ٱلظُّلُمَـٰتِ إِلَى ٱلنُّورِ ۖ وَٱلَّذِينَ كَفَرُوٓا۟ أَوْلِيَآؤُهُمُ ٱلطَّـٰغُوتُ يُخْرِجُونَهُم مِّنَ ٱلنُّورِ إِلَى ٱلظُّلُمَـٰتِ ۗ أُو۟لَـٰٓئِكَ أَصْحَـٰبُ ٱلنَّارِ ۖ هُمْ فِيهَا خَـٰلِدُونَ",
    fr: "Allah est le défenseur de ceux qui ont la foi: Il les fait sortir des ténèbres à la lumière. Quant à ceux qui ne croient pas, ils ont pour défenseurs les Rebelles ( Tâghût) , qui les font sortir de la lumière aux ténèbres. Voilà les gens du Feu, où ils demeurent éternellement.",
    tadabbur: [
      {
        ar: "ناصرهم ومعينهم، وقيل: محبهم، وقيل: متولي أمورهم لا يكلهم إلى غيره، وقال الحسن: ولي هدايتهم. [البغوي: ١/٢٧٣]",
        fr: "Il est leur soutien et leur aide ; on a dit aussi : Celui qui les aime ; on a dit encore : Celui qui prend en charge leurs affaires sans les confier à un autre. Al-Ḥasan a dit : Il est le Protecteur de leur guidance. [al-Baghawī : 1/273]",
        questionFr:
          "Question : comment se manifeste la protection (wilāya) d'Allah le Très-Haut envers les croyants ?",
        questionAr: "السؤال: كيف تكون ولاية الله تعالى للمؤمنين؟",
      },
      {
        ar: "وحد تعالى لفظ النور، وجمع الظلمات؛ لأن الحق واحد، والكفر أجناس كثيرة وكلها باطلة. [ابن كثير: ١/٢٩٥]",
        fr: "Le Très-Haut a mis le mot « lumière » au singulier et « ténèbres » au pluriel, car la vérité est une, tandis que la mécréance comprend de nombreuses espèces, toutes fausses. [Ibn Kathīr : 1/295]",
        questionFr:
          "Question : pourquoi le mot « lumière » est-il au singulier et le mot « ténèbres » au pluriel dans l'āyah ?",
        questionAr: "السؤال: لماذا وُحِّدَ لفظ ﴿النور﴾، وجمع لفظ ﴿الظلمات﴾ في الآية؟",
      },
      {
        ar: "فأخرجهم من ظلمات الكفر والمعاصي والجهل إلى نور الإيمان والطاعة والعلم، وكان جزاؤهم على هذا أن سلمهم من ظلمات القبر والحشر والقيامة إلى النعيم المقيم والراحة والفسحة والسرور. [السعدي: ١١١]",
        fr: "Il les a fait sortir des ténèbres de la mécréance, des péchés et de l'ignorance vers la lumière de la foi, de l'obéissance et de la science. Leur récompense pour cela fut qu'Il les préserve des ténèbres de la tombe, du rassemblement et de la Résurrection, (pour les mener) vers la félicité permanente, le repos, l'espace et la joie. [as-Saʿdī : 111]",
        questionFr:
          "Question : quelles sont les ténèbres dont sort le croyant lorsqu'il croit ? Et quelle est la lumière qu'il trouve ?",
        questionAr: "السؤال: ما الظلمات التي يخرج منها المؤمن عند إيمانه؟ وما النور الذي يلاقيه؟",
      },
      {
        ar: "سُمي الكفر ظلمة لالتباس طريقه، وسُمي الإسلام نوراً لوضوح طريقه. [البغوي: ١/٢٧٣]",
        fr: "La mécréance a été appelée ténèbres parce que sa voie est confuse, et l'islam a été appelé lumière parce que sa voie est claire. [al-Baghawī : 1/273]",
        questionFr:
          "Question : pourquoi Allah le Très-Haut a-t-Il appelé la mécréance « ténèbres » et l'islam « lumière » ?",
        questionAr: "السؤال: لم سمى الله تعالى الكفر ظلمة، والإسلام نوراً؟",
      },
      {
        ar: "فالله يزيد الذين اهتدوا هدى؛ لأن اتباعهم الإسلام تيسير لطرق اليقين؛ فهم يزدادون توغلا فيها يوما فيوما. وبعكسهم الذين اختاروا الكفر على الإسلام؛ فإن اختيارهم ذلك دل على ختم ضرب على عقولهم، فلم يهتدوا، فهم يزدادون في الضلال يوما فيوما. [ابن عاشور: ٣/٣٠]",
        fr: "Allah accroît la guidance de ceux qui sont guidés, car le fait qu'ils suivent l'islam leur facilite les voies de la certitude ; ils y pénètrent donc davantage jour après jour. À l'inverse, ceux qui ont choisi la mécréance plutôt que l'islam : ce choix indique qu'un sceau a été posé sur leurs esprits ; ils ne sont donc pas guidés et s'enfoncent dans l'égarement jour après jour. [Ibn ʿĀshūr : 3/30]",
        questionFr:
          "Question : l'homme avance forcément, soit dans le bien, soit dans le mal : explique-le à partir de l'āyah.",
        questionAr: "السؤال: الإنسان لا بد أن يتقدم: إما في الخير، وإما في الشر، وضح ذلك من الآية.",
      },
    ],
    amal: [
      {
        ar: "حدد ثلاثة من الأعمال التي يحبها الله، واعمل بها، ثم قل: اللهم تولني فيمن توليت، ﴿ٱللَّهُ وَلِىُّ ٱلَّذِينَ ءَامَنُوا۟ يُخْرِجُهُم مِّنَ ٱلظُّلُمَٰتِ إِلَى ٱلنُّورِ﴾",
        fr: "Détermine trois œuvres qu'Allah aime et accomplis-les, puis dis : « Ô Allah, prends-moi sous Ta protection parmi ceux que Tu as pris sous Ta protection. »",
      },
    ],
    tawjihat: [
      {
        ar: "الإيمان والعمل الصالح يحققان لك ولاية الله سبحانه، والفسق والغفلة عن ذكر الله تجلبان ولاية الشيطان والعياذ بالله، ﴿ٱللَّهُ وَلِىُّ ٱلَّذِينَ ءَامَنُوا۟ يُخْرِجُهُم مِّنَ ٱلظُّلُمَٰتِ إِلَى ٱلنُّورِ ۖ وَٱلَّذِينَ كَفَرُوٓا۟ أَوْلِيَآؤُهُمُ ٱلطَّٰغُوتُ يُخْرِجُونَهُم مِّنَ ٱلنُّورِ إِلَى ٱلظُّلُمَٰتِ﴾",
        fr: "La foi et les bonnes œuvres te procurent la protection d'Allah, gloire à Lui ; la perversité et l'oubli du rappel d'Allah attirent la protection du diable — Allah nous en préserve.",
      },
      {
        ar: "من أعظم نعم الله على أوليائه أنهم يرون بنور الله، ﴿ٱللَّهُ وَلِىُّ ٱلَّذِينَ ءَامَنُوا۟ يُخْرِجُهُم مِّنَ ٱلظُّلُمَٰتِ إِلَى ٱلنُّورِ﴾",
        fr: "L'un des plus grands bienfaits d'Allah envers Ses alliés est qu'ils voient par la lumière d'Allah.",
      },
    ],
  },
  {
    key: "2:258",
    page: 43,
    ar: "أَلَمْ تَرَ إِلَى ٱلَّذِى حَآجَّ إِبْرَٰهِـۧمَ فِى رَبِّهِۦٓ أَنْ ءَاتَىٰهُ ٱللَّهُ ٱلْمُلْكَ إِذْ قَالَ إِبْرَٰهِـۧمُ رَبِّىَ ٱلَّذِى يُحْىِۦ وَيُمِيتُ قَالَ أَنَا۠ أُحْىِۦ وَأُمِيتُ ۖ قَالَ إِبْرَٰهِـۧمُ فَإِنَّ ٱللَّهَ يَأْتِى بِٱلشَّمْسِ مِنَ ٱلْمَشْرِقِ فَأْتِ بِهَا مِنَ ٱلْمَغْرِبِ فَبُهِتَ ٱلَّذِى كَفَرَ ۗ وَٱللَّهُ لَا يَهْدِى ٱلْقَوْمَ ٱلظَّـٰلِمِينَ",
    fr: 'N’as-tu pas su (l’histoire de) celui qui, parce qu’Allah l’avait fait roi, argumenta contre Abraham au sujet de son Seigneur? Abraham ayant dit : "J’ai pour Seigneur Celui qui donne la vie et la mort", "Moi aussi, dit l’autre, je donne la vie et la mort." Alors dit Abraham : "Puisqu’Allah fait venir le soleil du Levant, fais-le donc venir du Couchant !" Le mécréant resta alors confondu. Et Allah ne guide pas les gens injustes.',
    tadabbur: [
      {
        ar: "قال إلْكِيا: وفـي الآية دليل على جواز المحاجة في الدين. [الألوسي: ٣/١٩]",
        fr: "Al-Kiyā a dit : il y a dans l'āyah une preuve de la permission de débattre en matière de religion. [al-Ālūsī : 3/19]",
        questionFr: "Question : est-il permis de débattre en matière de religion ?",
        questionAr: "السؤال: هل يجوز المحاجة في الدين؟",
      },
      {
        ar: "أي: هو المنفرد بأنواع التصرف، وخص منه الإحياء والإماتة لكونهما أعظم أنواع التدابير. [السعدي: ١١١]",
        fr: "C'est-à-dire : Il est le seul à disposer de toutes les formes de gestion ; il en a cité en particulier la vie et la mort, parce que ce sont les plus grandes formes de la direction des choses. [as-Saʿdī : 111]",
        questionFr:
          "Question : pourquoi Ibrāhīm a-t-il mentionné le fait de donner la vie et la mort, et pas autre chose ?",
        questionAr: "السؤال: لماذا ذكر إبراهيم الإحياء والإماتة دون غيرهما؟",
      },
    ],
    amal: [
      {
        ar: "استخرج ثلاثة آداب للحوار والمناظرة من قصة إبراهيم عليه السلام، ﴿أَلَمْ تَرَ إِلَى ٱلَّذِى حَآجَّ إِبْرَٰهِۦمَ فِى رَبِّهِۦٓ أَنْ ءَاتَىٰهُ ٱللَّهُ ٱلْمُلْكَ﴾",
        fr: "Tire trois règles de bienséance du dialogue et du débat à partir du récit d'Ibrāhīm (sur lui la paix).",
      },
      {
        ar: "قل: «اللهم يا معلم إبراهيم علمني، ويا مفهم سليمان فهمني»، ﴿قَالَ إِبْرَٰهِۦمُ فَإِنَّ ٱللَّهَ يَأْتِى بِٱلشَّمْسِ مِنَ ٱلْمَشْرِقِ فَأْتِ بِهَا مِنَ ٱلْمَغْرِبِ فَبُهِتَ ٱلَّذِى كَفَرَ ۗ وَٱللَّهُ لَا يَهْدِى ٱلْقَوْمَ ٱلظَّٰلِمِينَ﴾",
        fr: "Dis : « Ô Allah, Toi qui as instruit Ibrāhīm, instruis-moi ; Toi qui as fait comprendre Sulaymān, fais-moi comprendre. »",
      },
    ],
    tawjihat: [
      {
        ar: "النعم الدنيوية إذا لم يصاحبها إيمان بالله فهي وبال على صاحبها، وزيادة في سيئاته، ﴿أَلَمْ تَرَ إِلَى ٱلَّذِى حَآجَّ إِبْرَٰهِۦمَ فِى رَبِّهِۦٓ أَنْ ءَاتَىٰهُ ٱللَّهُ ٱلْمُلْكَ إِذْ قَالَ إِبْرَٰهِۦمُ رَبِّىَ ٱلَّذِى يُحْىِۦ وَيُمِيتُ قَالَ أَنَا۠ أُحْىِۦ وَأُمِيتُ﴾",
        fr: "Les bienfaits de ce monde, s'ils ne sont pas accompagnés de la foi en Allah, sont un malheur pour leur détenteur et un surcroît de ses mauvaises actions.",
      },
    ],
  },
  {
    key: "2:263",
    page: 44,
    ar: "۞ قَوْلٌ مَّعْرُوفٌ وَمَغْفِرَةٌ خَيْرٌ مِّن صَدَقَةٍ يَتْبَعُهَآ أَذًى ۗ وَٱللَّهُ غَنِىٌّ حَلِيمٌ",
    fr: "Une parole agréable et un pardon valent mieux qu’une aumône suivie d’un tort. Allah n’a besoin de rien, et Il est indulgent.",
    tadabbur: [
      {
        ar: "﴿قول معروف﴾: هو رد السائل بجميل من القول؛ كالدعاء له والتأنيس، ﴿ومغفرة﴾: عفو عن السائل إذا وجد منه جفاء، وقيل: مغفرة من الله لسبب الرد الجميل. [ابن جزي: ١/١٧٢]",
        fr: "« Une parole convenable » : c'est renvoyer le demandeur avec une belle parole, comme invoquer en sa faveur et le mettre à l'aise. « Et un pardon » : pardonner au demandeur s'il se montre rude ; on a dit aussi : un pardon d'Allah en raison du beau refus. [Ibn Juzayy : 1/172]",
        questionFr:
          "Question : cette āyah présente une image de l'élévation morale en islam : explique-le.",
        questionAr: "السؤال: في هذه الآية صورة من صور سمو الأخلاق في الإسلام, وضح ذلك؟",
      },
      {
        ar: "﴿حليم﴾ أي: لا يعاجل من عصاه، بل يرزقه وينصره، وهو يعصيه ويكفره. [البقاعي: ١/٥١٧]",
        fr: "« Longanime » : c'est-à-dire qu'Il ne se hâte pas de punir celui qui Lui désobéit ; au contraire, Il lui accorde la subsistance et le secourt, alors qu'il Lui désobéit et Le renie. [al-Biqāʿī : 1/517]",
        questionFr:
          "Question : qu'indique la conclusion de l'āyah par l'attribut d'Allah « le Longanime » ?",
        questionAr: "السؤال: ما دلالة ختم الآية بصفة ﴿الحليم﴾ لله عز وجل؟",
      },
    ],
    amal: [
      {
        ar: "تواصل اليوم مع محتاج، وقل له قولاً جميلاً، وادع له، وتبسم في وجهه؛ وتصدق عليه حتى يتضاعف أجرك، ﴿قَوْلٌ مَّعْرُوفٌ وَمَغْفِرَةٌ خَيْرٌ مِّن صَدَقَةٍ يَتْبَعُهَآ أَذًى ۗ وَٱللَّهُ غَنِىٌّ حَلِيمٌ﴾",
        fr: "Entre en contact aujourd'hui avec une personne dans le besoin : dis-lui une belle parole, invoque pour elle, souris-lui, et fais-lui l'aumône, afin que ta récompense soit multipliée.",
      },
    ],
    tawjihat: [
      {
        ar: "الكلمة الطيبة والعفو عن الناس أفضل من صدقة فيها أذى، ومنة،﴿قَوْلٌ مَّعْرُوفٌ وَمَغْفِرَةٌ خَيْرٌ مِّن صَدَقَةٍ يَتْبَعُهَآ أَذًى ۗ وَٱللَّهُ غَنِىٌّ حَلِيمٌ﴾",
        fr: "La bonne parole et le pardon envers les gens valent mieux qu'une aumône accompagnée de tort et de rappel du bienfait.",
      },
    ],
  },
  {
    key: "2:265",
    page: 45,
    ar: "وَمَثَلُ ٱلَّذِينَ يُنفِقُونَ أَمْوَٰلَهُمُ ٱبْتِغَآءَ مَرْضَاتِ ٱللَّهِ وَتَثْبِيتًا مِّنْ أَنفُسِهِمْ كَمَثَلِ جَنَّةٍۭ بِرَبْوَةٍ أَصَابَهَا وَابِلٌ فَـَٔاتَتْ أُكُلَهَا ضِعْفَيْنِ فَإِن لَّمْ يُصِبْهَا وَابِلٌ فَطَلٌّ ۗ وَٱللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ",
    fr: "Et ceux qui dépensent leurs biens cherchant l’agrément d’Allah, et bien rassurés (de Sa récompense), ils ressemblent à un jardin sur une colline. Qu’une averse l’atteigne, il double ses fruits; à défaut d’une averse qui l’atteint, c’est la rosée. Et Allah voit parfaitement ce que vous faites.",
    tadabbur: [
      {
        ar: "من راض نفسه بحملها على بذل المال -الذي هو شقيق الروح- وذلت له خاضعة، وقل طمعها في اتباعه لشهواتها؛ فسهل عليه حملها على سائر العبادات. ومتى تركها -وهي مطبوعة على النقائص- زاد طمعاً في اتباع الشهوات ولزوم الدناءات. [البقاعي: ١/٥١٨]",
        fr: "Celui qui a dressé son âme en l'amenant à dépenser l'argent — qui est le frère de l'âme —, son âme s'est soumise à lui avec humilité, et son désir de le voir suivre ses passions a diminué ; il lui est alors facile de l'amener à toutes les autres adorations. Mais s'il la laisse — alors qu'elle est par nature portée aux défauts —, son désir augmente de suivre les passions et de rester attaché aux bassesses. [al-Biqāʿī : 1/518]",
        questionFr:
          "Question : expose, à travers l'āyah, l'importance d'éduquer l'âme à la dépense et au don.",
        questionAr: "السؤال: بين من خلال الآية أهمية تربية النفس على النفقة والبذل؟",
      },
      {
        ar: "وذلك أن النفقة يعرض لها آفتان: إما أن يقصد الإنسان بها محمدة الناس ومدحهم، وهو الرياء, أو يخرجها على خور وضعف عزيمة وتردد. فهؤلاء سلموا من هاتين الآفتين، فأنفقوا ابتغاء مرضات الله، لا لغير ذلك من المقاصد، وتثبيتاً من أنفسهم. [السعدي: ١١٤]",
        fr: "La dépense est exposée à deux fléaux : soit l'homme vise par elle la louange et les éloges des gens, c'est l'ostentation ; soit il la fait avec faiblesse, manque de résolution et hésitation. Ceux-là ont été préservés de ces deux fléaux : ils ont dépensé pour rechercher l'agrément d'Allah, et non pour un autre but, et avec la fermeté de leurs âmes. [as-Saʿdī : 114]",
        questionFr: "Question : quels sont les fléaux qui guettent le musulman lorsqu'il dépense ?",
        questionAr: "السؤال: ما الآفات التي تعرض للمسلم حال إنفاقه؟",
      },
      {
        ar: "أي: يخرجون الزكاة طيبة بها أنفسهم على يقين بالثواب، وتصديق بوعد الله، يعلمون أن ما أخرجوا خير لهم مما تركوا ، وقيل: على يقين بإخلاف الله عليهم . [البغوي: ١/٢٨٦]",
        fr: "C'est-à-dire qu'ils s'acquittent de la zakāt de bon cœur, certains de la récompense et croyant à la promesse d'Allah, sachant que ce qu'ils ont donné est meilleur pour eux que ce qu'ils ont gardé. On a dit aussi : certains qu'Allah leur donnera une compensation. [al-Baghawī : 1/286]",
        questionFr:
          "Question : décris l'état du croyant lorsqu'il s'acquitte de la zakāt ou de l'aumône.",
        questionAr: "السؤال: بين حال المؤمن عند إخراج الزكاة أو الصدقة؟",
      },
    ],
    amal: [
      {
        ar: "قل: اللهم إني أسألك الثبات في الأمر، والعزيمة على الرشد، والغنيمة من كل بر، ﴿هِ وَتَثْبِيتًا مِّنْ أَنفُسِهِمْ﴾",
        fr: "Dis : « Ô Allah, je Te demande la fermeté dans l'affaire, la résolution dans la droiture et le profit de toute bonne œuvre. »",
      },
    ],
    tawjihat: [
      {
        ar: "احرص على ضرب الأمثال فإنه يقرب المعاني إلى الأذهان، ﴿وَمَثَلُ ٱلَّذِينَ يُنفِقُونَ أَمْوَٰلَهُمُ ٱبْتِغَآءَ مَرْضَاتِ ٱللَّهِ وَتَثْبِيتًا مِّنْ أَنفُسِهِمْ كَمَثَلِ جَنَّةٍۭ بِرَبْوَةٍ﴾",
        fr: "Attache-toi à donner des exemples, car ils rapprochent les sens des esprits.",
      },
    ],
  },
  {
    key: "2:268",
    page: 45,
    ar: "ٱلشَّيْطَـٰنُ يَعِدُكُمُ ٱلْفَقْرَ وَيَأْمُرُكُم بِٱلْفَحْشَآءِ ۖ وَٱللَّهُ يَعِدُكُم مَّغْفِرَةً مِّنْهُ وَفَضْلًا ۗ وَٱللَّهُ وَٰسِعٌ عَلِيمٌ",
    fr: "Le Diable vous fait craindre l’indigence et vous recommande des actions honteuses; tandis qu’Allah vous promet pardon et faveur venant de Lui. La grâce d’Allah est immense et Il est Omniscient.",
    tadabbur: [
      {
        ar: "وقدَّم وعد الشيطان على أمره؛ لأنه بالوعد يحصل الاطمئنان إليه، فإذا اطمأن إليه، وخاف الفقر؛ تسلط عليه بالأمر. [الألوسي: ٣/٤٠]",
        fr: "Il a mentionné la promesse du diable avant son ordre, car c'est par la promesse que l'on se fie à lui ; et lorsque l'homme s'y fie et craint la pauvreté, le diable le domine par l'ordre. [al-Ālūsī : 3/40]",
        questionFr:
          "Question : pourquoi la promesse de pauvreté du diable est-elle mentionnée avant son ordre de commettre la turpitude ?",
        questionAr: "السؤال: لماذا قدم وعد الشيطان بالفقر على أمره بالفحشاء؟",
      },
      {
        ar: "الشيطان له مدخل في التثبيط للإنسان عن الإنفاق في سبيل الله، وهو مع ذلك يأمر بالفحشاء، وهي المعاصي، والإنفاق فيها. [القرطبي: ٤/٣٥٤]",
        fr: "Le diable a une entrée pour décourager l'homme de dépenser dans le chemin d'Allah ; et en même temps il ordonne la turpitude, c'est-à-dire les péchés, et la dépense en ceux-ci. [al-Qurṭubī : 4/354]",
        questionFr:
          "Question : décris l'action du diable sur le croyant lorsqu'il s'apprête à faire l'aumône.",
        questionAr: "السؤال: بين عمل الشيطان مع المؤمن إذا هم بالصدقة؟",
      },
    ],
    amal: [
      {
        ar: "تذكر صدقةً أنت متردد فيها، وتصدق بها اليوم إرغاماً للشيطان، ﴿ٱلشَّيْطَٰنُ يَعِدُكُمُ ٱلْفَقْرَ وَيَأْمُرُكُم بِٱلْفَحْشَآءِ ۖ وَٱللَّهُ يَعِدُكُم مَّغْفِرَةً مِّنْهُ وَفَضْلًا ۗ وَٱللَّهُ وَٰسِعٌ عَلِيمٌ﴾",
        fr: "Rappelle-toi une aumône que tu hésites à faire, et donne-la aujourd'hui pour contrarier le diable.",
      },
    ],
    tawjihat: [
      {
        ar: "الخوف من الفقر إنما هو وسوسة شيطانية؛ فلا تجعل الفقرَ سبباً لتركك الإنفاق والأعمال الصالحة، ﴿ٱلشَّيْطَٰنُ يَعِدُكُمُ ٱلْفَقْرَ وَيَأْمُرُكُم بِٱلْفَحْشَآءِ ۖ وَٱللَّهُ يَعِدُكُم مَّغْفِرَةً مِّنْهُ وَفَضْلًا ۗ وَٱللَّهُ وَٰسِعٌ عَلِيمٌ﴾",
        fr: "La crainte de la pauvreté n'est qu'une suggestion du diable : ne fais pas de la pauvreté une raison d'abandonner la dépense et les bonnes œuvres.",
      },
    ],
  },
  {
    key: "2:271",
    page: 46,
    ar: "إِن تُبْدُوا۟ ٱلصَّدَقَـٰتِ فَنِعِمَّا هِىَ ۖ وَإِن تُخْفُوهَا وَتُؤْتُوهَا ٱلْفُقَرَآءَ فَهُوَ خَيْرٌ لَّكُمْ ۚ وَيُكَفِّرُ عَنكُم مِّن سَيِّـَٔاتِكُمْ ۗ وَٱللَّهُ بِمَا تَعْمَلُونَ خَبِيرٌ",
    fr: "Si vous donnez ouvertement vos aumônes, c’est bien; c’est mieux encore, pour vous, si vous êtes discrets avec elles et vous les donniez aux indigents. Allah effacera une partie de vos méfaits. Allah est Parfaitement Connaisseur de ce que vous faites.",
    tadabbur: [
      {
        ar: "ففي هذا: أن صدقة السر على الفقير أفضل من صدقة العلانية، وأما إذا لم تؤت الصدقات الفقراء فمفهوم الآية أن السر ليس خيراً من العلانية، فيرجع في ذلك إلى المصلحة: فإن كان في إظهارها إظهار شعائر الدين وحصول الاقتداء ونحوه فهو أفضل من الإسرار. [السعدي: ١١٦]",
        fr: "Il y a là que l'aumône secrète au pauvre est meilleure que l'aumône publique. Quant aux aumônes qui ne sont pas données aux pauvres, le sens implicite de l'āyah est que le secret n'est pas meilleur que la publicité ; on s'en remet alors à l'intérêt : si la manifester revient à manifester les rites de la religion et à susciter l'imitation, etc., c'est meilleur que de la cacher. [as-Saʿdī : 116]",
        questionFr:
          "Question : qu'est-ce qui est préférable dans les aumônes : le secret ou la publicité ?",
        questionAr: "السؤال: ما الأفضل في الصدقات: السر أم العلانية؟",
      },
      {
        ar: "فيه دلالة إلى أن إسرار الصدقة أفضل من إظهارها؛ لأنه أبعد عن الرياء. [ابن كثير: ١/٣٠٥]",
        fr: "Il y a là l'indication que cacher l'aumône est meilleur que la montrer, car c'est plus éloigné de l'ostentation. [Ibn Kathīr : 1/305]",
        questionFr: "Question : pourquoi cacher l'aumône est-il meilleur que la montrer ?",
        questionAr: "السؤال: لم كان إسرار الصدقة أفضل من إظهارها؟",
      },
    ],
    amal: [
      {
        ar: "تذكر ذنباً فعلته، ثم تصدق بصدقة؛ لعل الله يغفره لك، ﴿إِن تُبْدُوا۟ ٱلصَّدَقَٰتِ فَنِعِمَّا هِىَ ۖ وَإِن تُخْفُوهَا وَتُؤْتُوهَا ٱلْفُقَرَآءَ فَهُوَ خَيْرٌ لَّكُمْ ۚ وَيُكَفِّرُ عَنكُم مِّن سَيِّـَٔاتِكُمْ﴾",
        fr: "Rappelle-toi un péché que tu as commis, puis fais une aumône ; peut-être Allah te le pardonnera-t-Il.",
      },
      {
        ar: "ابحث عن عمل خير تأخر الناس في التبرع له، وبادر وأعلن عن صدقتك؛ ليحصل لك بذلك أجر الاقتداء بك، ﴿إِن تُبْدُوا۟ ٱلصَّدَقَٰتِ فَنِعِمَّا هِىَ ۖ وَإِن تُخْفُوهَا وَتُؤْتُوهَا ٱلْفُقَرَآءَ فَهُوَ خَيْرٌ لَّكُمْ﴾",
        fr: "Cherche une bonne œuvre pour laquelle les gens tardent à donner, prends les devants et annonce ton aumône, afin d'obtenir la récompense de ceux qui suivront ton exemple.",
      },
    ],
    tawjihat: [
      {
        ar: "السر والعلانية في الأعمال الصالحة تختلف باختلاف المصلحة المرجوة من كلٍّ منهما، ﴿إِن تُبْدُوا۟ ٱلصَّدَقَٰتِ فَنِعِمَّا هِىَ ۖ وَإِن تُخْفُوهَا وَتُؤْتُوهَا ٱلْفُقَرَآءَ فَهُوَ خَيْرٌ لَّكُمْ﴾",
        fr: "Le secret et la publicité dans les bonnes œuvres varient selon l'intérêt espéré de chacun d'eux.",
      },
    ],
  },
  {
    key: "2:272",
    page: 46,
    ar: "۞ لَّيْسَ عَلَيْكَ هُدَىٰهُمْ وَلَـٰكِنَّ ٱللَّهَ يَهْدِى مَن يَشَآءُ ۗ وَمَا تُنفِقُوا۟ مِنْ خَيْرٍ فَلِأَنفُسِكُمْ ۚ وَمَا تُنفِقُونَ إِلَّا ٱبْتِغَآءَ وَجْهِ ٱللَّهِ ۚ وَمَا تُنفِقُوا۟ مِنْ خَيْرٍ يُوَفَّ إِلَيْكُمْ وَأَنتُمْ لَا تُظْلَمُونَ",
    fr: "Ce n’est pas à toi de les guider (vers la bonne voie), mais c’est Allah qui guide qui Il veut. Et tout ce que vous dépensez de vos biens sera à votre avantage, et vous ne dépensez que pour la recherche de la Face d'Allah (Wajh Allah). Et tout ce que vous dépensez de vos biens dans les bonnes œuvres vous sera récompensé pleinement. Et vous ne serez pas lésés.",
    tadabbur: [
      {
        ar: "لا تنفقوا إلا لأجل طلب وجه الله تعالى، أو إلا طالبين وجهه سبحانه؛ لا مؤذين، ولا مانين، ولا مرائين، ولا متيممين الخبيث. [الألوسي: ٣/٤٦]",
        fr: "Ne dépensez que pour rechercher la Face d'Allah le Très-Haut, ou bien : qu'en recherchant Sa Face, gloire à Lui ; sans causer de tort, sans rappeler le bienfait, sans ostentation et sans viser le mauvais. [al-Ālūsī : 3/46]",
        questionFr:
          "Question : cite les fléaux qui annulent l'aumône ou en diminuent la récompense.",
        questionAr: "السؤال: اذكر أنواع الآفات التي تبطل الصدقة، أو تقلل أجرها؟",
      },
    ],
    amal: [
      {
        ar: "حدد أناساً ترى أن عليهم آثار الغفلة، ثم ألح على الله بالدعاء بهدايتهم، لعل الله يكتب لك أجرهم، ، ﴿لَّيْسَ عَلَيْكَ هُدَىٰهُمْ وَلَٰكِنَّ ٱللَّهَ يَهْدِى مَن يَشَآءُ﴾",
        fr: "Identifie des personnes chez qui tu vois les traces de l'insouciance, puis insiste auprès d'Allah dans l'invocation pour leur guidance ; peut-être Allah t'inscrira-t-Il leur récompense.",
      },
    ],
    tawjihat: [
      {
        ar: "الداعية يهتم بإيصال الدعوة على الوجه المطلوب، وليس مطالبًا بأن يستجيب الناس لدعوته، ﴿لَّيْسَ عَلَيْكَ هُدَىٰهُمْ وَلَٰكِنَّ ٱللَّهَ يَهْدِى مَن يَشَآءُ﴾",
        fr: "Le prédicateur se soucie de transmettre l'appel comme il se doit ; il n'est pas tenu d'obtenir que les gens répondent à son appel.",
      },
    ],
  },
  {
    key: "2:275",
    page: 47,
    ar: "ٱلَّذِينَ يَأْكُلُونَ ٱلرِّبَوٰا۟ لَا يَقُومُونَ إِلَّا كَمَا يَقُومُ ٱلَّذِى يَتَخَبَّطُهُ ٱلشَّيْطَـٰنُ مِنَ ٱلْمَسِّ ۚ ذَٰلِكَ بِأَنَّهُمْ قَالُوٓا۟ إِنَّمَا ٱلْبَيْعُ مِثْلُ ٱلرِّبَوٰا۟ ۗ وَأَحَلَّ ٱللَّهُ ٱلْبَيْعَ وَحَرَّمَ ٱلرِّبَوٰا۟ ۚ فَمَن جَآءَهُۥ مَوْعِظَةٌ مِّن رَّبِّهِۦ فَٱنتَهَىٰ فَلَهُۥ مَا سَلَفَ وَأَمْرُهُۥٓ إِلَى ٱللَّهِ ۖ وَمَنْ عَادَ فَأُو۟لَـٰٓئِكَ أَصْحَـٰبُ ٱلنَّارِ ۖ هُمْ فِيهَا خَـٰلِدُونَ",
    fr: "Ceux qui mangent [pratiquent] de l’intérêt usuraire ne se tiendront (au jour du Jugement Dernier) que comme se tient celui que le toucher de Satan a bouleversé. Cela, parce qu’ils disent: “Le commerce est tout à fait comme l’intérêt.” Alors qu’Allah a rendu licite le commerce, et illicite l’intérêt. Celui, donc, qui cesse dès que lui est venue une exhortation de son Seigneur, peut conserver ce qu’il a acquis auparavant; et son affaire dépend d’Allah. Mais quiconque récidive... alors les voilà, les gens du Feu! Ils y demeureront éternellement.",
    tadabbur: [
      {
        ar: "يُبعث كالمجنون؛ عقوبة له، وتمقيتاً عند جميع أهل المحشر. [القرطبي: ٤/٣٩٠]",
        fr: "Il est ressuscité comme un fou, en châtiment pour lui et pour qu'il soit détesté de tous les gens du Rassemblement. [al-Qurṭubī : 4/390]",
        questionFr:
          "Question : comment l'usurier sera-t-il ressuscité au Jour de la Résurrection ?",
        questionAr: "السؤال: كيف يُبعث المرابي يوم القيامة؟",
      },
    ],
    amal: [
      {
        ar: "أرسل رسالة تحذر فيها من خطر الربا على صاحبه، وعلى المسلمين، ﴿ٱلَّذِينَ يَأْكُلُونَ ٱلرِّبَوٰا۟ لَا يَقُومُونَ إِلَّا كَمَا يَقُومُ ٱلَّذِى يَتَخَبَّطُهُ ٱلشَّيْطَٰنُ مِنَ ٱلْمَسِّ﴾",
        fr: "Envoie un message mettant en garde contre le danger de l'usure pour celui qui la pratique et pour les musulmans.",
      },
    ],
    tawjihat: [
      {
        ar: "الذي يتعامل بالربا فقد الحكمة التي تقوده إلى طريق الحق، ﴿ٱلَّذِينَ يَأْكُلُونَ ٱلرِّبَوٰا۟ لَا يَقُومُونَ إِلَّا كَمَا يَقُومُ ٱلَّذِى يَتَخَبَّطُهُ ٱلشَّيْطَٰنُ مِنَ ٱلْمَسِّ﴾",
        fr: "Celui qui pratique l'usure a perdu la sagesse qui le conduit au chemin de la vérité.",
      },
    ],
  },
  {
    key: "2:282",
    page: 48,
    ar: "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِذَا تَدَايَنتُم بِدَيْنٍ إِلَىٰٓ أَجَلٍ مُّسَمًّى فَٱكْتُبُوهُ ۚ وَلْيَكْتُب بَّيْنَكُمْ كَاتِبٌۢ بِٱلْعَدْلِ ۚ وَلَا يَأْبَ كَاتِبٌ أَن يَكْتُبَ كَمَا عَلَّمَهُ ٱللَّهُ ۚ فَلْيَكْتُبْ وَلْيُمْلِلِ ٱلَّذِى عَلَيْهِ ٱلْحَقُّ وَلْيَتَّقِ ٱللَّهَ رَبَّهُۥ وَلَا يَبْخَسْ مِنْهُ شَيْـًٔا ۚ فَإِن كَانَ ٱلَّذِى عَلَيْهِ ٱلْحَقُّ سَفِيهًا أَوْ ضَعِيفًا أَوْ لَا يَسْتَطِيعُ أَن يُمِلَّ هُوَ فَلْيُمْلِلْ وَلِيُّهُۥ بِٱلْعَدْلِ ۚ وَٱسْتَشْهِدُوا۟ شَهِيدَيْنِ مِن رِّجَالِكُمْ ۖ فَإِن لَّمْ يَكُونَا رَجُلَيْنِ فَرَجُلٌ وَٱمْرَأَتَانِ مِمَّن تَرْضَوْنَ مِنَ ٱلشُّهَدَآءِ أَن تَضِلَّ إِحْدَىٰهُمَا فَتُذَكِّرَ إِحْدَىٰهُمَا ٱلْأُخْرَىٰ ۚ وَلَا يَأْبَ ٱلشُّهَدَآءُ إِذَا مَا دُعُوا۟ ۚ وَلَا تَسْـَٔمُوٓا۟ أَن تَكْتُبُوهُ صَغِيرًا أَوْ كَبِيرًا إِلَىٰٓ أَجَلِهِۦ ۚ ذَٰلِكُمْ أَقْسَطُ عِندَ ٱللَّهِ وَأَقْوَمُ لِلشَّهَـٰدَةِ وَأَدْنَىٰٓ أَلَّا تَرْتَابُوٓا۟ ۖ إِلَّآ أَن تَكُونَ تِجَـٰرَةً حَاضِرَةً تُدِيرُونَهَا بَيْنَكُمْ فَلَيْسَ عَلَيْكُمْ جُنَاحٌ أَلَّا تَكْتُبُوهَا ۗ وَأَشْهِدُوٓا۟ إِذَا تَبَايَعْتُمْ ۚ وَلَا يُضَآرَّ كَاتِبٌ وَلَا شَهِيدٌ ۚ وَإِن تَفْعَلُوا۟ فَإِنَّهُۥ فُسُوقٌۢ بِكُمْ ۗ وَٱتَّقُوا۟ ٱللَّهَ ۖ وَيُعَلِّمُكُمُ ٱللَّهُ ۗ وَٱللَّهُ بِكُلِّ شَىْءٍ عَلِيمٌ",
    fr: "Ô les croyants! Quand vous contractez une dette à échéance déterminée, mettez-la par écrit; et qu’un scribe l’écrive, entre vous, en toute justice; un scribe n’a pas à refuser d’écrire selon ce qu’Allah lui a enseigné; qu’il écrive donc, et que dicte le débiteur: qu’il craigne Allah son Seigneur, et se garde d’en rien diminuer. Si le débiteur est gaspilleur ou faible, ou incapable de dicter lui-même, que son représentant dicte alors en toute justice. Faites-en témoigner par deux témoins d’entre vos hommes; et à défaut de deux hommes, un homme et deux femmes d’entre ceux que vous agréez comme témoins, de sorte que si l’une d’elles s’égare, l’autre puisse lui rappeler. Et que les témoins ne refusent pas quand ils sont appelés. Ne vous lassez pas d’écrire la dette, ainsi que son terme, qu’elle soit petite ou grande: c’est plus équitable auprès d’Allah, et plus droit pour le témoignage, et plus susceptible d’écarter les doutes. Mais s’il s’agit d’une marchandise présente que vous négociez entre vous: dans ce cas, il n’y a pas de péché à ne pas l’écrire. Mais prenez des témoins lorsque vous faites une transaction entre vous; et qu’on ne fasse aucun tort à aucun scribe ni à aucun témoin. Si vous le faisiez, cela serait une perversité en vous. Et craignez Allah. Alors Allah vous enseigne et Allah est Omniscient.",
    tadabbur: [
      {
        ar: "الأمر بالكتب ندب إلى حفظ الأموال وإزالة الريب، وإذا كان الغريم تقياً فما يضره الكتاب. [القرطبي: ٤/٤٣١]",
        fr: "L'ordre d'écrire est une recommandation pour préserver les biens et écarter le doute ; et si le débiteur est pieux, l'écrit ne lui nuit en rien. [al-Qurṭubī : 4/431]",
        questionFr:
          "Question : pourquoi Allah le Très-Haut a-t-Il ordonné de mettre par écrit les dettes et transactions semblables ?",
        questionAr: "السؤال: لم أمر الله تعالى بالكتابة في الدين ونحوه من المعاملات؟",
      },
      {
        ar: "الأمر بكتابة جميع عقود المداينات ... لشدة الحاجة إلى كتابتها؛ لأن بدون الكتابة يدخلها الغلط، والنسيان، والمنازعة، والمشاجرة شر عظيم. [السعدي: ١١٨]",
        fr: "L'ordre de mettre par écrit tous les contrats de dette… en raison du grand besoin de les écrire ; car sans écrit, l'erreur, l'oubli et la contestation s'y introduisent, et la querelle est un grand mal. [as-Saʿdī : 118]",
        questionFr: "Question : pourquoi la Loi a-t-elle ordonné de mettre les dettes par écrit ?",
        questionAr: "السؤال: لماذا أمر الشرع بكتابة الديون؟",
      },
      {
        ar: "والتداين من أعظم أسباب رواج المعاملات؛ لأن المقتدر على تنمية المال قد يعوزه المال؛ فيضطر إلى التداين ليظهر مواهبه في التجارة، أو الصناعة، أو الزراعة، ولأن المترفه قد ينضب المال من بين يديه، وله قِبَل به بعد حين، فإذا لم يتداين اختل نظام ماله. [ابن عاشور: ٣/٩٨]",
        fr: "L'endettement est l'une des plus grandes causes de la circulation des échanges : celui qui est capable de faire fructifier l'argent peut en manquer, et il est alors obligé d'emprunter pour montrer ses talents dans le commerce, l'artisanat ou l'agriculture ; et celui qui vit dans l'aisance peut voir l'argent s'épuiser entre ses mains alors qu'il en aura plus tard ; s'il n'empruntait pas, l'ordre de ses affaires serait perturbé. [Ibn ʿĀshūr : 3/98]",
        questionFr: "Question : quelle est la sagesse de la permission de l'endettement en islam ?",
        questionAr: "السؤال: ما حكمة إباحة التداين في الإسلام؟",
      },
      {
        ar: "أن يكون الكاتب عارفاًً بكتابة الوثائق، وما يلزم فيها كل واحد منهما، وما يحصل به التوثق؛ لأنه لا سبيل إلى العدل إلا بذلك. [السعدي: ١١٨]",
        fr: "Que le scribe connaisse la rédaction des actes, ce qui y incombe à chacune des deux parties, et ce qui assure la garantie ; car il n'y a pas d'autre voie vers la justice. [as-Saʿdī : 118]",
        questionFr: "Question : quel scribe est retenu pour la rédaction des dettes ?",
        questionAr: "السؤال: من الكاتب المعتبر في كتابة الديون؟",
      },
      {
        ar: "والعدالة شرط؛ وهي أن يكون الشاهد مجتنبا للكبائر، غير مصر على الصغائر، والمروءة شرط؛ وهي ما يتصل بآداب النفس مما يعلم أن تاركه قليل الحياء؛ وهي: حسن الهيئة، والسيرة، والعشرة، والصناعة . فإن كان الرجل يظهر من نفسه شيء منها ما يستحي أمثاله من إظهاره في الأغلب؛ يعلم به قلة مروءته، وترد شهادته. [البغوي: ١/٣٠٩]",
        fr: "L'intégrité (al-ʿadāla) est une condition : c'est que le témoin évite les grands péchés et ne persiste pas dans les petits. La dignité (al-murūʾa) est une condition : elle relève des bonnes manières de l'âme, dont on sait que celui qui les délaisse a peu de pudeur ; ce sont la bonne apparence, la bonne conduite, la bonne fréquentation et le bon métier. Si un homme laisse paraître de lui-même une chose que ses semblables ont généralement honte de montrer, on sait par là son peu de dignité, et son témoignage est rejeté. [al-Baghawī : 1/309]",
        questionFr:
          "Question : que veut-on dire par les qualités de dignité (murūʾa) et d'intégrité (ʿadāla) ?",
        questionAr: "السؤال: ما المقصود بصفتي المروءة والعدالة؟",
      },
      {
        ar: "وعد من الله تعالى بأن من اتقاه علّمه؛ أي: يجعل في قلبه نوراً يفهم به ما يُلقى إليه، وقد يجعل الله في قلبه ابتداء فرقاناً؛ أي: فيصلاً يفصل به بين الحق والباطل . [القرطبي: ٤/٤٦٤]",
        fr: "C'est une promesse d'Allah le Très-Haut : celui qui Le craint, Il l'instruit, c'est-à-dire qu'Il met dans son cœur une lumière par laquelle il comprend ce qu'on lui transmet ; et Allah peut mettre dans son cœur, d'emblée, un discernement (furqān), c'est-à-dire un critère qui sépare la vérité du faux. [al-Qurṭubī : 4/464]",
        questionFr: "Question : comment le serviteur obtient-il la science d'Allah le Très-Haut ?",
        questionAr: "السؤال: كيف ينال العبد العلم من الله تعالى؟",
      },
      {
        ar: "وختم آيات هذه المعاملات بصفة العلم بعد الأمر بالتقوى في غاية المناسبة -لما يفعله المتعاملون من الحيل التي يجتلب كل منهم بها الحظ لنفسه- والترغيب في امتثال ما أمرهم به. [البقاعي: ١/٥٤٩]",
        fr: "Conclure les āyāt de ces transactions par l'attribut de la science, après l'ordre de piété, est des plus appropriés, en raison des ruses par lesquelles chacune des parties cherche à s'attirer l'avantage ; c'est aussi une incitation à se conformer à ce qu'Il leur a ordonné. [al-Biqāʿī : 1/549]",
        questionFr:
          "Question : pourquoi a-t-Il conclu les āyāt de ces transactions par l'attribut de la science, après l'ordre de piété ?",
        questionAr: "السؤال: لماذا ختم آيات هذه المعاملات بصفة العلم بعد الأمر بالتقوى؟",
      },
    ],
    amal: [
      {
        ar: "بادر اليوم بكتابة كل دين لك أو عليك؛ لكي لا تضيع حقك وحق ورثتك، أو حقوق الناس، ﴿يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِذَا تَدَايَنتُم بِدَيْنٍ إِلَىٰٓ أَجَلٍ مُّسَمًّى فَٱكْتُبُوهُ﴾",
        fr: "Hâte-toi aujourd'hui de mettre par écrit toute dette qui t'est due ou que tu dois, afin de ne pas perdre ton droit, celui de tes héritiers ou les droits des gens.",
      },
      {
        ar: "أقرض شخصاًً محتاجاًً مبلغاًً من المال، واكتب ذلك، ﴿يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِذَا تَدَايَنتُم بِدَيْنٍ إِلَىٰٓ أَجَلٍ مُّسَمًّى فَٱكْتُبُوهُ﴾",
        fr: "Prête une somme d'argent à une personne dans le besoin, et mets-le par écrit.",
      },
      {
        ar: "حدد مهارة من الله بها عليك، وعلِّمها غيرك شكرا لله تعالى، ﴿ۚ وَلْيَكْتُب بَّيْنَكُمْ كَاتِبٌۢ بِٱلْعَدْلِ﴾",
        fr: "Détermine une compétence qu'Allah t'a accordée, et enseigne-la à d'autres, par reconnaissance envers Allah le Très-Haut.",
      },
    ],
    tawjihat: [
      {
        ar: "ضبط أحكام الأموال طريق لضبط أعمال القلوب، وضبط أعمال القلوب فيه صلاح الدين والدنيا، ﴿يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِذَا تَدَايَنتُم بِدَيْنٍ إِلَىٰٓ أَجَلٍ مُّسَمًّى فَٱكْتُبُوهُ﴾",
        fr: "Régler avec précision les questions d'argent est un chemin pour régler les œuvres des cœurs ; et dans le règlement des œuvres des cœurs se trouve le bien de la religion et de ce monde.",
      },
      {
        ar: "على من خصّه الله بنعمة يحتاج الناس﴿ۚ وَلَا يَأْبَ كَاتِبٌ أَن يَكْتُبَ كَمَا عَلَّمَهُ ٱللَّهُ﴾",
        fr: "Il incombe à celui qu'Allah a distingué par un bienfait dont les gens ont besoin… (texte incomplet dans la source)",
      },
      {
        ar: "تقوى الله هي السبب الأول للعلم، ﴿ۗ وَٱتَّقُوا۟ ٱللَّهَ ۖ وَيُعَلِّمُكُمُ ٱللَّهُ﴾",
        fr: "La piété envers Allah est la première cause de la science.",
      },
    ],
  },
  {
    key: "2:285",
    page: 49,
    ar: "ءَامَنَ ٱلرَّسُولُ بِمَآ أُنزِلَ إِلَيْهِ مِن رَّبِّهِۦ وَٱلْمُؤْمِنُونَ ۚ كُلٌّ ءَامَنَ بِٱللَّهِ وَمَلَـٰٓئِكَتِهِۦ وَكُتُبِهِۦ وَرُسُلِهِۦ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِۦ ۚ وَقَالُوا۟ سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ ٱلْمَصِيرُ",
    fr: "Le Messager a cru en ce qu’on a fait descendre vers lui venant de son Seigneur, et aussi les croyants: tous ont cru en Allah, en Ses Anges, à Ses Livres et en Ses Messagers (en disant): “Nous ne faisons aucune distinction entre Ses Messagers.” Et ils ont dit: “Nous avons entendu et obéi. Seigneur! Nous implorons Ton pardon. C’est vers Toi que sera le retour.”",
    tadabbur: [
      {
        ar: "وتقديم السمع والطاعة على طلب الغفران لما أن تقدم الوسيلة على المسئول أقرب إلى الإجابة والقبول. [الألوسي: ٣/٦٩]",
        fr: "Il a placé « nous avons entendu et obéi » avant la demande de pardon, car présenter le moyen (d'approche) avant la demande est plus proche de l'exaucement et de l'acceptation. [al-Ālūsī : 3/69]",
        questionFr:
          "Question : pourquoi a-t-Il placé l'écoute et l'obéissance avant la demande de pardon ?",
        questionAr: "السؤال: لماذا قدم السمع والطاعة على طلب الغفران؟",
      },
    ],
    amal: [
      {
        ar: "اقـرأ الآيتين آخـر البـقرة في ليـلتك؛ ففيهما كـفـاية لـمن قـرأهمـا، ﴿ءَامَنَ ٱلرَّسُولُ بِمَآ أُنزِلَ إِلَيْهِ مِن رَّبِّهِۦ وَٱلْمُؤْمِنُونَ ۚ كُلٌّ ءَامَنَ بِٱللَّهِ وَمَلَٰٓئِكَتِهِۦ وَكُتُبِهِۦ وَرُسُلِهِ﴾",
        fr: "Lis les deux āyāt de la fin d'al-Baqara pendant ta nuit : elles suffisent à celui qui les lit.",
      },
      {
        ar: "احرص اليوم بعد فراغك من أي طاعة وعمل خير أن تسأل الله تعالى المغفرة، ﴿ۚ وَقَالُوا۟ سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ ٱلْمَصِيرُ﴾",
        fr: "Veille aujourd'hui, après avoir terminé tout acte d'obéissance et toute bonne œuvre, à demander pardon à Allah le Très-Haut.",
      },
      {
        ar: "اعمل اليوم عملاً صالحًا بلسانك، أو مالك، أو جوارحك، ثم ادع بدعاء؛ فهو أرجى لقبول دعائك، ﴿ۚ وَقَالُوا۟ سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ ٱلْمَصِيرُ﴾",
        fr: "Accomplis aujourd'hui une bonne œuvre par ta langue, tes biens ou tes membres, puis fais une invocation : c'est plus prometteur pour l'acceptation de ton invocation.",
      },
    ],
    tawjihat: [
      {
        ar: "السمع والطاعة لله سببٌ لنيل مغفرته سبحانه، ﴿سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ ٱلْمَصِيرُ﴾",
        fr: "L'écoute et l'obéissance envers Allah sont une cause pour obtenir Son pardon, gloire à Lui.",
      },
    ],
  },
];
