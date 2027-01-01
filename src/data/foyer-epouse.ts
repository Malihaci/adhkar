/**
 * Chapitre « L'épouse » (Foyer & comportement). Contenu hors ligne.
 * Traductions françaises : BROUILLON à relire. Textes arabes des hadiths copiés
 * tels quels des recueils numérisés (fawazahmed0/hadith-api).
 * Généré une première fois par script ; se modifie ensuite à la main.
 */
export type LivreId = "SZ" | "TK" | "HJ" | "MM";

export const LIVRES: Record<LivreId, { titre: string; auteur: string; lien?: { label: string; href: string } }> = {
  SZ: {
    titre: "Ṣifāt az-zawja aṣ-ṣāliḥa (من صفات الزوجة الصالحة)",
    auteur: "cheikh ʿAbd ar-Razzāq al-Badr",
    lien: { label: "Voir sur le site du cheikh", href: "https://www.al-badr.net/ebook/124" },
  },
  TK: { titre: "Takrīm al-Islām li-l-marʾa (تكريم الإسلام للمرأة), 1430/2009", auteur: "cheikh ʿAbd ar-Razzāq al-Badr" },
  HJ: { titre: "Al-Ḥijāb fī ash-sharʿ wa-l-fiṭra (الحجاب في الشرع والفطرة), Dār al-Minhāj, 1436/2015", auteur: "ʿAbd al-ʿAzīz aṭ-Ṭarīfī" },
  MM: { titre: "J'aime mon mari. 57 procédés, trad. Mohammed Karimi, éd. Almadina, 3ᵉ éd. 2008", auteur: "ʿĀdil Fatḥī ʿAbd-Allāh" },
};

export type Preuve =
  | { type: "hadith"; ar?: string; fr: string; ref: string; grade?: string }
  | { type: "coran"; key: string; fr: string };

export interface Point {
  t: string;
  /** Exemple proposé par l'application, pas tiré d'un livre. */
  proposition?: boolean;
  page?: string;
}

