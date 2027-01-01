/**
 * Chapitre « Les enfants » (Foyer & comportement). Contenu hors ligne.
 * Traductions françaises : BROUILLON à relire. Hadiths : texte copié des recueils
 * numérisés (fawazahmed0/hadith-api) ; versets : api.quran.com (uthmani).
 */
import type { Fiche } from "@/data/foyer-epouse";

export const FICHES_ENFANTS: Fiche[] = [
  {
    "id": "enfants-tout-age",
    "titre": "À tout âge",
    "pourquoi": "Avant les méthodes : aimer, prier pour eux, montrer l'exemple.",
    "chapitre": "Les quatre clés : invocation, amour, exemple, compagnie",
    "preuves": [
      {
        "type": "hadith",
        "ar": "مَنْ لاَ يَرْحَمُ لاَ يُرْحَمُ",
        "fr": "Qui ne fait pas miséricorde ne reçoit pas miséricorde.",
        "ref": "al-Bukhārī 5997"
      },
      {
        "type": "hadith",
        "ar": "لاَ تَدْعُوا عَلَى أَنْفُسِكُمْ وَلاَ تَدْعُوا عَلَى أَوْلاَدِكُمْ وَلاَ تَدْعُوا عَلَى أَمْوَالِكُمْ",
        "fr": "N'invoquez pas contre vous-mêmes, ni contre vos enfants, ni contre vos biens.",
        "ref": "Muslim 3009"
      },
      {
        "type": "hadith",
        "ar": "أَمَا إِنَّكِ لَوْ لَمْ تُعْطِيهِ شَيْئًا كُتِبَتْ عَلَيْكِ كِذْبَةٌ",
        "fr": "(À une mère qui avait dit à son enfant « viens, je te donne ») : si tu ne lui avais rien donné, un mensonge aurait été inscrit contre toi.",
        "ref": "Abū Dāwūd 4991",
        "grade": "ḥasan (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "وَاعْدِلُوا بَيْنَ أَوْلاَدِكُمْ",
        "fr": "Craignez Allah et soyez justes entre vos enfants.",
        "ref": "al-Bukhārī 2587"
      },
      {
        "type": "coran",
        "key": "25:74",
        "fr": "Seigneur, donne-nous, en nos épouses et nos descendants, la joie des yeux.",
        "ar": "وَٱلَّذِينَ يَقُولُونَ رَبَّنَا هَبْ لَنَا مِنْ أَزْوَٰجِنَا وَذُرِّيَّـٰتِنَا قُرَّةَ أَعْيُنٍ وَٱجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا"
      }
    ],
    "faire": [
      {
        "t": "Embrasser et montrer sa tendresse",
        "detail": "La miséricorde appelle la miséricorde.",
        "ref": "al-Bukhārī 5997"
      },
      {
        "t": "Prier pour lui",
        "detail": "Invocations du Coran : 25:74 et 46:15.",
        "ref": "Coran 25:74"
      },
      {
        "t": "Tenir ses promesses",
        "detail": "Même les petites, faites pour le faire venir.",
        "ref": "Abū Dāwūd 4991"
      },
      {
        "t": "Être juste entre les enfants",
        "detail": "Dans les dons comme dans l'attention.",
        "ref": "al-Bukhārī 2587"
      }
    ],
    "sources": [
      {
        "livre": "SH",
        "pages": "conclusion de la série"
      }
    ],
    "provenance": [
      "Les phrases à dire et les situations sont des propositions de l'application, pas des textes du livre ni des hadiths."
    ],
    "eviter": [
      {
        "t": "Invoquer contre son enfant",
        "detail": "Même sous la colère.",
        "ref": "Muslim 3009"
      },
      {
        "t": "Mentir pour obtenir quelque chose",
        "detail": "",
        "ref": "Abū Dāwūd 4991"
      },
      {
        "t": "Favoriser un enfant",
        "detail": "",
        "ref": "al-Bukhārī 2587"
      },
      {
        "t": "Frapper au visage",
        "detail": "",
        "ref": "Muslim 2612"
      }
    ],
    "action": "Faire une invocation pour chaque enfant, par son prénom."
  },
  {
    "id": "enfants-coran",
    "titre": "Dans le Coran",
    "pourquoi": "Le Coran montre des pères qui parlent avec douceur.",
    "chapitre": "L'éducation dans le Coran",
    "preuves": [
      {
        "type": "coran",
        "key": "31:13",
        "fr": "Luqmān à son fils : « Ô mon fils, n'associe rien à Allah. »",
        "ar": "وَإِذْ قَالَ لُقْمَـٰنُ لِٱبْنِهِۦ وَهُوَ يَعِظُهُۥ يَـٰبُنَىَّ لَا تُشْرِكْ بِٱللَّهِ ۖ إِنَّ ٱلشِّرْكَ لَظُلْمٌ عَظِيمٌ"
      },
      {
        "type": "coran",
        "key": "31:17",
        "fr": "« Ô mon fils, accomplis la prière, ordonne le bien, interdis le mal et sois patient. »",
        "ar": "يَـٰبُنَىَّ أَقِمِ ٱلصَّلَوٰةَ وَأْمُرْ بِٱلْمَعْرُوفِ وَٱنْهَ عَنِ ٱلْمُنكَرِ وَٱصْبِرْ عَلَىٰ مَآ أَصَابَكَ ۖ إِنَّ ذَٰلِكَ مِنْ عَزْمِ ٱلْأُمُورِ"
      },
      {
        "type": "coran",
        "key": "12:5",
        "fr": "Yaʿqūb écoute le rêve de Yūsuf puis le conseille.",
        "ar": "قَالَ يَـٰبُنَىَّ لَا تَقْصُصْ رُءْيَاكَ عَلَىٰٓ إِخْوَتِكَ فَيَكِيدُوا۟ لَكَ كَيْدًا ۖ إِنَّ ٱلشَّيْطَـٰنَ لِلْإِنسَـٰنِ عَدُوٌّ مُّبِينٌ"
      },
      {
        "type": "coran",
        "key": "37:102",
        "fr": "Ibrāhīm demande l'avis de son fils.",
        "ar": "فَلَمَّا بَلَغَ مَعَهُ ٱلسَّعْىَ قَالَ يَـٰبُنَىَّ إِنِّىٓ أَرَىٰ فِى ٱلْمَنَامِ أَنِّىٓ أَذْبَحُكَ فَٱنظُرْ مَاذَا تَرَىٰ ۚ قَالَ يَـٰٓأَبَتِ ٱفْعَلْ مَا تُؤْمَرُ ۖ سَتَجِدُنِىٓ إِن شَآءَ ٱللَّهُ مِنَ ٱلصَّـٰبِرِينَ"
      },
      {
        "type": "coran",
        "key": "11:42",
        "fr": "Nūḥ appelle son fils avec tendresse.",
        "ar": "وَهِىَ تَجْرِى بِهِمْ فِى مَوْجٍ كَٱلْجِبَالِ وَنَادَىٰ نُوحٌ ٱبْنَهُۥ وَكَانَ فِى مَعْزِلٍ يَـٰبُنَىَّ ٱرْكَب مَّعَنَا وَلَا تَكُن مَّعَ ٱلْكَـٰفِرِينَ"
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
        "t": "Commencer par le tawḥīd",
        "detail": "Puis la prière, la patience, la modestie et une voix posée (31:13-19).",
        "ref": "Coran 31:13"
      },
      {
        "t": "Écouter son récit avant de conseiller",
        "detail": "Comme Yaʿqūb.",
        "ref": "Coran 12:5"
      },
      {
        "t": "Lui demander son avis",
        "detail": "Comme Ibrāhīm.",
        "ref": "Coran 37:102"
      },
      {
        "t": "Ne pas cesser de l'appeler au bien",
        "detail": "Comme Nūḥ, avec tendresse.",
        "ref": "Coran 11:42"
      }
    ],
    "sources": [
      {
        "livre": "SH",
        "pages": "introduction de la série"
      }
    ],
    "provenance": [
      "Les phrases à dire et les situations sont des propositions de l'application, pas des textes du livre ni des hadiths."
    ],
    "action": "Lire les conseils de Luqmān avec les enfants."
  },
  {
    "id": "enfants-0-3",
    "titre": "0 à 3 ans",
    "pourquoi": "Selon la source, l'essentiel est l'amour et le langage.",
    "chapitre": "Les enfants de 0 à 3 ans",
    "preuves": [
      {
        "type": "hadith",
        "ar": "وَهْوَ حَامِلٌ أُمَامَةَ",
        "fr": "Le Prophète ﷺ priait en portant Umāma, sa petite-fille.",
        "ref": "al-Bukhārī 516"
      },
      {
        "type": "hadith",
        "ar": "فَأَسْمَعُ بُكَاءَ الصَّبِيِّ",
        "fr": "Il abrégeait la prière en entendant un enfant pleurer.",
        "ref": "al-Bukhārī 707"
      }
    ],
    "faire": [
      {
        "t": "Jouer, parler, porter",
        "detail": "Passer du temps avec lui chaque jour.",
        "ref": "al-Bukhārī 516",
        "page": "p. 23-46"
      },
      {
        "t": "Dire : « Bismillāh, al-ḥamdu lillāh, je t'aime. »",
        "detail": "Phrase proposée."
      },
      {
        "t": "Situation (proposition)",
        "detail": "Bébé pleure pendant que vous êtes occupé : s'interrompre et le rassurer."
      }
    ],
    "sources": [
      {
        "livre": "SH",
        "pages": "p. 23-46"
      }
    ],
    "provenance": [
      "Les phrases à dire et les situations sont des propositions de l'application, pas des textes du livre ni des hadiths."
    ],
    "eviter": [
      {
        "t": "Crier",
        "detail": "Proposition."
      },
      {
        "t": "Le laisser longtemps devant un écran",
        "detail": "Proposition."
      }
    ],
    "action": "Un quart d'heure de jeu sans téléphone chaque jour."
  },
  {
    "id": "enfants-4-6",
    "titre": "4 à 6 ans",
    "pourquoi": "Selon la source, il a un besoin fort de bouger et d'explorer.",
    "chapitre": "Les enfants de 4 à 6 ans",
    "preuves": [
      {
        "type": "hadith",
        "ar": "مَا فَعَلَ النُّغَيْرُ",
        "fr": "« Abū ʿUmayr, qu'a fait le petit oiseau ? » : le Prophète ﷺ prend des nouvelles d'un petit garçon.",
        "ref": "al-Bukhārī 6203"
      },
      {
        "type": "hadith",
        "ar": "كِخٍ كِخٍ",
        "fr": "Al-Ḥasan porte à sa bouche une datte de l'aumône : le Prophète ﷺ la lui fait rejeter et lui explique.",
        "ref": "al-Bukhārī 1491"
      }
    ],
    "faire": [
      {
        "t": "S'intéresser à son petit monde",
        "detail": "Comme avec l'oiseau d'Abū ʿUmayr.",
        "ref": "al-Bukhārī 6203"
      },
      {
        "t": "Jouer dehors et faire ensemble",
        "detail": "Petites courses à la maison, montrer l'exemple.",
        "page": "à partir de la p. 47"
      },
      {
        "t": "Dire : « Viens, on le fait ensemble. »",
        "detail": "Phrase proposée."
      },
      {
        "t": "Situation (proposition)",
        "detail": "Il prend ce qui n'est pas à lui : l'arrêter, dire « ce n'est pas à nous », rendre ensemble."
      }
    ],
    "sources": [
      {
        "livre": "SH",
        "pages": "à partir de la p. 47"
      }
    ],
    "provenance": [
      "Les phrases à dire et les situations sont des propositions de l'application, pas des textes du livre ni des hadiths."
    ],
    "eviter": [
      {
        "t": "« Reste tranquille » toute la journée",
        "detail": "Proposition."
      }
    ],
    "action": "Lui confier une petite aide et le remercier."
  },
  {
    "id": "enfants-7-9",
    "titre": "7 à 9 ans",
    "pourquoi": "Selon la source, il a besoin d'autonomie et de responsabilités ; il apprend vite et aime la mosquée.",
    "chapitre": "Les enfants de 7 à 9 ans",
    "preuves": [
      {
        "type": "hadith",
        "ar": "مُرُوا أَوْلاَدَكُمْ بِالصَّلاَةِ وَهُمْ أَبْنَاءُ سَبْعِ سِنِينَ وَاضْرِبُوهُمْ عَلَيْهَا وَهُمْ أَبْنَاءُ عَشْرِ سِنِينَ وَفَرِّقُوا بَيْنَهُمْ فِي الْمَضَاجِعِ",
        "fr": "Ordonnez la prière à vos enfants à sept ans ; (…) à dix ans, et séparez-les dans les lits.",
        "ref": "Abū Dāwūd 495",
        "grade": "ḥasan ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "يَا غُلاَمُ سَمِّ اللَّهَ",
        "fr": "« Mon garçon, dis le nom d'Allah, mange de la main droite et mange devant toi. »",
        "ref": "al-Bukhārī 5376"
      }
    ],
    "faire": [
      {
        "t": "Lui apprendre les ablutions et la prière",
        "detail": "Dès sept ans.",
        "ref": "Abū Dāwūd 495"
      },
      {
        "t": "Corriger calmement et précisément",
        "detail": "Comme à table avec ʿUmar ibn Abī Salama.",
        "ref": "al-Bukhārī 5376"
      },
      {
        "t": "Lui confier une tâche fixe",
        "detail": "Et compter sur lui.",
        "page": "p. 61-78"
      },
      {
        "t": "Dire : « Je compte sur toi. Prions ensemble. »",
        "detail": "Phrase proposée."
      },
      {
        "t": "Situation (proposition)",
        "detail": "Il mange n'importe comment : une consigne courte et calme, sans humilier."
      }
    ],
    "sources": [
      {
        "livre": "SH",
        "pages": "p. 61-78"
      }
    ],
    "provenance": [
      "Les phrases à dire et les situations sont des propositions de l'application, pas des textes du livre ni des hadiths."
    ],
    "eviter": [
      {
        "t": "Faire à sa place",
        "detail": "Proposition."
      },
      {
        "t": "Se moquer de ses erreurs",
        "detail": "Proposition."
      }
    ],
    "action": "Prier une prière ensemble chaque jour.",
    "notes": [
      "Le hadith mentionne une correction à dix ans. Les savants la limitent fortement : jamais le visage (Muslim 2612), sans blesser. En France, la loi interdit toute violence éducative."
    ]
  },
  {
    "id": "enfants-10-12",
    "titre": "10 à 12 ans",
    "pourquoi": "Selon la source, il a besoin de confiance et de reconnaissance ; attention aux influences.",
    "chapitre": "Les enfants de 10 à 12 ans",
    "preuves": [
      {
        "type": "hadith",
        "ar": "يَا غُلاَمُ إِنِّي أُعَلِّمُكَ كَلِمَاتٍ احْفَظِ اللَّهَ يَحْفَظْكَ احْفَظِ اللَّهَ تَجِدْهُ تُجَاهَكَ",
        "fr": "« Mon garçon, je vais t'apprendre des paroles : préserve Allah, Il te préservera ; préserve Allah, tu Le trouveras devant toi. »",
        "ref": "at-Tirmidhī 2516",
        "grade": "ṣaḥīḥ (al-Albānī)"
      }
    ],
    "faire": [
      {
        "t": "Un moment seul avec lui chaque semaine",
        "detail": "Pour lui transmettre, comme à Ibn ʿAbbās.",
        "ref": "at-Tirmidhī 2516"
      },
      {
        "t": "Connaître ses amis et ses écrans",
        "detail": "",
        "page": "autour des p. 80-94"
      },
      {
        "t": "Dire : « Qu'en penses-tu ? Tu peux tout me dire. »",
        "detail": "Phrase proposée."
      },
      {
        "t": "Situation (proposition)",
        "detail": "Mauvaise note : « Qu'est-ce qui a été difficile ? Que fait-on ensemble ? »"
      }
    ],
    "sources": [
      {
        "livre": "SH",
        "pages": "autour des p. 80-94"
      }
    ],
    "provenance": [
      "Les phrases à dire et les situations sont des propositions de l'application, pas des textes du livre ni des hadiths."
    ],
    "eviter": [
      {
        "t": "Le comparer",
        "detail": "Proposition."
      },
      {
        "t": "Le gronder devant les autres",
        "detail": "Proposition."
      }
    ],
    "action": "Lui enseigner une phrase du hadith."
  },
  {
    "id": "enfants-13-15",
    "titre": "13 à 15 ans",
    "pourquoi": "Selon la source, c'est un âge de force, pas forcément de crise : semer des messages positifs.",
    "chapitre": "Les enfants de 13 à 15 ans",
    "preuves": [
      {
        "type": "coran",
        "key": "24:59",
        "fr": "Quand les enfants atteignent la puberté, qu'ils demandent la permission d'entrer.",
        "ar": "وَإِذَا بَلَغَ ٱلْأَطْفَـٰلُ مِنكُمُ ٱلْحُلُمَ فَلْيَسْتَـْٔذِنُوا۟ كَمَا ٱسْتَـْٔذَنَ ٱلَّذِينَ مِن قَبْلِهِمْ ۚ كَذَٰلِكَ يُبَيِّنُ ٱللَّهُ لَكُمْ ءَايَـٰتِهِۦ ۗ وَٱللَّهُ عَلِيمٌ حَكِيمٌ"
      },
      {
        "type": "hadith",
        "ar": "فَمَا قَالَ لِي أُفٍّ‏",
        "fr": "Anas, au service du Prophète ﷺ dix ans : il ne lui a jamais dit « ouf », ni « pourquoi as-tu fait cela ? ».",
        "ref": "al-Bukhārī 6038"
      }
    ],
    "faire": [
      {
        "t": "Enseigner et respecter la demande de permission",
        "detail": "",
        "ref": "Coran 24:59"
      },
      {
        "t": "Expliquer les changements du corps et les obligations",
        "detail": "Avec pudeur et clarté.",
        "page": "p. 95-130"
      },
      {
        "t": "Le responsabiliser",
        "detail": "",
        "page": "p. 95-130"
      },
      {
        "t": "Dire : « J'ai confiance en toi. »",
        "detail": "Phrase proposée."
      },
      {
        "t": "Situation (proposition)",
        "detail": "Il claque la porte : attendre le calme, puis demander ce qui s'est passé."
      }
    ],
    "sources": [
      {
        "livre": "SH",
        "pages": "p. 95-130"
      }
    ],
    "provenance": [
      "Les phrases à dire et les situations sont des propositions de l'application, pas des textes du livre ni des hadiths."
    ],
    "eviter": [
      {
        "t": "« Tu es nul », « encore ta crise d'ado »",
        "detail": "Proposition."
      },
      {
        "t": "Le reprocher sans cesse",
        "detail": "",
        "ref": "al-Bukhārī 6038"
      }
    ],
    "action": "Dire un encouragement précis par jour."
  },
  {
    "id": "enfants-16-18",
    "titre": "16 à 18 ans",
    "pourquoi": "Selon la source, il a besoin d'appartenance, d'amour, de sécurité et de respect.",
    "chapitre": "Les enfants de 16 à 18 ans",
    "preuves": [
      {
        "type": "hadith",
        "fr": "Un jeune demande la permission de commettre la fornication. Le Prophète ﷺ le fait approcher, lui demande s'il l'accepterait pour sa mère, sa fille, sa sœur, puis pose la main sur lui et prie pour la purification de son cœur (récit résumé).",
        "ref": "Aḥmad 22211",
        "grade": "degré non revérifié"
      }
    ],
    "faire": [
      {
        "t": "L'écouter jusqu'au bout et raisonner avec lui",
        "detail": "Calme, dialogue, proximité, invocation.",
        "ref": "Aḥmad 22211"
      },
      {
        "t": "L'aider à choisir ses modèles et ses amis",
        "detail": "",
        "page": "p. 131-145"
      },
      {
        "t": "Dire : « Aimerais-tu qu'on te fasse cela ? »",
        "detail": "Phrase proposée."
      },
      {
        "t": "Situation (proposition)",
        "detail": "Il pose une question gênante : ne pas crier, le faire réfléchir et prier pour lui."
      }
    ],
    "sources": [
      {
        "livre": "SH",
        "pages": "p. 131-145"
      }
    ],
    "provenance": [
      "Les phrases à dire et les situations sont des propositions de l'application, pas des textes du livre ni des hadiths."
    ],
    "eviter": [
      {
        "t": "Couper la parole ou humilier",
        "detail": "Proposition."
      },
      {
        "t": "Espionner sans raison",
        "detail": "",
        "ref": "Coran 49:12"
      }
    ],
    "action": "Écouter vingt minutes sans interrompre."
  },
  {
    "id": "enfants-19-21",
    "titre": "19 à 21 ans",
    "pourquoi": "Selon la source, le mariage est un besoin majeur ; l'encourager à transmettre le bien.",
    "chapitre": "Les enfants de 19 à 21 ans",
    "preuves": [
      {
        "type": "hadith",
        "ar": "يَا مَعْشَرَ الشَّبَابِ مَنِ اسْتَطَاعَ مِنْكُمُ الْبَاءَةَ فَلْيَتَزَوَّجْ",
        "fr": "Jeunes gens, que celui d'entre vous qui en a les moyens se marie.",
        "ref": "al-Bukhārī 5066"
      },
      {
        "type": "hadith",
        "ar": "ارْجِعُوا إِلَى أَهْلِيكُمْ",
        "fr": "À des jeunes venus apprendre : « Retournez auprès de vos familles et enseignez-leur. »",
        "ref": "al-Bukhārī 631"
      }
    ],
    "faire": [
      {
        "t": "Parler du mariage sans tabou",
        "detail": "Et aider selon ses moyens.",
        "ref": "al-Bukhārī 5066"
      },
      {
        "t": "L'envoyer transmettre",
        "detail": "Ce qu'il a appris, d'abord aux siens.",
        "ref": "al-Bukhārī 631"
      },
      {
        "t": "Dire : « Qu'attends-tu d'un conjoint ? Comment puis-je t'aider ? »",
        "detail": "Phrase proposée."
      },
      {
        "t": "Situation (proposition)",
        "detail": "Il parle de mariage : écouter, poser des questions, préparer ensemble."
      }
    ],
    "sources": [
      {
        "livre": "SH",
        "pages": "p. 146-162"
      }
    ],
    "provenance": [
      "Les phrases à dire et les situations sont des propositions de l'application, pas des textes du livre ni des hadiths."
    ],
    "eviter": [
      {
        "t": "Imposer un conjoint",
        "detail": "Proposition."
      },
      {
        "t": "Exiger des conditions impossibles",
        "detail": "Proposition."
      }
    ],
    "action": "Aborder une fois le sujet avec bienveillance."
  },
  {
    "id": "enfants-22-24",
    "titre": "22 à 24 ans",
    "pourquoi": "Selon la source : un travail adapté, éviter l'insouciance envers Allah.",
    "chapitre": "Les enfants de 22 à 24 ans",
    "preuves": [
      {
        "type": "hadith",
        "ar": "قَامَ إِلَيْهَا فَأَخَذَ بِيَدِهَا وَقَبَّلَهَا وَأَجْلَسَهَا فِي مَجْلِسِهِ",
        "fr": "Quand Fāṭima entrait, il se levait vers elle, lui prenait la main, l'embrassait et la faisait asseoir à sa place.",
        "ref": "Abū Dāwūd 5217",
        "grade": "ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "أَلاَ تُصَلِّيَانِ",
        "fr": "Il frappa la nuit chez ʿAlī et Fāṭima : « Ne priez-vous pas ? »",
        "ref": "al-Bukhārī 1127"
      }
    ],
    "faire": [
      {
        "t": "L'accueillir avec honneur",
        "detail": "Même adulte.",
        "ref": "Abū Dāwūd 5217"
      },
      {
        "t": "Continuer à rappeler la prière",
        "detail": "Avec douceur.",
        "ref": "al-Bukhārī 1127"
      },
      {
        "t": "Dire : « C'est ta décision. Voici mon avis. Je prie pour toi. »",
        "detail": "Phrase proposée."
      },
      {
        "t": "Situation (proposition)",
        "detail": "Il choisit un métier que vous n'auriez pas choisi : donner votre avis une fois, puis soutenir le choix licite."
      }
    ],
    "sources": [
      {
        "livre": "SH",
        "pages": "autour des p. 163-177"
      }
    ],
    "provenance": [
      "Les phrases à dire et les situations sont des propositions de l'application, pas des textes du livre ni des hadiths."
    ],
    "eviter": [
      {
        "t": "Contrôler chaque choix",
        "detail": "Proposition."
      }
    ],
    "action": "Prendre de ses nouvelles sans conseiller."
  },
  {
    "id": "enfants-compagnons",
    "titre": "Raconter les Compagnons",
    "pourquoi": "Une histoire par semaine, avec des mots simples.",
    "chapitre": "Les dix Compagnons promis au Paradis",
    "preuves": [],
    "faire": [
      {
        "t": "Abū Bakr : fuir l'illicite",
        "detail": "Il rejette une nourriture d'origine douteuse.",
        "ref": "al-Bukhārī",
        "page": "p. 9"
      },
      {
        "t": "ʿUthmān : générosité",
        "detail": "Il achète le puits de Rūma pour les musulmans.",
        "ref": "at-Tirmidhī",
        "page": "p. 17"
      },
      {
        "t": "ʿAlī : enseigner le bien",
        "detail": "« Qu'Allah guide par toi un seul homme… »",
        "ref": "al-Bukhārī",
        "page": "p. 22"
      },
      {
        "t": "Ṭalḥa : partager",
        "detail": "Il nourrit et abreuve les gens ; surnommé al-Fayyāḍ.",
        "page": "p. 26"
      },
      {
        "t": "az-Zubayr : exactitude",
        "detail": "Il craint de rapporter faussement du Prophète ﷺ.",
        "ref": "al-Bukhārī",
        "page": "p. 29"
      },
      {
        "t": "ʿAbd ar-Raḥmān ibn ʿAwf : travail et dignité",
        "detail": "« Indique-moi le marché. »",
        "ref": "al-Bukhārī",
        "page": "p. 32"
      },
      {
        "t": "Saʿd : fermeté et bonté envers les parents",
        "detail": "Il reste musulman tout en restant bon avec sa mère.",
        "ref": "Muslim",
        "page": "p. 35-36"
      },
      {
        "t": "Saʿīd ibn Zayd : ne rien prendre injustement",
        "detail": "Accusé d'avoir pris une terre.",
        "ref": "al-Bukhārī, Muslim",
        "page": "p. 40"
      },
      {
        "t": "Abū ʿUbayda : être digne de confiance",
        "detail": "« Le digne de confiance de cette communauté. »",
        "ref": "al-Bukhārī",
        "page": "p. 43"
      }
    ],
    "sources": [
      {
        "livre": "GH",
        "pages": "p. 9-43"
      }
    ],
    "provenance": [
      "Les phrases à dire et les situations sont des propositions de l'application, pas des textes du livre ni des hadiths."
    ],
    "action": "Raconter une histoire et demander : « qu'as-tu retenu ? »",
    "notes": [
      "ʿUmar ibn al-Khaṭṭāb est le dixième : l'histoire proposée par le livre n'a pas de degré établi, elle n'est pas reprise pour l'instant."
    ]
  }
];
