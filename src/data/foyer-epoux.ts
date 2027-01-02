/**
 * Chapitre « Le mari » (Foyer & comportement). Contenu hors ligne.
 * Traductions françaises : BROUILLON à relire. Hadiths : texte copié des recueils
 * numérisés (fawazahmed0/hadith-api) ; versets : api.quran.com (uthmani).
 */
import type { Fiche } from "@/data/foyer-epouse";

export const FICHES_EPOUX: Fiche[] = [
  {
    "id": "epoux-droits",
    "titre": "Les droits de l'épouse",
    "pourquoi": "Ce qu'elle a sur lui est un droit, pas une faveur.",
    "chapitre": "Tu préserveras ses droits",
    "preuves": [
      {
        "type": "coran",
        "key": "4:19",
        "fr": "Vivez avec elles convenablement. Si vous avez de l'aversion pour elles, il se peut que vous détestiez une chose où Allah a mis un grand bien.",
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
        "type": "coran",
        "key": "4:4",
        "fr": "Donnez aux femmes leur dot de bonne grâce ; si elles vous en abandonnent une partie de bon cœur, profitez-en.",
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
        "type": "hadith",
        "ar": "قُلْتُ يَا رَسُولَ اللَّهِ مَا حَقُّ زَوْجَةِ أَحَدِنَا عَلَيْهِ قَالَ أَنْ تُطْعِمَهَا إِذَا طَعِمْتَ وَتَكْسُوَهَا إِذَا اكْتَسَيْتَ - أَوِ اكْتَسَبْتَ - وَلاَ تَضْرِبِ الْوَجْهَ وَلاَ تُقَبِّحْ وَلاَ تَهْجُرْ إِلاَّ فِي الْبَيْتِ",
        "fr": "Muʿāwiya al-Qushayrī dit : « Ô Messager d'Allah, quel est le droit de l'épouse de l'un de nous sur lui ? » Il dit : « Que tu la nourrisses quand tu te nourris, que tu l'habilles quand tu t'habilles (ou : quand tu gagnes), que tu ne frappes pas le visage, que tu ne l'insultes pas, et que tu ne t'écartes d'elle qu'à l'intérieur de la maison.",
        "ref": "Abū Dāwūd 2142",
        "grade": "ḥasan ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "فَاتَّقُوا اللَّهَ فِي النِّسَاءِ فَإِنَّكُمْ أَخَذْتُمُوهُنَّ بِأَمَانِ اللَّهِ وَاسْتَحْلَلْتُمْ فُرُوجَهُنَّ بِكَلِمَةِ اللَّهِ وَلَكُمْ عَلَيْهِنَّ أَنْ لاَ يُوطِئْنَ فُرُشَكُمْ أَحَدًا تَكْرَهُونَهُ. فَإِنْ فَعَلْنَ ذَلِكَ فَاضْرِبُوهُنَّ ضَرْبًا غَيْرَ مُبَرِّحٍ وَلَهُنَّ عَلَيْكُمْ رِزْقُهُنَّ وَكِسْوَتُهُنَّ بِالْمَعْرُوفِ",
        "fr": "« Craignez Allah au sujet des femmes : vous les avez prises comme un dépôt confié par Allah, et l'intimité avec elles vous est devenue licite par la parole d'Allah. Vous avez sur elles le droit qu'elles ne laissent entrer chez vous personne que vous détestez ; si elles le font, frappez-les d'un coup sans violence. Et elles ont sur vous le droit d'être nourries et vêtues convenablement. » (Extrait du sermon d'adieu. En France, frapper son conjoint est un délit.)",
        "ref": "Muslim 1218"
      },
      {
        "type": "coran",
        "key": "2:237",
        "fr": "… Pardonner est plus proche de la piété. Et n'oubliez pas la générosité entre vous. (Fin d'un verset sur le divorce.)",
        "ar": "وَإِن طَلَّقْتُمُوهُنَّ مِن قَبْلِ أَن تَمَسُّوهُنَّ وَقَدْ فَرَضْتُمْ لَهُنَّ فَرِيضَةً فَنِصْفُ مَا فَرَضْتُمْ إِلَّآ أَن يَعْفُونَ أَوْ يَعْفُوَا۟ ٱلَّذِى بِيَدِهِۦ عُقْدَةُ ٱلنِّكَاحِ ۚ وَأَن تَعْفُوٓا۟ أَقْرَبُ لِلتَّقْوَىٰ ۚ وَلَا تَنسَوُا۟ ٱلْفَضْلَ بَيْنَكُمْ ۚ إِنَّ ٱللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "وإما فضل وإحسان, وهو إعطاء ما ليس بواجب والتسامح في الحقوق",
            "fr": "Il y a aussi le degré de la faveur et de la bienfaisance : donner ce qui n'est pas obligatoire et être indulgent sur ses droits.",
            "ref": "Tafsīr as-Saʿdī, Coran 2:237",
            "href": "https://quran.com/2:237/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      }
    ],
    "faire": [
      {
        "t": "La nourrir et la vêtir selon tes moyens",
        "detail": "C'est la première réponse du Prophète ﷺ à la question sur le droit de l'épouse.",
        "ref": "Abū Dāwūd 2142",
        "page": "p. 54"
      },
      {
        "t": "La loger et subvenir aux dépenses",
        "detail": "Selon la capacité du mari ; ce sont des charges obligatoires.",
        "ref": "Coran 65:7",
        "page": "p. 57"
      },
      {
        "t": "Lui remettre sa dot",
        "detail": "Elle est à elle ; tu n'en profites que si elle te la laisse de bon cœur.",
        "ref": "Coran 4:4",
        "page": "p. 54"
      },
      {
        "t": "Respecter ses biens",
        "detail": "N'en prends rien sans son accord.",
        "page": "p. 54"
      },
      {
        "t": "La traiter selon le convenable",
        "detail": "Nourriture, vêtement, logement, bon comportement : tout cela se mesure à ce qui est convenable là où vous vivez.",
        "ref": "Coran 2:228"
      },
      {
        "t": "Ne pas oublier la générosité",
        "detail": "Au-delà de ce qui est dû, donne plus et passe sur une partie de tes droits.",
        "ref": "Coran 2:237"
      }
    ],
    "eviter": [
      {
        "t": "L'insulter ou la dénigrer",
        "detail": "",
        "ref": "Abū Dāwūd 2142",
        "page": "p. 54"
      },
      {
        "t": "Frapper le visage",
        "detail": "",
        "ref": "Abū Dāwūd 2142",
        "page": "p. 54"
      },
      {
        "t": "La boycotter hors de la maison",
        "detail": "",
        "ref": "Abū Dāwūd 2142",
        "page": "p. 54"
      },
      {
        "t": "Prendre sa dot ou son argent",
        "detail": "",
        "ref": "Coran 4:4",
        "page": "p. 54"
      }
    ],
    "action": "Relire ses droits et en choisir un que je néglige.",
    "sources": [
      {
        "livre": "ME",
        "pages": "p. 54 et 57-58"
      }
    ],
    "savants": [
      {
        "t": "As-Saʿdī : des droits réciproques",
        "detail": "Son commentaire du verset 2:228.",
        "ref": "Tafsīr as-Saʿdī",
        "ar": "وللنساء على بعولتهن من الحقوق واللوازم مثل الذي عليهن لأزواجهن من الحقوق اللازمة والمستحبة",
        "href": "https://quran.com/2:228/tafsirs/ar-tafseer-al-saddi",
        "trad": "Les femmes ont sur leurs maris des droits et des dus semblables à ceux que leurs maris ont sur elles, obligatoires ou recommandés."
      },
      {
        "t": "As-Saʿdī : vivre avec elle convenablement",
        "detail": "Son commentaire du verset 4:19.",
        "ref": "Tafsīr as-Saʿdī",
        "ar": "وهذا يشمل المعاشرة القولية والفعلية، فعلى الزوج أن يعاشر زوجته بالمعروف، من الصحبة الجميلة، وكف الأذى وبذل الإحسان، وحسن المعاملة",
        "href": "https://quran.com/4:19/tafsirs/ar-tafseer-al-saddi",
        "trad": "Cela englobe la vie commune en paroles et en actes : le mari doit vivre avec son épouse convenablement, par une belle compagnie, en s'abstenant de lui nuire, en faisant le bien et en la traitant bien."
      }
    ]
  },
  {
    "id": "epoux-meilleur",
    "titre": "Le meilleur envers les siens",
    "pourquoi": "La valeur d'un homme se voit d'abord chez lui.",
    "chapitre": "Bien se comporter avec elle",
    "preuves": [
      {
        "type": "hadith",
        "ar": "خَيْرُكُمْ خَيْرُكُمْ لأَهْلِهِ وَأَنَا خَيْرُكُمْ لأَهْلِي وَإِذَا مَاتَ صَاحِبُكُمْ فَدَعُوهُ",
        "fr": "Le meilleur d'entre vous est le meilleur envers sa famille, et je suis le meilleur d'entre vous envers ma famille. Et quand votre compagnon meurt, laissez-le (ne dites pas de mal de lui).",
        "ref": "at-Tirmidhī 3895",
        "grade": "ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "أَكْمَلُ الْمُؤْمِنِينَ إِيمَانًا أَحْسَنُهُمْ خُلُقًا وَخِيَارُكُمْ خِيَارُكُمْ لِنِسَائِهِمْ خُلُقًا",
        "fr": "Les croyants à la foi la plus complète sont ceux qui ont le meilleur caractère, et les meilleurs d'entre vous sont ceux qui ont le meilleur caractère envers leurs femmes.",
        "ref": "at-Tirmidhī 1162",
        "grade": "ḥasan ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلاَ يُؤْذِي جَارَهُ. وَاسْتَوْصُوا بِالنِّسَاءِ خَيْرًا فَإِنَّهُنَّ خُلِقْنَ مِنْ ضِلَعٍ وَإِنَّ أَعْوَجَ شَيْءٍ فِي الضِّلَعِ أَعْلَاهُ فَإِنْ ذَهَبْتَ تُقِيمُهُ كَسَرْتَهُ وَإِنْ تَرَكْتَهُ لَمْ يَزَلْ أَعْوَجَ فَاسْتَوْصُوا بِالنِّسَاءِ خَيْرًا",
        "fr": "Que celui qui croit en Allah et au Jour dernier ne fasse pas de tort à son voisin. Et recommandez-vous de bien traiter les femmes : elles ont été créées d'une côte, et la partie la plus courbe de la côte est son sommet. Si tu veux la redresser, tu la brises ; si tu la laisses, elle reste courbe. Recommandez-vous donc de bien traiter les femmes.",
        "ref": "al-Bukhārī 5186"
      },
      {
        "type": "hadith",
        "ar": "فَاتَّقُوا اللَّهَ فِي النِّسَاءِ فَإِنَّكُمْ أَخَذْتُمُوهُنَّ بِأَمَانِ اللَّهِ وَاسْتَحْلَلْتُمْ فُرُوجَهُنَّ بِكَلِمَةِ اللَّهِ وَلَكُمْ عَلَيْهِنَّ أَنْ لاَ يُوطِئْنَ فُرُشَكُمْ أَحَدًا تَكْرَهُونَهُ. فَإِنْ فَعَلْنَ ذَلِكَ فَاضْرِبُوهُنَّ ضَرْبًا غَيْرَ مُبَرِّحٍ وَلَهُنَّ عَلَيْكُمْ رِزْقُهُنَّ وَكِسْوَتُهُنَّ بِالْمَعْرُوفِ",
        "fr": "« Craignez Allah au sujet des femmes : vous les avez prises comme un dépôt confié par Allah, et l'intimité avec elles vous est devenue licite par la parole d'Allah. Vous avez sur elles le droit qu'elles ne laissent entrer chez vous personne que vous détestez ; si elles le font, frappez-les d'un coup sans violence. Et elles ont sur vous le droit d'être nourries et vêtues convenablement. » (Extrait du sermon d'adieu. En France, frapper son conjoint est un délit.)",
        "ref": "Muslim 1218"
      },
      {
        "type": "hadith",
        "ar": "إِنَّ خِيَارَكُمْ أَحَاسِنُكُمْ أَخْلاَقًا",
        "fr": "Les meilleurs d'entre vous sont ceux qui ont le meilleur caractère.",
        "ref": "al-Bukhārī 6035"
      },
      {
        "type": "coran",
        "key": "30:21",
        "fr": "Parmi Ses signes : Il a créé pour vous, à partir de vous-mêmes, des épouses pour que vous trouviez le repos auprès d'elles, et Il a mis entre vous affection et miséricorde.",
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
      }
    ],
    "faire": [
      {
        "t": "Réserver ton meilleur comportement à la maison",
        "detail": "Le critère donné par le Prophète ﷺ est la conduite envers la famille.",
        "ref": "at-Tirmidhī 3895",
        "page": "p. 57"
      },
      {
        "t": "La voir comme un dépôt d'Allah",
        "detail": "Rappel du sermon d'adieu.",
        "ref": "Muslim 1218",
        "page": "p. 57"
      },
      {
        "t": "Être agréable en toutes circonstances",
        "detail": "Les bonnes qualités gagnent son cœur.",
        "page": "p. 57"
      },
      {
        "t": "Juger ton caractère à la maison",
        "detail": "Le meilleur caractère compte d'abord avec les plus proches.",
        "ref": "al-Bukhārī 6035"
      },
      {
        "t": "Entretenir l'affection et la miséricorde",
        "detail": "Allah les a placées entre les époux ; nourris-les.",
        "ref": "Coran 30:21"
      }
    ],
    "eviter": [
      {
        "t": "Être aimable dehors et dur chez toi",
        "detail": "",
        "ref": "at-Tirmidhī 3895",
        "page": "p. 57"
      },
      {
        "t": "Être avare avec elle et les enfants",
        "detail": "",
        "ref": "Coran 65:7",
        "page": "p. 57"
      }
    ],
    "action": "Faire chez moi le geste de politesse que je fais d'habitude avec les autres.",
    "sources": [
      {
        "livre": "ME",
        "pages": "p. 57-58"
      }
    ]
  },
  {
    "id": "epoux-colere",
    "titre": "Douceur, colère et violence",
    "pourquoi": "Le Prophète ﷺ n'a jamais frappé une femme.",
    "chapitre": "Bannis la violence",
    "preuves": [
      {
        "type": "coran",
        "key": "3:134",
        "fr": "Ceux qui dominent leur rage et pardonnent aux gens ; Allah aime les bienfaisants.",
        "ar": "ٱلَّذِينَ يُنفِقُونَ فِى ٱلسَّرَّآءِ وَٱلضَّرَّآءِ وَٱلْكَـٰظِمِينَ ٱلْغَيْظَ وَٱلْعَافِينَ عَنِ ٱلنَّاسِ ۗ وَٱللَّهُ يُحِبُّ ٱلْمُحْسِنِينَ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "{ والعافين عن الناس } يدخل في العفو عن الناس، العفو عن كل من أساء إليك بقول أو فعل، والعفو أبلغ من الكظم، لأن العفو ترك المؤاخذة مع السماحة عن المسيء",
            "fr": "« Pardonnant aux gens » : pardonner à quiconque t'a fait du tort, en parole ou en acte. Pardonner est plus que retenir sa colère, car c'est renoncer à tenir rigueur, avec indulgence envers l'auteur du tort.",
            "ref": "Tafsīr as-Saʿdī, Coran 3:134",
            "href": "https://quran.com/3:134/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "أَنَّ رَجُلاً، قَالَ لِلنَّبِيِّ صلى الله عليه وسلم أَوْصِنِي. قَالَ لاَ تَغْضَبْ. فَرَدَّدَ مِرَارًا، قَالَ لاَ تَغْضَبْ",
        "fr": "Un homme dit au Prophète ﷺ : « Conseille-moi. » Il dit : « Ne te mets pas en colère. » L'homme répéta sa demande plusieurs fois, et il disait : « Ne te mets pas en colère.",
        "ref": "al-Bukhārī 6116"
      },
      {
        "type": "hadith",
        "ar": "إِنَّ الرِّفْقَ لاَ يَكُونُ فِي شَىْءٍ إِلاَّ زَانَهُ وَلاَ يُنْزَعُ مِنْ شَىْءٍ إِلاَّ شَانَهُ",
        "fr": "La douceur n'est dans une chose que pour l'embellir, et on ne l'ôte d'une chose que pour l'enlaidir.",
        "ref": "Muslim 2594"
      },
      {
        "type": "hadith",
        "ar": "مَا ضَرَبَ رَسُولُ اللَّهِ صلى الله عليه وسلم شَيْئًا قَطُّ بِيَدِهِ وَلاَ امْرَأَةً وَلاَ خَادِمًا إِلاَّ أَنْ يُجَاهِدَ فِي سَبِيلِ اللَّهِ وَمَا نِيلَ مِنْهُ شَىْءٌ قَطُّ فَيَنْتَقِمَ مِنْ صَاحِبِهِ إِلاَّ أَنْ يُنْتَهَكَ شَىْءٌ مِنْ مَحَارِمِ اللَّهِ فَيَنْتَقِمَ لِلَّهِ عَزَّ وَجَلَّ",
        "fr": "ʿĀʾisha dit : « Le Messager d'Allah ﷺ n'a jamais rien frappé de sa main, ni femme ni serviteur, sauf en combattant dans le sentier d'Allah. Et jamais, ayant subi un tort, il ne s'est vengé de son auteur, sauf si un interdit d'Allah était violé : il punissait alors pour Allah, Puissant et Majestueux. »",
        "ref": "Muslim 2328"
      },
      {
        "type": "hadith",
        "ar": "لاَ يَجْلِدُ أَحَدُكُمُ امْرَأَتَهُ جَلْدَ الْعَبْدِ، ثُمَّ يُجَامِعُهَا فِي آخِرِ الْيَوْمِ",
        "fr": "Que nul d'entre vous ne fouette sa femme comme on fouette un esclave, pour ensuite s'unir à elle à la fin de la journée.",
        "ref": "al-Bukhārī 5204"
      },
      {
        "type": "hadith",
        "ar": "لاَ تَضْرِبُوا إِمَاءَ اللَّهِ. فَجَاءَ عُمَرُ إِلَى رَسُولِ اللَّهِ صلى الله عليه وسلم فَقَالَ ذَئِرْنَ النِّسَاءُ عَلَى أَزْوَاجِهِنَّ. فَرَخَّصَ فِي ضَرْبِهِنَّ فَأَطَافَ بِآلِ رَسُولِ اللَّهِ صلى الله عليه وسلم نِسَاءٌ كَثِيرٌ يَشْكُونَ أَزْوَاجَهُنَّ فَقَالَ النَّبِيُّ صلى الله عليه وسلم لَقَدْ طَافَ بِآلِ مُحَمَّدٍ نِسَاءٌ كَثِيرٌ يَشْكُونَ أَزْوَاجَهُنَّ لَيْسَ أُولَئِكَ بِخِيَارِكُمْ",
        "fr": "Le Messager d'Allah ﷺ dit : « Ne frappez pas les servantes d'Allah. » ʿUmar vint lui dire : « Les femmes sont devenues hardies envers leurs maris. » Il permit alors de les frapper, et beaucoup de femmes vinrent autour de la famille du Messager d'Allah ﷺ se plaindre de leurs maris. Le Prophète ﷺ dit : « Beaucoup de femmes sont venues autour de la famille de Muḥammad se plaindre de leurs maris : ceux-là ne sont pas les meilleurs d'entre vous.",
        "ref": "Abū Dāwūd 2146",
        "grade": "ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "coran",
        "key": "41:34",
        "fr": "La bonne action et la mauvaise ne sont pas égales. Repousse (le mal) par ce qui est meilleur : et voilà que celui avec qui tu étais en inimitié devient comme un ami chaleureux.",
        "ar": "وَلَا تَسْتَوِى ٱلْحَسَنَةُ وَلَا ٱلسَّيِّئَةُ ۚ ٱدْفَعْ بِٱلَّتِى هِىَ أَحْسَنُ فَإِذَا ٱلَّذِى بَيْنَكَ وَبَيْنَهُۥ عَدَٰوَةٌ كَأَنَّهُۥ وَلِىٌّ حَمِيمٌ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "فإذا أساء إليك مسيء من الخلق، خصوصًا من له حق كبير عليك، كالأقارب، والأصحاب، ونحوهم، إساءة بالقول أو بالفعل، فقابله بالإحسان إليه",
            "fr": "Quand quelqu'un te fait du tort, surtout s'il a un grand droit sur toi, comme les proches et les amis, réponds-lui par le bien.",
            "ref": "Tafsīr as-Saʿdī, Coran 41:34",
            "href": "https://quran.com/41:34/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "coran",
        "key": "42:37",
        "fr": "(Les croyants sont) ceux qui évitent les grands péchés et les turpitudes, et qui pardonnent quand ils se mettent en colère.",
        "ar": "وَٱلَّذِينَ يَجْتَنِبُونَ كَبَـٰٓئِرَ ٱلْإِثْمِ وَٱلْفَوَٰحِشَ وَإِذَا مَا غَضِبُوا۟ هُمْ يَغْفِرُونَ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "حتى إذا أغضبهم أحد بمقاله أو فعاله، كظموا ذلك الغضب فلم ينفذوه، بل غفروه",
            "fr": "Quand quelqu'un les met en colère par sa parole ou son acte, ils retiennent cette colère, ne la font pas passer à l'acte et pardonnent.",
            "ref": "Tafsīr as-Saʿdī, Coran 42:37",
            "href": "https://quran.com/42:37/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ",
        "fr": "L'homme fort n'est pas celui qui terrasse les autres ; le fort est celui qui se maîtrise dans la colère.",
        "ref": "al-Bukhārī 6114"
      },
      {
        "type": "hadith",
        "ar": "اسْتَبَّ رَجُلاَنِ عِنْدَ النَّبِيِّ صلى الله عليه وسلم وَنَحْنُ عِنْدَهُ جُلُوسٌ، وَأَحَدُهُمَا يَسُبُّ صَاحِبَهُ مُغْضَبًا قَدِ احْمَرَّ وَجْهُهُ فَقَالَ النَّبِيُّ صلى الله عليه وسلم إِنِّي لأَعْلَمُ كَلِمَةً لَوْ قَالَهَا لَذَهَبَ عَنْهُ مَا يَجِدُ لَوْ قَالَ أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
        "fr": "Deux hommes s'insultaient auprès du Prophète ﷺ, alors que nous étions assis chez lui. L'un insultait l'autre, en colère, le visage rouge. Le Prophète ﷺ dit : « Je connais une parole qui, s'il la disait, ferait partir ce qu'il ressent : s'il disait “Je cherche refuge auprès d'Allah contre Satan le maudit”. »",
        "ref": "al-Bukhārī 6115"
      },
      {
        "type": "hadith",
        "ar": "إِذَا غَضِبَ أَحَدُكُمْ وَهُوَ قَائِمٌ فَلْيَجْلِسْ فَإِنْ ذَهَبَ عَنْهُ الْغَضَبُ وَإِلاَّ فَلْيَضْطَجِعْ",
        "fr": "Quand l'un de vous se met en colère alors qu'il est debout, qu'il s'asseye ; si la colère s'en va (tant mieux), sinon qu'il s'allonge.",
        "ref": "Abū Dāwūd 4782",
        "grade": "ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "مَنْ كَظَمَ غَيْظًا - وَهُوَ قَادِرٌ عَلَى أَنْ يُنْفِذَهُ - دَعَاهُ اللَّهُ عَزَّ وَجَلَّ عَلَى رُءُوسِ الْخَلاَئِقِ يَوْمَ الْقِيَامَةِ حَتَّى يُخَيِّرَهُ اللَّهُ مِنَ الْحُورِ مَا شَاءَ",
        "fr": "Celui qui contient une fureur alors qu'il est capable de l'assouvir, Allah, Puissant et Majestueux, l'appellera devant toutes les créatures au Jour de la résurrection et lui laissera choisir parmi les ḥūr ce qu'il voudra.",
        "ref": "Abū Dāwūd 4777",
        "grade": "ḥasan (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "يَا عَائِشَةُ إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ وَيُعْطِي عَلَى الرِّفْقِ مَا لاَ يُعْطِي عَلَى الْعُنْفِ وَمَا لاَ يُعْطِي عَلَى مَا سِوَاهُ",
        "fr": "Ô ʿĀʾisha, Allah est Doux et Il aime la douceur ; Il donne pour la douceur ce qu'Il ne donne pas pour la violence, ni pour aucune autre chose.",
        "ref": "Muslim 2593"
      }
    ],
    "faire": [
      {
        "t": "Contenir ta colère",
        "detail": "Cela s'apprend avec l'entraînement et le temps.",
        "ref": "Coran 3:134",
        "page": "p. 17-18"
      },
      {
        "t": "Traiter les problèmes avec sagesse",
        "detail": "Pour préserver ton équilibre et le sien.",
        "page": "p. 17"
      },
      {
        "t": "Choisir la douceur",
        "detail": "Elle embellit chaque chose.",
        "ref": "Muslim 2594"
      },
      {
        "t": "Dire « Aʿūdhu billāhi mina ash-shayṭāni ar-rajīm »",
        "detail": "Le Prophète ﷺ a indiqué que cette parole fait partir la colère.",
        "ref": "al-Bukhārī 6115"
      },
      {
        "t": "Changer de position",
        "detail": "Debout, assieds-toi ; si la colère reste, allonge-toi.",
        "ref": "Abū Dāwūd 4782"
      },
      {
        "t": "Te maîtriser",
        "detail": "La vraie force est là, et non dans le fait de dominer l'autre.",
        "ref": "al-Bukhārī 6114"
      },
      {
        "t": "Répondre par ce qui est meilleur",
        "detail": "Une bonne parole face à un mal peut changer l'hostilité en amitié.",
        "ref": "Coran 41:34"
      },
      {
        "t": "Pardonner au moment même de la colère",
        "detail": "C'est une des qualités des croyants.",
        "ref": "Coran 42:37"
      },
      {
        "t": "T'entraîner, avec patience",
        "detail": "La maîtrise de soi se construit par l'apprentissage, la patience et l'effort répété.",
        "page": "p. 17-18"
      }
    ],
    "eviter": [
      {
        "t": "Frapper",
        "detail": "Le Prophète ﷺ ne l'a jamais fait, et a blâmé ceux qui le font.",
        "ref": "Muslim 2328, Abū Dāwūd 2146"
      },
      {
        "t": "Réagir brutalement sous la colère",
        "detail": "On le regrette ensuite.",
        "page": "p. 17"
      },
      {
        "t": "S'emporter pour des banalités",
        "detail": "Cela détruit le bonheur du couple.",
        "page": "p. 17"
      }
    ],
    "action": "Quand la colère monte, me taire et quitter la dispute un moment.",
    "sources": [
      {
        "livre": "ME",
        "pages": "p. 17-18"
      }
    ],
    "savants": [
      {
        "t": "Ibn Rajab : la colère rassemble le mal",
        "detail": "Commentaire du 16ᵉ hadith d'an-Nawawī (« Ne te mets pas en colère »).",
        "ref": "Ibn Rajab, Jāmiʿ al-ʿulūm wa-l-ḥikam (al-Shāmila)",
        "ar": "الغَضَبُ جِمَاعُ الشَّرِّ، وَأَنَّ التَّحَرُّزَ مِنْهُ جِمَاعُ الخَيْرِ",
        "href": "https://shamela.ws/book/4268/356",
        "trad": "La colère rassemble tout le mal, et s'en préserver rassemble tout le bien."
      },
      {
        "t": "Salmān al-Fārisī : retenir sa langue et sa main",
        "detail": "Parole rapportée par Ibn Abī ad-Dunyā, citée par Ibn Rajab.",
        "ref": "Ibn Rajab, Jāmiʿ al-ʿulūm wa-l-ḥikam (al-Shāmila)",
        "ar": "فَإِنْ غَضِبْتَ، فَامْلِكْ لِسَانَكَ وَيَدَكَ",
        "href": "https://shamela.ws/book/4268/362",
        "trad": "Si tu te mets en colère, maîtrise ta langue et ta main."
      },
      {
        "t": "Ibn al-Mubārak : le bon caractère en un mot",
        "detail": "On lui demanda de résumer le bon caractère ; parole citée par Ibn Rajab.",
        "ref": "Ibn Rajab, Jāmiʿ al-ʿulūm wa-l-ḥikam (al-Shāmila)",
        "ar": "تَرْكُ الغَضَبِ",
        "href": "https://shamela.ws/book/4268/357",
        "trad": "Délaisser la colère."
      },
      {
        "t": "Ibn Bāz : ceux qui frappent leurs femmes ne sont pas les meilleurs",
        "detail": "Réponse à une question sur un mari qui frappe pour les motifs les plus futiles. Il demande de bien traiter sa femme et de retenir sa main.",
        "ref": "Ibn Bāz, fatwa sur son site",
        "ar": "لَيْسَ الضَّرَّابُونَ لِنِسَائِهِمْ بِخِيَارِهِمْ، وَإِنَّمَا أَهْلُ الْعِفَّةِ وَالصَّبْرِ وَالتَّحَمُّلِ أَوْلَى",
        "href": "https://binbaz.org.sa/fatwas/9103/%D8%AD%D9%83%D9%85-%D8%B6%D8%B1%D8%A8-%D8%A7%D9%84%D8%B2%D9%88%D8%AC%D8%A9-%D8%B9%D9%86%D8%AF-%D8%A7%D8%AA%D9%81%D9%87-%D8%A7%D9%84%D8%A7%D8%B3%D8%A8%D8%A7%D8%A8-%D9%88%D8%A7%D9%84%D8%A8%D8%AE%D9%84-%D8%B9%D9%84%D9%8A%D9%87%D8%A7-%D8%A8%D8%A7%D9%84%D9%86%D9%81%D9%82%D8%A9",
        "trad": "Ceux qui frappent leurs femmes ne sont pas les meilleurs ; les gens de retenue, de patience et d'endurance sont préférables."
      }
    ]
  },
  {
    "id": "epoux-paroles",
    "titre": "Ménager sa sensibilité",
    "pourquoi": "Une parole blessante reste longtemps.",
    "chapitre": "Ménage sa sensibilité et mesure tes propos",
    "preuves": [
      {
        "type": "hadith",
        "ar": "أَكْمَلُ الْمُؤْمِنِينَ إِيمَانًا أَحْسَنُهُمْ خُلُقًا وَخِيَارُكُمْ خِيَارُكُمْ لِنِسَائِهِمْ خُلُقًا",
        "fr": "Les croyants à la foi la plus complète sont ceux qui ont le meilleur caractère, et les meilleurs d'entre vous sont ceux qui ont le meilleur caractère envers leurs femmes.",
        "ref": "at-Tirmidhī 1162",
        "grade": "ḥasan ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "coran",
        "key": "49:11",
        "fr": "Ne vous moquez pas les uns des autres, ne vous dénigrez pas et ne vous donnez pas de surnoms blessants.",
        "ar": "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا يَسْخَرْ قَوْمٌ مِّن قَوْمٍ عَسَىٰٓ أَن يَكُونُوا۟ خَيْرًا مِّنْهُمْ وَلَا نِسَآءٌ مِّن نِّسَآءٍ عَسَىٰٓ أَن يَكُنَّ خَيْرًا مِّنْهُنَّ ۖ وَلَا تَلْمِزُوٓا۟ أَنفُسَكُمْ وَلَا تَنَابَزُوا۟ بِٱلْأَلْقَـٰبِ ۖ بِئْسَ ٱلِٱسْمُ ٱلْفُسُوقُ بَعْدَ ٱلْإِيمَـٰنِ ۚ وَمَن لَّمْ يَتُبْ فَأُو۟لَـٰٓئِكَ هُمُ ٱلظَّـٰلِمُونَ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "بكل كلام، وقول، وفعل دال على تحقير الأخ المسلم، فإن ذلك حرام، لا يجوز",
            "fr": "(Qu'on ne se raille pas) par toute parole ou tout acte qui rabaisse son frère musulman : c'est interdit.",
            "ref": "Tafsīr as-Saʿdī, Coran 49:11",
            "href": "https://quran.com/49:11/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "coran",
        "key": "17:53",
        "fr": "Dis à Mes serviteurs de dire ce qu'il y a de meilleur : Satan sème la discorde entre eux ; Satan est pour l'homme un ennemi déclaré.",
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
        "ar": "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
        "fr": "Que celui qui croit en Allah et au Jour dernier dise du bien ou qu'il se taise.",
        "ref": "al-Bukhārī 6018"
      },
      {
        "type": "hadith",
        "ar": "وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ",
        "fr": "La bonne parole est une aumône.",
        "ref": "al-Bukhārī 2989"
      },
      {
        "type": "hadith",
        "ar": "لَيْسَ الْمُؤْمِنُ بِالطَّعَّانِ وَلاَ اللَّعَّانِ وَلاَ الْفَاحِشِ وَلاَ الْبَذِيءِ",
        "fr": "Le croyant n'est ni un dénigreur, ni un maudisseur, ni un grossier, ni un indécent.",
        "ref": "at-Tirmidhī 1977",
        "grade": "ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "مَا عَابَ النَّبِيُّ صلى الله عليه وسلم طَعَامًا قَطُّ، إِنِ اشْتَهَاهُ أَكَلَهُ، وَإِلاَّ تَرَكَهُ",
        "fr": "Le Prophète ﷺ n'a jamais critiqué une nourriture : s'il en avait envie il la mangeait, sinon il la laissait.",
        "ref": "al-Bukhārī 3563"
      }
    ],
    "faire": [
      {
        "t": "Formuler tes demandes avec délicatesse",
        "detail": "« Fais cela, je t'en prie » plutôt qu'un ordre ou un reproche.",
        "page": "p. 23"
      },
      {
        "t": "Reconnaître sa fatigue",
        "detail": "Le ménage et les enfants l'épuisent comme ton travail t'épuise.",
        "page": "p. 13"
      },
      {
        "t": "La louer devant ta famille",
        "detail": "Parler de ses qualités et de ses efforts.",
        "page": "p. 26"
      },
      {
        "t": "Complimenter son repas et son apparence",
        "detail": "ʿĀdil Fatḥī ʿAbd-Allāh rapporte que le Prophète ﷺ a toléré l'embellissement des paroles entre époux.",
        "page": "p. 27"
      },
      {
        "t": "Dire du bien ou te taire",
        "detail": "Avant une remarque qui blesse, choisis le silence.",
        "ref": "al-Bukhārī 6018"
      },
      {
        "t": "Ne jamais critiquer le plat",
        "detail": "Laisse ce qui ne te plaît pas, sans commentaire.",
        "ref": "al-Bukhārī 3563"
      },
      {
        "t": "Bannir insultes et moqueries",
        "detail": "Elles n'ont pas leur place chez un croyant.",
        "ref": "at-Tirmidhī 1977"
      }
    ],
    "eviter": [
      {
        "t": "Critiquer sèchement",
        "detail": "Même quand le reproche est fondé.",
        "page": "p. 13"
      },
      {
        "t": "La critiquer devant des gens",
        "detail": "Surtout devant ta famille ou la sienne.",
        "page": "p. 26"
      },
      {
        "t": "La comparer à ta mère ou à une autre femme",
        "detail": "",
        "ref": "Coran 49:11",
        "page": "p. 27"
      }
    ],
    "action": "Lui dire aujourd'hui un compliment précis.",
    "sources": [
      {
        "livre": "ME",
        "pages": "p. 13, 23, 26-28"
      }
    ],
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
    "id": "epoux-affection",
    "titre": "Affection, jeu et cadeaux",
    "pourquoi": "Le Prophète ﷺ prenait le temps de jouer avec son épouse.",
    "chapitre": "Douceur et câlin",
    "preuves": [
      {
        "type": "hadith",
        "ar": "أَنَّهَا كَانَتْ مَعَ النَّبِيِّ صلى الله عليه وسلم فِي سَفَرٍ قَالَتْ فَسَابَقْتُهُ فَسَبَقْتُهُ عَلَى رِجْلَىَّ فَلَمَّا حَمَلْتُ اللَّحْمَ سَابَقْتُهُ فَسَبَقَنِي فَقَالَ هَذِهِ بِتِلْكَ السَّبْقَةِ",
        "fr": "ʿĀʾisha était avec le Prophète ﷺ en voyage. Elle dit : « Je fis la course avec lui à pied et je le devançai. Plus tard, quand j'eus pris du poids, je refis la course avec lui et il me devança. Il dit : “Celle-ci compense la précédente.” »",
        "ref": "Abū Dāwūd 2578",
        "grade": "ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "رَأَيْتُ النَّبِيَّ صلى الله عليه وسلم يَسْتُرُنِي بِرِدَائِهِ، وَأَنَا أَنْظُرُ إِلَى الْحَبَشَةِ يَلْعَبُونَ فِي الْمَسْجِدِ، حَتَّى أَكُونَ أَنَا الَّذِي أَسْأَمُ، فَاقْدُرُوا قَدْرَ الْجَارِيَةِ الْحَدِيثَةِ السِّنِّ الْحَرِيصَةِ عَلَى اللَّهْوِ",
        "fr": "ʿĀʾisha dit : « J'ai vu le Prophète ﷺ me cacher avec son vêtement pendant que je regardais les Abyssins jouer dans la mosquée, jusqu'à ce que ce soit moi qui me lasse. Mesurez donc ce qu'il faut de temps à une toute jeune femme qui aime le jeu. »",
        "ref": "al-Bukhārī 5236"
      },
      {
        "type": "hadith",
        "ar": "كُنْتُ لَكِ كَأَبِي زَرْعٍ لأُمِّ زَرْعٍ",
        "fr": "« Je suis pour toi comme Abū Zarʿ fut pour Umm Zarʿ. » (Parole dite à ʿĀʾisha, à la fin du long récit des onze femmes.)",
        "ref": "al-Bukhārī 5189"
      },
      {
        "type": "hadith",
        "ar": "كُنْتُ أَشْرَبُ وَأَنَا حَائِضٌ، ثُمَّ أُنَاوِلُهُ النَّبِيَّ صلى الله عليه وسلم فَيَضَعُ فَاهُ عَلَى مَوْضِعِ فِيَّ فَيَشْرَبُ",
        "fr": "ʿĀʾisha dit : « Je buvais alors que j'avais mes règles, puis je tendais (le récipient) au Prophète ﷺ : il posait sa bouche à l'endroit où était la mienne et buvait. »",
        "ref": "Muslim 300"
      },
      {
        "type": "hadith",
        "ar": "أَىُّ النَّاسِ أَحَبُّ إِلَيْكَ قَالَ عَائِشَةُ",
        "fr": "(ʿAmr ibn al-ʿĀṣ demanda :) « Qui est la personne la plus aimée de toi ? » Il répondit : « ʿĀʾisha. »",
        "ref": "al-Bukhārī 3662"
      },
      {
        "type": "hadith",
        "ar": "إِنِّي قَدْ رُزِقْتُ حُبَّهَا",
        "fr": "J'ai été gratifié de son amour (en parlant de Khadīja).",
        "ref": "Muslim 2435"
      },
      {
        "type": "hadith",
        "ar": "إِنَّكَ لَنْ تُنْفِقَ نَفَقَةً تَبْتَغِي بِهَا وَجْهَ اللَّهِ إِلَّا أُجِرْتَ عَلَيْهَا حَتَّى مَا تَجْعَلُ فِي فَمِ امْرَأَتِكَ",
        "fr": "Tu ne fais aucune dépense en recherchant le Visage d'Allah sans en être récompensé, même ce que tu mets dans la bouche de ton épouse.",
        "ref": "al-Bukhārī 56"
      }
    ],
    "faire": [
      {
        "t": "Jouer et plaisanter avec elle",
        "detail": "Comme la course avec ʿĀʾisha.",
        "ref": "Abū Dāwūd 2578",
        "page": "p. 11"
      },
      {
        "t": "Partager un divertissement permis",
        "detail": "Rester avec elle tant qu'elle y prend plaisir.",
        "ref": "al-Bukhārī 5236",
        "page": "p. 11-12"
      },
      {
        "t": "L'appeler par un nom qu'elle aime",
        "detail": "Le Prophète ﷺ disait « ʿĀʾish ».",
        "page": "p. 16"
      },
      {
        "t": "Offrir des cadeaux",
        "detail": "Même simples : leur valeur n'est pas leur prix.",
        "page": "p. 29"
      },
      {
        "t": "Lui dire que tu l'aimes",
        "detail": "",
        "page": "p. 28"
      },
      {
        "t": "Prendre soin de ton apparence",
        "detail": "Elle aime que tu te pares pour elle comme tu aimes qu'elle se pare.",
        "page": "p. 9-10"
      },
      {
        "t": "De petits gestes de tendresse",
        "detail": "Partager le même verre, lui porter la bouchée à la bouche.",
        "ref": "Muslim 300, al-Bukhārī 56"
      },
      {
        "t": "Dire ton amour sans en avoir honte",
        "detail": "Le Prophète ﷺ a nommé ʿĀʾisha quand on lui demanda qui il aimait le plus.",
        "ref": "al-Bukhārī 3662"
      }
    ],
    "eviter": [
      {
        "t": "Réduire le foyer à la nourriture et au logement",
        "detail": "Le côté affectif compte aussi.",
        "page": "p. 11"
      },
      {
        "t": "Attendre qu'elle réclame tout",
        "detail": "La surprise touche quand elle n'a pas eu à demander.",
        "page": "p. 21"
      }
    ],
    "action": "Prévoir un moment à deux cette semaine.",
    "sources": [
      {
        "livre": "ME",
        "pages": "p. 11-12, 16, 29, 52"
      }
    ],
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
    "id": "epoux-ecoute",
    "titre": "Écouter et consulter",
    "pourquoi": "Écouter, c'est déjà honorer.",
    "chapitre": "Discute avec elle et respecte son intelligence",
    "preuves": [
      {
        "type": "hadith",
        "ar": "كُنْتُ لَكِ كَأَبِي زَرْعٍ لأُمِّ زَرْعٍ",
        "fr": "« Je suis pour toi comme Abū Zarʿ fut pour Umm Zarʿ. » (Parole dite à ʿĀʾisha, à la fin du long récit des onze femmes.)",
        "ref": "al-Bukhārī 5189"
      },
      {
        "type": "hadith",
        "ar": "فَلَمَّا فَرَغَ مِنْ قَضِيَّةِ الْكِتَابِ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم لأَصْحَابِهِ قُومُوا فَانْحَرُوا، ثُمَّ احْلِقُوا. قَالَ فَوَاللَّهِ مَا قَامَ مِنْهُمْ رَجُلٌ حَتَّى قَالَ ذَلِكَ ثَلاَثَ مَرَّاتٍ، فَلَمَّا لَمْ يَقُمْ مِنْهُمْ أَحَدٌ دَخَلَ عَلَى أُمِّ سَلَمَةَ، فَذَكَرَ لَهَا مَا لَقِيَ مِنَ النَّاسِ. فَقَالَتْ أُمُّ سَلَمَةَ يَا نَبِيَّ اللَّهِ، أَتُحِبُّ ذَلِكَ اخْرُجْ ثُمَّ لاَ تُكَلِّمْ أَحَدًا مِنْهُمْ كَلِمَةً حَتَّى تَنْحَرَ بُدْنَكَ، وَتَدْعُوَ حَالِقَكَ فَيَحْلِقَكَ. فَخَرَجَ فَلَمْ يُكَلِّمْ أَحَدًا مِنْهُمْ، حَتَّى فَعَلَ ذَلِكَ نَحَرَ بُدْنَهُ، وَدَعَا حَالِقَهُ فَحَلَقَهُ. فَلَمَّا رَأَوْا ذَلِكَ، قَامُوا فَنَحَرُوا، وَجَعَلَ بَعْضُهُمْ يَحْلِقُ بَعْضًا، حَتَّى كَادَ بَعْضُهُمْ يَقْتُلُ بَعْضًا غَمًّا",
        "fr": "Quand le traité (d'al-Ḥudaybiya) fut rédigé, le Messager d'Allah ﷺ dit à ses Compagnons : « Levez-vous, sacrifiez puis rasez-vous. » Par Allah, aucun ne se leva, bien qu'il l'eût dit trois fois. Comme personne ne se levait, il entra chez Umm Salama et lui raconta ce qu'il rencontrait chez les gens. Umm Salama dit : « Prophète d'Allah, le souhaites-tu ? Sors, ne dis un mot à aucun d'eux avant d'avoir égorgé tes bêtes et appelé ton barbier pour qu'il te rase. » Il sortit, ne parla à personne jusqu'à ce qu'il l'eût fait : il égorgea ses bêtes et appela son barbier, qui le rasa. Voyant cela, ils se levèrent, sacrifièrent et se rasèrent les uns les autres, au point de presque se bousculer à mort de chagrin.",
        "ref": "al-Bukhārī 2731"
      },
      {
        "type": "hadith",
        "ar": "أَنَّهُ كَانَ إِذَا تَكَلَّمَ بِكَلِمَةٍ أَعَادَهَا ثَلاَثًا حَتَّى تُفْهَمَ عَنْهُ، وَإِذَا أَتَى عَلَى قَوْمٍ فَسَلَّمَ عَلَيْهِمْ سَلَّمَ عَلَيْهِمْ ثَلاَثًا",
        "fr": "Anas rapporte que le Prophète ﷺ, quand il disait une parole, la répétait trois fois pour qu'on la comprenne ; et quand il arrivait auprès de gens et les saluait, il les saluait trois fois.",
        "ref": "al-Bukhārī 95"
      },
      {
        "type": "coran",
        "key": "42:38",
        "fr": "… et dont les affaires se décident par consultation entre eux.",
        "ar": "وَٱلَّذِينَ ٱسْتَجَابُوا۟ لِرَبِّهِمْ وَأَقَامُوا۟ ٱلصَّلَوٰةَ وَأَمْرُهُمْ شُورَىٰ بَيْنَهُمْ وَمِمَّا رَزَقْنَـٰهُمْ يُنفِقُونَ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "أي: لا يستبد أحد منهم برأيه في أمر من الأمور المشتركة بينهم",
            "fr": "Aucun d'eux ne décide seul, selon son avis, d'une affaire qui les concerne tous.",
            "ref": "Tafsīr as-Saʿdī, Coran 42:38",
            "href": "https://quran.com/42:38/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "فَرَجَعَ بِهَا رَسُولُ اللَّهِ صلى الله عليه وسلم يَرْجُفُ فُؤَادُهُ، فَدَخَلَ عَلَى خَدِيجَةَ بِنْتِ خُوَيْلِدٍ رضى الله عنها فَقَالَ زَمِّلُونِي زَمِّلُونِي. فَزَمَّلُوهُ حَتَّى ذَهَبَ عَنْهُ الرَّوْعُ، فَقَالَ لِخَدِيجَةَ وَأَخْبَرَهَا الْخَبَرَ لَقَدْ خَشِيتُ عَلَى نَفْسِي. فَقَالَتْ خَدِيجَةُ كَلاَّ وَاللَّهِ مَا يُخْزِيكَ اللَّهُ أَبَدًا، إِنَّكَ لَتَصِلُ الرَّحِمَ، وَتَحْمِلُ الْكَلَّ، وَتَكْسِبُ الْمَعْدُومَ، وَتَقْرِي الضَّيْفَ، وَتُعِينُ عَلَى نَوَائِبِ الْحَقِّ",
        "fr": "(Après la première révélation) le Messager d'Allah ﷺ revint le cœur tremblant et entra chez Khadīja : « Couvrez-moi, couvrez-moi ! » On le couvrit jusqu'à ce que la frayeur le quitte. Il raconta tout à Khadīja et dit : « J'ai eu peur pour moi. » Elle répondit : « Non, par Allah ! Allah ne t'humiliera jamais : tu maintiens les liens de parenté, tu portes le fardeau du faible, tu donnes à celui qui n'a rien, tu honores l'hôte et tu aides dans les épreuves. »",
        "ref": "al-Bukhārī 3"
      }
    ],
    "faire": [
      {
        "t": "L'écouter jusqu'au bout",
        "detail": "Comme le Prophète ﷺ avec le récit de ʿĀʾisha.",
        "ref": "al-Bukhārī 5189",
        "page": "p. 14-15"
      },
      {
        "t": "Parler de ce qui l'intéresse",
        "detail": "Les enfants, leur santé, leur éducation.",
        "page": "p. 24-25"
      },
      {
        "t": "La consulter pour les affaires du foyer",
        "detail": "Le Prophète ﷺ suivit l'avis d'Umm Salama.",
        "ref": "al-Bukhārī 2731",
        "page": "p. 40"
      },
      {
        "t": "Dire clairement ce que tu demandes",
        "detail": "Et le répéter sans t'irriter.",
        "ref": "al-Bukhārī 95",
        "page": "p. 72"
      },
      {
        "t": "Te confier à elle",
        "detail": "Le Prophète ﷺ est allé vers Khadīja dans sa peur ; elle l'a rassuré.",
        "ref": "al-Bukhārī 3"
      },
      {
        "t": "Décider en vous consultant",
        "detail": "N'impose pas seul ce qui vous engage tous les deux.",
        "ref": "Coran 42:38"
      }
    ],
    "eviter": [
      {
        "t": "Prendre ses questions pour un interrogatoire",
        "detail": "Ou montrer de l'agacement quand elle parle.",
        "page": "p. 14"
      },
      {
        "t": "Te moquer de son intelligence",
        "detail": "Le respect doit être mutuel.",
        "page": "p. 38"
      },
      {
        "t": "Croire « suivre une femme détruit le foyer »",
        "detail": "ʿĀdil Fatḥī ʿAbd-Allāh signale que le hadith « consultez-les puis faites le contraire » est sans origine.",
        "page": "p. 40-41"
      }
    ],
    "action": "Demander son avis sur une décision et l'écouter sans l'interrompre.",
    "sources": [
      {
        "livre": "ME",
        "pages": "p. 14-15, 24-25, 38-41, 72"
      }
    ],
    "savants": [
      {
        "t": "As-Saʿdī : ne pas décider seul",
        "detail": "Son commentaire du verset 42:38.",
        "ref": "Tafsīr as-Saʿdī",
        "ar": "أي: لا يستبد أحد منهم برأيه في أمر من الأمور المشتركة بينهم",
        "href": "https://quran.com/42:38/tafsirs/ar-tafseer-al-saddi",
        "trad": "C'est-à-dire qu'aucun d'eux n'impose seul son avis dans les affaires communes."
      }
    ]
  },
  {
    "id": "epoux-maison",
    "titre": "Aider à la maison et avec les enfants",
    "pourquoi": "Le Prophète ﷺ servait sa famille.",
    "chapitre": "Aide ton épouse dans les tâches ménagères",
    "preuves": [
      {
        "type": "hadith",
        "ar": "سَأَلْتُ عَائِشَةَ مَا كَانَ النَّبِيُّ صلى الله عليه وسلم يَصْنَعُ فِي بَيْتِهِ قَالَتْ كَانَ يَكُونُ فِي مِهْنَةِ أَهْلِهِ ـ تَعْنِي خِدْمَةَ أَهْلِهِ ـ فَإِذَا حَضَرَتِ الصَّلاَةُ خَرَجَ إِلَى الصَّلاَةِ",
        "fr": "Al-Aswad dit : « J'ai demandé à ʿĀʾisha ce que le Prophète ﷺ faisait chez lui. Elle dit : “Il était au service de sa famille, et quand venait l'heure de la prière, il sortait prier.” »",
        "ref": "al-Bukhārī 676"
      },
      {
        "type": "hadith",
        "ar": "كُلُّكُمْ رَاعٍ، وَكُلُّكُمْ مَسْئُولٌ عَنْ رَعِيَّتِهِ، الإِمَامُ رَاعٍ وَمَسْئُولٌ عَنْ رَعِيَّتِهِ، وَالرَّجُلُ رَاعٍ فِي أَهْلِهِ وَهْوَ مَسْئُولٌ عَنْ رَعِيَّتِهِ، وَالْمَرْأَةُ رَاعِيَةٌ فِي بَيْتِ زَوْجِهَا وَمَسْئُولَةٌ عَنْ رَعِيَّتِهَا، وَالْخَادِمُ رَاعٍ فِي مَالِ سَيِّدِهِ وَمَسْئُولٌ عَنْ رَعِيَّتِهِ ـ قَالَ وَحَسِبْتُ أَنْ قَدْ قَالَ ـ وَالرَّجُلُ رَاعٍ فِي مَالِ أَبِيهِ وَمَسْئُولٌ عَنْ رَعِيَّتِهِ وَكُلُّكُمْ رَاعٍ وَمَسْئُولٌ عَنْ رَعِيَّتِهِ",
        "fr": "Chacun de vous est un berger et chacun est responsable de son troupeau. Le dirigeant est un berger et il est responsable de ses administrés. L'homme est un berger pour sa famille et il en est responsable. La femme est une bergère dans la maison de son mari et elle en est responsable. Le serviteur est un berger pour les biens de son maître et il en est responsable. L'homme est un berger pour les biens de son père et il en est responsable. Chacun de vous est un berger et responsable de son troupeau.",
        "ref": "al-Bukhārī 893"
      },
      {
        "type": "coran",
        "key": "66:6",
        "fr": "Préservez-vous, vous et vos familles, d'un Feu.",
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
        "key": "5:2",
        "fr": "… Entraidez-vous dans la bonté et la piété, et ne vous entraidez pas dans le péché et l'agression…",
        "ar": "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تُحِلُّوا۟ شَعَـٰٓئِرَ ٱللَّهِ وَلَا ٱلشَّهْرَ ٱلْحَرَامَ وَلَا ٱلْهَدْىَ وَلَا ٱلْقَلَـٰٓئِدَ وَلَآ ءَآمِّينَ ٱلْبَيْتَ ٱلْحَرَامَ يَبْتَغُونَ فَضْلًا مِّن رَّبِّهِمْ وَرِضْوَٰنًا ۚ وَإِذَا حَلَلْتُمْ فَٱصْطَادُوا۟ ۚ وَلَا يَجْرِمَنَّكُمْ شَنَـَٔانُ قَوْمٍ أَن صَدُّوكُمْ عَنِ ٱلْمَسْجِدِ ٱلْحَرَامِ أَن تَعْتَدُوا۟ ۘ وَتَعَاوَنُوا۟ عَلَى ٱلْبِرِّ وَٱلتَّقْوَىٰ ۖ وَلَا تَعَاوَنُوا۟ عَلَى ٱلْإِثْمِ وَٱلْعُدْوَٰنِ ۚ وَٱتَّقُوا۟ ٱللَّهَ ۖ إِنَّ ٱللَّهَ شَدِيدُ ٱلْعِقَابِ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "{ وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَى ْ} أي: ليعن بعضكم بعضا على البر.",
            "fr": "« Entraidez-vous dans la bonté et la piété » : que chacun aide l'autre à faire le bien.",
            "ref": "Tafsīr as-Saʿdī, Coran 5:2",
            "href": "https://quran.com/5:2/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      }
    ],
    "faire": [
      {
        "t": "Participer au ménage",
        "detail": "Surtout quand elle est épuisée. Cela ne diminue en rien ta valeur.",
        "ref": "al-Bukhārī 676",
        "page": "p. 35"
      },
      {
        "t": "T'occuper des enfants",
        "detail": "C'est aussi ton devoir : tu es responsable d'eux.",
        "ref": "al-Bukhārī 893",
        "page": "p. 49"
      },
      {
        "t": "L'aider en cas de maladie",
        "detail": "La sienne ou celle des enfants.",
        "page": "p. 49"
      },
      {
        "t": "Prendre au moins un repas par jour en famille",
        "detail": "On se parle et les enfants apprennent.",
        "page": "p. 51"
      },
      {
        "t": "Voir l'aide à la maison comme un bien",
        "detail": "L'entraide dans le bien est un ordre d'Allah ; le foyer en est le premier lieu.",
        "ref": "Coran 5:2"
      },
      {
        "t": "Éduquer les tiens",
        "detail": "Leur apprendre la religion et veiller sur eux fait partie de ta responsabilité.",
        "ref": "Coran 66:6"
      }
    ],
    "eviter": [
      {
        "t": "Croire que les tâches du foyer t'abaissent",
        "detail": "",
        "ref": "al-Bukhārī 676",
        "page": "p. 35"
      },
      {
        "t": "Laisser toute l'éducation à la mère",
        "detail": "",
        "ref": "al-Bukhārī 893",
        "page": "p. 49"
      }
    ],
    "action": "Prendre en charge une tâche précise toute la semaine.",
    "sources": [
      {
        "livre": "ME",
        "pages": "p. 35, 49, 51"
      }
    ],
    "savants": [
      {
        "t": "As-Saʿdī : s'entraider dans le bien",
        "detail": "Son commentaire du verset 5:2.",
        "ref": "Tafsīr as-Saʿdī",
        "ar": "أي: ليعن بعضكم بعضا على البر",
        "href": "https://quran.com/5:2/tafsirs/ar-tafseer-al-saddi",
        "trad": "C'est-à-dire : entraidez-vous dans la bonté."
      },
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
    "id": "epoux-depenses",
    "titre": "Dépenser pour sa famille",
    "pourquoi": "Ce qu'on dépense pour les siens est récompensé.",
    "chapitre": "La liberté financière",
    "preuves": [
      {
        "type": "coran",
        "key": "65:7",
        "fr": "Que celui qui est aisé dépense de son aisance, et que celui dont les moyens sont limités dépense de ce qu'Allah lui a donné.",
        "ar": "لِيُنفِقْ ذُو سَعَةٍ مِّن سَعَتِهِۦ ۖ وَمَن قُدِرَ عَلَيْهِ رِزْقُهُۥ فَلْيُنفِقْ مِمَّآ ءَاتَىٰهُ ٱللَّهُ ۚ لَا يُكَلِّفُ ٱللَّهُ نَفْسًا إِلَّا مَآ ءَاتَىٰهَا ۚ سَيَجْعَلُ ٱللَّهُ بَعْدَ عُسْرٍ يُسْرًا",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "وهذا مناسب للحكمة والرحمة الإلهية حيث جعل كلا بحسبه",
            "fr": "C'est conforme à la sagesse et à la miséricorde divines : Il a demandé à chacun selon ses moyens.",
            "ref": "Tafsīr as-Saʿdī, Coran 65:7",
            "href": "https://quran.com/65:7/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "دِينَارٌ أَنْفَقْتَهُ فِي سَبِيلِ اللَّهِ وَدِينَارٌ أَنْفَقْتَهُ فِي رَقَبَةٍ وَدِينَارٌ تَصَدَّقْتَ بِهِ عَلَى مِسْكِينٍ وَدِينَارٌ أَنْفَقْتَهُ عَلَى أَهْلِكَ أَعْظَمُهَا أَجْرًا الَّذِي أَنْفَقْتَهُ عَلَى أَهْلِكَ",
        "fr": "Un dinar que tu as dépensé dans le sentier d'Allah, un dinar pour affranchir un esclave, un dinar donné en aumône à un pauvre et un dinar dépensé pour ta famille : le plus grand en récompense est celui que tu as dépensé pour ta famille.",
        "ref": "Muslim 995"
      },
      {
        "type": "hadith",
        "ar": "إِذَا أَنْفَقَ الرَّجُلُ عَلَى أَهْلِهِ يَحْتَسِبُهَا فَهُوَ لَهُ صَدَقَةٌ",
        "fr": "Quand l'homme dépense pour sa famille en en espérant la récompense, cela lui est compté comme une aumône.",
        "ref": "al-Bukhārī 55"
      },
      {
        "type": "hadith",
        "ar": "كَفَى بِالْمَرْءِ إِثْمًا أَنْ يُضَيِّعَ مَنْ يَقُوتُ",
        "fr": "Il suffit à l'homme, comme péché, de négliger ceux qu'il doit nourrir.",
        "ref": "Abū Dāwūd 1692",
        "grade": "ḥasan (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "أَنَّ هِنْدَ بِنْتَ عُتْبَةَ، قَالَتْ يَا رَسُولَ اللَّهِ إِنَّ أَبَا سُفْيَانَ رَجُلٌ شَحِيحٌ، وَلَيْسَ يُعْطِينِي مَا يَكْفِينِي وَوَلَدِي، إِلاَّ مَا أَخَذْتُ مِنْهُ وَهْوَ لاَ يَعْلَمُ فَقَالَ خُذِي مَا يَكْفِيكِ وَوَلَدَكِ بِالْمَعْرُوفِ",
        "fr": "Hind bint ʿUtba dit : « Ô Messager d'Allah, Abū Sufyān est un homme avare : il ne me donne pas ce qui suffit à moi et à mon enfant, sauf ce que je lui prends à son insu. » Il dit : « Prends ce qui te suffit, à toi et à ton enfant, dans la mesure convenable.",
        "ref": "al-Bukhārī 5364"
      },
      {
        "type": "coran",
        "key": "25:67",
        "fr": "Et ceux qui, lorsqu'ils dépensent, ne sont ni prodigues ni avares, mais se tiennent au juste milieu.",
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
        "ar": "خَيْرُ الصَّدَقَةِ مَا كَانَ عَنْ ظَهْرِ غِنًى، وَابْدَأْ بِمَنْ تَعُولُ",
        "fr": "La meilleure aumône est celle faite en restant à l'abri du besoin ; et commence par ceux dont tu as la charge.",
        "ref": "al-Bukhārī 1426"
      },
      {
        "type": "hadith",
        "ar": "ابْدَأْ بِنَفْسِكَ فَتَصَدَّقْ عَلَيْهَا فَإِنْ فَضَلَ شَىْءٌ فَلأَهْلِكَ",
        "fr": "Commence par toi-même et fais-toi aumône ; s'il reste quelque chose, que ce soit pour ta famille.",
        "ref": "Muslim 997"
      }
    ],
    "faire": [
      {
        "t": "Dépenser selon tes moyens avec l'intention d'Allah",
        "detail": "",
        "ref": "Coran 65:7, al-Bukhārī 55",
        "page": "p. 57-58"
      },
      {
        "t": "Lui donner une somme personnelle",
        "detail": "Qu'elle dépense sans avoir à se justifier.",
        "page": "p. 84"
      },
      {
        "t": "Donner de l'argent de poche aux enfants",
        "detail": "Ils apprennent sa valeur.",
        "page": "p. 84"
      },
      {
        "t": "Commencer par ceux dont tu as la charge",
        "detail": "Ta famille passe avant les autres dons.",
        "ref": "al-Bukhārī 1426"
      },
      {
        "t": "Ni gaspillage ni avarice",
        "detail": "Tiens le juste milieu et parlez du budget.",
        "ref": "Coran 25:67"
      }
    ],
    "eviter": [
      {
        "t": "Négliger ceux que tu dois nourrir",
        "detail": "",
        "ref": "Abū Dāwūd 1692",
        "page": "p. 58"
      },
      {
        "t": "Être avare et compter chaque sou",
        "detail": "",
        "ref": "al-Bukhārī 5364",
        "page": "p. 84"
      }
    ],
    "action": "Fixer avec elle une somme personnelle.",
    "sources": [
      {
        "livre": "ME",
        "pages": "p. 54, 57-58, 84"
      }
    ],
    "savants": [
      {
        "t": "As-Saʿdī : chacun selon ses moyens",
        "detail": "Son commentaire du verset 65:7.",
        "ref": "Tafsīr as-Saʿdī",
        "ar": "أي: لينفق الغني من غناه، فلا ينفق نفقة الفقراء",
        "href": "https://quran.com/65:7/tafsirs/ar-tafseer-al-saddi",
        "trad": "Que le riche dépense selon sa richesse, et non comme dépensent les pauvres."
      }
    ]
  },
  {
    "id": "epoux-intimite",
    "titre": "L'intimité et ses règles",
    "pourquoi": "Elle a sur toi un droit.",
    "chapitre": "Les rapports conjugaux selon la voie de l'islam",
    "preuves": [
      {
        "type": "hadith",
        "ar": "يَا عَبْدَ اللَّهِ أَلَمْ أُخْبَرْ أَنَّكَ تَصُومُ النَّهَارَ وَتَقُومُ اللَّيْلَ. قُلْتُ بَلَى يَا رَسُولَ اللَّهِ. قَالَ فَلاَ تَفْعَلْ، صُمْ وَأَفْطِرْ، وَقُمْ وَنَمْ، فَإِنَّ لِجَسَدِكَ عَلَيْكَ حَقًّا، وَإِنَّ لِعَيْنِكَ عَلَيْكَ حَقًّا، وَإِنَّ لِزَوْجِكَ عَلَيْكَ حَقًّا",
        "fr": "Ô ʿAbd Allāh, m'a-t-on bien dit que tu jeûnes le jour et pries la nuit ? » — « Oui, ô Messager d'Allah. » Il dit : « Ne fais pas cela : jeûne et romps le jeûne, prie la nuit et dors. Ton corps a un droit sur toi, ton œil a un droit sur toi et ton épouse a un droit sur toi.",
        "ref": "al-Bukhārī 5199"
      },
      {
        "type": "hadith",
        "ar": "لَوْ أَنَّ أَحَدَكُمْ إِذَا أَتَى أَهْلَهُ قَالَ بِسْمِ اللَّهِ اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا. فَقُضِيَ بَيْنَهُمَا وَلَدٌ، لَمْ يَضُرَّهُ",
        "fr": "Si l'un de vous, quand il s'approche de son épouse, dit : « Au nom d'Allah. Ô Allah, écarte de nous le diable et écarte le diable de ce que Tu nous accordes », et qu'un enfant leur est destiné, le diable ne lui nuira pas.",
        "ref": "al-Bukhārī 141"
      },
      {
        "type": "hadith",
        "ar": "أَنَّ الْيَهُودَ، كَانُوا إِذَا حَاضَتِ الْمَرْأَةُ فِيهِمْ لَمْ يُؤَاكِلُوهَا وَلَمْ يُجَامِعُوهُنَّ فِي الْبُيُوتِ فَسَأَلَ أَصْحَابُ النَّبِيِّ صلى الله عليه وسلم النَّبِيَّ صلى الله عليه وسلم فَأَنْزَلَ اللَّهُ تَعَالَى { وَيَسْأَلُونَكَ عَنِ الْمَحِيضِ قُلْ هُوَ أَذًى فَاعْتَزِلُوا النِّسَاءَ فِي الْمَحِيضِ} إِلَى آخِرِ الآيَةِ فَقَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم اصْنَعُوا كُلَّ شَىْءٍ إِلاَّ النِّكَاحَ. فَبَلَغَ ذَلِكَ الْيَهُودَ فَقَالُوا مَا يُرِيدُ هَذَا الرَّجُلُ أَنْ يَدَعَ مِنْ أَمْرِنَا شَيْئًا إِلاَّ خَالَفَنَا فِيهِ فَجَاءَ أُسَيْدُ بْنُ حُضَيْرٍ وَعَبَّادُ بْنُ بِشْرٍ فَقَالاَ يَا رَسُولَ اللَّهِ إِنَّ الْيَهُودَ تَقُولُ كَذَا وَكَذَا. فَلاَ نُجَامِعُهُنَّ فَتَغَيَّرَ وَجْهُ رَسُولِ اللَّهِ صلى الله عليه وسلم حَتَّى ظَنَنَّا أَنْ قَدْ وَجَدَ عَلَيْهِمَا فَخَرَجَا فَاسْتَقْبَلَهُمَا هَدِيَّةٌ مِنْ لَبَنٍ إِلَى النَّبِيِّ صلى الله عليه وسلم فَأَرْسَلَ فِي آثَارِهِمَا فَسَقَاهُمَا فَعَرَفَا أَنْ لَمْ يَجِدْ عَلَيْهِمَا",
        "fr": "Anas : chez les juifs, quand une femme avait ses règles, ils ne mangeaient pas avec elle et ne restaient pas avec elle dans la maison. Les Compagnons interrogèrent le Prophète ﷺ, et Allah fit descendre : « Ils t'interrogent sur les menstrues. Dis : c'est un mal. Éloignez-vous des femmes pendant les menstrues » jusqu'à la fin du verset. Le Messager d'Allah ﷺ dit : « Faites tout, sauf le rapport. » Les juifs, l'apprenant, dirent : « Cet homme ne veut rien laisser de nos usages sans nous contredire. » Usayd ibn Ḥuḍayr et ʿAbbād ibn Bishr vinrent rapporter cela et demandèrent : « Ne devrions-nous donc pas avoir de rapports ? » Le visage du Messager d'Allah ﷺ changea, au point que nous crûmes qu'il était fâché contre eux. Ils sortirent ; un présent de lait arriva alors pour le Prophète ﷺ : il l'envoya à leur suite et leur en donna à boire, et ils surent qu'il n'était pas fâché contre eux.",
        "ref": "Muslim 302"
      },
      {
        "type": "coran",
        "key": "2:222",
        "fr": "Les menstrues sont un mal ; tenez-vous à l'écart des rapports pendant cette période.",
        "ar": "وَيَسْـَٔلُونَكَ عَنِ ٱلْمَحِيضِ ۖ قُلْ هُوَ أَذًى فَٱعْتَزِلُوا۟ ٱلنِّسَآءَ فِى ٱلْمَحِيضِ ۖ وَلَا تَقْرَبُوهُنَّ حَتَّىٰ يَطْهُرْنَ ۖ فَإِذَا تَطَهَّرْنَ فَأْتُوهُنَّ مِنْ حَيْثُ أَمَرَكُمُ ٱللَّهُ ۚ إِنَّ ٱللَّهَ يُحِبُّ ٱلتَّوَّٰبِينَ وَيُحِبُّ ٱلْمُتَطَهِّرِينَ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "{ وَيُحِبُّ الْمُتَطَهِّرِينَ } أي: المتنزهين عن الآثام وهذا يشمل التطهر الحسي من الأنجاس والأحداث.",
            "fr": "« Il aime ceux qui se purifient » : ceux qui se tiennent loin des péchés ; cela comprend aussi la purification matérielle des souillures.",
            "ref": "Tafsīr as-Saʿdī, Coran 2:222",
            "href": "https://quran.com/2:222/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "إِنَّ مِنْ أَشَرِّ النَّاسِ عِنْدَ اللَّهِ مَنْزِلَةً يَوْمَ الْقِيَامَةِ الرَّجُلَ يُفْضِي إِلَى امْرَأَتِهِ وَتُفْضِي إِلَيْهِ ثُمَّ يَنْشُرُ سِرَّهَا",
        "fr": "Parmi les gens qui auront la pire place auprès d'Allah au Jour de la résurrection : l'homme qui s'unit à sa femme et elle à lui, puis qui divulgue son secret.",
        "ref": "Muslim 1437"
      },
      {
        "type": "coran",
        "key": "2:223",
        "fr": "Vos épouses sont pour vous un champ : allez à votre champ comme vous le voulez, et préparez pour vous-mêmes (de bonnes œuvres). Craignez Allah et sachez que vous Le rencontrerez…",
        "ar": "نِسَآؤُكُمْ حَرْثٌ لَّكُمْ فَأْتُوا۟ حَرْثَكُمْ أَنَّىٰ شِئْتُمْ ۖ وَقَدِّمُوا۟ لِأَنفُسِكُمْ ۚ وَٱتَّقُوا۟ ٱللَّهَ وَٱعْلَمُوٓا۟ أَنَّكُم مُّلَـٰقُوهُ ۗ وَبَشِّرِ ٱلْمُؤْمِنِينَ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "مقبلة ومدبرة غير أنه لا يكون إلا في القبل, لكونه موضع الحرث",
            "fr": "« Allez à votre champ de labour comme vous voulez » : de face ou par derrière, mais uniquement par la voie naturelle, car c'est là que se fait l'ensemencement.",
            "ref": "Tafsīr as-Saʿdī, Coran 2:223",
            "href": "https://quran.com/2:223/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "وَفِي بُضْعِ أَحَدِكُمْ صَدَقَةٌ",
        "fr": "… Et dans l'union intime de l'un de vous il y a une aumône.",
        "ref": "Muslim 1006"
      }
    ],
    "faire": [
      {
        "t": "Faire l'invocation",
        "detail": "",
        "ref": "al-Bukhārī 141",
        "page": "p. 79"
      },
      {
        "t": "Penser à son plaisir autant qu'au tien",
        "detail": "Ne pas la laisser frustrée.",
        "page": "p. 36-37"
      },
      {
        "t": "Avoir la bonne intention",
        "detail": "La rendre heureuse et espérer une descendance pieuse.",
        "page": "p. 80"
      },
      {
        "t": "Garder le secret de votre intimité",
        "detail": "",
        "ref": "Muslim 1437",
        "page": "p. 53"
      },
      {
        "t": "Y chercher aussi la récompense",
        "detail": "L'union licite est comptée comme une aumône.",
        "ref": "Muslim 1006"
      }
    ],
    "eviter": [
      {
        "t": "Le rapport pendant les menstrues",
        "detail": "Le reste de la tendresse est permis.",
        "ref": "Coran 2:222, Muslim 302",
        "page": "p. 85-86"
      },
      {
        "t": "La sodomie",
        "detail": "Interdite.",
        "page": "p. 85"
      },
      {
        "t": "Raconter votre intimité à des amis",
        "detail": "",
        "ref": "Muslim 1437",
        "page": "p. 53"
      }
    ],
    "action": "Apprendre l'invocation et la dire.",
    "sources": [
      {
        "livre": "ME",
        "pages": "p. 36-37, 53, 79-81, 85-86"
      }
    ]
  },
  {
    "id": "epoux-adoration",
    "titre": "Adorer Allah ensemble",
    "pourquoi": "Le foyer se protège par l'adoration.",
    "chapitre": "Soyez solidaires dans l'adoration d'Allah",
    "preuves": [
      {
        "type": "coran",
        "key": "20:132",
        "fr": "Ordonne à ta famille la prière et persévère à la faire.",
        "ar": "وَأْمُرْ أَهْلَكَ بِٱلصَّلَوٰةِ وَٱصْطَبِرْ عَلَيْهَا ۖ لَا نَسْـَٔلُكَ رِزْقًا ۖ نَّحْنُ نَرْزُقُكَ ۗ وَٱلْعَـٰقِبَةُ لِلتَّقْوَىٰ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "{ وَاصْطَبِرْ عَلَيْهَا } أي: على الصلاة بإقامتها، بحدودها وأركانها وآدابها وخشوعها",
            "fr": "« Et persévère en cela » : dans la prière, en l'accomplissant avec ses limites, ses piliers, ses convenances et son recueillement.",
            "ref": "Tafsīr as-Saʿdī, Coran 20:132",
            "href": "https://quran.com/20:132/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "coran",
        "key": "19:55",
        "fr": "Ismāʿīl ordonnait à sa famille la prière et l'aumône.",
        "ar": "وَكَانَ يَأْمُرُ أَهْلَهُۥ بِٱلصَّلَوٰةِ وَٱلزَّكَوٰةِ وَكَانَ عِندَ رَبِّهِۦ مَرْضِيًّا",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "فكمل نفسه، وكمل غيره، وخصوصا أخص الناس عنده وهم أهله، لأنهم أحق بدعوته من غيرهم.",
            "fr": "Il s'est perfectionné et a perfectionné les autres, en particulier ses proches les plus chers, sa famille, car ils ont plus que d'autres droit à son appel.",
            "ref": "Tafsīr as-Saʿdī, Coran 19:55",
            "href": "https://quran.com/19:55/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "رَحِمَ اللَّهُ رَجُلاً قَامَ مِنَ اللَّيْلِ فَصَلَّى وَأَيْقَظَ امْرَأَتَهُ فَإِنْ أَبَتْ نَضَحَ فِي وَجْهِهَا الْمَاءَ رَحِمَ اللَّهُ امْرَأَةً قَامَتْ مِنَ اللَّيْلِ فَصَلَّتْ وَأَيْقَظَتْ زَوْجَهَا فَإِنْ أَبَى نَضَحَتْ فِي وَجْهِهِ الْمَاءَ",
        "fr": "Qu'Allah fasse miséricorde à un homme qui se lève la nuit, prie et réveille sa femme, et qui, si elle refuse, lui asperge le visage d'eau. Qu'Allah fasse miséricorde à une femme qui se lève la nuit, prie et réveille son mari, et qui, s'il refuse, lui asperge le visage d'eau.",
        "ref": "Abū Dāwūd 1308",
        "grade": "ḥasan ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "إِذَا أَيْقَظَ الرَّجُلُ أَهْلَهُ مِنَ اللَّيْلِ فَصَلَّيَا أَوْ صَلَّى رَكْعَتَيْنِ جَمِيعًا كُتِبَا فِي الذَّاكِرِينَ وَالذَّاكِرَاتِ",
        "fr": "Quand l'homme réveille sa famille la nuit et qu'ils prient — ou : qu'il prie — deux rakʿa ensemble, ils sont inscrits parmi les hommes et les femmes qui évoquent beaucoup Allah.",
        "ref": "Abū Dāwūd 1309",
        "grade": "ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم طَرَقَهُ وَفَاطِمَةَ بِنْتَ النَّبِيِّ ـ عَلَيْهِ السَّلاَمُ ـ لَيْلَةً فَقَالَ أَلاَ تُصَلِّيَانِ. فَقُلْتُ يَا رَسُولَ اللَّهِ، أَنْفُسُنَا بِيَدِ اللَّهِ، فَإِذَا شَاءَ أَنْ يَبْعَثَنَا بَعَثَنَا. فَانْصَرَفَ حِينَ قُلْنَا ذَلِكَ وَلَمْ يَرْجِعْ إِلَىَّ شَيْئًا. ثُمَّ سَمِعْتُهُ وَهْوَ مُوَلٍّ يَضْرِبُ فَخِذَهُ وَهْوَ يَقُولُ وَكَانَ الإِنْسَانُ أَكْثَرَ شَىْءٍ جَدَلاً",
        "fr": "ʿAlī : le Messager d'Allah ﷺ frappa une nuit à sa porte et à celle de Fāṭima, la fille du Prophète, et dit : « Ne priez-vous pas ? » Je répondis : « Ô Messager d'Allah, nos âmes sont dans la main d'Allah : s'Il veut nous faire lever, Il nous fait lever. » À ces mots il s'en alla sans rien me répondre. Puis je l'entendis, en s'éloignant, dire en frappant sa cuisse : « L'homme est de tous les êtres le plus disputeur. » (Coran 18:54)",
        "ref": "al-Bukhārī 1127"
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
        "type": "hadith",
        "ar": "كَانَ النَّبِيُّ صلى الله عليه وسلم يُصَلِّي وَأَنَا رَاقِدَةٌ مُعْتَرِضَةٌ عَلَى فِرَاشِهِ، فَإِذَا أَرَادَ أَنْ يُوتِرَ أَيْقَظَنِي فَأَوْتَرْتُ",
        "fr": "ʿĀʾisha dit : « Le Prophète ﷺ priait alors que j'étais couchée en travers sur son lit ; quand il voulait faire le witr, il me réveillait et je le faisais. »",
        "ref": "al-Bukhārī 512"
      }
    ],
    "faire": [
      {
        "t": "Réserver un temps de Coran à deux",
        "detail": "Une petite séance après les activités du jour.",
        "page": "p. 61"
      },
      {
        "t": "Vous réveiller pour la prière de nuit",
        "detail": "Avec douceur et dans l'entente.",
        "ref": "Abū Dāwūd 1308",
        "page": "p. 61"
      },
      {
        "t": "Rappeler la prière et l'aumône à ta famille",
        "detail": "",
        "ref": "Coran 20:132",
        "page": "p. 62"
      },
      {
        "t": "La réveiller pour le witr",
        "detail": "Avec douceur, comme le Prophète ﷺ.",
        "ref": "al-Bukhārī 512"
      }
    ],
    "eviter": [
      {
        "t": "Exiger des autres ce que tu ne fais pas",
        "detail": "Commence par toi, puis ta famille.",
        "ref": "Coran 66:6",
        "page": "p. 62"
      }
    ],
    "action": "Lire ensemble une page du Coran deux fois cette semaine.",
    "sources": [
      {
        "livre": "ME",
        "pages": "p. 61-62"
      }
    ],
    "savants": [
      {
        "t": "As-Saʿdī : appeler les siens à la prière",
        "detail": "Son commentaire du verset 20:132.",
        "ref": "Tafsīr as-Saʿdī",
        "ar": "أي: حث أهلك على الصلاة، وأزعجهم إليها من فرض ونفل",
        "href": "https://quran.com/20:132/tafsirs/ar-tafseer-al-saddi",
        "trad": "C'est-à-dire : encourage ta famille à la prière et pousse-la à l'accomplir, l'obligatoire comme le surérogatoire."
      }
    ]
  },
  {
    "id": "epoux-confiance",
    "titre": "Jalousie mesurée et confiance",
    "pourquoi": "La jalousie sans raison détruit le foyer.",
    "chapitre": "Aie confiance en elle",
    "preuves": [
      {
        "type": "coran",
        "key": "49:12",
        "fr": "Évitez de trop conjecturer : une partie des conjectures est un péché. Et n'espionnez pas.",
        "ar": "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱجْتَنِبُوا۟ كَثِيرًا مِّنَ ٱلظَّنِّ إِنَّ بَعْضَ ٱلظَّنِّ إِثْمٌ ۖ وَلَا تَجَسَّسُوا۟ وَلَا يَغْتَب بَّعْضُكُم بَعْضًا ۚ أَيُحِبُّ أَحَدُكُمْ أَن يَأْكُلَ لَحْمَ أَخِيهِ مَيْتًا فَكَرِهْتُمُوهُ ۚ وَٱتَّقُوا۟ ٱللَّهَ ۚ إِنَّ ٱللَّهَ تَوَّابٌ رَّحِيمٌ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "فكما أنكم تكرهون أكل لحمه، وخصوصًا إذا كان ميتًا، فاقد الروح، فكذلك، [فلتكرهوا] غيبته، وأكل لحمه حيًا.",
            "fr": "De même que vous détestez manger sa chair, surtout mort, détestez médire de lui et manger sa chair de son vivant.",
            "ref": "Tafsīr as-Saʿdī, Coran 49:12",
            "href": "https://quran.com/49:12/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "مِنَ الْغَيْرَةِ مَا يُحِبُّ اللَّهُ وَمِنْهَا مَا يُبْغِضُ اللَّهُ فَأَمَّا الَّتِي يُحِبُّهَا اللَّهُ فَالْغَيْرَةُ فِي الرِّيبَةِ وَأَمَّا الْغَيْرَةُ الَّتِي يُبْغِضُهَا اللَّهُ فَالْغَيْرَةُ فِي غَيْرِ رِيبَةٍ وَإِنَّ مِنَ الْخُيَلاَءِ مَا يُبْغِضُ اللَّهُ وَمِنْهَا مَا يُحِبُّ اللَّهُ فَأَمَّا الْخُيَلاَءُ الَّتِي يُحِبُّ اللَّهُ فَاخْتِيَالُ الرَّجُلِ نَفْسَهُ عِنْدَ الْقِتَالِ وَاخْتِيَالُهُ عِنْدَ الصَّدَقَةِ وَأَمَّا الَّتِي يُبْغِضُ اللَّهُ فَاخْتِيَالُهُ فِي الْبَغْىِ",
        "fr": "Il y a une jalousie qu'Allah aime et une qu'Il déteste. Celle qu'Il aime est la jalousie quand il y a un motif de doute ; celle qu'Il déteste est la jalousie sans motif de doute. Il y a aussi une fierté qu'Allah déteste et une qu'Il aime. Celle qu'Il aime est la fierté de l'homme au combat et lorsqu'il donne l'aumône ; celle qu'Il déteste est sa fierté dans l'injustice.",
        "ref": "Abū Dāwūd 2659",
        "grade": "ḥasan (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "إِيَّاكُمْ وَالظَّنَّ، فَإِنَّ الظَّنَّ أَكْذَبُ الْحَدِيثِ، وَلاَ تَجَسَّسُوا، وَلاَ تَحَسَّسُوا، وَلاَ تَبَاغَضُوا، وَكُونُوا إِخْوَانًا. وَلَا يَخْطُبُ الرَّجُلُ عَلَى خِطْبَةِ أَخِيهِ حَتَّى يَنْكِحَ أَوْ يَتْرُكَ",
        "fr": "Gardez-vous du soupçon, car le soupçon est la parole la plus mensongère. N'espionnez pas, ne cherchez pas à découvrir, ne vous haïssez pas, et soyez frères. Et qu'un homme ne demande pas en mariage celle que son frère a déjà demandée, jusqu'à ce qu'il l'épouse ou renonce.",
        "ref": "al-Bukhārī 5143"
      },
      {
        "type": "hadith",
        "ar": "نَهَى رَسُولُ اللَّهِ صلى الله عليه وسلم أَنْ يَطْرُقَ الرَّجُلُ أَهْلَهُ لَيْلاً يَتَخَوَّنُهُمْ أَوْ يَلْتَمِسُ عَثَرَاتِهِمْ",
        "fr": "Jābir dit : « Le Messager d'Allah ﷺ a interdit qu'un homme arrive chez les siens la nuit à l'improviste pour les prendre en défaut ou chercher leurs fautes. »",
        "ref": "Muslim 715"
      },
      {
        "type": "coran",
        "key": "24:12",
        "fr": "Pourquoi, lorsque vous l'avez entendue (la calomnie), les croyants et les croyantes n'ont-ils pas pensé du bien d'eux-mêmes et dit : « C'est un mensonge évident » ?",
        "ar": "لَّوْلَآ إِذْ سَمِعْتُمُوهُ ظَنَّ ٱلْمُؤْمِنُونَ وَٱلْمُؤْمِنَـٰتُ بِأَنفُسِهِمْ خَيْرًا وَقَالُوا۟ هَـٰذَآ إِفْكٌ مُّبِينٌ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "أي: ظن المؤمنون بعضهم ببعض خيرا",
            "fr": "Les croyants doivent penser du bien les uns des autres.",
            "ref": "Tafsīr as-Saʿdī, Coran 24:12",
            "href": "https://quran.com/24:12/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      }
    ],
    "faire": [
      {
        "t": "Lui accorder ta confiance",
        "detail": "La confiance appelle la confiance.",
        "page": "p. 42"
      },
      {
        "t": "Parler clairement et pas à pas de la tenue",
        "detail": "Sans dureté, en demandant à Allah de la guider.",
        "page": "p. 83"
      },
      {
        "t": "Protéger son honneur avec mesure",
        "detail": "La jalousie louable est celle qui a un motif.",
        "ref": "Abū Dāwūd 2659",
        "page": "p. 82"
      },
      {
        "t": "Refuser les rumeurs",
        "detail": "Pense d'abord du bien ; ne fais pas entrer chez toi les paroles non prouvées.",
        "ref": "Coran 24:12"
      }
    ],
    "eviter": [
      {
        "t": "Soupçonner sans preuve",
        "detail": "",
        "ref": "Coran 49:12, al-Bukhārī 5143",
        "page": "p. 43"
      },
      {
        "t": "Espionner ou arriver à l'improviste pour la surprendre",
        "detail": "",
        "ref": "Muslim 715",
        "page": "p. 42"
      },
      {
        "t": "Lui exprimer tes soupçons sans fondement",
        "detail": "C'est une injustice qui la blesse.",
        "page": "p. 42"
      }
    ],
    "action": "Chasser un soupçon sans preuve au lieu d'en parler.",
    "sources": [
      {
        "livre": "ME",
        "pages": "p. 42-43, 82-83"
      }
    ],
    "savants": [
      {
        "t": "As-Saʿdī : ne pas fouiller",
        "detail": "Son commentaire du verset 49:12.",
        "ref": "Tafsīr as-Saʿdī",
        "ar": "أي: لا تفتشوا عن عورات المسلمين، ولا تتبعوها",
        "href": "https://quran.com/49:12/tafsirs/ar-tafseer-al-saddi",
        "trad": "C'est-à-dire : ne recherchez pas les défauts cachés des musulmans et ne les traquez pas."
      }
    ]
  },
  {
    "id": "epoux-defauts",
    "titre": "Supporter les défauts et pardonner",
    "pourquoi": "Personne n'est parfait, ni elle ni toi.",
    "chapitre": "Accepte les défauts de ton épouse",
    "preuves": [
      {
        "type": "hadith",
        "ar": "لاَ يَفْرَكْ مُؤْمِنٌ مُؤْمِنَةً إِنْ كَرِهَ مِنْهَا خُلُقًا رَضِيَ مِنْهَا آخَرَ",
        "fr": "Qu'un croyant ne prenne pas en haine une croyante : si un trait de caractère lui déplaît, un autre lui plaira.",
        "ref": "Muslim 1469"
      },
      {
        "type": "hadith",
        "ar": "كَانَ النَّبِيُّ صلى الله عليه وسلم عِنْدَ بَعْضِ نِسَائِهِ فَأَرْسَلَتْ إِحْدَى أُمَّهَاتِ الْمُؤْمِنِينَ بِصَحْفَةٍ فِيهَا طَعَامٌ، فَضَرَبَتِ الَّتِي النَّبِيُّ صلى الله عليه وسلم فِي بَيْتِهَا يَدَ الْخَادِمِ فَسَقَطَتِ الصَّحْفَةُ فَانْفَلَقَتْ، فَجَمَعَ النَّبِيُّ صلى الله عليه وسلم فِلَقَ الصَّحْفَةِ، ثُمَّ جَعَلَ يَجْمَعُ فِيهَا الطَّعَامَ الَّذِي كَانَ فِي الصَّحْفَةِ وَيَقُولُ غَارَتْ أُمُّكُمْ، ثُمَّ حَبَسَ الْخَادِمَ حَتَّى أُتِيَ بِصَحْفَةٍ مِنْ عِنْدِ الَّتِي هُوَ فِي بَيْتِهَا، فَدَفَعَ الصَّحْفَةَ الصَّحِيحَةَ إِلَى الَّتِي كُسِرَتْ صَحْفَتُهَا، وَأَمْسَكَ الْمَكْسُورَةَ فِي بَيْتِ الَّتِي كَسَرَتْ فِيه",
        "fr": "Anas : le Prophète ﷺ était chez l'une de ses épouses quand une autre mère des croyants envoya un plat de nourriture. Celle chez qui il se trouvait frappa la main du serviteur : le plat tomba et se brisa. Le Prophète ﷺ rassembla les morceaux, puis y remit la nourriture en disant : « Votre mère a été jalouse. » Il retint le serviteur jusqu'à ce qu'on apporte un plat de chez celle où il était ; il donna le plat intact à celle dont le plat avait été cassé et garda le plat cassé chez celle qui l'avait cassé.",
        "ref": "al-Bukhārī 5225"
      },
      {
        "type": "coran",
        "key": "41:34",
        "fr": "Repousse le mal par ce qui est meilleur : ton ennemi deviendra comme un ami chaleureux.",
        "ar": "وَلَا تَسْتَوِى ٱلْحَسَنَةُ وَلَا ٱلسَّيِّئَةُ ۚ ٱدْفَعْ بِٱلَّتِى هِىَ أَحْسَنُ فَإِذَا ٱلَّذِى بَيْنَكَ وَبَيْنَهُۥ عَدَٰوَةٌ كَأَنَّهُۥ وَلِىٌّ حَمِيمٌ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "فإذا أساء إليك مسيء من الخلق، خصوصًا من له حق كبير عليك، كالأقارب، والأصحاب، ونحوهم، إساءة بالقول أو بالفعل، فقابله بالإحسان إليه",
            "fr": "Quand quelqu'un te fait du tort, surtout s'il a un grand droit sur toi, comme les proches et les amis, réponds-lui par le bien.",
            "ref": "Tafsīr as-Saʿdī, Coran 41:34",
            "href": "https://quran.com/41:34/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "coran",
        "key": "64:14",
        "fr": "… Et si vous passez outre, si vous oubliez et pardonnez, alors Allah est Pardonneur et Miséricordieux.",
        "ar": "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِنَّ مِنْ أَزْوَٰجِكُمْ وَأَوْلَـٰدِكُمْ عَدُوًّا لَّكُمْ فَٱحْذَرُوهُمْ ۚ وَإِن تَعْفُوا۟ وَتَصْفَحُوا۟ وَتَغْفِرُوا۟ فَإِنَّ ٱللَّهَ غَفُورٌ رَّحِيمٌ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "فنصح تعالى عباده أن توجب لهم هذه المحبة الانقياد لمطالب الأزواج والأولاد، ولو كان فيها ما فيها من المحذور الشرعي",
            "fr": "Allah conseille à Ses serviteurs que cet amour ne les amène pas à céder aux demandes des conjoints et des enfants quand elles comportent un interdit religieux.",
            "ref": "Tafsīr as-Saʿdī, Coran 64:14",
            "href": "https://quran.com/64:14/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "كُلُّ ابْنِ آدَمَ خَطَّاءٌ وَخَيْرُ الْخَطَّائِينَ التَّوَّابُونَ",
        "fr": "Tout fils d'Adam commet des fautes, et les meilleurs de ceux qui fautent sont ceux qui se repentent.",
        "ref": "at-Tirmidhī 2499",
        "grade": "ḥasan (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "لاَ يَسْتُرُ عَبْدٌ عَبْدًا فِي الدُّنْيَا إِلاَّ سَتَرَهُ اللَّهُ يَوْمَ الْقِيَامَةِ",
        "fr": "Nul ne couvre (les défauts d') un serviteur en ce monde sans qu'Allah le couvre au Jour de la résurrection.",
        "ref": "Muslim 2590"
      }
    ],
    "faire": [
      {
        "t": "Mettre en balance qualités et défauts",
        "detail": "",
        "ref": "Muslim 1469",
        "page": "p. 32-33"
      },
      {
        "t": "Excuser sa jalousie",
        "detail": "Rester calme et parler quand l'émotion est passée.",
        "ref": "al-Bukhārī 5225",
        "page": "p. 73-75"
      },
      {
        "t": "Oublier les anciens torts",
        "detail": "",
        "ref": "Coran 41:34",
        "page": "p. 87"
      },
      {
        "t": "Te rappeler que tu fautes aussi",
        "detail": "Demande-lui pardon comme tu veux qu'elle le fasse.",
        "ref": "at-Tirmidhī 2499"
      },
      {
        "t": "Couvrir ses fautes",
        "detail": "Ne les raconte à personne.",
        "ref": "Muslim 2590"
      }
    ],
    "eviter": [
      {
        "t": "La détester pour un seul trait",
        "detail": "",
        "ref": "Muslim 1469",
        "page": "p. 32"
      },
      {
        "t": "Vouloir la refaire entièrement",
        "detail": "Son caractère ne change pas facilement.",
        "page": "p. 88-89"
      },
      {
        "t": "Ressortir les vieilles histoires",
        "detail": "Ni vanter ou critiquer devant elle un mariage passé.",
        "page": "p. 64"
      },
      {
        "t": "Louer une autre femme devant elle",
        "detail": "Cela éveille la jalousie.",
        "page": "p. 73"
      }
    ],
    "action": "Noter trois qualités de mon épouse.",
    "sources": [
      {
        "livre": "ME",
        "pages": "p. 32-33, 73-75, 87-89"
      }
    ],
    "savants": [
      {
        "t": "As-Saʿdī : pardonner pour être pardonné",
        "detail": "Son commentaire du verset 64:14.",
        "ref": "Tafsīr as-Saʿdī",
        "ar": "فمن عفا عفا الله عنه، ومن صفح صفح الله عنه، ومن غفر غفر الله له",
        "href": "https://quran.com/64:14/tafsirs/ar-tafseer-al-saddi",
        "trad": "Celui qui pardonne, Allah lui pardonne ; celui qui passe outre, Allah passe outre pour lui ; celui qui efface la faute, Allah efface la sienne."
      }
    ]
  },
  {
    "id": "epoux-epreuves",
    "titre": "Santé, grossesse et épreuves",
    "pourquoi": "C'est dans la difficulté qu'on a besoin de lui.",
    "chapitre": "La soutenir face à l'adversité",
    "preuves": [
      {
        "type": "hadith",
        "ar": "مَرَّ النَّبِيُّ صلى الله عليه وسلم بِامْرَأَةٍ تَبْكِي عِنْدَ قَبْرٍ فَقَالَ اتَّقِي اللَّهَ وَاصْبِرِي. قَالَتْ إِلَيْكَ عَنِّي، فَإِنَّكَ لَمْ تُصَبْ بِمُصِيبَتِي، وَلَمْ تَعْرِفْهُ. فَقِيلَ لَهَا إِنَّهُ النَّبِيُّ صلى الله عليه وسلم. فَأَتَتْ باب النَّبِيِّ صلى الله عليه وسلم فَلَمْ تَجِدْ عِنْدَهُ بَوَّابِينَ فَقَالَتْ لَمْ أَعْرِفْكَ. فَقَالَ إِنَّمَا الصَّبْرُ عِنْدَ الصَّدْمَةِ الأُولَى",
        "fr": "Anas : le Prophète ﷺ passa près d'une femme qui pleurait auprès d'une tombe. Il dit : « Crains Allah et patiente. » Elle répondit : « Laisse-moi ! Tu n'as pas été frappé par mon malheur. » Elle ne l'avait pas reconnu. On lui dit que c'était le Prophète ﷺ. Elle vint à sa porte, n'y trouva pas de portiers et dit : « Je ne t'avais pas reconnu. » Il dit : « La patience est au premier choc.",
        "ref": "al-Bukhārī 1283"
      },
      {
        "type": "hadith",
        "ar": "إِنَّ الرِّفْقَ لاَ يَكُونُ فِي شَىْءٍ إِلاَّ زَانَهُ وَلاَ يُنْزَعُ مِنْ شَىْءٍ إِلاَّ شَانَهُ",
        "fr": "La douceur n'est dans une chose que pour l'embellir, et on ne l'ôte d'une chose que pour l'enlaidir.",
        "ref": "Muslim 2594"
      },
      {
        "type": "coran",
        "key": "2:155",
        "fr": "Très certainement, Nous vous éprouverons par un peu de peur, de faim et de diminution de biens, de personnes et de fruits. Et fais la bonne annonce aux patients.",
        "ar": "وَلَنَبْلُوَنَّكُم بِشَىْءٍ مِّنَ ٱلْخَوْفِ وَٱلْجُوعِ وَنَقْصٍ مِّنَ ٱلْأَمْوَٰلِ وَٱلْأَنفُسِ وَٱلثَّمَرَٰتِ ۗ وَبَشِّرِ ٱلصَّـٰبِرِينَ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "{ وَبَشِّرِ الصَّابِرِينَ } أي: بشرهم بأنهم يوفون أجرهم بغير حساب.",
            "fr": "« Fais l'annonce aux endurants » : annonce-leur qu'ils recevront leur récompense entière, sans compter.",
            "ref": "Tafsīr as-Saʿdī, Coran 2:155",
            "href": "https://quran.com/2:155/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "عَجَبًا لأَمْرِ الْمُؤْمِنِ إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ وَلَيْسَ ذَاكَ لأَحَدٍ إِلاَّ لِلْمُؤْمِنِ إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ",
        "fr": "Étonnante est l'affaire du croyant : tout est bien pour lui, et cela n'est donné qu'au croyant. Si un bonheur le touche, il remercie, et c'est un bien pour lui ; si un malheur le touche, il patiente, et c'est un bien pour lui.",
        "ref": "Muslim 2999"
      },
      {
        "type": "hadith",
        "ar": "مَا يُصِيبُ الْمُسْلِمَ مِنْ نَصَبٍ وَلاَ وَصَبٍ وَلاَ هَمٍّ وَلاَ حُزْنٍ وَلاَ أَذًى وَلاَ غَمٍّ حَتَّى الشَّوْكَةِ يُشَاكُهَا، إِلاَّ كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ",
        "fr": "Aucune fatigue, maladie, inquiétude, tristesse, peine ni affliction ne touche le musulman, pas même une épine qui le pique, sans qu'Allah n'efface par cela de ses fautes.",
        "ref": "al-Bukhārī 5641"
      },
      {
        "type": "hadith",
        "ar": "كَانَ إِذَا أَتَى مَرِيضًا ـ أَوْ أُتِيَ بِهِ ـ قَالَ أَذْهِبِ الْبَاسَ رَبَّ النَّاسِ، اشْفِ وَأَنْتَ الشَّافِي لاَ شِفَاءَ إِلاَّ شِفَاؤُكَ، شِفَاءً لاَ يُغَادِرُ سَقَمًا",
        "fr": "Quand le Messager d'Allah ﷺ venait auprès d'un malade ou qu'on le lui amenait, il disait : « Fais partir le mal, Seigneur des hommes, guéris, Tu es Celui qui guérit ; il n'y a de guérison que la Tienne, une guérison qui ne laisse aucune maladie. »",
        "ref": "al-Bukhārī 5675"
      }
    ],
    "faire": [
      {
        "t": "Redoubler de patience pendant la grossesse et les menstrues",
        "detail": "Son humeur et sa fatigue changent.",
        "page": "p. 47-48"
      },
      {
        "t": "La faire soigner sans tarder",
        "detail": "Et suivre son traitement avec elle.",
        "page": "p. 69"
      },
      {
        "t": "La consoler dans le deuil",
        "detail": "En lui rappelant la miséricorde d'Allah et la patience.",
        "ref": "al-Bukhārī 1283",
        "page": "p. 76-77"
      },
      {
        "t": "Invoquer pour elle quand elle est malade",
        "detail": "Avec l'invocation du Prophète ﷺ : « Adhhibi l-bās, Rabba n-nās… »",
        "ref": "al-Bukhārī 5675"
      },
      {
        "t": "Lui rappeler la récompense",
        "detail": "L'épreuve efface des fautes ; dis-le avec douceur, sans minimiser sa douleur.",
        "ref": "al-Bukhārī 5641"
      }
    ],
    "eviter": [
      {
        "t": "Prendre à cœur ses sautes d'humeur de ces périodes",
        "detail": "",
        "page": "p. 48"
      },
      {
        "t": "Négliger sa santé",
        "detail": "Elle y voit de l'indifférence.",
        "page": "p. 69"
      }
    ],
    "action": "Lui demander comment elle va et de quoi elle a besoin.",
    "sources": [
      {
        "livre": "ME",
        "pages": "p. 47-48, 69, 76-77"
      }
    ]
  },
  {
    "id": "epoux-familles",
    "titre": "Sa famille et la tienne",
    "pourquoi": "Le mariage relie deux familles.",
    "chapitre": "Honore la famille de ton épouse",
    "preuves": [
      {
        "type": "coran",
        "key": "47:22",
        "fr": "Si vous vous détournez, ne risquez-vous pas de semer le désordre et de rompre vos liens de parenté ?",
        "ar": "فَهَلْ عَسَيْتُمْ إِن تَوَلَّيْتُمْ أَن تُفْسِدُوا۟ فِى ٱلْأَرْضِ وَتُقَطِّعُوٓا۟ أَرْحَامَكُمْ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "وإما إعراض عن ذلك، وتولٍ عن طاعة الله، فما ثم إلا الفساد في الأرض بالعمل بالمعاصي وقطيعة الأرحام.",
            "fr": "Ou bien l'on se détourne de l'obéissance à Allah, et il n'y a alors que désordre sur terre par les péchés et la rupture des liens de parenté.",
            "ref": "Tafsīr as-Saʿdī, Coran 47:22",
            "href": "https://quran.com/47:22/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "مَا غِرْتُ عَلَى أَحَدٍ مِنْ نِسَاءِ النَّبِيِّ صلى الله عليه وسلم مَا غِرْتُ عَلَى خَدِيجَةَ، وَمَا رَأَيْتُهَا، وَلَكِنْ كَانَ النَّبِيُّ صلى الله عليه وسلم يُكْثِرُ ذِكْرَهَا، وَرُبَّمَا ذَبَحَ الشَّاةَ، ثُمَّ يُقَطِّعُهَا أَعْضَاءً، ثُمَّ يَبْعَثُهَا فِي صَدَائِقِ خَدِيجَةَ، فَرُبَّمَا قُلْتُ لَهُ كَأَنَّهُ لَمْ يَكُنْ فِي الدُّنْيَا امْرَأَةٌ إِلاَّ خَدِيجَةُ. فَيَقُولُ إِنَّهَا كَانَتْ وَكَانَتْ، وَكَانَ لِي مِنْهَا وَلَدٌ",
        "fr": "ʿĀʾisha dit : « Je n'ai été jalouse d'aucune épouse du Prophète ﷺ autant que de Khadīja, que je n'avais pas vue. Mais le Prophète ﷺ parlait souvent d'elle ; parfois il égorgeait un mouton, le découpait en morceaux et les envoyait aux amies de Khadīja. Je lui disais parfois : “On dirait qu'il n'y a jamais eu au monde d'autre femme que Khadīja !” Il répondait : “Elle était ceci, elle était cela, et c'est d'elle que j'ai eu des enfants.” »",
        "ref": "al-Bukhārī 3818"
      },
      {
        "type": "hadith",
        "ar": "مَنْ سَرَّهُ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ، وَأَنْ يُنْسَأَ لَهُ فِي أَثَرِهِ، فَلْيَصِلْ رَحِمَهُ",
        "fr": "Que celui qui aime que sa subsistance soit élargie et que sa vie soit prolongée maintienne les liens de parenté.",
        "ref": "al-Bukhārī 5985"
      },
      {
        "type": "hadith",
        "ar": "لَيْسَ الْوَاصِلُ بِالْمُكَافِئِ، وَلَكِنِ الْوَاصِلُ الَّذِي إِذَا قَطَعَتْ رَحِمُهُ وَصَلَهَا",
        "fr": "Celui qui maintient les liens n'est pas celui qui rend la pareille, mais celui qui les renoue quand on les a coupés avec lui.",
        "ref": "al-Bukhārī 5991"
      },
      {
        "type": "hadith",
        "ar": "إِنَّ أَبَرَّ الْبِرِّ صِلَةُ الْوَلَدِ أَهْلَ وُدِّ أَبِيهِ",
        "fr": "La meilleure des bontés est qu'un homme maintienne le lien avec ceux que son père aimait.",
        "ref": "Muslim 2552"
      }
    ],
    "faire": [
      {
        "t": "Honorer sa famille",
        "detail": "",
        "ref": "Coran 47:22",
        "page": "p. 50"
      },
      {
        "t": "La laisser leur rendre visite",
        "detail": "",
        "ref": "Coran 47:22",
        "page": "p. 50"
      },
      {
        "t": "Être fidèle à ceux qu'elle aime",
        "detail": "Le Prophète ﷺ honorait les amies de Khadīja après sa mort.",
        "ref": "al-Bukhārī 3818"
      },
      {
        "t": "Protéger la vie du couple des ingérences",
        "detail": "Obéir à ses parents ne veut pas dire les laisser diriger le foyer.",
        "page": "p. 65-66"
      },
      {
        "t": "Faire le premier pas",
        "detail": "Même si un membre de sa famille ou de la tienne a été froid.",
        "ref": "al-Bukhārī 5991"
      }
    ],
    "eviter": [
      {
        "t": "Semer la discorde avec sa famille",
        "detail": "",
        "ref": "Coran 47:22",
        "page": "p. 50"
      },
      {
        "t": "Laisser d'autres donner des ordres à ton épouse",
        "detail": "Mère, père, frère ou ami.",
        "page": "p. 65-66"
      }
    ],
    "action": "Prendre des nouvelles de sa famille.",
    "sources": [
      {
        "livre": "ME",
        "pages": "p. 50, 65-66"
      }
    ],
    "savants": [
      {
        "t": "As-Saʿdī : les liens de parenté",
        "detail": "Son commentaire du verset 4:1.",
        "ref": "Tafsīr as-Saʿdī",
        "ar": "والأمر بصلة الأرحام، والحث على ذلك",
        "href": "https://quran.com/4:1/tafsirs/ar-tafseer-al-saddi",
        "trad": "(La sourate s'ouvre par) l'ordre de maintenir les liens de parenté et l'encouragement à le faire."
      }
    ]
  },
  {
    "id": "epoux-desaccord",
    "titre": "En cas de désaccord",
    "pourquoi": "Un problème fui grandit.",
    "chapitre": "Ne jamais fuir la maison",
    "preuves": [
      {
        "type": "coran",
        "key": "4:35",
        "fr": "Si vous craignez la rupture, envoyez un arbitre de sa famille à lui et un de sa famille à elle ; s'ils veulent la réconciliation, Allah rétablira l'entente.",
        "ar": "وَإِنْ خِفْتُمْ شِقَاقَ بَيْنِهِمَا فَٱبْعَثُوا۟ حَكَمًا مِّنْ أَهْلِهِۦ وَحَكَمًا مِّنْ أَهْلِهَآ إِن يُرِيدَآ إِصْلَـٰحًا يُوَفِّقِ ٱللَّهُ بَيْنَهُمَآ ۗ إِنَّ ٱللَّهَ كَانَ عَلِيمًا خَبِيرًا",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "{ فَابْعَثُوا حَكَمًا مِنْ أَهْلِهِ وَحَكَمًا مِنْ أَهْلِهَا } أي: رجلين مكلفين مسلمين عدلين عاقلين يعرفان ما بين الزوجين، ويعرفان الجمع والتفريق. وهذا مستفاد من لفظ \"الحكم\" لأنه لا يصلح حكما إلا من اتصف بتلك الصفات.",
            "fr": "« Envoyez un arbitre de sa famille à lui et un arbitre de sa famille à elle » : deux hommes responsables, musulmans, justes, sensés, connaissant la situation des époux.",
            "ref": "Tafsīr as-Saʿdī, Coran 4:35",
            "href": "https://quran.com/4:35/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "coran",
        "key": "4:128",
        "fr": "La réconciliation est meilleure.",
        "ar": "وَإِنِ ٱمْرَأَةٌ خَافَتْ مِنۢ بَعْلِهَا نُشُوزًا أَوْ إِعْرَاضًا فَلَا جُنَاحَ عَلَيْهِمَآ أَن يُصْلِحَا بَيْنَهُمَا صُلْحًا ۚ وَٱلصُّلْحُ خَيْرٌ ۗ وَأُحْضِرَتِ ٱلْأَنفُسُ ٱلشُّحَّ ۚ وَإِن تُحْسِنُوا۟ وَتَتَّقُوا۟ فَإِنَّ ٱللَّهَ كَانَ بِمَا تَعْمَلُونَ خَبِيرًا",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "{ وَالصُّلْحُ خَيْرٌ ْ} ويؤخذ من عموم هذا اللفظ والمعنى أن الصلح بين مَن بينهما حق أو منازعة في جميع الأشياء أنه خير من استقصاء كل منهما على كل حقه",
            "fr": "« La réconciliation est meilleure » : de ce sens général on tire que s'arranger, pour ceux qu'un droit ou un différend oppose, vaut mieux que d'exiger chacun tout son droit.",
            "ref": "Tafsīr as-Saʿdī, Coran 4:128",
            "href": "https://quran.com/4:128/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "coran",
        "key": "4:135",
        "fr": "Observez strictement la justice, même contre vous-mêmes.",
        "ar": "۞ يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ كُونُوا۟ قَوَّٰمِينَ بِٱلْقِسْطِ شُهَدَآءَ لِلَّهِ وَلَوْ عَلَىٰٓ أَنفُسِكُمْ أَوِ ٱلْوَٰلِدَيْنِ وَٱلْأَقْرَبِينَ ۚ إِن يَكُنْ غَنِيًّا أَوْ فَقِيرًا فَٱللَّهُ أَوْلَىٰ بِهِمَا ۖ فَلَا تَتَّبِعُوا۟ ٱلْهَوَىٰٓ أَن تَعْدِلُوا۟ ۚ وَإِن تَلْوُۥٓا۟ أَوْ تُعْرِضُوا۟ فَإِنَّ ٱللَّهَ كَانَ بِمَا تَعْمَلُونَ خَبِيرًا",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "أي: كونوا في كل أحوالكم قائمين بالقسط الذي هو العدل في حقوق الله وحقوق عباده",
            "fr": "Soyez en toute circonstance fermes dans l'équité, c'est-à-dire la justice dans les droits d'Allah et dans les droits de Ses serviteurs.",
            "ref": "Tafsīr as-Saʿdī, Coran 4:135",
            "href": "https://quran.com/4:135/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "coran",
        "key": "49:10",
        "fr": "Les croyants ne sont que des frères : réconciliez donc vos deux frères et craignez Allah, afin qu'on vous fasse miséricorde.",
        "ar": "إِنَّمَا ٱلْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا۟ بَيْنَ أَخَوَيْكُمْ ۚ وَٱتَّقُوا۟ ٱللَّهَ لَعَلَّكُمْ تُرْحَمُونَ",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "فإنه أخ للمؤمنين، أخوة توجب أن يحب له المؤمنون، ما يحبون لأنفسهم",
            "fr": "Tout croyant est un frère pour les croyants : une fraternité qui fait qu'ils aiment pour lui ce qu'ils aiment pour eux-mêmes et détestent pour lui ce qu'ils détestent pour eux-mêmes.",
            "ref": "Tafsīr as-Saʿdī, Coran 49:10",
            "href": "https://quran.com/49:10/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "وَلاَ يَحِلُّ لِمُسْلِمٍ أَنْ يَهْجُرَ أَخَاهُ فَوْقَ ثَلاَثَةِ أَيَّامٍ",
        "fr": "… Il n'est pas permis à un musulman de fuir son frère plus de trois jours.",
        "ref": "al-Bukhārī 6065"
      },
      {
        "type": "hadith",
        "ar": "إِنَّ أَبْغَضَ الرِّجَالِ إِلَى اللَّهِ الأَلَدُّ الْخَصِمُ",
        "fr": "L'homme le plus détesté d'Allah est le querelleur acharné.",
        "ref": "al-Bukhārī 2457"
      }
    ],
    "faire": [
      {
        "t": "Affronter le problème en parlant avec elle",
        "detail": "Après avoir écouté ses plaintes.",
        "page": "p. 63"
      },
      {
        "t": "Reconnaître ton erreur et t'excuser",
        "detail": "",
        "ref": "Coran 4:135",
        "page": "p. 78"
      },
      {
        "t": "Faire appel à deux arbitres des deux familles",
        "detail": "",
        "ref": "Coran 4:35"
      },
      {
        "t": "Ne pas laisser durer la bouderie",
        "detail": "Reparle-lui vite ; ne dépasse jamais trois jours.",
        "ref": "al-Bukhārī 6065"
      },
      {
        "t": "Ne pas chercher à avoir le dernier mot",
        "detail": "L'acharnement dans la dispute est détesté d'Allah.",
        "ref": "al-Bukhārī 2457"
      }
    ],
    "eviter": [
      {
        "t": "Fuir au café ou ailleurs",
        "detail": "La distance refroidit le couple.",
        "page": "p. 63"
      },
      {
        "t": "Te croire toujours dans ton droit",
        "detail": "",
        "ref": "Coran 4:135",
        "page": "p. 78"
      },
      {
        "t": "La menacer de divorce à tout bout de champ",
        "detail": "Elle ne peut plus se sentir en sécurité.",
        "page": "p. 19-20"
      }
    ],
    "action": "Reprendre calmement un désaccord laissé en suspens.",
    "sources": [
      {
        "livre": "ME",
        "pages": "p. 63, 78"
      }
    ],
    "notes": [
      "Le verset 4:34 mentionne d'autres étapes en cas de rébellion (nushūz). Leurs conditions et limites relèvent des savants ; elles ne sont pas détaillées ici. Voir aussi la fiche « Douceur, colère et violence »."
    ]
  },
  {
    "id": "epoux-justice",
    "titre": "S'il a plusieurs épouses",
    "pourquoi": "La polygamie est conditionnée par la justice.",
    "chapitre": "Exerce la justice entre tes épouses",
    "preuves": [
      {
        "type": "coran",
        "key": "4:3",
        "fr": "Si vous craignez de ne pas être justes, alors une seule.",
        "ar": "وَإِنْ خِفْتُمْ أَلَّا تُقْسِطُوا۟ فِى ٱلْيَتَـٰمَىٰ فَٱنكِحُوا۟ مَا طَابَ لَكُم مِّنَ ٱلنِّسَآءِ مَثْنَىٰ وَثُلَـٰثَ وَرُبَـٰعَ ۖ فَإِنْ خِفْتُمْ أَلَّا تَعْدِلُوا۟ فَوَٰحِدَةً أَوْ مَا مَلَكَتْ أَيْمَـٰنُكُمْ ۚ ذَٰلِكَ أَدْنَىٰٓ أَلَّا تَعُولُوا۟",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "ومن أحسن ما يختار من ذلك صفة الدين",
            "fr": "La meilleure qualité à rechercher dans ce choix est la religion.",
            "ref": "Tafsīr as-Saʿdī, Coran 4:3",
            "href": "https://quran.com/4:3/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "coran",
        "key": "4:129",
        "fr": "Vous ne pourrez jamais être parfaitement équitables entre vos femmes ; ne penchez donc pas tout à fait vers l'une en laissant l'autre en suspens.",
        "ar": "وَلَن تَسْتَطِيعُوٓا۟ أَن تَعْدِلُوا۟ بَيْنَ ٱلنِّسَآءِ وَلَوْ حَرَصْتُمْ ۖ فَلَا تَمِيلُوا۟ كُلَّ ٱلْمَيْلِ فَتَذَرُوهَا كَٱلْمُعَلَّقَةِ ۚ وَإِن تُصْلِحُوا۟ وَتَتَّقُوا۟ فَإِنَّ ٱللَّهَ كَانَ غَفُورًا رَّحِيمًا",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "يخبر تعالى: أن الأزواج لا يستطيعون وليس في قدرتهم العدل التام بين النساء",
            "fr": "Allah informe que les maris (de plusieurs femmes) ne peuvent réaliser la justice parfaite entre elles.",
            "ref": "Tafsīr as-Saʿdī, Coran 4:129",
            "href": "https://quran.com/4:129/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "مَنْ كَانَتْ لَهُ امْرَأَتَانِ فَمَالَ إِلَى إِحْدَاهُمَا جَاءَ يَوْمَ الْقِيَامَةِ وَشِقُّهُ مَائِلٌ",
        "fr": "Celui qui a deux épouses et penche vers l'une d'elles viendra au Jour de la résurrection avec un côté penché.",
        "ref": "Abū Dāwūd 2133",
        "grade": "ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "coran",
        "key": "4:58",
        "fr": "Allah vous commande de rendre les dépôts à leurs ayants droit et, quand vous jugez entre les gens, de juger avec justice…",
        "ar": "۞ إِنَّ ٱللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا۟ ٱلْأَمَـٰنَـٰتِ إِلَىٰٓ أَهْلِهَا وَإِذَا حَكَمْتُم بَيْنَ ٱلنَّاسِ أَن تَحْكُمُوا۟ بِٱلْعَدْلِ ۚ إِنَّ ٱللَّهَ نِعِمَّا يَعِظُكُم بِهِۦٓ ۗ إِنَّ ٱللَّهَ كَانَ سَمِيعًۢا بَصِيرًا",
        "explications": [
          {
            "qui": "Explication du cheikh as-Saʿdī",
            "ar": "الأمانات كل ما ائتمن عليه الإنسان وأمر بالقيام به. فأمر الله عباده بأدائها",
            "fr": "Les dépôts, c'est tout ce qui est confié à l'être humain et dont il est chargé ; Allah ordonne de les rendre.",
            "ref": "Tafsīr as-Saʿdī, Coran 4:58",
            "href": "https://quran.com/4:58/tafsirs/ar-tafseer-al-saddi"
          }
        ]
      },
      {
        "type": "hadith",
        "ar": "كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم إِذَا أَرَادَ سَفَرًا أَقْرَعَ بَيْنَ نِسَائِهِ، فَأَيَّتُهُنَّ خَرَجَ سَهْمُهَا خَرَجَ بِهَا مَعَهُ، وَكَانَ يَقْسِمُ لِكُلِّ امْرَأَةٍ مِنْهُنَّ يَوْمَهَا وَلَيْلَتَهَا",
        "fr": "Quand le Messager d'Allah ﷺ voulait voyager, il tirait au sort entre ses épouses et partait avec celle que le sort désignait ; et il réservait à chacune son jour et sa nuit.",
        "ref": "al-Bukhārī 2593"
      }
    ],
    "faire": [
      {
        "t": "Être équitable dans les dépenses et le comportement",
        "detail": "La justice du cœur n'est pas entièrement en ton pouvoir.",
        "ref": "Coran 4:129",
        "page": "p. 55"
      },
      {
        "t": "T'en tenir à une seule si tu crains l'injustice",
        "detail": "",
        "ref": "Coran 4:3",
        "page": "p. 55"
      },
      {
        "t": "Partager le temps avec équité",
        "detail": "Chacune a son jour et sa nuit ; pour un voyage, le Prophète ﷺ tirait au sort.",
        "ref": "al-Bukhārī 2593"
      }
    ],
    "eviter": [
      {
        "t": "Favoriser l'une au détriment de l'autre",
        "detail": "",
        "ref": "Abū Dāwūd 2133",
        "page": "p. 55-56"
      }
    ],
    "action": "Vérifier que je traite chacune avec équité.",
    "sources": [
      {
        "livre": "ME",
        "pages": "p. 55-56"
      }
    ]
  }
];
