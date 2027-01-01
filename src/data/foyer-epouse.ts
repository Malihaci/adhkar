/**
 * Chapitre « L'épouse » (Foyer & comportement). Contenu hors ligne.
 * Traductions françaises : BROUILLON à relire. Textes arabes des hadiths copiés
 * tels quels des recueils numérisés (fawazahmed0/hadith-api).
 * Généré une première fois par script ; se modifie ensuite à la main.
 */
export type LivreId = "SZ" | "TK" | "HJ" | "MM";

export const LIVRES: Record<LivreId, { court: string; titre: string; auteur: string; lien?: { label: string; href: string } }> = {
  SZ: {
    court: "al-Badr", titre: "Ṣifāt az-zawja aṣ-ṣāliḥa (من صفات الزوجة الصالحة)",
    auteur: "cheikh ʿAbd ar-Razzāq al-Badr",
    lien: { label: "Voir sur le site du cheikh", href: "https://www.al-badr.net/ebook/124" },
  },
  TK: { court: "al-Badr", titre: "Takrīm al-Islām li-l-marʾa (تكريم الإسلام للمرأة), 1430/2009", auteur: "cheikh ʿAbd ar-Razzāq al-Badr" },
  HJ: { court: "aṭ-Ṭarīfī", titre: "Al-Ḥijāb fī ash-sharʿ wa-l-fiṭra (الحجاب في الشرع والفطرة), Dār al-Minhāj, 1436/2015", auteur: "ʿAbd al-ʿAzīz aṭ-Ṭarīfī" },
  MM: { court: "J'aime mon mari", titre: "J'aime mon mari. 57 procédés, trad. Mohammed Karimi, éd. Almadina, 3ᵉ éd. 2008", auteur: "ʿĀdil Fatḥī ʿAbd-Allāh" },
};

export type Preuve =
  | { type: "hadith"; ar?: string; fr: string; ref: string; grade?: string }
  | { type: "coran"; key: string; fr: string };

export interface Point {
  t: string;
  page?: string;
  /** Explication simple du point. */
  detail: string;
  /** Texte sur lequel le point s'appuie. */
  ref?: string;
}

export interface Fiche {
  id: string;
  titre: string;
  pourquoi?: string;
  /** Titre de la première carte de la fiche. */
  carte: string;
  /** Précisions sur la provenance, affichées dans la fenêtre ⓘ. */
  provenance?: string[];
  paroles?: { texte: string; page: string }[];
  preuves: Preuve[];
  faire?: Point[];
  eviter?: Point[];
  /** Toujours une proposition de l'application. */
  exemple?: string;
  action?: string;
  divergence?: string;
  notes?: string[];
  sources: { livre: LivreId; pages: string }[];
}

