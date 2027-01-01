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
    "pourquoi": "L'âge du jeu, de la parole et de l'imitation : les bases de sa personnalité se posent.",
    "chapitre": "Les enfants de 4 à 6 ans (sermons 8, 9 et 10)",
    "resume": [
      "Le laisser bouger et jouer, et sortir avec lui au moins une fois par semaine.",
      "Parler avec lui : répondre vrai à ses questions, et lui en poser.",
      "Être soi-même ce qu'on lui demande : il imite ce qu'il voit.",
      "Ne jamais lui mentir ni lui promettre sans tenir.",
      "Lui faire aimer le Coran : un peu chaque jour, par le jeu et la douceur, jamais par la peur."
    ],
    "sections": [
      {
        "titre": "Comment le voir et le traiter",
        "points": [
          {
            "t": "Un enfant qui bouge est un enfant en bonne santé",
            "detail": "Le jeu est pour lui ce que le travail est pour l'adulte. Ne pas le traiter de « méchant » parce qu'il remue ; un calme inhabituel peut au contraire signaler un souci ou une maladie.",
            "page": "p. 48"
          },
          {
            "t": "Être doux",
            "detail": "La douceur vaut dans toute chose.",
            "ref": "al-Bukhārī 6024"
          }
        ]
      },
      {
        "titre": "Jouer",
        "points": [
          {
            "t": "Guider le mouvement, ne pas le brider",
            "detail": "Transformer son agitation en jeux organisés : c'est ainsi qu'il grandit.",
            "page": "p. 49"
          },
          {
            "t": "Sortir au moins une fois par semaine",
            "detail": "Un grand espace pour courir, sauter, grimper, se rouler dans l'herbe, lancer le ballon.",
            "page": "p. 49"
          },
          {
            "t": "Accepter le même jeu, encore et encore",
            "detail": "La répétition montre que ce jeu répond à un besoin.",
            "page": "p. 49"
          },
          {
            "t": "L'observer pendant qu'il joue",
            "detail": "Son jeu dit ce qu'il a en lui. Une fillette qui gronde et frappe sa poupée peut montrer ce qu'elle subit.",
            "page": "p. 49"
          },
          {
            "t": "Enseigner en jouant",
            "detail": "Au ballon : coopérer, s'arrêter pour aider l'ami tombé, reconnaître sa faute.",
            "page": "p. 49"
          },
          {
            "t": "Bien choisir les jouets",
            "detail": "Le fait-il bouger ? découvrir ? démonter et construire ? imiter les grands ? apprend-il les bonnes manières ?",
            "page": "p. 50"
          }
        ]
      },
      {
        "titre": "Discuter avec lui",
        "points": [
          {
            "t": "Répondre vrai, même à « je ne sais pas »",
            "detail": "Il pose de grandes questions (la création, l'univers). Dire : « Ta question est intelligente. Je ne sais pas encore, on demandera et je te répondrai. » Ne rien inventer.",
            "page": "p. 51"
          },
          {
            "t": "De sa question à un livre",
            "detail": "« Comment vole l'avion ? » : acheter ensemble un livre, le prendre sur ses genoux, le laisser tourner les pages et lui lire simplement.",
            "page": "p. 51"
          },
          {
            "t": "S'il ne parle pas, commencer soi-même",
            "detail": "« Pourquoi le poisson ne se noie pas ? », « Que fait cet oiseau ? », « Qui fait descendre la pluie ? », « Que penses-tu de cette chemise ? »",
            "page": "p. 52"
          },
          {
            "t": "Éviter les questions à un seul mot",
            "detail": "« Ça va ? » « al-ḥamdu li-llāh » ; « Tu as mangé ? » « oui » : la conversation s'arrête là. Demander plutôt de raconter.",
            "page": "p. 52"
          },
          {
            "t": "L'appeler quand on est loin",
            "detail": "Pour le parent pris par son travail : le téléphone maintient le dialogue et lui apprend la politesse de la conversation.",
            "page": "p. 52"
          }
        ]
      },
      {
        "titre": "Montrer l'exemple",
        "points": [
          {
            "t": "Il fait ce que vous faites, pas ce que vous dites",
            "detail": "Il met les chaussures de son père, porte le sac de sa mère, prie à côté d'eux et grimpe sur leur dos.",
            "page": "p. 42"
          },
          {
            "t": "Pour l'éduquer, changer soi-même",
            "detail": "Ne pas interdire le mensonge puis dire au téléphone « réponds que je ne suis pas là ». Ne pas l'envoyer à la mosquée sans jamais y aller. Ne pas exiger l'ordre dans une maison en désordre.",
            "page": "p. 45"
          },
          {
            "t": "Tenir toute promesse",
            "detail": "Même « viens, je te donne quelque chose » : ne rien donner ensuite est compté comme un mensonge.",
            "page": "p. 44",
            "ref": "Abū Dāwūd 4991"
          },
          {
            "t": "Qu'il vous voie invoquer",
            "detail": "Un fils entendait son père redire une invocation matin et soir, et l'a apprise de lui.",
            "page": "p. 44",
            "ref": "Abū Dāwūd 5090"
          }
        ]
      },
      {
        "titre": "L'école maternelle",
        "points": [
          {
            "t": "Ne pas se presser",
            "detail": "Aucune école ne remplace les soins, la tendresse et l'éducation des parents. Selon la source, l'âge le plus favorable est cinq ans et plus.",
            "page": "p. 45-46"
          },
          {
            "t": "Bien choisir",
            "detail": "Le décor et le prix ne suffisent pas. Regarder la sécurité, la propreté, l'aération, les jeux, et surtout les valeurs et le comportement des adultes : il les imitera.",
            "page": "p. 46"
          }
        ]
      },
      {
        "titre": "Le relier au Coran",
        "points": [
          {
            "t": "Le lui faire aimer",
            "detail": "Le lui lire, raconter les histoires du Coran, expliquer simplement, chanter, colorier, jouer.",
            "page": "p. 55-58"
          },
          {
            "t": "Un moment et un endroit fixes",
            "detail": "Chaque jour, même très peu : peu mais régulier.",
            "page": "p. 58"
          },
          {
            "t": "Le laisser bouger en apprenant",
            "detail": "Il ne peut pas rester assis longtemps. S'appuyer sur ce qu'il aime : cubes, histoires, écran éducatif.",
            "page": "p. 58"
          },
          {
            "t": "Commencer par les petites sourates",
            "detail": "Celles de la dernière partie (juz' 30), en répétant souvent et avec une explication simple.",
            "page": "p. 58-59"
          },
          {
            "t": "Encourager, ne pas forcer",
            "detail": "Lier le Coran à l'amour, aux sorties, aux cadeaux, à une saine émulation. S'il n'avance pas : douceur et patience.",
            "page": "p. 58-59"
          },
          {
            "t": "Son propre muṣḥaf",
            "detail": "Le lui offrir et lui apprendre à en prendre soin.",
            "page": "p. 59"
          }
        ]
      }
    ],
    "eviter": [
      {
        "t": "L'obliger à rester tranquille",
        "detail": "Poser des règles pour réduire ses mouvements au lieu de les guider.",
        "page": "p. 49"
      },
      {
        "t": "Inventer une réponse",
        "detail": "Il vérifiera, et ne vous croira plus.",
        "page": "p. 51"
      },
      {
        "t": "Lui mentir, ou mentir devant lui",
        "detail": "Il l'apprend par imitation.",
        "page": "p. 44-45"
      },
      {
        "t": "La peur et la contrainte pour le Coran",
        "detail": "Elles l'en éloignent.",
        "page": "p. 58"
      }
    ],
    "preuves": [
      {
        "type": "hadith",
        "ar": "مَا مِنْ مَوْلُودٍ إِلاَّ يُولَدُ عَلَى الْفِطْرَةِ، فَأَبَوَاهُ يُهَوِّدَانِهِ أَوْ يُنَصِّرَانِهِ أَوْ يُمَجِّسَانِهِ",
        "fr": "Tout enfant naît sur la saine nature ; ce sont ses parents qui font de lui un juif, un chrétien ou un mazdéen.",
        "ref": "al-Bukhārī 1358"
      },
      {
        "type": "hadith",
        "ar": "أَمَا إِنَّكِ لَوْ لَمْ تُعْطِيهِ شَيْئًا كُتِبَتْ عَلَيْكِ كِذْبَةٌ",
        "fr": "(À une mère qui appelait son enfant pour lui donner quelque chose) Si tu ne lui avais rien donné, un mensonge aurait été inscrit contre toi.",
        "ref": "Abū Dāwūd 4991",
        "grade": "ḥasan (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
        "fr": "Le meilleur d'entre vous est celui qui apprend le Coran et l'enseigne.",
        "ref": "al-Bukhārī 5027"
      },
      {
        "type": "hadith",
        "ar": "يَا أَبَا عُمَيْرٍ مَا فَعَلَ النُّغَيْرُ",
        "fr": "« Abū ʿUmayr, qu'a fait le petit oiseau ? » : le Prophète ﷺ s'intéresse au petit monde d'un enfant.",
        "ref": "al-Bukhārī 6203"
      }
    ],
    "action": "Cette semaine : une sortie avec lui, et cinq minutes de Coran par jour à heure fixe.",
    "notes": [
      "Le sermon cite aussi d'autres récits (jeux du Prophète ﷺ avec les enfants, récompense de celui qui enseigne le Coran à son fils) dont je n'ai pas pu établir le degré : ils ne sont pas repris ici."
    ],
    "provenance": [
      "Les points viennent des sermons 8 (p. 47-53), 9 (p. 42-46) et 10 (p. 54-60), résumés et traduits : ce ne sont pas des citations mot à mot."
    ],
    "sources": [
      {
        "livre": "SH",
        "pages": "p. 42-60"
      }
    ]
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
