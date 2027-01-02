import type { SourateFicheLivre } from "@/data/sourate-fiche-livre";

const fiche: SourateFicheLivre = {
  surah: 9,
  pages: "66-70",
  headerAr: "السورة (مدنية)، عدد آياتها (١٢٩)",
  headerFr: "Sourate médinoise, 129 āyāt.",
  sections: [
    {
      titleAr: "أسماء السورة المباركة",
      titleFr: "Noms de la sourate bénie",
      items: [
        {
          ar: "التوبة – براءة – المُقَشْقِشة – الفاضحة – المُبعثِرة – البحوث – المُدمْدِمة.",
          fr: "At-Tawba (Le Repentir) – Barāʾa (Le Désaveu) – Al-Muqashqisha (Celle qui délivre) – Al-Fāḍiḥa (Celle qui dévoile) – Al-Mubaʿthira (Celle qui met au jour) – Al-Buḥūth (Celle qui fouille) – Al-Mudamdima (Celle qui anéantit).",
        },
      ],
    },
    {
      titleAr: "مناسبة التسمية",
      titleFr: "Raison de ces noms",
      items: [
        {
          ar: "التوبة: لكثرة ما ذكر فيها من الدعوة إلى التوبة والأمر بها والحض عليها. وأن التوبة أحب إلى الله سبحانه من تعذيب عباده.",
          fr: "At-Tawba : à cause des nombreux appels au repentir qu'elle contient, de l'ordre de se repentir et de l'encouragement à le faire ; et parce que le repentir est plus aimé d'Allah, gloire à Lui, que le châtiment de Ses serviteurs.",
        },
        {
          ar: "براءة: لأنها بدأت بالبراءة من المشركين.",
          fr: "Barāʾa : parce qu'elle commence par le désaveu des associateurs.",
          ayat: "1",
        },
        {
          ar: "المُقَشْقِشة: المُخلِّصة لأنها تخلص صاحبها من النفاق والشرك.",
          fr: "Al-Muqashqisha : celle qui délivre, car elle délivre celui qui la suit de l'hypocrisie et de l'association.",
        },
        {
          ar: "الفاضحة: لأنها فضحت المنافقين.",
          fr: "Al-Fāḍiḥa : parce qu'elle a dévoilé les hypocrites.",
        },
        {
          ar: "المُبعثِرة: بعثرت مساوئهم.",
          fr: "Al-Mubaʿthira : elle a mis au jour leurs vices.",
        },
        {
          ar: "البحوث: لأنها بحثت في قلوب المنافقين والمشركين وأخرجت ما فيها.",
          fr: "Al-Buḥūth : parce qu'elle a fouillé les cœurs des hypocrites et des associateurs et en a fait sortir ce qu'ils contenaient.",
        },
        {
          ar: "المُدمْدِمة: أي المهلكة – لأنها كانت سبباً في هلاك المشركين.",
          fr: "Al-Mudamdima : celle qui fait périr, parce qu'elle a été cause de la perte des associateurs.",
        },
      ],
    },
    {
      titleAr: "مما جاء في فضلها",
      titleFr: "Ce qui est rapporté sur son mérite",
      items: [
        {
          ar: "قال ﷺ: «من أخذ السبع الطوال فهو حَبْرٌ»\nوالسبع الطوال هن: البقرة – آل عمران – النساء – المائدة – الأنعام – الأعراف – (التوبة).",
          fr: "Le Prophète ﷺ a dit : « Celui qui prend les sept longues est un savant. »\nLes sept longues sont : al-Baqara, Āl ʿImrān, an-Nisāʾ, al-Māʾida, al-Anʿām, al-Aʿrāf, at-Tawba.",
          refAr: "رواه أحمد (الصحيحة: ٢٣٠٥)",
          refFr: "Rapporté par Aḥmad ; as-Silsila aṣ-Ṣaḥīḥa n° 2305 (selon ʿĀdil Muḥammad Khalīl)",
        },
      ],
    },
    {
      titleAr: "موافقة أول السورة لآخرها",
      titleFr: "Accord entre le début et la fin de la sourate",
      items: [
        {
          ar: "بدأت السورة بالبراءة من المشركين وبقتال الذين تولوا منهم واستحقوا القتال.\n﴿بَرَآءَةٌ مِّنَ ٱللَّهِ وَرَسُولِهِۦٓ إِلَى ٱلَّذِينَ عَـٰهَدتُّم مِّنَ ٱلْمُشْرِكِينَ ﴿١﴾﴾\n﴿فَإِذَا ٱنسَلَخَ ٱلْأَشْهُرُ ٱلْحُرُمُ فَٱقْتُلُوا۟ ٱلْمُشْرِكِينَ حَيْثُ وَجَدتُّمُوهُمْ وَخُذُوهُمْ وَٱحْصُرُوهُمْ وَٱقْعُدُوا۟ لَهُمْ كُلَّ مَرْصَدٍ ۚ فَإِن تَابُوا۟ وَأَقَامُوا۟ ٱلصَّلَوٰةَ وَءَاتَوُا۟ ٱلزَّكَوٰةَ فَخَلُّوا۟ سَبِيلَهُمْ ۚ إِنَّ ٱللَّهَ غَفُورٌ رَّحِيمٌ ﴿٥﴾﴾.\n- وخُتِمت بالإعراض عن المشركين، الذين تولوا، ولم يستحقوا القتال والاستعانة عليهم بالله تعالى:\n﴿فَإِن تَوَلَّوْا۟ فَقُلْ حَسْبِىَ ٱللَّهُ لَآ إِلَـٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ ٱلْعَرْشِ ٱلْعَظِيمِ ﴿١٢٩﴾﴾.\n- وذلك لبيان عَدْل الإسلام في التعامل مع المشركين.",
          fr: "La sourate commence par le désaveu des associateurs et par le combat contre ceux d'entre eux qui se sont détournés et ont mérité d'être combattus.\n« Désaveu de la part d'Allah et de Son Messager à l'égard des polythéistes avec qui vous avez conclu un pacte » (9:1)\n« Après que les mois sacrés expirent, tuez les polythéistes où que vous les trouviez. Capturez-les, assiégez-les et guettez-les dans toute embuscade. Si ensuite ils se repentent, accomplissent la prière (As-Salât) et acquittent l'aumône (Az-Zakât), alors laissez-leur la voie libre, car Allah est Pardonneur et Miséricordieux » (9:5)\nEt elle se termine par le fait de se détourner des associateurs qui se sont détournés sans avoir mérité d'être combattus, en demandant l'aide d'Allah, exalté soit-Il, contre eux :\n« Alors, s'ils se détournent, dis : \"Allah me suffit ! Il n'y a de divinité que Lui. En Lui je place ma confiance; et Il est Seigneur du Trône immense » (9:129)\nCela pour montrer la justice de l'islam dans ses rapports avec les associateurs.",
          ayat: "1, 5, 129",
        },
      ],
    },
    {
      titleAr: "المحور الرئيسي للسورة",
      titleFr: "Axe central de la sourate",
      items: [
        {
          ar: "البراءة من المشركين، وفتح باب التوبة للجميع.",
          fr: "Le désaveu des associateurs, et la porte du repentir ouverte à tous.",
        },
      ],
    },
    {
      titleAr: "مواضيع السورة المباركة",
      titleFr: "Thèmes de la sourate bénie",
      items: [
        {
          ar: "العلاقة بين المسلمين والمشركين، وذلك في ترتيب وسياق رائع:\n- التبرؤ منهم قلبياً ومما يعتقدون ﴿١﴾.\n- وفاء العهود التي بيننا وبينهم ﴿٤، ٧﴾.\n- دعوتهم إلى الحق، واستغلال وتحيُّن الفرص لذلك ﴿٦﴾.\n- قتال المعاندين منهم، الذين يصدون عن سبيل الله ﴿١٢: ١٤﴾.\n- إعطاء الأمان لمن طلبه منهم ﴿٦﴾.\n- ترك قتال من خضع للمسلمين، وإن لم يؤمن، والكف عنهم ﴿٢٩، ١٢٩﴾.",
          fr: "La relation entre les musulmans et les associateurs, présentée dans un ordre et un enchaînement admirables :\n– se désavouer d'eux par le cœur et de ce qu'ils croient (āyah 1) ;\n– respecter les pactes conclus entre nous et eux (āyāt 4, 7) ;\n– les appeler à la vérité, en saisissant et en guettant les occasions de le faire (āyah 6) ;\n– combattre les obstinés parmi eux, qui détournent du sentier d'Allah (āyāt 12-14) ;\n– accorder la protection à celui d'entre eux qui la demande (āyah 6) ;\n– ne pas combattre celui qui se soumet aux musulmans, même s'il ne croit pas, et s'abstenir de l'attaquer (āyāt 29, 129).",
          ayat: "1-14, 29, 129",
        },
        {
          ar: "أهمية الجهاد في سبيل الله والترغيب فيه، والترهيب من التثاقل عنه.",
          fr: "L'importance du combat dans le sentier d'Allah, l'encouragement à y participer, et l'avertissement contre la lourdeur à y aller.",
          ayat: "38, 39",
        },
        {
          ar: "جُرم النفاق والمنافقين وفضح صفاتهم ودسائسهم.",
          fr: "Le crime de l'hypocrisie et des hypocrites, et le dévoilement de leurs caractères et de leurs intrigues.",
        },
        {
          ar: "بيان مصارف الزكاة وهي أحد أعمدة الجهاد.",
          fr: "Les bénéficiaires de la zakāt, qui est l'un des piliers de l'effort dans le sentier d'Allah.",
          ayat: "60",
        },
        {
          ar: "البيعة مع الله تعالى لتحقيق مقصد الخلافة، وإعلاء دينه سبحانه.",
          fr: "Le pacte d'allégeance avec Allah, exalté soit-Il, pour réaliser le but de la lieutenance sur terre et élever Sa religion, gloire à Lui.",
          ayat: "111",
        },
      ],
    },
    {
      titleAr: "فوائد ولطائف حول السورة المباركة",
      titleFr: "Enseignements et subtilités de la sourate",
      items: [
        {
          ar: "جاءت هذه السورة المباركة في ترتيب المصحف بعد الأنفال (غزوة بدر) مع أن وقت نزولها بعد (غزوة تبوك)... وذلك ليتأمل القارئ الفرق بين الغزوتين، وأسباب النصر فيها.",
          fr: "Dans l'ordre du Muṣḥaf, cette sourate bénie vient après al-Anfāl (la bataille de Badr), alors qu'elle a été révélée après l'expédition de Tabūk… Cela pour que le lecteur médite la différence entre les deux expéditions et les causes de la victoire.",
        },
        {
          ar: "بالرغم من أن السورة مليئة بالتهديد والوعيد الشديد للكفار والمنافقين، إلا أنها فتحت باب التوبة لهم.",
          fr: "Bien que la sourate soit pleine de menaces et d'avertissements sévères pour les mécréants et les hypocrites, elle leur ouvre la porte du repentir.",
        },
        {
          ar: "وردت لفظة (التوبة) ومشتقاتها (١٧) مرة لتكون بذلك أكثر سورة في القرآن تضمنت هذه اللفظة؛ للدلالة على سعة رحمة الله بعباده.",
          fr: "Le mot « tawba » et ses dérivés y apparaissent 17 fois, ce qui en fait la sourate du Coran qui contient le plus ce mot : signe de l'immensité de la miséricorde d'Allah envers Ses serviteurs.",
        },
        {
          ar: "فتحت السورة المباركة باب التوبة للجميع من خلال آياتها:\n- توبة المشركين المحاربين ﴿٥، ١٠، ١١، ١٥﴾.\n- توبة المؤمنين المتخاذلين ﴿٢٤، ٢٧﴾.\n- التوبة من عدم التوكل على الله ﴿٢٧﴾.\n- توبة المنافقين والمرتدين ﴿٧٤﴾.\n- توبة المترددين ﴿١٠٢﴾.\n- توبة الله على النبي ﷺ وأصحابه الكرام ﴿١١٧﴾.\n- توبة المتخلفين عن الغزو ﴿١١٨﴾.",
          fr: "La sourate bénie ouvre la porte du repentir à tous à travers ses āyāt :\n– le repentir des associateurs qui combattent (āyāt 5, 10, 11, 15) ;\n– le repentir des croyants qui se dérobent (āyāt 24, 27) ;\n– le repentir du manque de confiance en Allah (āyah 27) ;\n– le repentir des hypocrites et des apostats (āyah 74) ;\n– le repentir des hésitants (āyah 102) ;\n– Allah accueille le repentir du Prophète ﷺ et de ses nobles Compagnons (āyah 117) ;\n– le repentir de ceux qui étaient restés en arrière de l'expédition (āyah 118).",
        },
        {
          ar: "كانت سورة التوبة آخر ما نزل كاملاً على النبي ﷺ في حجة الوداع، والتوبة لا تفارق العبد في طريقه إلى الله، فهي معه ويحتاجها في أول طريقه، وفي أوسط طريقه، وفي آخر طريقه إلى الله، فسبحان الله التواب الرحيم.",
          fr: "La sourate at-Tawba est la dernière sourate révélée complète au Prophète ﷺ, lors du pèlerinage d'adieu. Le repentir ne quitte pas le serviteur sur son chemin vers Allah : il l'accompagne, et il en a besoin au début de son chemin, au milieu et à la fin de son chemin vers Allah. Gloire à Allah, Celui qui accueille le repentir, le Très-Miséricordieux.",
        },
        {
          ar: "قال تعالى: ﴿إِنَّ ٱللَّهَ ٱشْتَرَىٰ مِنَ ٱلْمُؤْمِنِينَ أَنفُسَهُمْ وَأَمْوَٰلَهُم بِأَنَّ لَهُمُ ٱلْجَنَّةَ﴾.\nقدَّم الله تعالى الأنفس على الأموال هنا؛ لأن الأنفس هي المشتراة وهي أساس العقد، والمال تَبعٌ لها، فإذا مَلكْت النفس مَلكْت مالَها.",
          fr: "Allah dit : « Certes, Allah a acheté des croyants, leurs personnes et leurs biens en échange du Paradis » (9:111).\nAllah, exalté soit-Il, a mentionné ici les personnes avant les biens, car ce sont les personnes qui sont achetées et elles sont le fondement du contrat ; les biens les suivent : si tu possèdes la personne, tu possèdes ses biens.",
          ayat: "111",
          refAr: "ابن القيم / التفسير القيم بتصرف يسير",
          refFr: "Ibn al-Qayyim, at-Tafsīr al-Qayyim (légèrement adapté, selon ʿĀdil Muḥammad Khalīl)",
        },
        {
          ar: "قال تعالى: ﴿إِنَّكُمْ رَضِيتُم بِٱلْقُعُودِ أَوَّلَ مَرَّةٍ فَٱقْعُدُوا۟ مَعَ ٱلْخَـٰلِفِينَ ﴿٨٣﴾﴾: من تهاون بأمر الله إذا حضر وقته، عاقبه الله بعدم التوفيق لمرضاته بعد ذلك.",
          fr: "Allah dit : « Vous avez été plus contents de rester chez vous la première fois. Demeurez donc chez vous en compagnie de ceux qui se tiennent à l'arrière » (9:83) : celui qui néglige l'ordre d'Allah quand son moment arrive, Allah le punit en ne l'aidant plus, ensuite, à faire ce qui Lui plaît.",
          ayat: "83",
        },
        {
          ar: "لماذا لا يوجد (بسم الله الرحمن الرحيم) في بداية السورة؟\nسأل ابن عباس (رضي الله عنهما) هذا السؤال لعثمان بن عفان (رضي الله عنه) فقال له: «إنَّ رسول الله ﷺ كان إذا نزل عليه الشيء، يدعو بعض من يكتب عنده، فيقول: ضعوا هذه في السورة التي فيها كذا وكذا، وكانت (الأنفال) من أول ما نزل بالمدينة، و(براءة) من آخر القرآن، وكانت قصتها شبيهة بقصتها، وقُبِض رسول الله ﷺ ولم يُبيِّن لنا أنها منها، فظننت أنها منها فَمِن ثَمَّ قرنت بينهما، ولم أكتب بينهما سطر (بسم الله الرحمن الرحيم)».",
          fr: "Pourquoi la sourate ne commence-t-elle pas par « Bismillāh ar-Raḥmān ar-Raḥīm » ?\nIbn ʿAbbās (qu'Allah les agrée) posa cette question à ʿUthmān ibn ʿAffān (qu'Allah l'agrée), qui lui répondit : « Quand quelque chose était révélé au Messager d'Allah ﷺ, il appelait l'un de ceux qui écrivaient pour lui et disait : “Placez ceci dans la sourate où l'on mentionne telle et telle chose.” Al-Anfāl fut parmi les premières révélées à Médine, et Barāʾa parmi les dernières du Coran ; leurs contenus se ressemblaient. Le Messager d'Allah ﷺ mourut sans nous avoir précisé si elle en faisait partie ; j'ai pensé qu'elle en faisait partie. C'est pourquoi je les ai mises l'une à côté de l'autre, sans écrire entre elles la ligne “Bismillāh ar-Raḥmān ar-Raḥīm”. »",
          refAr: "رواه الترمذي والنسائي والحاكم (مرقاة المصابيح: ٢٢٢٢) – حديث ضعيف",
          refFr: "Rapporté par at-Tirmidhī, an-Nasāʾī et al-Ḥākim ; Mirqāt al-Mafātīḥ n° 2222, selon ʿĀdil Muḥammad Khalīl, « أول مرة أتدبر القرآن ». Hadith faible (ḍaʿīf).",
        },
      ],
    },
  ],
};

export default fiche;