export interface Fiche {
  id: string;
  titre: string;
  pourquoi?: string;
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
    ]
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
        "t": "Prier à l'heure, jeûner Ramadan"
      },
      {
        "t": "Demander à Allah la droiture"
      }
    ],
    "eviter": [
      {
        "t": "Négliger une obligation à cause des tâches"
      },
      {
        "t": "Compter seulement sur soi"
      }
    ],
    "exemple": "Préparer le repas après la prière si l'heure risque de passer.",
    "action": "Faire chaque prière à son heure, et demander la droiture après l'une d'elles.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 6-11"
      }
    ]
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
        "t": "Fixer un budget raisonnable"
      },
      {
        "t": "Refuser ce qui est interdit"
      }
    ],
    "eviter": [
      {
        "t": "S'endetter pour la fête"
      },
      {
        "t": "Imiter le mariage d'une autre"
      }
    ],
    "action": "Noter ce qui est nécessaire et ce qui n'est que pour paraître.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 12-13"
      }
    ]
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
        "t": "Dire les invocations en entrant, au repas, dans l'intimité, en colère"
      },
      {
        "t": "Dire « aʿūdhu billāhi mina sh-shayṭāni r-rajīm »"
      }
    ],
    "eviter": [
      {
        "t": "Nourrir les soupçons"
      },
      {
        "t": "Répondre à chaud"
      }
    ],
    "exemple": "« Je suis en colère, reparlons-en dans une heure. »",
    "action": "Dire l'invocation en entrant à la maison.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 15"
      }
    ]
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
        "t": "Se faire belle à la maison"
      },
      {
        "t": "Accueillir avec le sourire"
      },
      {
        "t": "Après une dispute, chercher à se réconcilier"
      }
    ],
    "eviter": [
      {
        "t": "Ne s'apprêter que pour sortir"
      },
      {
        "t": "Accueillir par des plaintes"
      },
      {
        "t": "Le laisser s'endormir fâché pendant des jours"
      }
    ],
    "action": "Se préparer une fois pour l'accueillir.",
    "notes": [
      "On n'obéit pas dans un péché. Précision ajoutée (pas dans le livret) : rien ici ne demande de subir des violences ; il faut alors chercher de l'aide."
    ],
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 17-19"
      }
    ]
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
        "t": "Des mots doux, un geste"
      },
      {
        "t": "Le soutenir dans l'épreuve et dans le bien"
      }
    ],
    "eviter": [
      {
        "t": "La dureté, le mépris"
      },
      {
        "t": "L'orgueil"
      }
    ],
    "exemple": "« Je vois que ta journée a été lourde. Qu'Allah te récompense. »",
    "action": "Dire un mot d'affection chaque jour.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 20-21"
      }
    ]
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
        "t": "Faire de son mieux, demander de l'aide quand on ne peut pas"
      }
    ],
    "eviter": [
      {
        "t": "Négliger volontairement"
      }
    ],
    "exemple": "Chaque soir, se demander : « Comment ai-je été avec lui ? »",
    "action": "Faire ce bilan le soir, pendant une semaine.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 25"
      }
    ]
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
        "t": "Distinguer besoin et envie"
      }
    ],
    "eviter": [
      {
        "t": "Réclamer ce que d'autres possèdent"
      }
    ],
    "exemple": "Attendre trois jours avant un achat non nécessaire.",
    "action": "Reporter un achat non nécessaire.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 25"
      }
    ]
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
        "t": "Dire « qu'Allah te récompense » pour les courses, le loyer, un service"
      }
    ],
    "eviter": [
      {
        "t": "Dire « je n'ai jamais rien vu de bon de toi »"
      }
    ],
    "action": "Remercier pour une chose précise chaque jour.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 27"
      }
    ]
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
        "t": "Parler de lui avec respect devant les enfants"
      }
    ],
    "eviter": [
      {
        "t": "L'humilier, l'insulter, le rabaisser"
      }
    ],
    "action": "Dire du bien de lui devant les enfants.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 28"
      }
    ]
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
        "t": "Traiter les enfants avec justice"
      },
      {
        "t": "Garder l'intimité privée"
      }
    ],
    "eviter": [
      {
        "t": "Préférer l'un ouvertement"
      },
      {
        "t": "Raconter l'intimité aux amies ou à la famille"
      }
    ],
    "action": "Accorder à chaque enfant un moment à lui.",
    "sources": [
      {
        "livre": "SZ",
        "pages": "p. 29-30"
      }
    ]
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
        "t": "Un vêtement ample et épais"
      },
      {
        "t": "Sortir sans parfum"
      },
      {
        "t": "Une tenue de femme, propre aux musulmanes"
      },
      {
        "t": "Devant les femmes et les maḥārim, ne découvrir que ce qui apparaît d'habitude à la maison"
      },
      {
        "t": "Vérifier à la lumière du jour que la tenue n'est pas transparente",
        "proposition": true
      },
      {
        "t": "Expliquer à sa fille le sens avant la règle, en commençant par la prière",
        "proposition": true
      }
    ],
    "eviter": [
      {
        "t": "Un vêtement moulant ou transparent"
      },
      {
        "t": "Des décorations ou inscriptions qui attirent le regard"
      },
      {
        "t": "Imiter la tenue des hommes, ou un vêtement propre aux non-musulmans"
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
    ]
  },
  {
    "id": "petits-gestes",
    "titre": "Les petits gestes du quotidien",
    "faire": [
      {
        "t": "Accueillir avec le sourire",
        "page": "p. 9"
      },
      {
        "t": "Corriger avec tact, féliciter avant de conseiller",
        "page": "p. 11-12, 19"
      },
      {
        "t": "Offrir des cadeaux, même simples",
        "page": "p. 13"
      },
      {
        "t": "Tenir une maison reposante",
        "page": "p. 14"
      },
      {
        "t": "Dire son amour",
        "page": "p. 22"
      },
      {
        "t": "Faire le premier pas après une dispute",
        "page": "p. 29-30"
      },
      {
        "t": "Parler calmement",
        "page": "p. 33"
      },
      {
        "t": "Garder les différends dans le couple ; au besoin, un proche de confiance",
        "page": "p. 36"
      },
      {
        "t": "Dire merci",
        "page": "p. 38-39, 71"
      },
      {
        "t": "Demander selon ses moyens et se soucier que l'argent soit licite",
        "page": "p. 49-50"
      },
      {
        "t": "Pardonner, accepter des excuses même indirectes",
        "page": "p. 52"
      },
      {
        "t": "Régler les conflits loin des enfants",
        "page": "p. 53"
      },
      {
        "t": "Éduquer les enfants : salut, table, sommeil, sourates",
        "page": "p. 54, 76"
      },
      {
        "t": "L'aider dans l'adoration, se lever la nuit",
        "page": "p. 63"
      },
      {
        "t": "Respecter ses loisirs, l'écouter à son retour",
        "page": "p. 67, 77, 79"
      },
      {
        "t": "Bien traiter belle-famille, invités et voisins",
        "page": "p. 59-62, 78"
      },
      {
        "t": "Confier ses fatigues à Allah (le dhikr de Fāṭima avant de dormir)",
        "page": "p. 80-81"
      },
      {
        "t": "Répondre à son désir sauf empêchement légitime",
        "page": "p. 31-32"
      }
    ],
    "eviter": [
      {
        "t": "L'accueillir par des plaintes"
      },
      {
        "t": "Dire « tu as tort ! », « tu fais toujours la même erreur »"
      },
      {
        "t": "Hausser la voix sur lui"
      },
      {
        "t": "Le dénigrer auprès de sa famille ou des voisins"
      },
      {
        "t": "Insister pour des dépenses qui le poussent à la faute"
      },
      {
        "t": "Ressasser"
      },
      {
        "t": "Prendre les enfants à témoin"
      },
      {
        "t": "Le comparer à son père ou à d'autres maris"
      },
      {
        "t": "Se refuser pour faire pression"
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
      "Service à la maison : le livre rapporte, d'après Ibn Taymiyya (citation relayée, p. 47-48), que l'épouse assure le service habituel pour une femme de sa condition et de sa santé. Il ajoute que le mari doit aider quand cela dépasse ses capacités (p. 83).",
      "Résumés avec mes mots, pas le texte du livre."
    ],
    "action": "Choisir un de ces gestes et le faire chaque jour.",
    "sources": [
      {
        "livre": "MM",
        "pages": "p. 9-83"
      }
    ]
  }
];
