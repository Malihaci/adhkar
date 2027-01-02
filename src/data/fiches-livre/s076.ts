import type { SourateFicheLivre } from "@/data/sourate-fiche-livre";

const fiche: SourateFicheLivre = {
  surah: 76,
  pages: "267-269",
  headerAr: "السورة (مكية) عدد آياتها (٣١)",
  headerFr: "Sourate mecquoise, 31 āyāt.",
  sections: [
    {
      titleAr: "اسم السورة المباركة",
      titleFr: "Nom de la sourate bénie",
      items: [
        {
          ar: "الإنسان.",
          fr: "Al-Insān (L'Homme).",
        },
      ],
    },
    {
      titleAr: "مناسبة التسمية",
      titleFr: "Raison de ce nom",
      items: [
        {
          ar: "لأنها تتحدث عن أصل الإنسان، وكيف كان ماضيه، وكيف سيكون مستقبله.",
          fr: "Parce qu'elle parle de l'origine de l'homme, de ce qu'a été son passé et de ce que sera son avenir.",
        },
      ],
    },
    {
      titleAr: "المحور الرئيسي للسورة",
      titleFr: "Axe central de la sourate",
      items: [
        {
          ar: "تنبيه أسمى المخلوقات (الإنسان) لأسمى الغايات (الجنة).",
          fr: "Éveiller la plus noble des créatures, l'homme, au plus noble des buts, le Paradis.",
        },
      ],
    },
    {
      titleAr: "مواضيع السورة المباركة",
      titleFr: "Thèmes de la sourate bénie",
      items: [
        {
          ar: "بيان أصل الإنسان، وكيف خُلِق ﴿١، ٢﴾.",
          fr: "L'origine de l'homme, et comment il a été créé.",
          ayat: "1, 2",
        },
        {
          ar: "تهيئة الإنسان ليقوم بالتكاليف ﴿٢، ٣﴾.",
          fr: "L'homme est préparé à porter les obligations.",
          ayat: "2, 3",
        },
        {
          ar: "بيان نعيم الأبرار بتفصيل ﴿٥: ٦، ١١: ٢٢﴾.",
          fr: "Les délices des hommes pieux, en détail.",
          ayat: "5-6, 11-22",
        },
        {
          ar: "الأعمال التي استحقوا بها رحمة الله (الجنة) ﴿٧: ١٠﴾.",
          fr: "Les œuvres par lesquelles ils ont mérité la miséricorde d'Allah, le Paradis.",
          ayat: "7-10",
        },
        {
          ar: "وصف حال الكفار ﴿٤﴾.",
          fr: "L'état des mécréants.",
          ayat: "4",
        },
        {
          ar: "بيان سبب إعراض الكفار ﴿٢٧﴾.",
          fr: "La raison pour laquelle les mécréants se détournent.",
          ayat: "27",
        },
        {
          ar: "تسلية الرسول ﷺ، والشد من عزيمته.",
          fr: "La consolation du Messager ﷺ, et l'affermissement de sa résolution.",
          ayat: "23-26",
        },
      ],
    },
    {
      titleAr: "فوائد ولطائف حول السورة المباركة",
      titleFr: "Enseignements et subtilités de la sourate",
      items: [
        {
          ar: "فصَّلت السورة المباركة نعيم أهل الجنة في (١٤) آية، وتعرضت لذكر عذاب الكفار في آية واحدة، وذلك لشحذ الهمم إلى أسمى الأهداف والغايات، والتعلق والانشغال بها.",
          fr: "La sourate bénie détaille les délices des gens du Paradis en 14 āyāt, et ne mentionne le châtiment des mécréants qu'en une seule : pour stimuler les ardeurs vers les plus nobles buts, et pousser à s'y attacher et à s'en occuper.",
        },
        {
          ar: "القرآن الكريم من أكبر وسائل الثبات والصبر ﴿٢٣: ٢٦﴾.",
          fr: "Le noble Coran est l'un des plus grands moyens de fermeté et de patience.",
          ayat: "23-26",
        },
        {
          ar: "ذكرت السورة أن في الجنة ظلالاً، مع أنه لا يُرى فيها شمس (وهذا من صُنع الله البديع).",
          fr: "La sourate mentionne qu'il y a des ombrages au Paradis, alors qu'on n'y voit pas de soleil : c'est l'œuvre merveilleuse d'Allah.",
          ayat: "13-14",
        },
        {
          ar: "ما من سَعْي إلا وله جزاء، (وإذا تأملت السورة جيداً)، لم تُتعِب نفسك إلا لله، ولن تقصر أبداً في سعيك له؛ لأنه لا أفضل جزاءً منه سبحانه.",
          fr: "Tout effort a sa rétribution. Si tu médites bien la sourate, tu ne te fatigueras que pour Allah, et tu ne relâcheras jamais ton effort pour Lui : car personne ne rétribue mieux que Lui.",
          ayat: "22",
        },
        {
          ar: "وضحت السورة نقاط ضعف الإنسان:\n- ﴿لَمْ يَكُن شَيْـًٔا مَّذْكُورًا ﴿١﴾﴾.\n- ﴿نُّطْفَةٍ أَمْشَاجٍ﴾ من ماء مهين.\n- ﴿نَّبْتَلِيهِ﴾ فلا يستطيع رد قضاء الله فيه.\n- ووضحت نقاط القوة:\n- السمع ﴿فَجَعَلْنَـٰهُ سَمِيعًۢا بَصِيرًا ﴿٢﴾﴾.\n- البصر ﴿فَجَعَلْنَـٰهُ سَمِيعًۢا بَصِيرًا ﴿٢﴾﴾.\n- الهداية (الإرشاد) ﴿إِنَّا هَدَيْنَـٰهُ ٱلسَّبِيلَ﴾ (ثم تركت له حرية الاختيار).",
          fr: "La sourate montre les faiblesses de l'homme :\n– « il n'était même pas une chose mentionnable » (76:1) ;\n– « d'une goutte de sperme mélangé » (76:2), d'une eau vile ;\n– « pour le mettre à l'épreuve » (76:2) : il ne peut pas repousser ce qu'Allah a décrété pour lui.\nEt elle montre ses forces :\n– l'ouïe et la vue : « Nous l'avons fait entendant et voyant » (76:2) ;\n– la guidance (l'orientation) : « Nous l'avons guidé dans le chemin » (76:3), puis Il lui a laissé la liberté de choisir.",
          ayat: "1-3",
        },
        {
          ar: "قال تعالى: ﴿وَيُطْعِمُونَ ٱلطَّعَامَ عَلَىٰ حُبِّهِۦ مِسْكِينًا وَيَتِيمًا وَأَسِيرًا ﴿٨﴾ إِنَّمَا نُطْعِمُكُمْ لِوَجْهِ ٱللَّهِ لَا نُرِيدُ مِنكُمْ جَزَآءً وَلَا شُكُورًا ﴿٩﴾﴾\nقال ابن تيمية: من طلب من الفقراء الدعاء أو الثناء بعد الإعطاء، خرج من هذه الآية؛ ولهذا كانت عائشة (رضي الله عنها) إذا أرسلت إلى قوم بهدية، تقول للرسول: اسمع ما دَعَوا به لنا حتى ندعوا لهم بمثل ما دعوا، ويبقى أجرنا على الله.",
          fr: "Allah dit : « et offrent la nourriture, malgré son amour, au pauvre, à l'orphelin et au prisonnier (disant) : \"C'est pour le visage d'Allah que nous vous nourrissons : nous ne voulons de vous ni récompense ni gratitude » (76:8-9)\nIbn Taymiyya a dit : celui qui demande aux pauvres une invocation ou un éloge après leur avoir donné sort du cadre de cette āyah. C'est pourquoi ʿĀʾisha (qu'Allah l'agrée), quand elle envoyait un cadeau à des gens, disait au messager : « Écoute ce qu'ils invoquent pour nous, afin que nous invoquions pour eux la même chose, et que notre récompense reste auprès d'Allah. »",
          ayat: "8-9",
          refAr: "مجموع الفتاوى",
          refFr: "Ibn Taymiyya, Majmūʿ al-Fatāwā (selon ʿĀdil Muḥammad Khalīl)",
        },
        {
          ar: "مَع كَثْرة مَهَامِّه ﷺ، قال له رَبُّه ﴿وَمِنَ ٱلَّيْلِ فَٱسْجُدْ لَهُۥ وَسَبِّحْهُ لَيْلًا طَوِيلًا ﴿٢٦﴾﴾ فهي أكثرُ ما يُعِينُ العَبْد على التوفيق والثبات.",
          fr: "Malgré ses nombreuses tâches ﷺ, son Seigneur lui a dit : « et prosterne-toi devant Lui une partie de la nuit ; et glorifie Le de longues [heures] pendant la nuit » (76:26) C'est ce qui aide le plus le serviteur à réussir et à rester ferme.",
          ayat: "26",
        },
        {
          ar: "ما أعظم صِدْق النية، ﴿لَا نُرِيدُ مِنكُمْ جَزَآءً وَلَا شُكُورًا ﴿٩﴾﴾\nقال مجاهد: أما والله ما قالوه بألسنتهم، ولكن عَلِم اللهُ به مِنْ قلوبهم، فَأَثْنَى عليهم به.",
          fr: "Que la sincérité de l'intention est grande ! « nous ne voulons de vous ni récompense ni gratitude » (76:9).\nMujāhid a dit : « Par Allah, ils ne l'ont pas dit avec leurs langues, mais Allah l'a su de leurs cœurs, et les en a loués. »",
          ayat: "9",
        },
        {
          ar: "﴿وَيُطْعِمُونَ ٱلطَّعَامَ عَلَىٰ حُبِّهِۦ﴾ لا يُترك محبوبٌ، إلاّ لِمَحْبوبٍ أَجَل، وأَعْظَم مِنْه، فكيف إنْ كان المحبوب، هو الله، هنا يَصْغُر كُلُّ شيء.",
          fr: "« et offrent la nourriture, malgré son amour » (76:8) : on ne laisse une chose aimée que pour une chose aimée plus grande et plus noble ; alors, quand l'Aimé est Allah, tout le reste devient petit.",
          ayat: "8",
        },
        {
          ar: "عندما تَهِمُّ بتصوير إحْسانك مع محْتاج تَذَكَّرْ هذه الآية، ﴿إِنَّمَا نُطْعِمُكُمْ لِوَجْهِ ٱللَّهِ لَا نُرِيدُ مِنكُمْ جَزَآءً وَلَا شُكُورًا ﴿٩﴾﴾.",
          fr: "Quand tu as envie de photographier ta bonne action envers quelqu'un dans le besoin, souviens-toi de cette āyah : « (disant) : \"C'est pour le visage d'Allah que nous vous nourrissons : nous ne voulons de vous ni récompense ni gratitude » (76:9)",
          ayat: "9",
        },
      ],
    },
  ],
};

export default fiche;
