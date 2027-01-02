import type { SourateFicheLivre } from "@/data/sourate-fiche-livre";

const fiche: SourateFicheLivre = {
  surah: 25,
  pages: "123-126",
  headerAr: "السورة (مكية)، آياتها (٧٧)",
  headerFr: "Sourate mecquoise, 77 āyāt.",
  sections: [
    {
      titleAr: "اسم السورة المباركة",
      titleFr: "Nom de la sourate bénie",
      items: [
        {
          ar: "الفرقان.",
          fr: "Al-Furqān (Le Discernement).",
        },
      ],
    },
    {
      titleAr: "مناسبة التسمية",
      titleFr: "Raison de ce nom",
      items: [
        {
          ar: "لأن السورة افتتحت بذكر الفرقان (كتاب الله)، وأنه أنزل للتفريق بين الحق والباطل.",
          fr: "Parce que la sourate s'ouvre par la mention du Furqān (le Livre d'Allah), descendu pour séparer la vérité du faux.",
          ayat: "1",
        },
      ],
    },
    {
      titleAr: "موافقة أول السورة لآخرها",
      titleFr: "Accord entre le début et la fin de la sourate",
      items: [
        {
          ar: "بدأت بذكر المشركين ﴿وَٱتَّخَذُوا۟ مِن دُونِهِۦٓ ءَالِهَةً لَّا يَخْلُقُونَ شَيْـًٔا وَهُمْ يُخْلَقُونَ وَلَا يَمْلِكُونَ لِأَنفُسِهِمْ ضَرًّا وَلَا نَفْعًا وَلَا يَمْلِكُونَ مَوْتًا وَلَا حَيَوٰةً وَلَا نُشُورًا ﴿٣﴾﴾.\n- وختمت بذكر المتقين ﴿وَعِبَادُ ٱلرَّحْمَـٰنِ ٱلَّذِينَ يَمْشُونَ عَلَى ٱلْأَرْضِ هَوْنًا وَإِذَا خَاطَبَهُمُ ٱلْجَـٰهِلُونَ قَالُوا۟ سَلَـٰمًا ﴿٦٣﴾ وَٱلَّذِينَ يَبِيتُونَ لِرَبِّهِمْ سُجَّدًا وَقِيَـٰمًا ﴿٦٤﴾ وَٱلَّذِينَ يَقُولُونَ رَبَّنَا ٱصْرِفْ عَنَّا عَذَابَ جَهَنَّمَ ۖ إِنَّ عَذَابَهَا كَانَ غَرَامًا ﴿٦٥﴾ إِنَّهَا سَآءَتْ مُسْتَقَرًّا وَمُقَامًا ﴿٦٦﴾ وَٱلَّذِينَ إِذَآ أَنفَقُوا۟ لَمْ يُسْرِفُوا۟ وَلَمْ يَقْتُرُوا۟ وَكَانَ بَيْنَ ذَٰلِكَ قَوَامًا ﴿٦٧﴾ وَٱلَّذِينَ لَا يَدْعُونَ مَعَ ٱللَّهِ إِلَـٰهًا ءَاخَرَ وَلَا يَقْتُلُونَ ٱلنَّفْسَ ٱلَّتِى حَرَّمَ ٱللَّهُ إِلَّا بِٱلْحَقِّ وَلَا يَزْنُونَ ۚ وَمَن يَفْعَلْ ذَٰلِكَ يَلْقَ أَثَامًا ﴿٦٨﴾ يُضَـٰعَفْ لَهُ ٱلْعَذَابُ يَوْمَ ٱلْقِيَـٰمَةِ وَيَخْلُدْ فِيهِۦ مُهَانًا ﴿٦٩﴾ إِلَّا مَن تَابَ وَءَامَنَ وَعَمِلَ عَمَلًا صَـٰلِحًا فَأُو۟لَـٰٓئِكَ يُبَدِّلُ ٱللَّهُ سَيِّـَٔاتِهِمْ حَسَنَـٰتٍ ۗ وَكَانَ ٱللَّهُ غَفُورًا رَّحِيمًا ﴿٧٠﴾ وَمَن تَابَ وَعَمِلَ صَـٰلِحًا فَإِنَّهُۥ يَتُوبُ إِلَى ٱللَّهِ مَتَابًا ﴿٧١﴾ وَٱلَّذِينَ لَا يَشْهَدُونَ ٱلزُّورَ وَإِذَا مَرُّوا۟ بِٱللَّغْوِ مَرُّوا۟ كِرَامًا ﴿٧٢﴾ وَٱلَّذِينَ إِذَا ذُكِّرُوا۟ بِـَٔايَـٰتِ رَبِّهِمْ لَمْ يَخِرُّوا۟ عَلَيْهَا صُمًّا وَعُمْيَانًا ﴿٧٣﴾ وَٱلَّذِينَ يَقُولُونَ رَبَّنَا هَبْ لَنَا مِنْ أَزْوَٰجِنَا وَذُرِّيَّـٰتِنَا قُرَّةَ أَعْيُنٍ وَٱجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا ﴿٧٤﴾ أُو۟لَـٰٓئِكَ يُجْزَوْنَ ٱلْغُرْفَةَ بِمَا صَبَرُوا۟ وَيُلَقَّوْنَ فِيهَا تَحِيَّةً وَسَلَـٰمًا ﴿٧٥﴾ خَـٰلِدِينَ فِيهَا ۚ حَسُنَتْ مُسْتَقَرًّا وَمُقَامًا ﴿٧٦﴾﴾.\nوذلك لبيان الفرق في أوصافهم، ومصير كل منهم.",
          fr: "Elle commence par la mention des associateurs : « Mais ils ont adopté en dehors de Lui des divinités qui, étant elles-mêmes créées, ne créent rien, et qui ne possèdent la faculté de faire ni le mal ni le bien pour elles-mêmes, et qui ne sont maîtresses ni de la mort, ni de la vie, ni de la résurrection » (25:3)\nEt elle se termine par la mention des pieux : « Les serviteurs du Tout Miséricordieux sont ceux qui marchent humblement sur Terre, et qui, lorsque les ignorants s'adressent à eux, disent : \"Paix (Salâm) et ceux qui passent les nuits prosternés et debout devant leur Seigneur et ceux qui disent : “Notre Seigneur! Écarte de nous le châtiment de l'Enfer !” Certes, son châtiment est permanent Quel mauvais gîte et lieu de séjour Et ceux qui, lorsqu'ils dépensent, ne sont ni prodigues ni avares mais se tiennent au juste milieu Et ceux qui n'invoquent pas d'autre dieu avec Allah et ne tuent pas la vie qu'Allah a rendue sacrée, sauf de bon droit ; et qui ne commettent pas de fornication, car quiconque fait cela encourra une punition Le châtiment lui sera doublé, au Jour de la Résurrection, et il y demeurera éternellement couvert d'ignominie sauf celui qui se repent, croit et accomplit une bonne œuvre, alors ceux-là Allah changera leurs mauvaises actions en bonnes, et Allah est Pardonneur et Miséricordieux et quiconque se repent et accomplit une bonne œuvre, alors c'est vers Allah qu'aboutira son retour Et ceux qui ne portent pas de faux témoignages ; et qui, lorsqu'ils passent auprès d'une frivolité, s'en écartent noblement et ceux qui lorsque les versets de leur Seigneur leur sont rappelés, ne deviennent ni sourds ni aveugles et ceux qui disent : “Notre Seigneur! Donne-nous, en nos épouses et nos descendants, la joie des yeux, et fais de nous un guide pour les pieux !” Ceux-là auront pour récompense un lieu élevé [du Paradis] pour prix de leur endurance, et ils y seront accueillis avec le salut et la paix pour y demeurer éternellement. Quel beau gîte et lieu de séjour » (25:63-76)\nCela pour montrer la différence entre leurs qualités et le sort de chacun.",
          ayat: "3, 63-76",
        },
      ],
    },
    {
      titleAr: "المحور الرئيسي للسورة",
      titleFr: "Axe central de la sourate",
      items: [
        {
          ar: "القرآن فرقان بين الحق والباطل.",
          fr: "Le Coran est un discernement entre la vérité et le faux.",
        },
      ],
    },
    {
      titleAr: "مواضيع السورة المباركة",
      titleFr: "Thèmes de la sourate bénie",
      items: [
        {
          ar: "إثبات أن القرآن حق منزل على النبي ﷺ بالحق، ودلائل صدق النبي ﷺ.",
          fr: "La preuve que le Coran est une vérité descendue sur le Prophète ﷺ avec la vérité, et les preuves de la véracité du Prophète ﷺ.",
        },
        {
          ar: "إثبات البعث والجزاء، وتبشير المؤمنين بالجنة، وإنذار الكافرين بالنار.",
          fr: "La preuve de la résurrection et de la rétribution ; l'annonce du Paradis aux croyants et l'avertissement du Feu aux mécréants.",
        },
        {
          ar: "إثبات وحدانية الله تعالى، وتفرده بالخلق، وتنزيهه سبحانه بالأدلة العقلية.",
          fr: "La preuve de l'unicité d'Allah, exalté soit-Il, de Son exclusivité dans la création, et de Sa transcendance, gloire à Lui, par des arguments rationnels.",
        },
        {
          ar: "التنويه بصفات المؤمنين.",
          fr: "L'éloge des qualités des croyants.",
          ayat: "63-76",
        },
      ],
    },
    {
      titleAr: "فوائد ولطائف حول السورة المباركة",
      titleFr: "Enseignements et subtilités de la sourate",
      items: [
        {
          ar: "جاءت لفظة (تبارك) في بداية كل دعامة من دعامات السورة (نزول الفرقان بالحق – بشارة المؤمنين بالجنة والكافرين بالنار – إثبات وحدانية الله تعالى).",
          fr: "Le mot « Tabāraka » (Béni soit…) vient au début de chacun des piliers de la sourate : la descente du Furqān avec la vérité ; l'annonce du Paradis aux croyants et du Feu aux mécréants ; la preuve de l'unicité d'Allah, exalté soit-Il.",
          ayat: "1, 10, 61",
        },
        {
          ar: "القرآن الكريم سبب لكل خير لمن أراد الخير.\n- من أراد الثبات فعليه بالقرآن ﴿٣٢﴾.\n- من أراد تفسير الأمور وبيان حقيقتها فعليه بالقرآن ﴿٣٣﴾.\n- من أراد التذكرة والموعظة فعليه بالقرآن ﴿٥٠﴾.\n- من أراد الجهاد فعليه بالقرآن ﴿٥٢﴾.\n- من أراد الدعوة وإنذار الناس فعليه بالقرآن ﴿١﴾.",
          fr: "Le noble Coran est cause de tout bien pour qui veut le bien :\n– celui qui veut la fermeté, qu'il s'attache au Coran (āyah 32) ;\n– celui qui veut l'explication des choses et la clarté sur leur réalité, qu'il s'attache au Coran (āyah 33) ;\n– celui qui veut le rappel et l'exhortation, qu'il s'attache au Coran (āyah 50) ;\n– celui qui veut l'effort dans le sentier d'Allah, qu'il s'attache au Coran (āyah 52) ;\n– celui qui veut appeler à Allah et avertir les gens, qu'il s'attache au Coran (āyah 1).",
          ayat: "1, 32, 33, 50, 52",
        },
        {
          ar: "قال تعالى ﴿إِلَّا مَن تَابَ وَءَامَنَ وَعَمِلَ عَمَلًا صَـٰلِحًا فَأُو۟لَـٰٓئِكَ يُبَدِّلُ ٱللَّهُ سَيِّـَٔاتِهِمْ حَسَنَـٰتٍ ۗ وَكَانَ ٱللَّهُ غَفُورًا رَّحِيمًا ﴿٧٠﴾﴾.\nاختلف العلماء في معنى تبديل السيئات إلى حسنات على قولين:\n(الأول): يُبدِّل الله تعالى أعمالهم السيئة قبل التوبة إلى أعمال صالحة بعد التوبة.\n- يُبدِّل الشرك إلى إخلاص.\n- يبدل الفجور إلى عفة وإحصان.\n- يبدل عبادة الأوثان إلى عبادة الله الأحد.\n(الثاني): يبدِّل الله تعالى السيئات في الصحائف إلى حسنات تبديلاً حقيقياً.\nويشهد له قول النبي: «ليتمنَّين أقوام لو أكثروا من السيئات، قال: بم يا رسول الله؟ قال: الذين بدَّل الله سيئاتهم حسنات».",
          fr: "Allah dit : « sauf celui qui se repent, croit et accomplit une bonne œuvre, alors ceux-là Allah changera leurs mauvaises actions en bonnes, et Allah est Pardonneur et Miséricordieux » (25:70)\nLes savants ont deux avis sur le sens du changement des mauvaises actions en bonnes :\n1. Allah, exalté soit-Il, change leurs mauvaises œuvres d'avant le repentir en bonnes œuvres après le repentir : Il change l'association en sincérité, la débauche en chasteté et en vertu, l'adoration des idoles en adoration d'Allah l'Unique.\n2. Allah, exalté soit-Il, change réellement les mauvaises actions inscrites dans les registres en bonnes actions.\nEn faveur de ce second avis, la parole du Prophète : « Des gens souhaiteront avoir commis davantage de mauvaises actions. » On demanda : « Pourquoi, ô Messager d'Allah ? » Il dit : « Ce sont ceux dont Allah a changé les mauvaises actions en bonnes. »",
          ayat: "70",
          refAr: "رواه الحاكم وصححه الألباني (الصحيحة: ٢١٧٧)",
          refFr: "Rapporté par al-Ḥākim, authentifié par al-Albānī ; as-Silsila aṣ-Ṣaḥīḥa n° 2177 (selon ʿĀdil Muḥammad Khalīl)",
        },
        {
          ar: "﴿وَجَعَلْنَا بَعْضَكُمْ لِبَعْضٍ فِتْنَةً أَتَصْبِرُونَ ۗ وَكَانَ رَبُّكَ بَصِيرًا ﴿٢٠﴾﴾.\nأي أن الدنيا دار بلاء وامتحان، فأراد الله سبحانه أن يجعل بعض العبيد فتنة لبعض على العموم، في جميع الناس، فالصحيح فتنة للمريض، والغني فتنة للفقير، والفقير الصابر فتنة للغني، والحليم فتنة لسريع الغضب، والقوي فتنة للضعيف، والبصير فتنة للأعمى، وصاحب العيال فتنة للعقيم... وهكذا.\nوأنشد بعضهم:\nصغيرٌ يطلب الكِبَرَ ... وشيخ وَدَّ لو صَغِرَ\nورَبُّ المال في تَعبٍ ... وفي تعبٍ مَن افْتَقرَ\nوذو الأولاد مهمومٌ ... وطالِبُهُم قد انْفَطرَ\nومَنْ فَقَدَ الجمالَ شَكَى ... وقد يشكو الذي بَهَرَ\nفهل حاروا مع الأَقْدارِ ... أَمْ هُمْ حَيَّروا القَدرَ",
          fr: "« Et Nous avons fait de certains d'entre vous une épreuve pour les autres — endurerez-vous avec constance ? — Et ton Seigneur demeure Clairvoyant » (25:20).\nC'est-à-dire : ce monde est une demeure d'épreuve et d'examen. Allah, gloire à Lui, a voulu faire de certains serviteurs une épreuve pour d'autres, de façon générale, parmi tous les gens : le bien-portant est une épreuve pour le malade, le riche pour le pauvre, le pauvre patient pour le riche, l'homme longanime pour celui qui s'emporte vite, le fort pour le faible, le voyant pour l'aveugle, celui qui a des enfants pour celui qui n'en a pas… et ainsi de suite.\nQuelqu'un a dit en vers (traduction libre) :\nLe petit veut être grand, et le vieillard voudrait être petit ;\nle riche est dans la peine, et dans la peine aussi celui qui s'appauvrit ;\nle père d'enfants est soucieux, et celui qui en veut a le cœur brisé ;\nqui a perdu la beauté se plaint, et celui qui éblouit se plaint aussi :\nsont-ils désemparés face au destin, ou est-ce eux qui ont dérouté le destin ?",
          ayat: "20",
          refAr: "القرطبي بتصرف",
          refFr: "Al-Qurṭubī, adapté (selon ʿĀdil Muḥammad Khalīl) ; vers d'un auteur non nommé",
        },
      ],
    },
  ],
};

export default fiche;
