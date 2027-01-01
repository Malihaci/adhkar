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
        "ar": "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا يَحِلُّ لَكُمْ أَن تَرِثُوا۟ ٱلنِّسَآءَ كَرْهًا ۖ وَلَا تَعْضُلُوهُنَّ لِتَذْهَبُوا۟ بِبَعْضِ مَآ ءَاتَيْتُمُوهُنَّ إِلَّآ أَن يَأْتِينَ بِفَـٰحِشَةٍ مُّبَيِّنَةٍ ۚ وَعَاشِرُوهُنَّ بِٱلْمَعْرُوفِ ۚ فَإِن كَرِهْتُمُوهُنَّ فَعَسَىٰٓ أَن تَكْرَهُوا۟ شَيْـًٔا وَيَجْعَلَ ٱللَّهُ فِيهِ خَيْرًا كَثِيرًا"
      },
      {
        "type": "coran",
        "key": "4:4",
        "fr": "Donnez aux femmes leur dot de bonne grâce ; si elles vous en abandonnent une partie de bon cœur, profitez-en.",
        "ar": "وَءَاتُوا۟ ٱلنِّسَآءَ صَدُقَـٰتِهِنَّ نِحْلَةً ۚ فَإِن طِبْنَ لَكُمْ عَن شَىْءٍ مِّنْهُ نَفْسًا فَكُلُوهُ هَنِيٓـًٔا مَّرِيٓـًٔا"
      },
      {
        "type": "hadith",
        "ar": "أَنْ تُطْعِمَهَا إِذَا طَعِمْتَ وَتَكْسُوَهَا إِذَا اكْتَسَيْتَ - أَوِ اكْتَسَبْتَ - وَلاَ تَضْرِبِ الْوَجْهَ وَلاَ تُقَبِّحْ وَلاَ تَهْجُرْ إِلاَّ فِي الْبَيْتِ",
        "fr": "Que tu la nourrisses quand tu te nourris, que tu l'habilles quand tu t'habilles, que tu ne frappes pas le visage, que tu ne l'enlaidisses pas, et que tu ne t'écartes d'elle qu'à l'intérieur de la maison.",
        "ref": "Abū Dāwūd 2142",
        "grade": "ḥasan ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "وَلَهُنَّ عَلَيْكُمْ رِزْقُهُنَّ وَكِسْوَتُهُنَّ بِالْمَعْرُوفِ",
        "fr": "Elles ont sur vous le droit d'être nourries et vêtues convenablement.",
        "ref": "Muslim 1218"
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
        "ar": "خَيْرُكُمْ خَيْرُكُمْ لأَهْلِهِ وَأَنَا خَيْرُكُمْ لأَهْلِي",
        "fr": "Le meilleur d'entre vous est le meilleur envers sa famille, et je suis le meilleur d'entre vous envers ma famille.",
        "ref": "at-Tirmidhī 3895",
        "grade": "ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "أَكْمَلُ الْمُؤْمِنِينَ إِيمَانًا أَحْسَنُهُمْ خُلُقًا وَخِيَارُكُمْ خِيَارُكُمْ لِنِسَائِهِمْ خُلُقًا",
        "fr": "Les croyants à la foi la plus complète sont ceux qui ont le meilleur caractère, et les meilleurs d'entre vous sont les meilleurs envers leurs femmes.",
        "ref": "at-Tirmidhī 1162",
        "grade": "ḥasan ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "اسْتَوْصُوا بِالنِّسَاءِ خَيْرًا",
        "fr": "Recommandez-vous de bien traiter les femmes.",
        "ref": "al-Bukhārī 5186"
      },
      {
        "type": "hadith",
        "ar": "فَاتَّقُوا اللَّهَ فِي النِّسَاءِ فَإِنَّكُمْ أَخَذْتُمُوهُنَّ بِأَمَانِ اللَّهِ وَاسْتَحْلَلْتُمْ فُرُوجَهُنَّ بِكَلِمَةِ اللَّهِ",
        "fr": "Craignez Allah au sujet des femmes : vous les avez prises comme un dépôt confié par Allah.",
        "ref": "Muslim 1218"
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
        "ar": "ٱلَّذِينَ يُنفِقُونَ فِى ٱلسَّرَّآءِ وَٱلضَّرَّآءِ وَٱلْكَـٰظِمِينَ ٱلْغَيْظَ وَٱلْعَافِينَ عَنِ ٱلنَّاسِ ۗ وَٱللَّهُ يُحِبُّ ٱلْمُحْسِنِينَ"
      },
      {
        "type": "hadith",
        "ar": "لاَ تَغْضَبُ",
        "fr": "Ne te mets pas en colère.",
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
        "ar": "مَا ضَرَبَ رَسُولُ اللَّهِ صلى الله عليه وسلم شَيْئًا قَطُّ بِيَدِهِ وَلاَ امْرَأَةً وَلاَ خَادِمًا",
        "fr": "Le Messager d'Allah ﷺ n'a jamais rien frappé de sa main, ni femme ni serviteur (sauf au combat dans la voie d'Allah, ajoute le hadith).",
        "ref": "Muslim 2328"
      },
      {
        "type": "hadith",
        "ar": "لاَ يَجْلِدُ أَحَدُكُمُ امْرَأَتَهُ",
        "fr": "Que nul d'entre vous ne fouette sa femme comme on fouette un esclave.",
        "ref": "al-Bukhārī 5204"
      },
      {
        "type": "hadith",
        "ar": "لَيْسَ أُولَئِكَ بِخِيَارِكُمْ",
        "fr": "Ceux-là (qui frappent leurs femmes) ne sont pas les meilleurs d'entre vous.",
        "ref": "Abū Dāwūd 2146",
        "grade": "ṣaḥīḥ (al-Albānī)"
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
        "fr": "Les croyants à la foi la plus complète sont ceux qui ont le meilleur caractère, et les meilleurs d'entre vous sont les meilleurs envers leurs femmes.",
        "ref": "at-Tirmidhī 1162",
        "grade": "ḥasan ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "coran",
        "key": "49:11",
        "fr": "Ne vous moquez pas les uns des autres, ne vous dénigrez pas et ne vous donnez pas de surnoms blessants.",
        "ar": "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا يَسْخَرْ قَوْمٌ مِّن قَوْمٍ عَسَىٰٓ أَن يَكُونُوا۟ خَيْرًا مِّنْهُمْ وَلَا نِسَآءٌ مِّن نِّسَآءٍ عَسَىٰٓ أَن يَكُنَّ خَيْرًا مِّنْهُنَّ ۖ وَلَا تَلْمِزُوٓا۟ أَنفُسَكُمْ وَلَا تَنَابَزُوا۟ بِٱلْأَلْقَـٰبِ ۖ بِئْسَ ٱلِٱسْمُ ٱلْفُسُوقُ بَعْدَ ٱلْإِيمَـٰنِ ۚ وَمَن لَّمْ يَتُبْ فَأُو۟لَـٰٓئِكَ هُمُ ٱلظَّـٰلِمُونَ"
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
        "detail": "Le livre rapporte que le Prophète ﷺ a toléré l'embellissement des paroles entre époux.",
        "page": "p. 27"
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
        "ar": "هَذِهِ بِتِلْكَ السَّبْقَةِ",
        "fr": "Cette course-ci compense la précédente.",
        "ref": "Abū Dāwūd 2578",
        "grade": "ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "يَسْتُرُنِي بِرِدَائِهِ، وَأَنَا أَنْظُرُ إِلَى الْحَبَشَةِ يَلْعَبُونَ فِي الْمَسْجِدِ، حَتَّى أَكُونَ أَنَا الَّذِي أَسْأَمُ، فَاقْدُرُوا قَدْرَ الْجَارِيَةِ الْحَدِيثَةِ السِّنِّ الْحَرِيصَةِ عَلَى اللَّهْوِ‏",
        "fr": "ʿĀʾisha : le Prophète ﷺ me couvrait de son vêtement pendant que je regardais les Abyssins jouer dans la mosquée, jusqu'à ce que je me lasse.",
        "ref": "al-Bukhārī 5236"
      },
      {
        "type": "hadith",
        "ar": "كُنْتُ لَكِ كَأَبِي زَرْعٍ لأُمِّ زَرْعٍ",
        "fr": "Je suis pour toi comme Abū Zarʿ fut pour Umm Zarʿ.",
        "ref": "al-Bukhārī 5189"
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
        "fr": "Après avoir écouté le long récit de ʿĀʾisha, le Prophète ﷺ dit : « Je suis pour toi comme Abū Zarʿ fut pour Umm Zarʿ. »",
        "ref": "al-Bukhārī 5189"
      },
      {
        "type": "hadith",
        "ar": "اخْرُجْ ثُمَّ لاَ تُكَلِّمْ أَحَدًا مِنْهُمْ كَلِمَةً حَتَّى تَنْحَرَ بُدْنَكَ، وَتَدْعُوَ حَالِقَكَ فَيَحْلِقَكَ‏",
        "fr": "Conseil d'Umm Salama à al-Ḥudaybiya : « Sors et ne dis un mot à personne avant d'avoir sacrifié et fait raser ta tête. » Le Prophète ﷺ le suivit.",
        "ref": "al-Bukhārī 2731"
      },
      {
        "type": "hadith",
        "ar": "إِذَا تَكَلَّمَ بِكَلِمَةٍ أَعَادَهَا ثَلاَثًا حَتَّى تُفْهَمَ عَنْهُ",
        "fr": "Quand il disait une parole, il la répétait trois fois pour qu'on la comprenne.",
        "ref": "al-Bukhārī 95"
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
        "detail": "Le livre signale que le hadith « consultez-les puis faites le contraire » est sans origine.",
        "page": "p. 40-41"
      }
    ],
    "action": "Demander son avis sur une décision et l'écouter sans l'interrompre.",
    "sources": [
      {
        "livre": "ME",
        "pages": "p. 14-15, 24-25, 38-41, 72"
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
        "ar": "كَانَ يَكُونُ فِي مِهْنَةِ أَهْلِهِ ـ تَعْنِي خِدْمَةَ أَهْلِهِ ـ فَإِذَا حَضَرَتِ الصَّلاَةُ خَرَجَ إِلَى الصَّلاَةِ‏",
        "fr": "ʿĀʾisha : il était au service de sa famille, et quand venait la prière, il sortait prier.",
        "ref": "al-Bukhārī 676"
      },
      {
        "type": "hadith",
        "ar": "وَالرَّجُلُ رَاعٍ فِي أَهْلِهِ وَهْوَ مَسْئُولٌ عَنْ رَعِيَّتِهِ",
        "fr": "L'homme est un berger pour sa famille et il est responsable de son troupeau.",
        "ref": "al-Bukhārī 893"
      },
      {
        "type": "coran",
        "key": "66:6",
        "fr": "Préservez-vous, vous et vos familles, d'un Feu.",
        "ar": "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ قُوٓا۟ أَنفُسَكُمْ وَأَهْلِيكُمْ نَارًا وَقُودُهَا ٱلنَّاسُ وَٱلْحِجَارَةُ عَلَيْهَا مَلَـٰٓئِكَةٌ غِلَاظٌ شِدَادٌ لَّا يَعْصُونَ ٱللَّهَ مَآ أَمَرَهُمْ وَيَفْعَلُونَ مَا يُؤْمَرُونَ"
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
        "ar": "لِيُنفِقْ ذُو سَعَةٍ مِّن سَعَتِهِۦ ۖ وَمَن قُدِرَ عَلَيْهِ رِزْقُهُۥ فَلْيُنفِقْ مِمَّآ ءَاتَىٰهُ ٱللَّهُ ۚ لَا يُكَلِّفُ ٱللَّهُ نَفْسًا إِلَّا مَآ ءَاتَىٰهَا ۚ سَيَجْعَلُ ٱللَّهُ بَعْدَ عُسْرٍ يُسْرًا"
      },
      {
        "type": "hadith",
        "ar": "دِينَارٌ أَنْفَقْتَهُ فِي سَبِيلِ اللَّهِ وَدِينَارٌ أَنْفَقْتَهُ فِي رَقَبَةٍ وَدِينَارٌ تَصَدَّقْتَ بِهِ عَلَى مِسْكِينٍ وَدِينَارٌ أَنْفَقْتَهُ عَلَى أَهْلِكَ أَعْظَمُهَا أَجْرًا الَّذِي أَنْفَقْتَهُ عَلَى أَهْلِكَ",
        "fr": "Un dinar dépensé dans le sentier d'Allah, un pour libérer un esclave, un en aumône à un pauvre, un pour ta famille : le plus grand en récompense est celui dépensé pour ta famille.",
        "ref": "Muslim 995"
      },
      {
        "type": "hadith",
        "ar": "إِذَا أَنْفَقَ الرَّجُلُ عَلَى أَهْلِهِ يَحْتَسِبُهَا فَهُوَ لَهُ صَدَقَةٌ",
        "fr": "Quand l'homme dépense pour sa famille en espérant la récompense, c'est pour lui une aumône.",
        "ref": "al-Bukhārī 55"
      },
      {
        "type": "hadith",
        "ar": "كَفَى بِالْمَرْءِ إِثْمًا أَنْ يُضَيِّعَ مَنْ يَقُوتُ",
        "fr": "Il suffit comme péché à quelqu'un de négliger ceux qu'il doit nourrir.",
        "ref": "Abū Dāwūd 1692",
        "grade": "ḥasan (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "خُذِي مَا يَكْفِيكِ وَوَلَدَكِ بِالْمَعْرُوفِ",
        "fr": "Prends (dit à Hind, dont le mari était avare) ce qui te suffit, à toi et à ton enfant, dans la mesure convenable.",
        "ref": "al-Bukhārī 5364"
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
        "ar": "وَإِنَّ لِزَوْجِكَ عَلَيْكَ حَقًّا",
        "fr": "Ton épouse a sur toi un droit.",
        "ref": "al-Bukhārī 5199"
      },
      {
        "type": "hadith",
        "ar": "لَوْ أَنَّ أَحَدَكُمْ إِذَا أَتَى أَهْلَهُ",
        "fr": "L'invocation avant le rapport : « Au nom d'Allah. Ô Allah, écarte de nous le diable et écarte le diable de ce que Tu nous accordes. »",
        "ref": "al-Bukhārī 141"
      },
      {
        "type": "hadith",
        "ar": "اصْنَعُوا كُلَّ شَىْءٍ إِلاَّ النِّكَاحَ",
        "fr": "Pendant les menstrues : faites tout, sauf le rapport.",
        "ref": "Muslim 302"
      },
      {
        "type": "coran",
        "key": "2:222",
        "fr": "Les menstrues sont un mal ; tenez-vous à l'écart des rapports pendant cette période.",
        "ar": "وَيَسْـَٔلُونَكَ عَنِ ٱلْمَحِيضِ ۖ قُلْ هُوَ أَذًى فَٱعْتَزِلُوا۟ ٱلنِّسَآءَ فِى ٱلْمَحِيضِ ۖ وَلَا تَقْرَبُوهُنَّ حَتَّىٰ يَطْهُرْنَ ۖ فَإِذَا تَطَهَّرْنَ فَأْتُوهُنَّ مِنْ حَيْثُ أَمَرَكُمُ ٱللَّهُ ۚ إِنَّ ٱللَّهَ يُحِبُّ ٱلتَّوَّٰبِينَ وَيُحِبُّ ٱلْمُتَطَهِّرِينَ"
      },
      {
        "type": "hadith",
        "ar": "إِنَّ مِنْ أَشَرِّ النَّاسِ عِنْدَ اللَّهِ مَنْزِلَةً يَوْمَ الْقِيَامَةِ الرَّجُلَ يُفْضِي إِلَى امْرَأَتِهِ وَتُفْضِي إِلَيْهِ ثُمَّ يَنْشُرُ سِرَّهَا",
        "fr": "Parmi les pires gens auprès d'Allah au Jour de la résurrection : l'homme qui s'unit à sa femme et elle à lui, puis qui divulgue son secret.",
        "ref": "Muslim 1437"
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
        "ar": "وَأْمُرْ أَهْلَكَ بِٱلصَّلَوٰةِ وَٱصْطَبِرْ عَلَيْهَا ۖ لَا نَسْـَٔلُكَ رِزْقًا ۖ نَّحْنُ نَرْزُقُكَ ۗ وَٱلْعَـٰقِبَةُ لِلتَّقْوَىٰ"
      },
      {
        "type": "coran",
        "key": "19:55",
        "fr": "Ismāʿīl ordonnait à sa famille la prière et l'aumône.",
        "ar": "وَكَانَ يَأْمُرُ أَهْلَهُۥ بِٱلصَّلَوٰةِ وَٱلزَّكَوٰةِ وَكَانَ عِندَ رَبِّهِۦ مَرْضِيًّا"
      },
      {
        "type": "hadith",
        "ar": "رَحِمَ اللَّهُ رَجُلاً قَامَ مِنَ اللَّيْلِ فَصَلَّى وَأَيْقَظَ امْرَأَتَهُ فَإِنْ أَبَتْ نَضَحَ فِي وَجْهِهَا الْمَاءَ",
        "fr": "Qu'Allah fasse miséricorde à l'homme qui se lève la nuit, prie et réveille sa femme ; si elle refuse, il lui asperge le visage d'eau.",
        "ref": "Abū Dāwūd 1308",
        "grade": "ḥasan ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "إِذَا أَيْقَظَ الرَّجُلُ أَهْلَهُ مِنَ اللَّيْلِ فَصَلَّيَا أَوْ صَلَّى رَكْعَتَيْنِ جَمِيعًا كُتِبَا فِي الذَّاكِرِينَ وَالذَّاكِرَاتِ",
        "fr": "Quand l'homme réveille sa famille la nuit et qu'ils prient deux rakʿa ensemble, ils sont inscrits parmi ceux qui évoquent beaucoup Allah.",
        "ref": "Abū Dāwūd 1309",
        "grade": "ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "أَلاَ تُصَلِّيَانِ",
        "fr": "Le Prophète ﷺ frappa la nuit chez ʿAlī et Fāṭima : « Ne priez-vous pas ? »",
        "ref": "al-Bukhārī 1127"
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
        "ar": "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱجْتَنِبُوا۟ كَثِيرًا مِّنَ ٱلظَّنِّ إِنَّ بَعْضَ ٱلظَّنِّ إِثْمٌ ۖ وَلَا تَجَسَّسُوا۟ وَلَا يَغْتَب بَّعْضُكُم بَعْضًا ۚ أَيُحِبُّ أَحَدُكُمْ أَن يَأْكُلَ لَحْمَ أَخِيهِ مَيْتًا فَكَرِهْتُمُوهُ ۚ وَٱتَّقُوا۟ ٱللَّهَ ۚ إِنَّ ٱللَّهَ تَوَّابٌ رَّحِيمٌ"
      },
      {
        "type": "hadith",
        "ar": "مِنَ الْغَيْرَةِ مَا يُحِبُّ اللَّهُ وَمِنْهَا مَا يُبْغِضُ اللَّهُ فَأَمَّا الَّتِي يُحِبُّهَا اللَّهُ فَالْغَيْرَةُ فِي الرِّيبَةِ",
        "fr": "Il y a une jalousie qu'Allah aime et une qu'Il déteste : celle qu'Il aime est quand il y a un motif de doute.",
        "ref": "Abū Dāwūd 2659",
        "grade": "ḥasan (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "إِيَّاكُمْ وَالظَّنَّ",
        "fr": "Méfiez-vous du soupçon.",
        "ref": "al-Bukhārī 5143"
      },
      {
        "type": "hadith",
        "ar": "يَتَخَوَّنُهُمْ أَوْ يَلْتَمِسُ عَثَرَاتِهِمْ",
        "fr": "Il a interdit qu'un homme arrive chez les siens la nuit à l'improviste pour les soupçonner ou chercher leurs fautes.",
        "ref": "Muslim 715"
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
        "fr": "Qu'un croyant ne déteste pas une croyante : si un trait lui déplaît, un autre lui plaira.",
        "ref": "Muslim 1469"
      },
      {
        "type": "hadith",
        "ar": "غَارَتْ أُمُّكُمْ",
        "fr": "Une épouse jalouse fit tomber un plat ; le Prophète ﷺ ramassa et dit : « Votre mère a été jalouse. »",
        "ref": "al-Bukhārī 5225"
      },
      {
        "type": "coran",
        "key": "41:34",
        "fr": "Repousse le mal par ce qui est meilleur : ton ennemi deviendra comme un ami chaleureux.",
        "ar": "وَلَا تَسْتَوِى ٱلْحَسَنَةُ وَلَا ٱلسَّيِّئَةُ ۚ ٱدْفَعْ بِٱلَّتِى هِىَ أَحْسَنُ فَإِذَا ٱلَّذِى بَيْنَكَ وَبَيْنَهُۥ عَدَٰوَةٌ كَأَنَّهُۥ وَلِىٌّ حَمِيمٌ"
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
        "ar": "إِنَّمَا الصَّبْرُ عِنْدَ الصَّدْمَةِ الأُولَى",
        "fr": "La vraie patience est au premier choc.",
        "ref": "al-Bukhārī 1283"
      },
      {
        "type": "hadith",
        "ar": "إِنَّ الرِّفْقَ لاَ يَكُونُ فِي شَىْءٍ إِلاَّ زَانَهُ وَلاَ يُنْزَعُ مِنْ شَىْءٍ إِلاَّ شَانَهُ",
        "fr": "La douceur n'est dans une chose que pour l'embellir, et on ne l'ôte d'une chose que pour l'enlaidir.",
        "ref": "Muslim 2594"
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
        "ar": "فَهَلْ عَسَيْتُمْ إِن تَوَلَّيْتُمْ أَن تُفْسِدُوا۟ فِى ٱلْأَرْضِ وَتُقَطِّعُوٓا۟ أَرْحَامَكُمْ"
      },
      {
        "type": "hadith",
        "ar": "وَرُبَّمَا ذَبَحَ الشَّاةَ، ثُمَّ يُقَطِّعُهَا أَعْضَاءً، ثُمَّ يَبْعَثُهَا فِي صَدَائِقِ خَدِيجَةَ",
        "fr": "ʿĀʾisha : il arrivait qu'il égorge un mouton, le découpe et l'envoie aux amies de Khadīja.",
        "ref": "al-Bukhārī 3818"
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
        "ar": "وَإِنْ خِفْتُمْ شِقَاقَ بَيْنِهِمَا فَٱبْعَثُوا۟ حَكَمًا مِّنْ أَهْلِهِۦ وَحَكَمًا مِّنْ أَهْلِهَآ إِن يُرِيدَآ إِصْلَـٰحًا يُوَفِّقِ ٱللَّهُ بَيْنَهُمَآ ۗ إِنَّ ٱللَّهَ كَانَ عَلِيمًا خَبِيرًا"
      },
      {
        "type": "coran",
        "key": "4:128",
        "fr": "La réconciliation est meilleure.",
        "ar": "وَإِنِ ٱمْرَأَةٌ خَافَتْ مِنۢ بَعْلِهَا نُشُوزًا أَوْ إِعْرَاضًا فَلَا جُنَاحَ عَلَيْهِمَآ أَن يُصْلِحَا بَيْنَهُمَا صُلْحًا ۚ وَٱلصُّلْحُ خَيْرٌ ۗ وَأُحْضِرَتِ ٱلْأَنفُسُ ٱلشُّحَّ ۚ وَإِن تُحْسِنُوا۟ وَتَتَّقُوا۟ فَإِنَّ ٱللَّهَ كَانَ بِمَا تَعْمَلُونَ خَبِيرًا"
      },
      {
        "type": "coran",
        "key": "4:135",
        "fr": "Observez strictement la justice, même contre vous-mêmes.",
        "ar": "۞ يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ كُونُوا۟ قَوَّٰمِينَ بِٱلْقِسْطِ شُهَدَآءَ لِلَّهِ وَلَوْ عَلَىٰٓ أَنفُسِكُمْ أَوِ ٱلْوَٰلِدَيْنِ وَٱلْأَقْرَبِينَ ۚ إِن يَكُنْ غَنِيًّا أَوْ فَقِيرًا فَٱللَّهُ أَوْلَىٰ بِهِمَا ۖ فَلَا تَتَّبِعُوا۟ ٱلْهَوَىٰٓ أَن تَعْدِلُوا۟ ۚ وَإِن تَلْوُۥٓا۟ أَوْ تُعْرِضُوا۟ فَإِنَّ ٱللَّهَ كَانَ بِمَا تَعْمَلُونَ خَبِيرًا"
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
        "ar": "وَإِنْ خِفْتُمْ أَلَّا تُقْسِطُوا۟ فِى ٱلْيَتَـٰمَىٰ فَٱنكِحُوا۟ مَا طَابَ لَكُم مِّنَ ٱلنِّسَآءِ مَثْنَىٰ وَثُلَـٰثَ وَرُبَـٰعَ ۖ فَإِنْ خِفْتُمْ أَلَّا تَعْدِلُوا۟ فَوَٰحِدَةً أَوْ مَا مَلَكَتْ أَيْمَـٰنُكُمْ ۚ ذَٰلِكَ أَدْنَىٰٓ أَلَّا تَعُولُوا۟"
      },
      {
        "type": "coran",
        "key": "4:129",
        "fr": "Vous ne pourrez jamais être parfaitement équitables entre vos femmes ; ne penchez donc pas tout à fait vers l'une en laissant l'autre en suspens.",
        "ar": "وَلَن تَسْتَطِيعُوٓا۟ أَن تَعْدِلُوا۟ بَيْنَ ٱلنِّسَآءِ وَلَوْ حَرَصْتُمْ ۖ فَلَا تَمِيلُوا۟ كُلَّ ٱلْمَيْلِ فَتَذَرُوهَا كَٱلْمُعَلَّقَةِ ۚ وَإِن تُصْلِحُوا۟ وَتَتَّقُوا۟ فَإِنَّ ٱللَّهَ كَانَ غَفُورًا رَّحِيمًا"
      },
      {
        "type": "hadith",
        "ar": "مَنْ كَانَتْ لَهُ امْرَأَتَانِ فَمَالَ إِلَى إِحْدَاهُمَا جَاءَ يَوْمَ الْقِيَامَةِ وَشِقُّهُ مَائِلٌ",
        "fr": "Celui qui a deux femmes et penche vers l'une d'elles viendra au Jour de la résurrection avec un côté penché.",
        "ref": "Abū Dāwūd 2133",
        "grade": "ṣaḥīḥ (al-Albānī)"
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