export const FICHES_EPOUSE: Fiche[] = [
  {
    "id": "droits",
    "titre": "Ce que l'islam lui garantit",
    "pourquoi": "Les devoirs viennent avec des droits et un honneur.",
    "preuves": [
      {
        "type": "coran",
        "key": "4:1",
        "fr": "Elle et l'homme viennent d'une même âme."
      },
      {
        "type": "coran",
        "key": "30:21",
        "fr": "Entre les époux, affection et miséricorde."
      },
      {
        "type": "hadith",
        "ar": "نَعَمْ إِنَّمَا النِّسَاءُ شَقَائِقُ الرِّجَالِ",
        "fr": "Les femmes sont les sœurs (shaqāʾiq) des hommes.",
        "ref": "Abū Dāwūd 236",
        "grade": "ḥasan (al-Albānī)"
      },
      {
        "type": "coran",
        "key": "33:35",
        "fr": "La même récompense pour les mêmes œuvres."
      },
      {
        "type": "coran",
        "key": "4:4",
        "fr": "Sa dot est à elle ; on ne la reprend pas, sauf si elle y renonce de bon cœur."
      },
      {
        "type": "coran",
        "key": "4:7",
        "fr": "Elle a sa part d'héritage."
      },
      {
        "type": "coran",
        "key": "4:19",
        "fr": "Interdit de la contraindre ou de la retenir pour lui nuire ; « vivez avec elles convenablement »."
      },
      {
        "type": "hadith",
        "ar": "مَنْ عَالَ جَارِيَتَيْنِ حَتَّى تَبْلُغَا جَاءَ يَوْمَ الْقِيَامَةِ أَنَا وَهُوَ",
        "fr": "Fille : « Celui qui élève deux filles jusqu'à leur maturité viendra au Jour de la résurrection avec moi… » et il joignit ses doigts.",
        "ref": "Muslim 2631"
      },
      {
        "type": "hadith",
        "ar": "رَسُولَ اللَّهِ مَنْ أَحَقُّ بِحُسْنِ صَحَابَتِي قَالَ  أُمُّكَ . قَالَ ثُمَّ مَنْ قَالَ أُمُّكَ . قَالَ ثُمَّ مَنْ قَالَ أُمُّكَ . قَالَ ثُمَّ مَنْ قَالَ ثُمَّ أَبُوكَ",
        "fr": "Mère : « Qui mérite le plus ma bonne compagnie ? — Ta mère » (trois fois), puis ton père.",
        "ref": "al-Bukhārī 5971"
      }
    ],
    "sources": [
      {
        "livre": "TK",
        "pages": "p. 12, 26-30, 36, 38, 40-42"
      }
    ],
    "faire": [
      {
        "t": "Connaître ses droits",
        "detail": "Les lire, les apprendre à ses filles et en parler calmement avec son mari permet d'éviter les injustices par ignorance."
      },
      {
        "t": "Garder sa dot",
        "detail": "La dot (mahr) est sa propriété. Le mari, le père ou la famille ne la prennent pas sans son accord libre.",
        "ref": "Coran 4:4"
      },
      {
        "t": "Réclamer avec douceur ce qui lui revient",
        "detail": "Nourriture, vêtements et logement convenables (Coran 65:6) sont à la charge du mari. Elle peut les demander sans honte.",
        "ref": "Muslim 1218"
      },
      {
        "t": "Apprendre sa religion",
        "detail": "Prière, purification, jeûne : elle a le droit d'apprendre, et son mari doit lui en faciliter l'accès.",
        "ref": "Coran 66:6"
      },
      {
        "t": "Honorer les filles",
        "detail": "Donner à une fille la même joie, le même soin et la même instruction qu'à un garçon.",
        "ref": "Muslim 2631"
      }
    ],
    "eviter": [
      {
        "t": "Croire qu'elle vaut moins qu'un homme",
        "detail": "Devant Allah, la récompense dépend des actes et de la piété, pas du sexe.",
        "ref": "Coran 33:35"
      },
      {
        "t": "Accepter d'être privée de son héritage",
        "detail": "Sa part est fixée par le Coran ; ce n'est pas un cadeau que la famille peut refuser.",
        "ref": "Coran 4:7"
      },
      {
        "t": "Confondre coutume et religion",
        "detail": "Avant d'accepter « chez nous, la femme n'a pas le droit de… », demander une preuve et interroger une personne de science."
      }
    ],
    "carte": "Son honneur et ses droits"
  },
  {
    "id": "lien-avec-allah",
    "titre": "Son lien avec Allah",
    "paroles": [
      {
        "texte": "La droiture ne s'obtient que par deux choses. La première : la réussite accordée par Allah, Sa guidée, Son aide et Sa facilitation (…). La seconde : l'effort de la personne, qui déploie son énergie pour atteindre la droiture, la recherche et en prend les moyens.",
        "page": "6-7"
      },
      {
        "texte": "La femme vertueuse est celle qui réunit deux qualités : la première concerne son lien avec son Seigneur, la seconde son lien avec son mari.",
        "page": "9"
      },
      {
        "texte": "Le fondement de la droiture chez la femme est sa droiture avec son Seigneur, par une bonne obéissance, le fait de se rapprocher de Lui et la persévérance dans Son adoration.",
        "page": "11"
      }
    ],
    "preuves": [
      {
        "type": "coran",
        "key": "4:34",
        "fr": "Les femmes vertueuses sont obéissantes à Allah."
      },
      {
        "type": "hadith",
        "fr": "Si la femme prie ses cinq prières, jeûne son mois, préserve sa chasteté et obéit à son mari, on lui dira : entre au Paradis par la porte que tu veux.",
        "ref": "Ibn Ḥibbān 4163",
        "grade": "ḥasan li-ghayrih (degré rapporté, non vérifié)"
      }
    ],
    "faire": [
      {
        "t": "Prier à l'heure",
        "detail": "Les cinq prières passent avant le ménage et la cuisine. Organiser la journée autour d'elles, et non l'inverse.",
        "ref": "Coran 4:103"
      },
      {
        "t": "Jeûner Ramadan et rattraper les jours manqués",
        "detail": "Noter les jours manqués (menstrues, grossesse, maladie) pour ne pas les oublier.",
        "ref": "Coran 2:185"
      },
      {
        "t": "Demander à Allah la droiture",
        "detail": "Par exemple en prosternation : « Ô Allah, guide-moi et rends-moi droite. » La réussite vient de Lui."
      },
      {
        "t": "Faire l'effort",
        "detail": "Se fixer une petite habitude tenable : quelques āyāt, les adhkār du matin, un cours par semaine.",
        "ref": "Coran 29:69"
      },
      {
        "t": "Préserver sa chasteté",
        "detail": "Faire attention au regard, aux messages privés et aux conversations qui glissent.",
        "ref": "Coran 24:31"
      }
    ],
    "eviter": [
      {
        "t": "Retarder la prière à cause des tâches",
        "detail": "Un repas en retard se rattrape ; une prière sortie de son temps sans excuse est une faute grave."
      },
      {
        "t": "Compter seulement sur soi",
        "detail": "La volonté fatigue vite. Il faut à la fois agir et demander l'aide d'Allah."
      },
      {
        "t": "Vouloir tout changer en un jour",
        "detail": "On abandonne vite. Les œuvres les plus aimées d'Allah sont les plus régulières, même petites.",
        "ref": "al-Bukhārī 6464"
      }
    ],
    "exemple": "Préparer le repas après la prière si l'heure risque de passer.",
    "action": "Faire chaque prière à son heure, et demander la droiture après l'une d'elles.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 6-11"
      }
    ],
    "carte": "Être droite avec Allah d'abord"
  },
  {
    "id": "mariage-simple",
    "titre": "Un mariage simple",
    "paroles": [
      {
        "texte": "Beaucoup de femmes, à l'approche du mariage, se préoccupent des apparences et veulent ressembler aux autres (…) : « Une telle a fait ceci, à tel mariage on a fait cela » ; viennent alors l'excès, le faste, le gaspillage et l'argent perdu.",
        "page": "12"
      },
      {
        "texte": "La femme, ainsi que le père et la mère, doivent avoir en vue, pour le mariage et ses cérémonies, la facilité et non la difficulté, la modestie et non l'orgueil, la douceur, la pondération, sans excès ni faste.",
        "page": "13"
      }
    ],
    "preuves": [
      {
        "type": "hadith",
        "ar": "خَيْرُ النِّكَاحِ أَيْسَرُهُ",
        "fr": "Le meilleur mariage est le plus facile.",
        "ref": "Abū Dāwūd 2117",
        "grade": "ṣaḥīḥ (al-Albānī)"
      }
    ],
    "faire": [
      {
        "t": "Fixer un budget avant de commencer",
        "detail": "Écrire la somme que l'on peut payer sans emprunter, puis choisir les dépenses dans cette limite."
      },
      {
        "t": "Accepter une dot raisonnable",
        "detail": "Une dot accessible facilite le mariage et évite que le couple commence avec des dettes.",
        "ref": "Abū Dāwūd 2117"
      },
      {
        "t": "Choisir le mari pour sa religion et son caractère",
        "detail": "Se renseigner sur sa prière, son honnêteté, sa façon de se comporter en colère.",
        "ref": "at-Tirmidhī 1084"
      },
      {
        "t": "Faire une fête sans interdit",
        "detail": "Une joie permise, sans ce qu'Allah a interdit et sans exposer les invitées."
      },
      {
        "t": "Remercier les deux familles",
        "detail": "Un mot de reconnaissance évite beaucoup de rancunes après la fête."
      }
    ],
    "eviter": [
      {
        "t": "S'endetter pour la fête",
        "detail": "La fête dure un jour, la dette des années, et elle pèse ensuite sur la vie du couple."
      },
      {
        "t": "Comparer avec le mariage d'une autre",
        "detail": "« Une telle a eu ceci » pousse à l'excès et gâche la joie de ce que l'on a."
      },
      {
        "t": "Gaspiller la nourriture",
        "detail": "Prévoir selon le nombre réel d'invités et redistribuer ce qui reste.",
        "ref": "Coran 17:26-27"
      }
    ],
    "action": "Noter ce qui est nécessaire et ce qui n'est que pour paraître.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 12-13"
      }
    ],
    "carte": "Simplicité et mesure"
  },
  {
    "id": "proteger-le-foyer",
    "titre": "Protéger le foyer du diable",
    "paroles": [
      {
        "texte": "L'épouse vertueuse a besoin de comprendre ce sujet, et que chacun des deux époux sache qu'il y a un ennemi caché, qui te voit sans que tu le voies (…), qui jette les insinuations dans ton cœur et dans le sien, et sème les doutes jusqu'à faire naître l'hostilité.",
        "page": "15"
      },
      {
        "texte": "Combien de familles et de foyers ont connu une séparation sans retour pour avoir obéi au diable ! Si chacun des deux avait cherché refuge auprès d'Allah (…), cette séparation n'aurait pas eu lieu.",
        "page": "15"
      }
    ],
    "preuves": [
      {
        "type": "hadith",
        "ar": "إِنَّ إِبْلِيسَ يَضَعُ عَرْشَهُ عَلَى الْمَاءِ ثُمَّ يَبْعَثُ سَرَايَاهُ فَأَدْنَاهُمْ مِنْهُ مَنْزِلَةً أَعْظَمُهُمْ فِتْنَةً يَجِيءُ أَحَدُهُمْ فَيَقُولُ فَعَلْتُ كَذَا وَكَذَا فَيَقُولُ مَا صَنَعْتَ شَيْئًا قَالَ ثُمَّ يَجِيءُ أَحَدُهُمْ فَيَقُولُ مَا تَرَكْتُهُ حَتَّى فَرَّقْتُ بَيْنَهُ وَبَيْنَ امْرَأَتِهِ - قَالَ - فَيُدْنِيهِ مِنْهُ وَيَقُولُ نِعْمَ أَنْتَ",
        "fr": "Le diable envoie ses troupes ; il rapproche de lui celui qui dit : « Je ne l'ai pas quitté avant de l'avoir séparé de sa femme. »",
        "ref": "Muslim 2813"
      }
    ],
    "faire": [
      {
        "t": "Dire « bismillāh » en entrant chez soi",
        "detail": "Le rappel d'Allah à l'entrée et au repas empêche le diable de s'installer dans la maison.",
        "ref": "Muslim 2018"
      },
      {
        "t": "Chercher refuge auprès d'Allah en cas de colère",
        "detail": "Dire « aʿūdhu billāhi mina sh-shayṭāni r-rajīm », puis se taire un moment.",
        "ref": "al-Bukhārī 6115"
      },
      {
        "t": "Dire l'invocation avant l'intimité",
        "detail": "« Bismillāh, Allāhumma jannibnā ash-shayṭān, wa jannibi sh-shayṭāna mā razaqtanā. »",
        "ref": "al-Bukhārī 141"
      },
      {
        "t": "Lire la sourate al-Baqara à la maison",
        "detail": "Le diable fuit la maison où elle est lue. On peut la répartir sur plusieurs jours.",
        "ref": "Muslim 780"
      },
      {
        "t": "Vérifier avant de croire",
        "detail": "Quand une parole ou un message fait naître un doute, demander calmement au lieu d'imaginer.",
        "ref": "Coran 49:6"
      }
    ],
    "eviter": [
      {
        "t": "Nourrir les soupçons",
        "detail": "Fouiller le téléphone et interpréter chaque silence détruit la confiance.",
        "ref": "Coran 49:12"
      },
      {
        "t": "Répondre à chaud",
        "detail": "Une phrase dite en colère reste longtemps dans le cœur de l'autre."
      },
      {
        "t": "Menacer de partir à chaque dispute",
        "detail": "Demander le divorce sans raison sérieuse est sévèrement interdit.",
        "ref": "Abū Dāwūd 2226"
      }
    ],
    "exemple": "« Je suis en colère, reparlons-en dans une heure. »",
    "action": "Dire l'invocation en entrant à la maison.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 15"
      }
    ],
    "carte": "Ne pas laisser le diable diviser le couple"
  },
  {
    "id": "rejouir-son-mari",
    "titre": "Réjouir son mari",
    "paroles": [
      {
        "texte": "Il est regrettable que beaucoup de femmes ne connaissent la parure que lorsqu'elles veulent sortir (…). Quant au droit du mari, lorsqu'il entre, elle le reçoit dans des vêtements usés, avec une odeur désagréable et les cheveux en désordre.",
        "page": "17"
      },
      {
        "texte": "La femme doit préparer et ranger la maison, bien l'aménager, se préparer elle-même et bien accueillir son mari.",
        "page": "18"
      },
      {
        "texte": "Il est regrettable que certaines femmes ne se soucient pas que leur mari s'endorme fâché une nuit, deux, trois, dix, un mois.",
        "page": "19"
      }
    ],
    "preuves": [
      {
        "type": "hadith",
        "ar": "الَّتِي تَسُرُّهُ إِذَا نَظَرَ وَتُطِيعُهُ إِذَا أَمَرَ وَلاَ تُخَالِفُهُ فِي نَفْسِهَا وَمَالِهَا بِمَا يَكْرَهُ",
        "fr": "La meilleure femme est celle qui le réjouit quand il la regarde, lui obéit quand il demande et ne le contrarie pas, ni dans sa personne ni dans son bien, par ce qu'il déteste.",
        "ref": "an-Nasāʾī 3231",
        "grade": "ḥasan ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "أَمْهِلُوا حَتَّى تَدْخُلُوا لَيْلاً ـ أَىْ عِشَاءً ـ لِكَىْ تَمْتَشِطَ الشَّعِثَةُ وَتَسْتَحِدَّ الْمُغِيبَةُ",
        "fr": "Attendez d'entrer le soir, pour que celle qui est décoiffée se coiffe et que celle dont le mari était absent se prépare.",
        "ref": "al-Bukhārī 5079"
      },
      {
        "type": "hadith",
        "ar": "لاَ طَاعَةَ فِي مَعْصِيَةٍ، إِنَّمَا الطَّاعَةُ فِي الْمَعْرُوفِ",
        "fr": "Pas d'obéissance dans un péché : on n'obéit que dans le convenable.",
        "ref": "al-Bukhārī 7257"
      }
    ],
    "faire": [
      {
        "t": "S'apprêter pour lui à la maison",
        "detail": "Se coiffer, mettre un vêtement propre et un parfum qu'il aime : le mari est celui qui a le plus droit à cette beauté.",
        "ref": "an-Nasāʾī 3231"
      },
      {
        "t": "L'accueillir avec le sourire",
        "detail": "Venir à sa rencontre, saluer, et laisser les soucis pour plus tard, après son repos et son repas."
      },
      {
        "t": "Rendre la maison reposante",
        "detail": "Un coin rangé, une odeur agréable, un peu de calme comptent plus qu'un grand ménage."
      },
      {
        "t": "Se préparer à son retour de voyage",
        "detail": "Le Prophète ﷺ demandait aux hommes de prévenir, pour laisser à l'épouse le temps de se préparer.",
        "ref": "al-Bukhārī 5079"
      },
      {
        "t": "Faire le premier pas après une dispute",
        "detail": "Un mot, une main tendue. Attendre que l'autre commence prolonge la froideur."
      }
    ],
    "eviter": [
      {
        "t": "Ne s'apprêter que pour sortir",
        "detail": "Se faire belle pour les autres et négligée pour son mari renverse les priorités."
      },
      {
        "t": "L'accueillir par des plaintes et des reproches",
        "detail": "Les problèmes se disent, mais pas sur le pas de la porte."
      },
      {
        "t": "Le laisser se coucher fâché plusieurs jours",
        "detail": "Plus la dispute dure, plus elle devient difficile à réparer."
      },
      {
        "t": "Lui obéir dans un péché",
        "detail": "S'il demande une chose interdite, on refuse avec respect.",
        "ref": "al-Bukhārī 7257"
      }
    ],
    "action": "Se préparer une fois pour l'accueillir.",
    "notes": [
      "On n'obéit pas dans un péché. Rien ici ne demande de subir des violences ; il faut alors chercher de l'aide."
    ],
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 17-19"
      }
    ],
    "provenance": [
      "La précision sur les violences est ajoutée par l'application, elle ne vient pas du livret."
    ],
    "carte": "Se préparer et bien l'accueillir"
  },
  {
    "id": "affection-soutien",
    "titre": "Affection et soutien",
    "paroles": [
      {
        "texte": "L'affection passe par la parole, par l'attitude, par l'apparence, par les actes et par le caractère.",
        "page": "20"
      },
      {
        "texte": "La « muwāsiya » est celle qui console son mari, se tient à ses côtés et l'aide dans le bien, dans l'obéissance à Allah et dans ce qui apporte bonheur et réussite.",
        "page": "21"
      },
      {
        "texte": "Si la femme est frappée d'une cause ou d'une maladie, cela ne lui nuit pas, car ce n'est pas un manquement de sa part ; Allah ne lui en tiendra pas rigueur, cela ne lui nuit pas et ne contredit pas sa droiture.",
        "page": "20"
      }
    ],
    "preuves": [
      {
        "type": "coran",
        "key": "30:21",
        "fr": "Il a mis entre les époux affection et miséricorde."
      }
    ],
    "faire": [
      {
        "t": "Dire son affection avec des mots",
        "detail": "« Je suis contente que tu sois là », « qu'Allah te protège ». Ne pas supposer qu'il le sait déjà."
      },
      {
        "t": "Avoir de petits gestes",
        "detail": "Préparer ce qu'il aime, lui apporter à boire quand il travaille, le raccompagner à la porte."
      },
      {
        "t": "L'écouter sans interrompre",
        "detail": "Quand il parle d'un souci, écouter d'abord ; conseiller seulement ensuite, ou s'il le demande."
      },
      {
        "t": "Le consoler dans l'épreuve",
        "detail": "Khadīja a rassuré le Prophète ﷺ après la première révélation en lui rappelant ses bonnes actions.",
        "ref": "al-Bukhārī 3"
      },
      {
        "t": "L'aider à obéir à Allah",
        "detail": "Lui rappeler la prière, se lever la nuit ensemble, encourager son bien envers ses parents.",
        "ref": "Abū Dāwūd 1308"
      }
    ],
    "eviter": [
      {
        "t": "La dureté et le mépris",
        "detail": "Lever les yeux au ciel, se moquer ou répondre sèchement blesse autant qu'une insulte."
      },
      {
        "t": "L'orgueil",
        "detail": "Refuser de reconnaître une erreur parce qu'on se croit au-dessus de lui.",
        "ref": "Muslim 91"
      },
      {
        "t": "Aggraver son souci",
        "detail": "Quand il perd de l'argent ou un emploi, éviter « je te l'avais dit »."
      }
    ],
    "exemple": "« Je vois que ta journée a été lourde. Qu'Allah te récompense. »",
    "action": "Dire un mot d'affection chaque jour.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 20-21"
      }
    ],
    "carte": "Affection dans la joie, soutien dans l'épreuve"
  },
  {
    "id": "ses-droits",
    "titre": "Les droits du mari",
    "paroles": [
      {
        "texte": "Tu as des devoirs, tu es une servante d'Allah, et il y a un Paradis et un Feu. Allah t'a ordonné et t'a imposé ces droits envers le mari : acquitte-les le mieux possible, par obéissance à Allah et en recherchant Son agrément ; donne ce que tu dois, et demande à Allah ce qui te revient.",
        "page": "25"
      }
    ],
    "preuves": [
      {
        "type": "hadith",
        "ar": "لَوْ كُنْتُ آمِرًا أَحَدًا أَنْ يَسْجُدَ لأَحَدٍ لأَمَرْتُ الْمَرْأَةَ أَنْ تَسْجُدَ لِزَوْجِهَا",
        "fr": "Si j'avais à ordonner à quelqu'un de se prosterner devant un autre, j'aurais ordonné à la femme de se prosterner devant son mari.",
        "ref": "at-Tirmidhī 1159",
        "grade": "ḥasan ṣaḥīḥ (al-Albānī)"
      }
    ],
    "faire": [
      {
        "t": "Lui obéir dans ce qui est convenable",
        "detail": "Suivre ses décisions raisonnables pour le foyer, après avoir donné son avis avec douceur. Jamais dans un péché.",
        "ref": "an-Nasāʾī 3231"
      },
      {
        "t": "Demander son accord pour un jeûne surérogatoire",
        "detail": "Quand il est présent, on ne jeûne un jour facultatif qu'avec son accord. Ramadan n'est pas concerné.",
        "ref": "al-Bukhārī 5195"
      },
      {
        "t": "Ne faire entrer chez lui que ceux qu'il accepte",
        "detail": "Lui demander avant de recevoir une personne qu'il ne connaît pas ou qu'il refuse.",
        "ref": "al-Bukhārī 5195"
      },
      {
        "t": "Veiller sur sa maison et ses enfants",
        "detail": "Elle est responsable du foyer : ordre, biens, éducation des enfants.",
        "ref": "al-Bukhārī 893"
      },
      {
        "t": "Préserver son honneur en son absence",
        "detail": "Rester fidèle, ne pas raconter ses défauts, prendre soin de ses biens.",
        "ref": "Coran 4:34"
      },
      {
        "t": "Répondre à son désir sauf empêchement réel",
        "detail": "Maladie, menstrues, jeûne obligatoire ou grande fatigue se disent avec douceur.",
        "ref": "al-Bukhārī 5193"
      }
    ],
    "eviter": [
      {
        "t": "Négliger volontairement ses droits",
        "detail": "Ce qui est difficile peut se discuter ; ce qui est fait exprès pour le punir est une faute."
      },
      {
        "t": "Demander le divorce sans raison sérieuse",
        "detail": "Un désaccord ordinaire se règle par la parole ou avec un arbitre de chaque famille.",
        "ref": "Abū Dāwūd 2226"
      },
      {
        "t": "Lui faire du tort par la parole",
        "detail": "Insultes, moqueries, rappels de ses faiblesses.",
        "ref": "at-Tirmidhī 1174"
      },
      {
        "t": "Croire que ses droits annulent les siens",
        "detail": "Le mari a aussi des devoirs : bon traitement, dépenses, logement, douceur.",
        "ref": "Coran 4:19"
      }
    ],
    "exemple": "Chaque soir, se demander : « Comment ai-je été avec lui ? »",
    "action": "Faire ce bilan le soir, pendant une semaine.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 25"
      }
    ],
    "carte": "Ce que le mari attend de droit"
  },
  {
    "id": "les-depenses",
    "titre": "Les dépenses",
    "paroles": [
      {
        "texte": "L'épouse vertueuse n'accable pas son mari de dépenses ; elle n'est pas, au foyer, un instrument de faste, de gaspillage et de perte de l'argent du mari, mais elle reste dans la juste mesure.",
        "page": "25"
      }
    ],
    "preuves": [
      {
        "type": "coran",
        "key": "25:67",
        "fr": "Les serviteurs du Tout Miséricordieux ne gaspillent pas et ne sont pas avares."
      }
    ],
    "faire": [
      {
        "t": "Distinguer besoin et envie",
        "detail": "Avant d'acheter : est-ce nécessaire ? Avons-nous déjà quelque chose qui sert ?"
      },
      {
        "t": "Demander selon ses moyens",
        "detail": "Tenir compte de son salaire et de ses charges, et choisir le bon moment.",
        "ref": "Coran 65:7"
      },
      {
        "t": "Faire un petit budget à deux",
        "detail": "Noter loyer, courses, factures et une petite épargne évite les disputes de fin de mois."
      },
      {
        "t": "Préserver la nourriture et les affaires",
        "detail": "Réutiliser les restes, réparer avant de remplacer."
      },
      {
        "t": "Donner l'aumône sans gaspiller",
        "detail": "Ce qu'elle donne de la nourriture du foyer, sans abus, lui vaut une récompense, et à lui aussi.",
        "ref": "al-Bukhārī 1425"
      }
    ],
    "eviter": [
      {
        "t": "Réclamer ce que d'autres possèdent",
        "detail": "Regarder chez les autres ou sur les réseaux fait paraître petit ce que l'on a.",
        "ref": "Muslim 2963"
      },
      {
        "t": "Gaspiller",
        "detail": "Ni avarice ni excès : la juste mesure.",
        "ref": "Coran 25:67"
      },
      {
        "t": "Acheter en cachette",
        "detail": "Une dépense cachée découverte abîme la confiance."
      },
      {
        "t": "Le pousser vers l'argent illicite",
        "detail": "Insister quand il ne peut pas peut le pousser au crédit à intérêt ou à la fraude."
      }
    ],
    "exemple": "Attendre trois jours avant un achat non nécessaire.",
    "action": "Reporter un achat non nécessaire.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 25"
      }
    ],
    "carte": "Dépenser avec mesure"
  },
  {
    "id": "la-reconnaissance",
    "titre": "La reconnaissance",
    "paroles": [
      {
        "texte": "Ne pas renier les bienfaiteurs : ne pas renier le bienfait qu'Allah lui a facilité par l'intermédiaire de son mari.",
        "page": "27"
      }
    ],
    "preuves": [
      {
        "type": "hadith",
        "ar": "لاَ يَشْكُرُ اللَّهَ مَنْ لاَ يَشْكُرُ النَّاسَ",
        "fr": "N'est pas reconnaissant envers Allah celui qui ne l'est pas envers les gens.",
        "ref": "Abū Dāwūd 4811",
        "grade": "ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "يَكْفُرْنَ الْعَشِيرَ، وَيَكْفُرْنَ الإِحْسَانَ، لَوْ أَحْسَنْتَ إِلَى إِحْدَاهُنَّ الدَّهْرَ ثُمَّ رَأَتْ مِنْكَ شَيْئًا قَالَتْ مَا رَأَيْتُ مِنْكَ خَيْرًا قَطُّ",
        "fr": "On m'a montré le Feu, et la plupart de ses habitants étaient des femmes qui renient : elles renient le compagnon et renient le bienfait. Si tu fais du bien à l'une d'elles toute une vie puis qu'elle voit de toi une chose, elle dit : je n'ai jamais vu de bien de toi.",
        "ref": "al-Bukhārī 29"
      }
    ],
    "faire": [
      {
        "t": "Dire « qu'Allah te récompense » pour une chose précise",
        "detail": "Les courses, le loyer, un trajet, une réparation : nommer le service montre qu'on l'a vu."
      },
      {
        "t": "Penser à ce qu'il fait de bien",
        "detail": "Quand un défaut agace, se rappeler trois qualités avant de parler.",
        "ref": "Muslim 1469"
      },
      {
        "t": "Remercier devant les enfants",
        "detail": "Ils apprennent ainsi à respecter leur père et à dire merci."
      },
      {
        "t": "Remercier Allah pour son foyer",
        "detail": "La reconnaissance envers Allah fait augmenter le bienfait.",
        "ref": "Coran 14:7"
      }
    ],
    "eviter": [
      {
        "t": "Dire « je n'ai jamais rien vu de bon de toi »",
        "detail": "Une seule déception ne doit pas effacer des années de bien. Le Prophète ﷺ a mis en garde contre cela.",
        "ref": "al-Bukhārī 29"
      },
      {
        "t": "Rappeler ses propres services pour le blesser",
        "detail": "Rappeler ses bienfaits avec reproche en annule la récompense.",
        "ref": "Coran 2:264"
      },
      {
        "t": "Le comparer à d'autres maris",
        "detail": "La comparaison humilie et ne change rien."
      }
    ],
    "action": "Remercier pour une chose précise chaque jour.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 27"
      }
    ],
    "carte": "Remercier et voir le bien"
  },
  {
    "id": "respect",
    "titre": "Le respecter sans lui faire de tort",
    "paroles": [
      {
        "texte": "Le droit du mari est encore plus grand s'il est un homme vertueux, pieux, attaché à sa religion, qui veille à l'adoration d'Allah et à Son obéissance.",
        "page": "28"
      }
    ],
    "preuves": [
      {
        "type": "hadith",
        "ar": "لاَ تُؤْذِي امْرَأَةٌ زَوْجَهَا فِي الدُّنْيَا إِلاَّ قَالَتْ زَوْجَتُهُ مِنَ الْحُورِ الْعِينِ لاَ تُؤْذِيهِ قَاتَلَكِ اللَّهُ فَإِنَّمَا هُوَ عِنْدَكِ دَخِيلٌ يُوشِكُ أَنْ يُفَارِقَكِ إِلَيْنَا",
        "fr": "Aucune femme ne fait du tort à son mari en ce monde sans que son épouse du Paradis ne dise : « Ne lui fais pas de tort ! Il n'est chez toi qu'un hôte, bientôt il te quittera pour nous. »",
        "ref": "at-Tirmidhī 1174",
        "grade": "ṣaḥīḥ (al-Albānī)"
      }
    ],
    "faire": [
      {
        "t": "Lui parler calmement, même en désaccord",
        "detail": "Baisser la voix, attendre qu'il ait fini, dire « je ne suis pas d'accord parce que… »."
      },
      {
        "t": "Choisir le moment pour un sujet difficile",
        "detail": "Pas quand il rentre épuisé ou devant des invités."
      },
      {
        "t": "Parler de lui avec respect devant les enfants et la famille",
        "detail": "Les enfants répètent le ton qu'ils entendent."
      },
      {
        "t": "Dire du bien ou se taire",
        "detail": "Cette règle vaut aussi dans le couple.",
        "ref": "al-Bukhārī 6018"
      }
    ],
    "eviter": [
      {
        "t": "L'humilier devant les autres",
        "detail": "Une moquerie en public reste longtemps.",
        "ref": "Coran 49:11"
      },
      {
        "t": "L'insulter ou lui donner des surnoms blessants",
        "detail": "Le Coran interdit de s'appeler par des surnoms injurieux.",
        "ref": "Coran 49:11"
      },
      {
        "t": "Dire ses défauts à l'entourage",
        "detail": "C'est de la médisance, même si c'est vrai. Pour un vrai problème, consulter une personne capable d'aider.",
        "ref": "Muslim 2589"
      },
      {
        "t": "Lui faire du tort",
        "detail": "Le hadith ci-dessus met en garde contre cela.",
        "ref": "at-Tirmidhī 1174"
      }
    ],
    "action": "Dire du bien de lui devant les enfants.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 28"
      }
    ],
    "carte": "Le respect dans la parole"
  },
  {
    "id": "enfants-pudeur-secret",
    "titre": "Les enfants et le secret",
    "paroles": [
      {
        "texte": "Si Allah lui accorde et l'honore d'enfants, elle est juste entre eux.",
        "page": "29"
      },
      {
        "texte": "Elle demeure dans sa maison, ne multiplie pas les allées et venues, et si elle sort, ce n'est que pour un besoin (…) ; elle baisse le regard et préserve sa chasteté.",
        "page": "29"
      },
      {
        "texte": "Ne pas divulguer le secret du mari ni les choses intimes entre les époux, même s'ils se séparent et que l'entente ne s'est pas réalisée : chacun des deux doit craindre Allah à ce sujet.",
        "page": "30"
      }
    ],
    "preuves": [
      {
        "type": "hadith",
        "ar": "اعْدِلُوا بَيْنَ أَوْلاَدِكُمْ اعْدِلُوا بَيْنَ أَبْنَائِكُمْ",
        "fr": "Soyez justes entre vos enfants.",
        "ref": "Abū Dāwūd 3544",
        "grade": "ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "إِنَّ مِنْ أَشَرِّ النَّاسِ عِنْدَ اللَّهِ مَنْزِلَةً يَوْمَ الْقِيَامَةِ الرَّجُلَ يُفْضِي إِلَى امْرَأَتِهِ وَتُفْضِي إِلَيْهِ ثُمَّ يَنْشُرُ سِرَّهَا",
        "fr": "Parmi les pires des gens auprès d'Allah au Jour de la résurrection : l'homme qui a des rapports avec sa femme, elle avec lui, puis qui divulgue son secret.",
        "ref": "Muslim 1437"
      }
    ],
    "faire": [
      {
        "t": "Être juste entre les enfants",
        "detail": "Mêmes cadeaux, même attention, sans favori affiché.",
        "ref": "al-Bukhārī 2587"
      },
      {
        "t": "Donner à chacun un moment à lui",
        "detail": "Dix minutes d'écoute par enfant, régulièrement."
      },
      {
        "t": "Les éduquer avec le père",
        "detail": "S'accorder sur les règles et ne pas se contredire devant eux."
      },
      {
        "t": "Garder secrète l'intimité du couple",
        "detail": "Ce qui se passe entre les époux ne se raconte pas, même à une amie proche.",
        "ref": "Muslim 1437"
      },
      {
        "t": "Sortir avec pudeur quand il y a un besoin",
        "detail": "Tenue couvrante, regard baissé, sans chercher à attirer l'attention.",
        "ref": "Coran 33:33"
      }
    ],
    "eviter": [
      {
        "t": "Préférer un enfant ouvertement",
        "detail": "Cela blesse les autres et crée de la jalousie entre frères et sœurs."
      },
      {
        "t": "Prendre les enfants à témoin dans une dispute",
        "detail": "Ils ne doivent pas choisir entre leurs parents."
      },
      {
        "t": "Raconter les secrets du mari, même après une séparation",
        "detail": "La confiance donnée reste un dépôt."
      },
      {
        "t": "Invoquer contre ses enfants",
        "detail": "Le Prophète ﷺ l'a interdit : l'invocation pourrait être exaucée.",
        "ref": "Muslim 3009"
      }
    ],
    "action": "Accorder à chaque enfant un moment à lui.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 29-30"
      }
    ],
    "carte": "Justice entre les enfants et discrétion"
  },
  {
    "id": "pudeur-tenue",
    "titre": "La pudeur et la tenue",
    "pourquoi": "Le voile est une adoration, pas seulement une coutume.",
    "preuves": [
      {
        "type": "coran",
        "key": "24:31",
        "fr": "Baisser le regard, préserver sa chasteté, rabattre son voile, ne pas attirer l'attention."
      },
      {
        "type": "coran",
        "key": "33:59",
        "fr": "Ramener sur elles leurs grands voiles (jalābīb)."
      },
      {
        "type": "coran",
        "key": "33:32",
        "fr": "Parler dignement, sans voix langoureuse."
      },
      {
        "type": "coran",
        "key": "24:30",
        "fr": "L'homme aussi doit baisser le regard."
      },
      {
        "type": "hadith",
        "ar": "صِنْفَانِ مِنْ أَهْلِ النَّارِ لَمْ أَرَهُمَا قَوْمٌ مَعَهُمْ سِيَاطٌ كَأَذْنَابِ الْبَقَرِ يَضْرِبُونَ بِهَا النَّاسَ وَنِسَاءٌ كَاسِيَاتٌ عَارِيَاتٌ مُمِيلاَتٌ مَائِلاَتٌ رُءُوسُهُنَّ كَأَسْنِمَةِ الْبُخْتِ الْمَائِلَةِ لاَ يَدْخُلْنَ الْجَنَّةَ وَلاَ يَجِدْنَ رِيحَهَا وَإِنَّ رِيحَهَا لَيُوجَدُ مِنْ مَسِيرَةِ كَذَا وَكَذَا",
        "fr": "Deux sortes de gens du Feu que je n'ai pas vus : (…) et des femmes vêtues et pourtant nues…",
        "ref": "Muslim 2128"
      },
      {
        "type": "hadith",
        "ar": "إِذَا شَهِدَتْ إِحْدَاكُنَّ الْمَسْجِدَ فَلاَ تَمَسَّ طِيبًا",
        "fr": "Lorsque l'une de vous vient à la mosquée, qu'elle ne mette pas de parfum.",
        "ref": "Muslim 443"
      },
      {
        "type": "hadith",
        "ar": "لَعَنَ رَسُولُ اللَّهِ صلى الله عليه وسلم الْمُتَشَبِّهِينَ مِنَ الرِّجَالِ بِالنِّسَاءِ، وَالْمُتَشَبِّهَاتِ مِنَ النِّسَاءِ بِالرِّجَالِ",
        "fr": "Le Messager d'Allah ﷺ a maudit les hommes qui imitent les femmes et les femmes qui imitent les hommes.",
        "ref": "al-Bukhārī 5885"
      },
      {
        "type": "hadith",
        "ar": "لاَ تَمْنَعُوا إِمَاءَ اللَّهِ مَسَاجِدَ اللَّهِ",
        "fr": "N'empêchez pas les servantes d'Allah d'aller aux mosquées d'Allah.",
        "ref": "Muslim 442"
      },
      {
        "type": "hadith",
        "ar": "لاَ يَخْلُوَنَّ رَجُلٌ بِامْرَأَةٍ إِلاَّ مَعَ ذِي مَحْرَمٍ",
        "fr": "Qu'aucun homme ne reste seul avec une femme, sauf en présence d'un maḥram.",
        "ref": "al-Bukhārī 5233"
      },
      {
        "type": "hadith",
        "ar": "لاَ يَحِلُّ لاِمْرَأَةٍ تُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ تُسَافِرُ مَسِيرَةَ يَوْمٍ إِلاَّ مَعَ ذِي مَحْرَمٍ",
        "fr": "Il n'est pas permis à une femme qui croit en Allah et au Jour dernier de voyager un jour sans un maḥram.",
        "ref": "Muslim 1339"
      }
    ],
    "faire": [
      {
        "t": "Porter un vêtement ample",
        "detail": "Il ne doit pas dessiner la forme du corps.",
        "ref": "Muslim 2128"
      },
      {
        "t": "Choisir un tissu épais",
        "detail": "On ne doit pas voir la peau ou sa couleur au travers. Vérifier à la lumière du jour.",
        "ref": "Muslim 2128"
      },
      {
        "t": "Sortir sans parfum",
        "detail": "Le parfum est pour la maison et entre femmes, sans passer devant des hommes. Même pour la mosquée.",
        "ref": "Muslim 443"
      },
      {
        "t": "Parler normalement et dignement",
        "detail": "Au travail ou au téléphone : claire et polie, sans voix charmeuse.",
        "ref": "Coran 33:32"
      },
      {
        "t": "Éviter d'être seule avec un homme non-maḥram",
        "detail": "Laisser la porte ouverte ou être à plusieurs, y compris au travail et en ligne en privé.",
        "ref": "al-Bukhārī 5233"
      },
      {
        "t": "Enseigner le sens à ses filles avant la règle",
        "detail": "Commencer par l'amour d'Allah et la prière, avec patience."
      }
    ],
    "eviter": [
      {
        "t": "Un vêtement moulant ou transparent",
        "detail": "On est habillée sans être couverte.",
        "ref": "Muslim 2128"
      },
      {
        "t": "Une tenue qui attire le regard",
        "detail": "Décorations voyantes, bruits ou gestes faits pour être remarquée.",
        "ref": "Coran 24:31"
      },
      {
        "t": "Imiter la tenue des hommes",
        "detail": "Chaque sexe garde sa propre tenue.",
        "ref": "al-Bukhārī 5885"
      },
      {
        "t": "Juger durement celles qui progressent",
        "detail": "Conseiller avec douceur et en privé ; on ne connaît pas le cœur des autres."
      }
    ],
    "action": "Vérifier une de ses tenues avec ces conditions.",
    "divergence": "Le visage : les savants divergent. Aṭ-Ṭarīfī (p. 79) rapporte un accord sur le fait que la jeune femme le couvre quand on craint la tentation, et que le couvrir est légiféré ; hors de ce cas, le désaccord porte sur obligatoire ou recommandé. Il défend l'obligation, et al-Badr (Takrīm, p. 55) inclut tout le corps dans le ḥijāb. D'autres savants, dont al-Albānī (« Jilbāb al-marʾa al-muslima »), ne le jugent pas obligatoire (mention ajoutée, hors de ces deux livres, à vérifier).",
    "sources": [
      {
        "livre": "HJ",
        "pages": "p. 27-29, 75-79"
      },
      {
        "livre": "TK",
        "pages": "p. 55-59, 66-72"
      }
    ],
    "carte": "La tenue et le comportement"
  },
  {
    "id": "petits-gestes",
    "titre": "Les petits gestes du quotidien",
    "faire": [
      {
        "t": "Accueillir avec le sourire",
        "page": "p. 9",
        "detail": "Les premières minutes donnent le ton de la soirée."
      },
      {
        "t": "Corriger avec tact, féliciter avant de conseiller",
        "page": "p. 11-12, 19",
        "detail": "« Merci d'avoir fait les courses ; la prochaine fois, peux-tu aussi prendre le pain ? »"
      },
      {
        "t": "Offrir des cadeaux, même simples",
        "page": "p. 13",
        "detail": "Un fruit qu'il aime, un mot écrit : l'attention compte plus que le prix."
      },
      {
        "t": "Tenir une maison reposante",
        "page": "p. 14",
        "detail": "Propreté simple, calme à son arrivée, sans viser la perfection."
      },
      {
        "t": "Dire son amour",
        "page": "p. 22",
        "detail": "Le dire avec des mots, pas seulement le montrer."
      },
      {
        "t": "Faire le premier pas après une dispute",
        "page": "p. 29-30",
        "detail": "Revenir la première vers lui, sans attendre des excuses parfaites."
      },
      {
        "t": "Parler calmement",
        "page": "p. 33",
        "detail": "Un ton bas est mieux entendu qu'un cri."
      },
      {
        "t": "Garder les différends dans le couple ; au besoin, un proche de confiance",
        "page": "p. 36",
        "detail": "Choisir une personne sage et discrète, pas tout l'entourage."
      },
      {
        "t": "Dire merci",
        "page": "p. 38-39, 71",
        "detail": "Pour les grandes choses comme pour les petites."
      },
      {
        "t": "Demander selon ses moyens et se soucier que l'argent soit licite",
        "page": "p. 49-50",
        "detail": "« Nous pouvons attendre : je préfère un argent propre. »"
      },
      {
        "t": "Pardonner, accepter des excuses même indirectes",
        "page": "p. 52",
        "detail": "Un geste gentil après une dispute est souvent sa façon de s'excuser."
      },
      {
        "t": "Régler les conflits loin des enfants",
        "page": "p. 53",
        "detail": "Reporter la discussion quand ils dorment ou sont absents."
      },
      {
        "t": "Éduquer les enfants : salut, table, sommeil, sourates",
        "page": "p. 54, 76",
        "detail": "Dire le salām, manger de la main droite, adhkār du coucher, une petite sourate."
      },
      {
        "t": "L'aider dans l'adoration, se lever la nuit",
        "page": "p. 63",
        "detail": "Réveiller avec douceur, prier deux rakʿa ensemble."
      },
      {
        "t": "Respecter ses loisirs, l'écouter à son retour",
        "page": "p. 67, 77, 79",
        "detail": "Lui laisser un temps à lui, sans le prendre comme un rejet."
      },
      {
        "t": "Bien traiter belle-famille, invités et voisins",
        "page": "p. 59-62, 78",
        "detail": "Appeler ses parents, accueillir ses proches, saluer les voisins."
      },
      {
        "t": "Confier ses fatigues à Allah (le dhikr de Fāṭima avant de dormir)",
        "page": "p. 80-81",
        "detail": "33 « subḥān Allāh », 33 « al-ḥamdu lillāh », 34 « Allāhu akbar »."
      },
      {
        "t": "Répondre à son désir sauf empêchement légitime",
        "page": "p. 31-32",
        "detail": "Un vrai empêchement s'explique avec douceur."
      }
    ],
    "eviter": [
      {
        "t": "L'accueillir par des plaintes",
        "detail": "Attendre qu'il se soit reposé."
      },
      {
        "t": "Dire « tu as tort ! », « tu fais toujours la même erreur »",
        "detail": "« Toujours » et « jamais » mettent l'autre sur la défensive."
      },
      {
        "t": "Hausser la voix sur lui",
        "detail": "La discussion devient un combat."
      },
      {
        "t": "Le dénigrer auprès de sa famille ou des voisins",
        "detail": "On pardonne, mais l'entourage, lui, n'oublie pas."
      },
      {
        "t": "Insister pour des dépenses qui le poussent à la faute",
        "detail": "Il peut finir par emprunter avec intérêt ou tricher."
      },
      {
        "t": "Ressasser",
        "detail": "Une faute pardonnée ne se ressort pas à la dispute suivante."
      },
      {
        "t": "Prendre les enfants à témoin",
        "detail": "Cela les angoisse et les divise."
      },
      {
        "t": "Le comparer à son père ou à d'autres maris",
        "detail": "Chacun a ses qualités ; la comparaison humilie."
      },
      {
        "t": "Se refuser pour faire pression",
        "detail": "L'intimité n'est ni une récompense ni une punition."
      }
    ],
    "preuves": [
      {
        "type": "hadith",
        "ar": "رَحِمَ اللَّهُ رَجُلاً قَامَ مِنَ اللَّيْلِ فَصَلَّى وَأَيْقَظَ امْرَأَتَهُ فَإِنْ أَبَتْ نَضَحَ فِي وَجْهِهَا الْمَاءَ رَحِمَ اللَّهُ امْرَأَةً قَامَتْ مِنَ اللَّيْلِ فَصَلَّتْ وَأَيْقَظَتْ زَوْجَهَا فَإِنْ أَبَى نَضَحَتْ فِي وَجْهِهِ الْمَاءَ",
        "fr": "Qu'Allah fasse miséricorde à l'homme qui prie la nuit et réveille sa femme (…), et à la femme qui prie la nuit et réveille son mari…",
        "ref": "Abū Dāwūd 1308",
        "grade": "ḥasan ṣaḥīḥ (al-Albānī)"
      },
      {
        "type": "hadith",
        "ar": "أَلاَ أَدُلُّكُمَا عَلَى خَيْرٍ مِمَّا سَأَلْتُمَا، إِذَا أَخَذْتُمَا مَضَاجِعَكُمَا ـ أَوْ أَوَيْتُمَا إِلَى فِرَاشِكُمَا ـ فَسَبِّحَا ثَلاَثًا وَثَلاَثِينَ، وَاحْمَدَا ثَلاَثًا وَثَلاَثِينَ، وَكَبِّرَا أَرْبَعًا وَثَلاَثِينَ، فَهْوَ خَيْرٌ لَكُمَا مِنْ خَادِمٍ",
        "fr": "En vous couchant, dites trente-trois fois « subḥān Allāh », trente-trois fois « al-ḥamdu lillāh » et trente-quatre fois « Allāhu akbar » : c'est meilleur pour vous qu'un serviteur.",
        "ref": "al-Bukhārī 5361"
      },
      {
        "type": "hadith",
        "ar": "إِذَا الرَّجُلُ دَعَا زَوْجَتَهُ لِحَاجَتِهِ فَلْتَأْتِهِ وَإِنْ كَانَتْ عَلَى التَّنُّورِ",
        "fr": "Si l'homme appelle sa femme pour son besoin, qu'elle vienne, même si elle est au four.",
        "ref": "at-Tirmidhī 1160",
        "grade": "ṣaḥīḥ (al-Albānī)"
      }
    ],
    "notes": [
      "Service à la maison : le livre rapporte, d'après Ibn Taymiyya (citation relayée, p. 47-48), que l'épouse assure le service habituel pour une femme de sa condition et de sa santé. Il ajoute que le mari doit aider quand cela dépasse ses capacités (p. 83)."
    ],
    "action": "Choisir un de ces gestes et le faire chaque jour.",
    "sources": [
      {
        "livre": "MM",
        "pages": "p. 9-83"
      }
    ],
    "provenance": [
      "Gestes résumés, ce n'est pas le texte du livre."
    ],
    "carte": "Des gestes simples qui comptent"
  }
];
