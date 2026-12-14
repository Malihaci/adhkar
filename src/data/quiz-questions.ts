/**
 * Banque de questions du Quiz islamique (onglet Plus).
 *
 * Chaque question a sa source : Coran (traduction Hamidullah), Al-Bukhārī ou
 * Muslim (numérotation sunnah.com). Les explications, les « Pourquoi pas »,
 * les leçons et les « Question pour toi » sont rédigés par Claude à partir du
 * texte source cité : ce ne sont pas des citations mot pour mot.
 * `status: "brouillon"` tant que l'utilisatrice ne les a pas relues et
 * validées (tableau « Banque de questions du quiz »).
 */
export type QuizDifficulty = "facile" | "moyen" | "difficile";
export type QuizType = "qcm" | "vrai-faux" | "complete" | "qui-suis-je";
export type QuizStatus = "brouillon" | "valide";

export interface QuizQuestion {
  id: number;
  difficulty: QuizDifficulty;
  theme: string;
  type: QuizType;
  question: string;
  answer: string;
  wrong: string[];
  explanation: string;
  source: string;
  /** Question de discussion (« Question pour toi »), sans bonne réponse. */
  reflection: string;
  /** Pour chaque mauvaise réponse : contexte et raison pour laquelle ce n'est pas elle. */
  whyNot: Record<string, string>;
  /** Leçon à retenir, tirée uniquement du texte source cité. */
  lesson: string;
  status: QuizStatus;
}

export const QUIZ_POINTS: Record<QuizDifficulty, number> = { facile: 1, moyen: 2, difficile: 3 };

export const QUIZ_DIFFICULTY_LABEL: Record<QuizDifficulty, string> = {
  facile: "Facile",
  moyen: "Moyen",
  difficile: "Difficile",
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    difficulty: "facile",
    theme: "Piliers de l'islam",
    type: "qcm",
    question: "Combien de piliers compte l'islam ?",
    answer: "Cinq",
    wrong: ["Trois", "Quatre", "Six"],
    explanation:
      "Le Prophète ﷺ a dit que l'islam est bâti sur cinq piliers : l'attestation de foi, la prière, la zakat, le Hajj et le jeûne du Ramadan.",
    source: "Al-Bukhari, 8 ; Muslim, 16 (hadith d'Ibn 'Omar)",
    reflection: "Lequel de ces cinq piliers te demande le plus d'efforts en ce moment ?",
    whyNot: {
      Trois:
        "Trois ne couvre pas la liste : le hadith cite l'attestation de foi, la prière, la zakat, le Hajj et le jeûne du Ramadan.",
      Quatre:
        "Il en manquerait un : le hadith en énumère cinq, de l'attestation de foi au jeûne du Ramadan.",
      Six: "Le hadith n'en cite pas six. Les six piliers de la foi (iman) sont une autre liste, à ne pas confondre.",
    },
    lesson:
      "L'islam repose sur cinq actes précis : les connaître est le point de départ de la pratique (Al-Bukhari, 8).",
    status: "brouillon",
  },
  {
    id: 2,
    difficulty: "facile",
    theme: "Piliers de l'islam",
    type: "qcm",
    question: "Combien de prières sont obligatoires par jour et par nuit ?",
    answer: "Cinq",
    wrong: ["Trois", "Quatre", "Six"],
    explanation:
      "Le Prophète ﷺ a répondu à un homme venu du Najd que cinq prières sont obligatoires chaque jour et chaque nuit.",
    source: "Al-Bukhari, 46 (hadith de Talha ibn 'Oubaydillah)",
    reflection: "Quelle prière as-tu le plus de mal à faire à l'heure ? Comment t'organiser ?",
    whyNot: {
      Trois: "Le hadith parle de cinq prières par jour et par nuit, pas de trois.",
      Quatre: "Le hadith parle de cinq prières : Fajr, Dhohr, 'Asr, Maghrib et 'Icha.",
      Six: "Le hadith dit cinq. Quand l'homme demande s'il doit autre chose, le Prophète ﷺ répond : non, sauf ce que tu fais volontairement.",
    },
    lesson:
      "Cinq prières sont obligatoires ; le reste est surérogatoire, et celui qui s'y tient sincèrement réussit (Al-Bukhari, 46).",
    status: "brouillon",
  },
  {
    id: 3,
    difficulty: "facile",
    theme: "Piliers de l'islam",
    type: "qcm",
    question: "Pendant quel mois le jeûne est-il obligatoire ?",
    answer: "Ramadan",
    wrong: ["Muharram", "Cha'ban", "Dhul Hijja"],
    explanation: "Le Coran ordonne de jeûner le mois de Ramadan, mois où le Coran a été descendu.",
    source: "Coran, Al-Baqara (2), verset 185",
    reflection: "Quel est ton plus beau souvenir de Ramadan ?",
    whyNot: {
      Muharram:
        "Muharram est le premier mois de l'année hégirienne ; le jeûne d'Achoura y est recommandé, pas obligatoire.",
      "Cha'ban":
        "Cha'ban est le mois qui précède Ramadan ; le Coran ne rend pas son jeûne obligatoire.",
      "Dhul Hijja":
        "Dhul Hijja est le mois du Hajj et de l'Aïd al-Adha, pas celui du jeûne obligatoire.",
    },
    lesson:
      "Le mois de Ramadan est celui où le Coran a été descendu : on le jeûne, et Allah veut pour nous la facilité (Coran 2:185).",
    status: "brouillon",
  },
  {
    id: 4,
    difficulty: "facile",
    theme: "Sira du Prophète ﷺ",
    type: "qcm",
    question: "Dans quel lieu le Prophète ﷺ a-t-il reçu la première révélation ?",
    answer: "La grotte de Hira",
    wrong: ["La grotte de Thawr", "Le mont 'Arafat", "Le mont Uhud"],
    explanation:
      "Il se retirait dans la grotte de Hira pour adorer Allah lorsque l'ange est venu à lui.",
    source: "Al-Bukhari, 3 ; Muslim, 160 (hadith de 'Aïcha)",
    reflection: "As-tu un endroit calme où tu aimes te retirer pour faire tes adhkar ?",
    whyNot: {
      "La grotte de Thawr":
        "Thawr est la grotte où le Prophète ﷺ et Abou Bakr se sont cachés pendant la hijra, bien après le début de la révélation (Al-Bukhari, 3905).",
      "Le mont 'Arafat":
        "'Arafat est le lieu où les pèlerins se tiennent le jour de 'Arafa, pas le lieu de la première révélation.",
      "Le mont Uhud":
        "Uhud est une montagne près de Médine, lieu d'une bataille ; la révélation a commencé à La Mecque.",
    },
    lesson:
      "Le Prophète ﷺ aimait se retirer pour adorer Allah ; c'est dans cette retraite que la révélation a commencé (Al-Bukhari, 3).",
    status: "brouillon",
  },
  {
    id: 5,
    difficulty: "facile",
    theme: "Coran",
    type: "qcm",
    question: "Quel est le premier mot du Coran qui a été révélé ?",
    answer: "« Iqra' » (Lis)",
    wrong: ["« Qoul » (Dis)", "« Al-hamdou » (La louange)", "« Ya ayyouha » (Ô vous)"],
    explanation:
      "Les premiers versets révélés commencent par « Lis, au nom de ton Seigneur qui a créé ».",
    source: "Coran, Al-'Alaq (96), verset 1 ; Al-Bukhari, 3",
    reflection: "Quelle place la lecture tient-elle dans ta vie aujourd'hui ?",
    whyNot: {
      "« Qoul » (Dis)":
        "« Qoul » ouvre plusieurs sourates, comme Al-Ikhlas, mais ce n'est pas le premier mot révélé.",
      "« Al-hamdou » (La louange)":
        "« Al-hamdou lillah » ouvre Al-Fatiha, la première sourate du Mushaf, pas la première révélée.",
      "« Ya ayyouha » (Ô vous)":
        "« Ya ayyouha » ouvre des appels comme « Ô vous qui avez cru », mais pas la première révélation.",
    },
    lesson: "La révélation commence par l'ordre de lire, au nom d'Allah (Coran 96:1).",
    status: "brouillon",
  },
  {
    id: 6,
    difficulty: "facile",
    theme: "Coran",
    type: "qcm",
    question: "Quelle sourate faut-il réciter dans chaque prière ?",
    answer: "Al-Fatiha",
    wrong: ["Al-Ikhlas", "Al-Kawthar", "An-Nas"],
    explanation:
      "Le Prophète ﷺ a dit que la prière de celui qui ne récite pas Al-Fatiha n'est pas valide.",
    source: "Al-Bukhari, 756 (hadith de 'Oubada ibn As-Samit)",
    reflection: "Connais-tu le sens de chaque verset d'Al-Fatiha ? Lequel te touche le plus ?",
    whyNot: {
      "Al-Ikhlas":
        "Al-Ikhlas est une sourate très méritoire, mais le hadith rend obligatoire Al-Fatiha, pas elle.",
      "Al-Kawthar":
        "Al-Kawthar est la sourate 108 ; on peut la réciter après Al-Fatiha, mais elle ne la remplace pas.",
      "An-Nas":
        "An-Nas est la dernière sourate du Mushaf ; elle ne remplace pas Al-Fatiha dans la prière.",
    },
    lesson:
      "Pas de prière valide sans Al-Fatiha : elle mérite d'être apprise et comprise (Al-Bukhari, 756).",
    status: "brouillon",
  },
  {
    id: 7,
    difficulty: "facile",
    theme: "Hajj et 'Omra",
    type: "qcm",
    question: "Vers quel lieu les musulmans se tournent-ils pour prier ?",
    answer: "La Ka'ba, à La Mecque",
    wrong: ["Jérusalem", "Médine", "Le mont 'Arafat"],
    explanation: "Allah ordonne de tourner le visage vers la Mosquée sacrée.",
    source: "Coran, Al-Baqara (2), verset 144",
    reflection: "Où aimerais-tu prier un jour, si Allah le permet ?",
    whyNot: {
      Jérusalem:
        "Les musulmans ont prié vers Bayt al-Maqdis (Jérusalem) seize ou dix-sept mois après la hijra, puis la qibla est devenue la Ka'ba (Al-Bukhari, 40).",
      Médine: "Médine est la ville du Prophète ﷺ, mais on n'y oriente pas la prière.",
      "Le mont 'Arafat": "'Arafat est un lieu du Hajj, pas la direction de la prière.",
    },
    lesson:
      "Où que l'on soit, on tourne le visage vers la Mosquée sacrée : une seule direction unit les croyants (Coran 2:144).",
    status: "brouillon",
  },
  {
    id: 8,
    difficulty: "facile",
    theme: "Hajj et 'Omra",
    type: "qcm",
    question: "Combien de tours fait-on autour de la Ka'ba pendant le tawaf ?",
    answer: "Sept",
    wrong: ["Trois", "Cinq", "Dix"],
    explanation:
      "Jabir rapporte que le Prophète ﷺ a fait sept tours : trois en pressant le pas et quatre en marchant.",
    source: "Muslim, 1218 (hadith de Jabir)",
    reflection: "Si tu partais au Hajj, quelle invocation ferais-tu en premier ?",
    whyNot: {
      Trois:
        "Trois est le nombre de tours où le Prophète ﷺ a pressé le pas ; le tawaf complet en compte sept (Muslim, 1218).",
      Cinq: "Le hadith de Jabir décrit sept tours, pas cinq.",
      Dix: "Le hadith de Jabir décrit sept tours, pas dix.",
    },
    lesson:
      "Le Prophète ﷺ a montré les gestes du Hajj lui-même : on suit sa manière de faire (Muslim, 1218).",
    status: "brouillon",
  },
  {
    id: 9,
    difficulty: "facile",
    theme: "Prophètes",
    type: "qcm",
    question: "Quel prophète a élevé les fondations de la Ka'ba avec son fils Ismaïl ?",
    answer: "Ibrahim",
    wrong: ["Nouh", "Moussa", "'Issa"],
    explanation: "Le Coran décrit Ibrahim et Ismaïl élevant les assises de la Maison.",
    source: "Coran, Al-Baqara (2), verset 127",
    reflection: "Qu'aimerais-tu construire ou transmettre avec tes enfants ou tes proches ?",
    whyNot: {
      Nouh: "Nouh est le prophète de l'arche (Coran 11:37), pas celui qui a élevé la Ka'ba.",
      Moussa:
        "Moussa a été envoyé à Pharaon et aux Enfants d'Israël ; il n'a pas construit la Ka'ba.",
      "'Issa": "'Issa, fils de Maryam, est venu bien après Ibrahim ; il n'a pas élevé la Ka'ba.",
    },
    lesson:
      "Ibrahim et Isma'il bâtissaient en invoquant : « Seigneur, accepte ceci de nous » ; on demande à Allah d'accepter nos œuvres (Coran 2:127).",
    status: "brouillon",
  },
  {
    id: 10,
    difficulty: "facile",
    theme: "Prophètes",
    type: "qcm",
    question: "Quel prophète a été avalé par un grand poisson ?",
    answer: "Younous",
    wrong: ["Youssouf", "Ayyoub", "Idris"],
    explanation:
      "Le Coran raconte que Younous a été avalé par le poisson, puis sauvé parce qu'il glorifiait Allah.",
    source: "Coran, As-Saffat (37), versets 139 à 144",
    reflection: "Te souviens-tu d'un moment où une invocation t'a soulagé(e) ?",
    whyNot: {
      Youssouf:
        "Youssouf a été jeté dans un puits par ses frères (Coran 12:15), pas avalé par un poisson.",
      Ayyoub: "Ayyoub est le prophète éprouvé par le mal, resté patient (Coran 21:83).",
      Idris: "Idris est un prophète cité dans le Coran, sans histoire de poisson.",
    },
    lesson:
      "Younous a été sauvé parce qu'il glorifiait Allah : le dhikr est un refuge dans l'épreuve (Coran 37:143).",
    status: "brouillon",
  },
  {
    id: 11,
    difficulty: "moyen",
    theme: "Sira du Prophète ﷺ",
    type: "qcm",
    question: "Qui accompagnait le Prophète ﷺ dans la grotte pendant la Hijra ?",
    answer: "Abou Bakr",
    wrong: ["'Omar", "'Ali", "'Othman"],
    explanation:
      "Abou Bakr raconte qu'il était dans la grotte avec le Prophète ﷺ pendant que leurs poursuivants étaient tout près.",
    source: "Al-Bukhari, 3653 ; Muslim, 2381",
    reflection: "Qui est l'ami fidèle qui t'accompagne dans les moments difficiles ?",
    whyNot: {
      "'Omar":
        "'Omar ibn Al-Khattab est un grand compagnon et le deuxième calife, mais il n'était pas dans la grotte.",
      "'Ali":
        "'Ali ibn Abi Talib est le cousin du Prophète ﷺ et le quatrième calife ; le récit de la grotte nomme Abou Bakr.",
      "'Othman": "'Othman ibn 'Affan est le troisième calife ; il n'était pas dans la grotte.",
    },
    lesson:
      "« Que penses-tu de deux dont Allah est le troisième ? » : la confiance en Allah apaise la peur (Al-Bukhari, 3653).",
    status: "brouillon",
  },
  {
    id: 12,
    difficulty: "moyen",
    theme: "Sira du Prophète ﷺ",
    type: "qcm",
    question: "Comment s'appelle la grotte où ils se sont cachés pendant la Hijra ?",
    answer: "La grotte de Thawr",
    wrong: ["La grotte de Hira", "Le mont Uhud", "Le mont 'Arafat"],
    explanation:
      "'Aïcha rapporte qu'ils ont rejoint une grotte du mont Thawr avant de partir pour Médine.",
    source: "Al-Bukhari, 3905 (hadith de 'Aïcha)",
    reflection: "Quand as-tu ressenti qu'Allah te protégeait ?",
    whyNot: {
      "La grotte de Hira":
        "Hira est la grotte de la première révélation (Al-Bukhari, 3), pas celle de la hijra.",
      "Le mont Uhud":
        "Uhud est près de Médine, lieu d'une bataille ; la cachette était près de La Mecque.",
      "Le mont 'Arafat": "'Arafat est un lieu du Hajj, pas la cachette de la hijra.",
    },
    lesson:
      "Le Prophète ﷺ a pris toutes les précautions (cachette, guide, provisions) tout en comptant sur Allah (Al-Bukhari, 3905).",
    status: "brouillon",
  },
  {
    id: 13,
    difficulty: "moyen",
    theme: "Sira du Prophète ﷺ",
    type: "qcm",
    question:
      "Auprès de qui le Prophète ﷺ est-il rentré après la première révélation, en disant « Couvrez-moi » ?",
    answer: "Khadija",
    wrong: ["'Aïcha", "Abou Bakr", "Abou Talib"],
    explanation: "Il est rentré auprès de son épouse Khadija, qui l'a rassuré.",
    source: "Al-Bukhari, 3 (hadith de 'Aïcha)",
    reflection: "Qui te rassure quand tu as peur ?",
    whyNot: {
      "'Aïcha":
        "'Aïcha a rapporté ce récit, mais le Prophète ﷺ ne l'avait pas encore épousée à cette époque.",
      "Abou Bakr":
        "Abou Bakr est son ami le plus proche, mais le hadith dit qu'il est rentré auprès de Khadija.",
      "Abou Talib":
        "Abou Talib est l'oncle protecteur du Prophète ﷺ ; ce n'est pas chez lui qu'il est rentré.",
    },
    lesson:
      "Khadija l'a rassuré en rappelant ses bonnes actions : le soutien du conjoint est précieux dans l'épreuve (Al-Bukhari, 3).",
    status: "brouillon",
  },
  {
    id: 14,
    difficulty: "moyen",
    theme: "Sira du Prophète ﷺ",
    type: "qcm",
    question: "Quel était le nom de Médine avant la Hijra ?",
    answer: "Yathrib",
    wrong: ["Taïf", "Tabouk", "Khaybar"],
    explanation: "Le Coran mentionne les « gens de Yathrib ».",
    source: "Coran, Al-Ahzab (33), verset 13",
    reflection: "Si tu devais changer de ville pour ta religion, que garderais-tu avec toi ?",
    whyNot: {
      Taïf: "Taïf est une ville au sud-est de La Mecque, pas l'ancien nom de Médine.",
      Tabouk:
        "Tabouk est un lieu au nord de Médine, connu pour une expédition des dernières années.",
      Khaybar: "Khaybar est une oasis au nord de Médine, lieu d'une bataille.",
    },
    lesson:
      "Le Coran cite les hypocrites qui criaient « Gens de Yathrib, ne restez pas ici » pour décourager les croyants : se méfier de ceux qui sèment la peur (Coran 33:13).",
    status: "brouillon",
  },
  {
    id: 15,
    difficulty: "moyen",
    theme: "Hajj et 'Omra",
    type: "qcm",
    question: "Quel jour de Dhul Hijja les pèlerins se tiennent-ils à 'Arafa ?",
    answer: "Le 9",
    wrong: ["Le 8", "Le 10", "Le 13"],
    explanation:
      "Le jour de Tarwiya (le 8), les pèlerins partent à Mina ; le lendemain matin, le 9, le Prophète ﷺ s'est rendu à 'Arafa.",
    source: "Muslim, 1218 (hadith de Jabir)",
    reflection: "Quelle invocation ferais-tu le jour de 'Arafa ?",
    whyNot: {
      "Le 8": "Le 8 est le jour de Tarwiya : les pèlerins partent vers Mina (Muslim, 1218).",
      "Le 10": "Le 10 est le jour du sacrifice et de l'Aïd al-Adha.",
      "Le 13": "Le 13 est le dernier des jours de Tachriq, après le Hajj principal.",
    },
    lesson:
      "Le Hajj suit un ordre précis, jour après jour, comme le Prophète ﷺ l'a accompli (Muslim, 1218).",
    status: "brouillon",
  },
  {
    id: 16,
    difficulty: "moyen",
    theme: "Hajj et 'Omra",
    type: "qcm",
    question: "Entre quelles deux collines fait-on le sa'y ?",
    answer: "As-Safa et Al-Marwa",
    wrong: ["'Arafat et Mina", "Uhud et Thawr", "Hira et Thawr"],
    explanation: "Le Coran dit qu'As-Safa et Al-Marwa font partie des lieux sacrés d'Allah.",
    source: "Coran, Al-Baqara (2), verset 158",
    reflection: "Que t'inspire l'histoire de la mère d'Isma'il entre As-Safa et Al-Marwa ?",
    whyNot: {
      "'Arafat et Mina":
        "'Arafat et Mina sont des lieux du Hajj, mais le sa'y se fait entre As-Safa et Al-Marwa.",
      "Uhud et Thawr":
        "Uhud est près de Médine et Thawr près de La Mecque ; aucun rite ne se fait entre eux.",
      "Hira et Thawr":
        "Ce sont deux grottes de la Sira (révélation et hijra), pas les lieux du sa'y.",
    },
    lesson:
      "As-Safa et Al-Marwa font partie des lieux sacrés d'Allah : on honore ce qu'Allah a honoré (Coran 2:158).",
    status: "brouillon",
  },
  {
    id: 17,
    difficulty: "moyen",
    theme: "Hajj et 'Omra",
    type: "qcm",
    question: "Par quels mots commence la talbiya du pèlerin ?",
    answer: "« Labbayka Allahoumma labbayk »",
    wrong: ["« Allahou akbar »", "« Soubhana Allah »", "« Bismillah »"],
    explanation: "Ibn 'Omar rapporte la talbiya du Prophète ﷺ, qui commence par ces mots.",
    source: "Al-Bukhari, 1549 (hadith d'Ibn 'Omar)",
    reflection: "Que signifie pour toi répondre « Me voici » à l'appel d'Allah ?",
    whyNot: {
      "« Allahou akbar »":
        "Le takbir se dit dans la prière et ailleurs, mais la talbiya commence par « Labbayka Allahoumma labbayk ».",
      "« Soubhana Allah »": "C'est le tasbih, une glorification, pas la talbiya.",
      "« Bismillah »":
        "On dit Bismillah avant de manger ou de commencer une chose ; ce n'est pas la talbiya.",
    },
    lesson:
      "La talbiya signifie « Me voici, ô Allah » : le pèlerin répond à l'appel de son Seigneur (Al-Bukhari, 1549).",
    status: "brouillon",
  },
  {
    id: 18,
    difficulty: "moyen",
    theme: "Piliers de l'islam",
    type: "qcm",
    question:
      "Le Prophète ﷺ espérait d'Allah que le jeûne de quel jour expie l'année passée et l'année suivante ?",
    answer: "Le jour de 'Arafa",
    wrong: ["Le jour d'Achoura", "Le 1er jour du Ramadan", "Le jour de l'Aïd"],
    explanation:
      "Le Prophète ﷺ a dit qu'il espérait d'Allah que ce jeûne expie l'année précédente et l'année suivante.",
    source: "Muslim, 1162 (hadith d'Abou Qatada)",
    reflection: "As-tu déjà jeûné le jour de 'Arafa ? Comment l'as-tu vécu ?",
    whyNot: {
      "Le jour d'Achoura":
        "Le jeûne d'Achoura expie l'année passée seulement, selon le même hadith (Muslim, 1162).",
      "Le 1er jour du Ramadan":
        "Tout Ramadan est obligatoire ; ce hadith parle d'un jeûne volontaire d'un seul jour.",
      "Le jour de l'Aïd": "On ne jeûne pas le jour de l'Aïd : c'est un jour de fête.",
    },
    lesson:
      "Un seul jour de jeûne volontaire peut avoir une grande valeur : ne pas négliger les jours bénis (Muslim, 1162).",
    status: "brouillon",
  },
  {
    id: 19,
    difficulty: "moyen",
    theme: "Prophètes",
    type: "qcm",
    question: "Quel livre a été donné au prophète Dawoud ?",
    answer: "Le Zabour (les Psaumes)",
    wrong: ["La Tawrat", "L'Injil", "Les Feuillets d'Ibrahim"],
    explanation: "Le Coran dit : « Et Nous avons donné le Zabour à Dawoud. »",
    source: "Coran, An-Nisa' (4), verset 163",
    reflection: "Quels livres révélés connais-tu ? Lequel aimerais-tu mieux connaître ?",
    whyNot: {
      "La Tawrat":
        "La Tawrat (Thora) a été descendue avant l'Évangile (Coran 3:3) ; ce n'est pas le livre donné à Dawoud.",
      "L'Injil": "L'Injil (Évangile) a été donné à 'Issa (Coran 5:46).",
      "Les Feuillets d'Ibrahim":
        "Le Coran cite les Feuilles d'Ibrahim et de Moussa (Coran 87:19), pas celles de Dawoud.",
    },
    lesson: "Allah a révélé à Muhammad ﷺ comme Il a révélé aux prophètes avant lui (Coran 4:163).",
    status: "brouillon",
  },
  {
    id: 20,
    difficulty: "moyen",
    theme: "Adhkar et invocations",
    type: "qcm",
    question: "Quel est le plus grand verset du Coran ?",
    answer: "Ayat al-Kursi",
    wrong: [
      "Le 1er verset d'Al-Fatiha",
      "Le dernier verset d'Al-Baqara",
      "Le 1er verset d'Al-Ikhlas",
    ],
    explanation:
      "Oubayy ibn Ka'b a répondu Ayat al-Kursi, et le Prophète ﷺ l'a félicité pour sa science.",
    source: "Muslim, 810 (hadith d'Oubayy ibn Ka'b)",
    reflection: "Récites-tu Ayat al-Kursi avant de dormir ?",
    whyNot: {
      "Le 1er verset d'Al-Fatiha":
        "Al-Fatiha est la plus grande sourate, mais le plus grand verset est Ayat al-Kursi (Muslim, 810).",
      "Le dernier verset d'Al-Baqara":
        "Il a un grand mérite, mais le hadith désigne Ayat al-Kursi.",
      "Le 1er verset d'Al-Ikhlas":
        "Al-Ikhlas équivaut au tiers du Coran (Al-Bukhari, 5013), mais le hadith désigne Ayat al-Kursi.",
    },
    lesson:
      "Le Prophète ﷺ a félicité Oubayy pour sa science : connaître le Coran est un honneur (Muslim, 810).",
    status: "brouillon",
  },
  {
    id: 21,
    difficulty: "difficile",
    theme: "Hajj et 'Omra",
    type: "qcm",
    question:
      "En arrivant à La Mecque, sur combien de tours de son tawaf le Prophète ﷺ a-t-il pressé le pas (ar-raml) ?",
    answer: "Trois",
    wrong: ["Deux", "Quatre", "Sept"],
    explanation: "Il a pressé le pas sur trois tours et marché sur les quatre autres.",
    source: "Muslim, 1218 (hadith de Jabir)",
    reflection: "Qu'est-ce qui te donne de l'énergie dans ton adoration ?",
    whyNot: {
      Deux: "Jabir dit trois tours en pressant le pas, pas deux.",
      Quatre:
        "Quatre est le nombre de tours faits en marchant, après les trois en pressant le pas.",
      Sept: "Sept est le total du tawaf ; seuls les trois premiers sont en pressant le pas.",
    },
    lesson:
      "Chaque détail des gestes du Prophète ﷺ a été transmis : on apprend le Hajj par sa sunna (Muslim, 1218).",
    status: "brouillon",
  },
  {
    id: 22,
    difficulty: "difficile",
    theme: "Hajj et 'Omra",
    type: "qcm",
    question: "Comment s'appelle le 8 Dhul Hijja, jour où les pèlerins partent vers Mina ?",
    answer: "Yawm at-Tarwiya",
    wrong: ["Yawm an-Nahr", "Yawm 'Arafa", "Ayyam at-Tachriq"],
    explanation: "Jabir rapporte que le jour de Tarwiya, les pèlerins se sont dirigés vers Mina.",
    source: "Muslim, 1218 (hadith de Jabir)",
    reflection: "Comment te préparerais-tu au Hajj, dès maintenant ?",
    whyNot: {
      "Yawm an-Nahr": "Yawm an-Nahr est le 10, jour du sacrifice.",
      "Yawm 'Arafa": "Yawm 'Arafa est le 9, jour où l'on se tient à 'Arafa.",
      "Ayyam at-Tachriq": "Les jours de Tachriq sont les 11, 12 et 13.",
    },
    lesson:
      "Le Hajj commence le jour de Tarwiya par le départ vers Mina et l'entrée en état de sacralisation (Muslim, 1218).",
    status: "brouillon",
  },
  {
    id: 23,
    difficulty: "difficile",
    theme: "Sira du Prophète ﷺ",
    type: "qcm",
    question:
      "Quel cousin de Khadija, connaisseur des Écritures, le Prophète ﷺ est-il allé voir après la première révélation ?",
    answer: "Waraqa ibn Nawfal",
    wrong: ["Abou Talib", "Hamza", "Al-'Abbas"],
    explanation: "Khadija l'a emmené chez son cousin Waraqa ibn Nawfal.",
    source: "Al-Bukhari, 3 (hadith de 'Aïcha)",
    reflection: "À qui demandes-tu conseil quand tu doutes ?",
    whyNot: {
      "Abou Talib": "Abou Talib est l'oncle du Prophète ﷺ, pas le cousin de Khadija.",
      Hamza: "Hamza est un oncle du Prophète ﷺ ; ce n'est pas lui qu'ils sont allés voir.",
      "Al-'Abbas": "Al-'Abbas est un oncle du Prophète ﷺ ; le hadith nomme Waraqa ibn Nawfal.",
    },
    lesson:
      "Face à ce qu'on ne comprend pas, on va voir quelqu'un qui a du savoir (Al-Bukhari, 3).",
    status: "brouillon",
  },
  {
    id: 24,
    difficulty: "difficile",
    theme: "Sira du Prophète ﷺ",
    type: "qcm",
    question:
      "Combien de nuits le Prophète ﷺ et Abou Bakr sont-ils restés dans la grotte de Thawr ?",
    answer: "Trois",
    wrong: ["Une", "Sept", "Dix"],
    explanation:
      "'Aïcha rapporte qu'ils y sont restés trois nuits avant de reprendre la route vers Médine.",
    source: "Al-Bukhari, 3905 (hadith de 'Aïcha)",
    reflection: "Quelle épreuve t'a appris la patience ?",
    whyNot: {
      Une: "Le hadith dit trois nuits, pas une.",
      Sept: "Le hadith dit trois nuits, pas sept.",
      Dix: "Le hadith dit trois nuits, pas dix.",
    },
    lesson: "La patience et la prudence font partie de la confiance en Allah (Al-Bukhari, 3905).",
    status: "brouillon",
  },
  {
    id: 25,
    difficulty: "difficile",
    theme: "Coran",
    type: "qcm",
    question: "Quelle sourate équivaut au tiers du Coran ?",
    answer: "Al-Ikhlas",
    wrong: ["Al-Fatiha", "Ya-Sin", "Al-Moulk"],
    explanation: "Le Prophète ﷺ a dit de cette sourate qu'elle équivaut au tiers du Coran.",
    source: "Al-Bukhari, 5013 (hadith d'Abou Sa'id Al-Khoudri)",
    reflection: "Quelle sourate connais-tu par cœur et aimes-tu réciter ?",
    whyNot: {
      "Al-Fatiha":
        "Al-Fatiha est appelée « les sept versets répétés » (Al-Bukhari, 4474) ; ce n'est pas elle qui équivaut au tiers.",
      "Ya-Sin": "Le hadith d'Al-Bukhari cité parle d'Al-Ikhlas, pas de Ya-Sin.",
      "Al-Moulk": "Al-Moulk est la sourate 67 ; le hadith cité parle d'Al-Ikhlas.",
    },
    lesson:
      "Une courte sourate qui décrit l'unicité d'Allah a une immense valeur (Al-Bukhari, 5013).",
    status: "brouillon",
  },
  {
    id: 26,
    difficulty: "difficile",
    theme: "Prophètes",
    type: "qcm",
    question: "Quel prophète a été envoyé au peuple de 'Ad ?",
    answer: "Houd",
    wrong: ["Salih", "Chou'ayb", "Lout"],
    explanation: "Le Coran dit : « Et aux 'Ad, leur frère Houd. »",
    source: "Coran, Al-A'raf (7), verset 65",
    reflection: "Que retiens-tu de l'histoire de Houd et de son peuple ?",
    whyNot: {
      Salih: "Salih a été envoyé au peuple de Thamoud (Coran 7:73).",
      "Chou'ayb": "Chou'ayb a été envoyé au peuple de Madyan (Coran 7:85).",
      Lout: "Lout a été envoyé à son propre peuple, pas à 'Ad.",
    },
    lesson: "Chaque prophète a d'abord appelé son peuple à adorer Allah seul (Coran 7:65).",
    status: "brouillon",
  },
  {
    id: 27,
    difficulty: "difficile",
    theme: "Prophètes",
    type: "qcm",
    question: "Quel prophète a été envoyé au peuple de Thamoud ?",
    answer: "Salih",
    wrong: ["Houd", "Chou'ayb", "Nouh"],
    explanation: "Le Coran dit : « Et aux Thamoud, leur frère Salih. »",
    source: "Coran, Al-A'raf (7), verset 73",
    reflection: "Que t'apprend l'histoire de Salih sur la reconnaissance envers Allah ?",
    whyNot: {
      Houd: "Houd a été envoyé au peuple de 'Ad (Coran 7:65).",
      "Chou'ayb": "Chou'ayb a été envoyé au peuple de Madyan (Coran 7:85).",
      Nouh: "Nouh a été envoyé à son peuple bien avant Thamoud ; c'est le prophète de l'arche.",
    },
    lesson:
      "Le même message revient avec chaque prophète : « Adorez Allah, vous n'avez pas d'autre divinité que Lui » (Coran 7:73).",
    status: "brouillon",
  },
  {
    id: 28,
    difficulty: "difficile",
    theme: "Prophètes",
    type: "qcm",
    question: "À quel prophète Allah a-t-il parlé directement ?",
    answer: "Moussa",
    wrong: ["Ibrahim", "Nouh", "Younous"],
    explanation: "Le Coran dit qu'Allah a parlé à Moussa de vive voix.",
    source: "Coran, An-Nisa' (4), verset 164",
    reflection: "Si tu pouvais parler à Allah, que Lui dirais-tu ?",
    whyNot: {
      Ibrahim: "Ibrahim est l'ami d'Allah et le bâtisseur de la Ka'ba, mais le verset cite Moussa.",
      Nouh: "Nouh a reçu la révélation, mais le verset ne dit pas qu'Allah lui a parlé de vive voix.",
      Younous: "Younous est le prophète du poisson ; le verset cite Moussa.",
    },
    lesson:
      "Allah honore Ses prophètes de différentes manières ; Moussa est celui à qui Il a parlé de vive voix (Coran 4:164).",
    status: "brouillon",
  },
  {
    id: 29,
    difficulty: "difficile",
    theme: "Adhkar et invocations",
    type: "qcm",
    question: "Quelles deux paroles sont légères sur la langue et lourdes dans la balance ?",
    answer: "« Soubhana Allahi wa bihamdihi, Soubhana Allahi l-'Azim »",
    wrong: [
      "« Allahou akbar, Al-hamdou lillah »",
      "« La ilaha illa Allah, Allahou akbar »",
      "« Astaghfirou Allah, Soubhana Allah »",
    ],
    explanation: "Le Prophète ﷺ a dit que ces deux paroles sont aimées du Tout-Miséricordieux.",
    source: "Al-Bukhari, 6406 (hadith d'Abou Hourayra)",
    reflection: "Quel dhikr récites-tu chaque jour ?",
    whyNot: {
      "« Allahou akbar, Al-hamdou lillah »":
        "Ce sont des formules de dhikr méritoires, mais pas les deux paroles de ce hadith.",
      "« La ilaha illa Allah, Allahou akbar »":
        "Ce sont de grandes paroles, mais le hadith cite « Soubhana Allahi wa bihamdihi, Soubhana Allahi l-'Azim ».",
      "« Astaghfirou Allah, Soubhana Allah »":
        "La demande de pardon est précieuse, mais ce n'est pas la formule du hadith.",
    },
    lesson:
      "Un dhikr court peut peser lourd : il est aimé du Tout-Miséricordieux (Al-Bukhari, 6406).",
    status: "brouillon",
  },
  {
    id: 30,
    difficulty: "difficile",
    theme: "Adhkar et invocations",
    type: "qcm",
    question:
      "Combien de fois par jour dire « Soubhana Allahi wa bihamdihi » pour que ses péchés soient effacés, même nombreux comme l'écume de la mer ?",
    answer: "100 fois",
    wrong: ["10 fois", "33 fois", "1 000 fois"],
    explanation:
      "Le Prophète ﷺ a dit que celui qui la dit cent fois par jour voit ses péchés effacés.",
    source: "Al-Bukhari, 6405 (hadith d'Abou Hourayra)",
    reflection: "Combien de fois aujourd'hui as-tu pensé à glorifier Allah ?",
    whyNot: {
      "10 fois": "Le hadith dit cent fois, pas dix.",
      "33 fois": "33 est le nombre de certains dhikr après la prière, pas celui de ce hadith.",
      "1 000 fois": "Le hadith dit cent fois, pas mille.",
    },
    lesson: "La régularité dans un dhikr simple efface les péchés (Al-Bukhari, 6405).",
    status: "brouillon",
  },
  {
    id: 31,
    difficulty: "facile",
    theme: "Coran",
    type: "qcm",
    question: "Combien de sourates compte le Coran ?",
    answer: "114",
    wrong: ["99", "110", "120"],
    explanation: "Le Coran compte 114 sourates, d'Al-Fatiha à An-Nas.",
    source: "Mushaf de Médine (Complexe du Roi Fahd)",
    reflection: "Quelle sourate aimerais-tu apprendre cette année ?",
    whyNot: {
      "99": "99 est le nombre de noms d'Allah cités dans un hadith (Al-Bukhari, 2736), pas le nombre de sourates.",
      "110": "Le Mushaf compte 114 sourates, pas 110.",
      "120": "Le Mushaf compte 114 sourates, pas 120.",
    },
    lesson: "Le Coran a été préservé, sourate par sourate, dans l'ordre du Mushaf.",
    status: "brouillon",
  },
  {
    id: 32,
    difficulty: "facile",
    theme: "Coran",
    type: "qcm",
    question: "Quelle est la dernière sourate dans l'ordre du Mushaf ?",
    answer: "An-Nas",
    wrong: ["Al-Falaq", "Al-Ikhlas", "Al-Kawthar"],
    explanation:
      "An-Nas est la 114e sourate dans l'ordre du Mushaf (ce n'est pas la dernière révélée).",
    source: "Mushaf de Médine, sourate 114",
    reflection: "Récites-tu les sourates protectrices le matin et le soir ?",
    whyNot: {
      "Al-Falaq": "Al-Falaq est l'avant-dernière sourate (113).",
      "Al-Ikhlas": "Al-Ikhlas est la sourate 112.",
      "Al-Kawthar": "Al-Kawthar est la sourate 108.",
    },
    lesson:
      "Les dernières sourates du Mushaf sont courtes et faciles à apprendre : on peut commencer par elles.",
    status: "brouillon",
  },
  {
    id: 33,
    difficulty: "moyen",
    theme: "Coran",
    type: "qcm",
    question: "Dans quelle sourate se trouve Ayat al-Kursi ?",
    answer: "Al-Baqara",
    wrong: ["Al-'Imran", "An-Nisa'", "Al-Kahf"],
    explanation: "Ayat al-Kursi est le verset 255 de la sourate Al-Baqara.",
    source: "Coran, Al-Baqara (2), verset 255",
    reflection: "Connais-tu Ayat al-Kursi par cœur ?",
    whyNot: {
      "Al-'Imran": "Al-'Imran est la sourate 3 ; Ayat al-Kursi est le verset 255 d'Al-Baqara.",
      "An-Nisa'": "An-Nisa' est la sourate 4.",
      "Al-Kahf": "Al-Kahf est la sourate 18.",
    },
    lesson:
      "Ayat al-Kursi décrit Allah, le Vivant, Celui qui subsiste par Lui-même : la connaître, c'est mieux connaître Allah (Coran 2:255).",
    status: "brouillon",
  },
  {
    id: 34,
    difficulty: "moyen",
    theme: "Coran",
    type: "qcm",
    question: "Pendant quelle nuit le Coran a-t-il été descendu ?",
    answer: "La nuit d'Al-Qadr",
    wrong: ["La nuit de l'Aïd", "La nuit de la mi-Cha'ban", "La première nuit de Muharram"],
    explanation: "Le Coran dit qu'Allah l'a fait descendre pendant la nuit d'Al-Qadr.",
    source: "Coran, Al-Qadr (97), verset 1",
    reflection: "Comment aimerais-tu vivre les dix dernières nuits du prochain Ramadan ?",
    whyNot: {
      "La nuit de l'Aïd": "Aucun texte ne dit que le Coran a été descendu la nuit de l'Aïd.",
      "La nuit de la mi-Cha'ban":
        "Le verset nomme la nuit d'Al-Qadr, pas la nuit de la mi-Cha'ban.",
      "La première nuit de Muharram":
        "Le verset nomme la nuit d'Al-Qadr, pas une nuit de Muharram.",
    },
    lesson: "La nuit d'Al-Qadr tire sa valeur de la descente du Coran (Coran 97:1).",
    status: "brouillon",
  },
  {
    id: 35,
    difficulty: "difficile",
    theme: "Coran",
    type: "qcm",
    question: "La nuit d'Al-Qadr est meilleure que combien de mois ?",
    answer: "Mille",
    wrong: ["Cent", "Soixante-dix", "Douze"],
    explanation: "Le Coran dit que la nuit d'Al-Qadr est meilleure que mille mois.",
    source: "Coran, Al-Qadr (97), verset 3",
    reflection: "Que ferais-tu si tu savais que cette nuit est la nuit d'Al-Qadr ?",
    whyNot: {
      Cent: "Le verset dit mille mois, pas cent.",
      "Soixante-dix": "Le verset dit mille mois, pas soixante-dix.",
      Douze: "Douze est le nombre de mois d'une année ; le verset dit mille mois.",
    },
    lesson:
      "Une seule nuit d'adoration peut valoir plus qu'une vie entière : chercher cette nuit (Coran 97:3).",
    status: "brouillon",
  },
  {
    id: 36,
    difficulty: "moyen",
    theme: "Coran",
    type: "qcm",
    question: "Combien de versets compte la sourate Al-Fatiha ?",
    answer: "Sept",
    wrong: ["Cinq", "Six", "Dix"],
    explanation: "Le Prophète ﷺ a expliqué qu'Al-Fatiha est « les sept versets répétés ».",
    source: "Coran, Al-Hijr (15), verset 87 ; Al-Bukhari, 4474",
    reflection: "Prends-tu le temps de méditer Al-Fatiha dans ta prière ?",
    whyNot: {
      Cinq: "Le Prophète ﷺ l'appelle « les sept versets répétés », donc pas cinq.",
      Six: "Le hadith parle de sept versets, pas six.",
      Dix: "Le hadith parle de sept versets, pas dix.",
    },
    lesson:
      "Al-Fatiha est répétée dans chaque prière : la méditer change la prière (Al-Bukhari, 4474).",
    status: "brouillon",
  },
  {
    id: 37,
    difficulty: "facile",
    theme: "Coran",
    type: "qcm",
    question: "Quel ange a apporté la révélation au Prophète ﷺ ?",
    answer: "Jibril",
    wrong: ["Mika'il", "Israfil", "Malik"],
    explanation:
      "Le Coran dit que c'est Jibril qui a fait descendre la révélation sur le cœur du Prophète ﷺ, avec la permission d'Allah.",
    source: "Coran, Al-Baqara (2), verset 97",
    reflection: "Que ressens-tu en écoutant la récitation du Coran ?",
    whyNot: {
      "Mika'il":
        "Mika'il est un ange cité avec Jibril dans le Coran (2:98), mais ce n'est pas lui qui apportait la révélation.",
      Israfil: "Israfil n'est pas nommé dans le Coran ; le verset cite Jibril pour la révélation.",
      Malik: "Malik est l'ange gardien de l'Enfer cité dans le Coran (43:77).",
    },
    lesson: "La révélation vient d'Allah, apportée par Jibril avec Sa permission (Coran 2:97).",
    status: "brouillon",
  },
  {
    id: 38,
    difficulty: "difficile",
    theme: "Coran",
    type: "vrai-faux",
    question:
      "Vrai ou faux : la sourate Al-Moulk commence par « Tabaraka alladhi biyadihi al-moulk ».",
    answer: "Vrai",
    wrong: ["Faux"],
    explanation:
      "Le premier verset d'Al-Moulk commence par ces mots : « Béni soit Celui dans la main de qui est la royauté ».",
    source: "Coran, Al-Moulk (67), verset 1",
    reflection: "Lis-tu une sourate avant de dormir ?",
    whyNot: {
      Faux: "C'est vrai : le premier verset d'Al-Moulk commence par ces mots (Coran 67:1).",
    },
    lesson:
      "Toute la royauté est dans la main d'Allah : rien n'échappe à Son pouvoir (Coran 67:1).",
    status: "brouillon",
  },
  {
    id: 39,
    difficulty: "facile",
    theme: "Prophètes",
    type: "qcm",
    question: "Quel prophète a construit l'arche ?",
    answer: "Nouh",
    wrong: ["Ibrahim", "Moussa", "Younous"],
    explanation: "Allah a ordonné à Nouh de construire l'arche sous Ses yeux.",
    source: "Coran, Houd (11), verset 37",
    reflection: "Quel projet construis-tu avec patience, même quand on se moque de toi ?",
    whyNot: {
      Ibrahim: "Ibrahim a élevé la Ka'ba avec Isma'il (Coran 2:127), il n'a pas construit l'arche.",
      Moussa: "Moussa a traversé la mer avec son peuple ; il n'a pas construit d'arche.",
      Younous: "Younous a été avalé par un poisson (Coran 37:142).",
    },
    lesson:
      "Nouh a construit l'arche sur l'ordre d'Allah : obéir même quand on ne voit pas encore le résultat (Coran 11:37).",
    status: "brouillon",
  },
  {
    id: 40,
    difficulty: "facile",
    theme: "Prophètes",
    type: "qcm",
    question: "Pour quel prophète le feu est-il devenu une fraîcheur ?",
    answer: "Ibrahim",
    wrong: ["Moussa", "Nouh", "Isma'il"],
    explanation: "Allah a dit au feu d'être une fraîcheur salutaire pour Ibrahim.",
    source: "Coran, Al-Anbiya' (21), verset 69",
    reflection: "Quand as-tu senti qu'Allah t'avait sorti(e) d'une situation difficile ?",
    whyNot: {
      Moussa: "Moussa a été sauvé par la mer ouverte, pas par le feu (Coran 26:63).",
      Nouh: "Nouh a été sauvé par l'arche, pas du feu.",
      "Isma'il": "Isma'il est le fils d'Ibrahim ; le verset parle d'Ibrahim.",
    },
    lesson: "Allah protège Ses serviteurs même quand tout semble perdu (Coran 21:69).",
    status: "brouillon",
  },
  {
    id: 41,
    difficulty: "facile",
    theme: "Prophètes",
    type: "qcm",
    question: "Quel prophète a été jeté au fond d'un puits par ses frères ?",
    answer: "Youssouf",
    wrong: ["Younous", "Ya'qoub", "Haroun"],
    explanation: "Ses frères se sont mis d'accord pour le jeter au fond du puits.",
    source: "Coran, Youssouf (12), verset 15",
    reflection: "Arrives-tu à pardonner à un proche qui t'a fait du mal ?",
    whyNot: {
      Younous: "Younous a été avalé par un poisson, pas jeté dans un puits.",
      "Ya'qoub": "Ya'qoub est le père de Youssouf.",
      Haroun: "Haroun est le frère de Moussa.",
    },
    lesson:
      "La jalousie peut pousser au pire : Youssouf a été trahi par ses frères, puis Allah l'a élevé (Coran 12:15).",
    status: "brouillon",
  },
  {
    id: 42,
    difficulty: "moyen",
    theme: "Prophètes",
    type: "qcm",
    question: "Quel prophète a souri en entendant parler une fourmi ?",
    answer: "Soulayman",
    wrong: ["Dawoud", "Moussa", "Ibrahim"],
    explanation:
      "Une fourmi a averti les autres de rentrer pour ne pas être écrasées par Soulayman et ses armées ; il a souri, amusé par ses paroles.",
    source: "Coran, An-Naml (27), versets 18 et 19",
    reflection: "Prends-tu le temps d'observer la création d'Allah autour de toi ?",
    whyNot: {
      Dawoud: "Dawoud est le père de Soulayman ; le verset parle de Soulayman et de ses armées.",
      Moussa: "Moussa n'est pas cité dans l'histoire de la fourmi.",
      Ibrahim: "Ibrahim n'est pas cité dans l'histoire de la fourmi.",
    },
    lesson:
      "Soulayman a remercié Allah pour Ses bienfaits : la puissance n'empêche pas l'humilité (Coran 27:19).",
    status: "brouillon",
  },
  {
    id: 43,
    difficulty: "moyen",
    theme: "Prophètes",
    type: "qcm",
    question: "Quel prophète a frappé la mer avec son bâton pour qu'elle s'ouvre ?",
    answer: "Moussa",
    wrong: ["Haroun", "Nouh", "Youssouf"],
    explanation: "Allah a révélé à Moussa de frapper la mer de son bâton, et elle s'est fendue.",
    source: "Coran, Ach-Chou'ara' (26), verset 63",
    reflection: "Face à quel obstacle as-tu besoin de faire confiance à Allah ?",
    whyNot: {
      Haroun: "Haroun accompagnait son frère Moussa, mais c'est Moussa qui a frappé la mer.",
      Nouh: "Nouh a été sauvé par l'arche.",
      Youssouf: "Youssouf est le prophète du puits et de l'Égypte.",
    },
    lesson: "Quand la situation semble sans issue, Allah ouvre un chemin (Coran 26:63).",
    status: "brouillon",
  },
  {
    id: 44,
    difficulty: "moyen",
    theme: "Prophètes",
    type: "qui-suis-je",
    question:
      "Ma mère a demandé comment elle aurait un enfant alors qu'aucun homme ne l'avait touchée. Qui suis-je ?",
    answer: "'Issa",
    wrong: ["Yahya", "Isma'il", "Ishaq"],
    explanation: "Maryam a posé cette question à l'annonce de la naissance de 'Issa.",
    source: "Coran, Al-'Imran (3), verset 47",
    reflection: "Que t'inspire la confiance de Maryam en Allah ?",
    whyNot: {
      Yahya: "Yahya est le fils de Zakariya (Coran 19:7), il a un père.",
      "Isma'il": "Isma'il est le fils d'Ibrahim et de Hajar.",
      Ishaq: "Ishaq est le fils d'Ibrahim.",
    },
    lesson: "Allah crée ce qu'Il veut : Il dit « Sois », et c'est (Coran 3:47).",
    status: "brouillon",
  },
  {
    id: 45,
    difficulty: "moyen",
    theme: "Prophètes",
    type: "qcm",
    question: "Dans son rêve, combien d'étoiles Youssouf a-t-il vues se prosterner devant lui ?",
    answer: "Onze",
    wrong: ["Sept", "Douze", "Dix"],
    explanation: "Youssouf a vu onze étoiles, le soleil et la lune se prosterner devant lui.",
    source: "Coran, Youssouf (12), verset 4",
    reflection: "As-tu déjà fait un rêve qui t'a marqué(e) ?",
    whyNot: {
      Sept: "Le verset dit onze étoiles, pas sept.",
      Douze: "Le verset dit onze étoiles, plus le soleil et la lune.",
      Dix: "Le verset dit onze étoiles, pas dix.",
    },
    lesson:
      "Ya'qoub a conseillé à Youssouf de garder son rêve pour lui : on ne raconte pas tout (Coran 12:4-5).",
    status: "brouillon",
  },
  {
    id: 46,
    difficulty: "difficile",
    theme: "Prophètes",
    type: "qui-suis-je",
    question: "J'ai invoqué mon Seigneur en disant « Le mal m'a touché ». Qui suis-je ?",
    answer: "Ayyoub",
    wrong: ["Younous", "Ya'qoub", "Zakariya"],
    explanation:
      "Ayyoub a invoqué Allah dans son épreuve, en L'appelant le plus Miséricordieux des miséricordieux.",
    source: "Coran, Al-Anbiya' (21), verset 83",
    reflection: "Comment restes-tu patient(e) quand tu es malade ou fatigué(e) ?",
    whyNot: {
      Younous:
        "Younous a invoqué Allah dans le ventre du poisson ; la parole « Le mal m'a touché » est celle d'Ayyoub.",
      "Ya'qoub": "Ya'qoub a patienté après la perte de Youssouf ; le verset cite Ayyoub.",
      Zakariya: "Zakariya a demandé un enfant ; le verset cite Ayyoub.",
    },
    lesson:
      "Dans l'épreuve, on se plaint à Allah seul, en L'appelant par Sa miséricorde (Coran 21:83).",
    status: "brouillon",
  },
  {
    id: 47,
    difficulty: "difficile",
    theme: "Prophètes",
    type: "qcm",
    question: "Quel prophète a été envoyé au peuple de Madyan ?",
    answer: "Chou'ayb",
    wrong: ["Houd", "Salih", "Lout"],
    explanation: "Le Coran dit : « Et aux Madyan, leur frère Chou'ayb ».",
    source: "Coran, Al-A'raf (7), verset 85",
    reflection: "Es-tu toujours honnête dans tes achats et tes ventes ?",
    whyNot: {
      Houd: "Houd a été envoyé à 'Ad (Coran 7:65).",
      Salih: "Salih a été envoyé à Thamoud (Coran 7:73).",
      Lout: "Lout a été envoyé à son peuple, pas à Madyan.",
    },
    lesson:
      "Chou'ayb a appelé son peuple à donner la juste mesure et le juste poids : l'honnêteté fait partie de la foi (Coran 7:85).",
    status: "brouillon",
  },
  {
    id: 48,
    difficulty: "difficile",
    theme: "Prophètes",
    type: "qcm",
    question: "À quel prophète Allah a-t-il annoncé la naissance d'un fils nommé Yahya ?",
    answer: "Zakariya",
    wrong: ["Ibrahim", "'Imran", "Ya'qoub"],
    explanation: "Allah a annoncé à Zakariya la bonne nouvelle d'un fils nommé Yahya.",
    source: "Coran, Maryam (19), verset 7",
    reflection: "Quelle invocation fais-tu depuis longtemps sans perdre espoir ?",
    whyNot: {
      Ibrahim: "Ibrahim a reçu l'annonce d'Ishaq, pas de Yahya.",
      "'Imran": "'Imran est le père de Maryam (Coran 66:12).",
      "Ya'qoub": "Ya'qoub est le père de Youssouf.",
    },
    lesson:
      "Zakariya a invoqué Allah malgré son âge : ne jamais désespérer de la réponse d'Allah (Coran 19:7).",
    status: "brouillon",
  },
  {
    id: 49,
    difficulty: "moyen",
    theme: "Prophètes",
    type: "vrai-faux",
    question: "Vrai ou faux : selon le Coran, Allah a élevé 'Issa vers Lui.",
    answer: "Vrai",
    wrong: ["Faux"],
    explanation: "Le Coran dit qu'Allah l'a élevé vers Lui.",
    source: "Coran, An-Nisa' (4), verset 158",
    reflection: "Que sais-tu de la place de 'Issa en islam ?",
    whyNot: { Faux: "C'est vrai : le verset dit qu'Allah l'a élevé vers Lui (Coran 4:158)." },
    lesson: "Allah a élevé 'Issa vers Lui ; Il est Puissant et Sage (Coran 4:158).",
    status: "brouillon",
  },
  {
    id: 50,
    difficulty: "difficile",
    theme: "Prophètes",
    type: "qcm",
    question:
      "Quel prophète, qui jugeait avec son père Dawoud, a reçu d'Allah la compréhension du bon jugement ?",
    answer: "Soulayman",
    wrong: ["Haroun", "Youssouf", "Isma'il"],
    explanation: "Allah a fait comprendre le jugement à Soulayman.",
    source: "Coran, Al-Anbiya' (21), versets 78 et 79",
    reflection: "Demandes-tu à Allah de t'aider avant de prendre une décision ?",
    whyNot: {
      Haroun: "Haroun est le frère de Moussa, pas le fils de Dawoud.",
      Youssouf: "Youssouf a interprété des rêves en Égypte ; le verset parle de Soulayman.",
      "Isma'il": "Isma'il est le fils d'Ibrahim.",
    },
    lesson:
      "Allah a donné à Dawoud et à Soulayman la sagesse et le savoir : chacun a ses dons (Coran 21:79).",
    status: "brouillon",
  },
  {
    id: 51,
    difficulty: "facile",
    theme: "Sira du Prophète ﷺ",
    type: "qcm",
    question: "Quel était le nom du père du Prophète ﷺ ?",
    answer: "'Abdallah",
    wrong: ["'Abd al-Mouttalib", "Abou Talib", "Hamza"],
    explanation:
      "Dans le traité de Houdaybiya, le Prophète ﷺ accepte qu'on écrive « Muhammad fils de 'Abdallah ».",
    source: "Al-Bukhari, 2731 (traité de Houdaybiya)",
    reflection: "Que sais-tu de l'enfance du Prophète ﷺ ?",
    whyNot: {
      "'Abd al-Mouttalib": "'Abd al-Mouttalib est le grand-père du Prophète ﷺ.",
      "Abou Talib": "Abou Talib est son oncle, qui l'a élevé et protégé.",
      Hamza: "Hamza est son oncle, mort martyr à Uhud.",
    },
    lesson:
      "Au traité de Houdaybiya, le Prophète ﷺ a accepté d'effacer « Messager d'Allah » pour la paix, sans renier qu'il l'est (Al-Bukhari, 2731).",
    status: "brouillon",
  },
  {
    id: 52,
    difficulty: "moyen",
    theme: "Sira du Prophète ﷺ",
    type: "qcm",
    question:
      "Quelle bataille est citée dans le Coran comme une victoire donnée par Allah alors que les musulmans étaient en position de faiblesse ?",
    answer: "Badr",
    wrong: ["Uhud", "Al-Khandaq", "Tabouk"],
    explanation:
      "Le Coran rappelle qu'Allah a donné la victoire aux musulmans à Badr alors qu'ils étaient faibles.",
    source: "Coran, Al-'Imran (3), verset 123",
    reflection: "Quand t'es-tu senti(e) faible et as-tu été aidé(e) ?",
    whyNot: {
      Uhud: "À Uhud, les musulmans ont subi des pertes ; c'est Badr que le verset cite.",
      "Al-Khandaq":
        "Al-Khandaq (la Tranchée) est une bataille défensive autour de Médine, plus tardive.",
      Tabouk: "Tabouk est une expédition des dernières années, sans grande bataille.",
    },
    lesson: "La victoire vient d'Allah, même quand on est en position de faiblesse (Coran 3:123).",
    status: "brouillon",
  },
  {
    id: 53,
    difficulty: "difficile",
    theme: "Sira du Prophète ﷺ",
    type: "qcm",
    question:
      "Lors de quelle bataille, citée dans la sourate At-Tawba, les musulmans étaient-ils fiers de leur grand nombre ?",
    answer: "Hounayn",
    wrong: ["Badr", "Uhud", "Khaybar"],
    explanation: "Le Coran dit que leur grand nombre, le jour de Hounayn, ne leur a servi à rien.",
    source: "Coran, At-Tawba (9), verset 25",
    reflection: "Comptes-tu parfois plus sur tes moyens que sur Allah ?",
    whyNot: {
      Badr: "À Badr, les musulmans étaient peu nombreux, pas fiers de leur nombre.",
      Uhud: "Uhud n'est pas citée par son nom dans ce verset.",
      Khaybar: "Khaybar n'est pas citée dans ce verset.",
    },
    lesson: "Le nombre ne garantit rien : compter sur Allah avant ses moyens (Coran 9:25).",
    status: "brouillon",
  },
  {
    id: 54,
    difficulty: "facile",
    theme: "Sira du Prophète ﷺ",
    type: "qcm",
    question:
      "Comment s'appelle le voyage nocturne du Prophète ﷺ de la Mosquée sacrée à la mosquée Al-Aqsa ?",
    answer: "Al-Isra'",
    wrong: ["Al-Hijra", "Al-Fath", "Al-Hajj"],
    explanation: "Le Coran décrit ce voyage de nuit de la Mosquée Al-Haram à la Mosquée Al-Aqsa.",
    source: "Coran, Al-Isra' (17), verset 1",
    reflection: "Que représente Al-Aqsa pour toi ?",
    whyNot: {
      "Al-Hijra": "Al-Hijra est l'émigration de La Mecque à Médine.",
      "Al-Fath": "Al-Fath est la conquête (ouverture) de La Mecque.",
      "Al-Hajj": "Le Hajj est le pèlerinage, pas le voyage nocturne.",
    },
    lesson:
      "Le voyage nocturne relie la Mosquée sacrée et Al-Aqsa : deux lieux bénis liés pour toujours (Coran 17:1).",
    status: "brouillon",
  },
  {
    id: 55,
    difficulty: "moyen",
    theme: "Sira du Prophète ﷺ",
    type: "qcm",
    question: "Quel oncle du Prophète ﷺ a refusé de dire « La ilaha illa Allah » avant de mourir ?",
    answer: "Abou Talib",
    wrong: ["Hamza", "Al-'Abbas", "Abou Lahab"],
    explanation:
      "À la mort d'Abou Talib, le Prophète ﷺ l'a invité à attester qu'il n'y a de dieu qu'Allah, et il a refusé.",
    source: "Muslim, 24",
    reflection: "Pour qui fais-tu des invocations de guidée ?",
    whyNot: {
      Hamza: "Hamza est devenu musulman et est mort martyr à Uhud.",
      "Al-'Abbas": "Al-'Abbas est devenu musulman.",
      "Abou Lahab":
        "Abou Lahab était ennemi de l'islam (sourate 111), il ne protégeait pas le Prophète ﷺ.",
    },
    lesson:
      "La guidée appartient à Allah : même l'amour du Prophète ﷺ pour son oncle ne l'a pas imposée (Muslim, 24).",
    status: "brouillon",
  },
  {
    id: 56,
    difficulty: "difficile",
    theme: "Sira du Prophète ﷺ",
    type: "qcm",
    question:
      "Une prière dans la mosquée du Prophète ﷺ vaut mieux que combien de prières ailleurs (sauf la Mosquée sacrée) ?",
    answer: "Mille",
    wrong: ["Cent", "Dix", "Cinq cents"],
    explanation:
      "Le Prophète ﷺ a dit qu'une prière dans sa mosquée vaut mieux que mille prières ailleurs, sauf à la Mosquée sacrée.",
    source: "Al-Bukhari, 1190 (hadith d'Abou Hourayra)",
    reflection: "Aimerais-tu visiter Médine ? Qu'y ferais-tu en premier ?",
    whyNot: {
      Cent: "Le hadith dit mille prières, pas cent.",
      Dix: "Le hadith dit mille prières, pas dix.",
      "Cinq cents": "Le hadith dit mille prières, pas cinq cents.",
    },
    lesson:
      "Certains lieux multiplient la récompense : profiter des lieux bénis (Al-Bukhari, 1190).",
    status: "brouillon",
  },
  {
    id: 57,
    difficulty: "moyen",
    theme: "Sira du Prophète ﷺ",
    type: "qcm",
    question:
      "Laquelle de ces mosquées fait partie des trois vers lesquelles on peut entreprendre un voyage ?",
    answer: "Al-Aqsa",
    wrong: ["La mosquée de Qouba'", "La mosquée Al-Qiblatayn", "La mosquée de Namira"],
    explanation: "Les trois mosquées sont la Mosquée sacrée, la mosquée du Prophète ﷺ et Al-Aqsa.",
    source: "Al-Bukhari, 1189 (hadith d'Abou Hourayra)",
    reflection: "Laquelle de ces trois mosquées rêves-tu de visiter ?",
    whyNot: {
      "La mosquée de Qouba'":
        "Qouba' est une mosquée de Médine, mais le hadith ne la compte pas parmi les trois.",
      "La mosquée Al-Qiblatayn":
        "C'est une mosquée de Médine, mais elle n'est pas citée dans le hadith des trois mosquées.",
      "La mosquée de Namira":
        "C'est la mosquée de 'Arafa, mais elle n'est pas citée parmi les trois.",
    },
    lesson:
      "On n'entreprend de voyage pour une mosquée que vers la Mosquée sacrée, la mosquée du Prophète ﷺ et Al-Aqsa (Al-Bukhari, 1189).",
    status: "brouillon",
  },
  {
    id: 58,
    difficulty: "moyen",
    theme: "Piliers de l'islam",
    type: "qcm",
    question:
      "Quelles personnes sont citées en premier parmi les bénéficiaires de la zakat dans le Coran ?",
    answer: "Les pauvres",
    wrong: ["Les voisins", "Les savants", "Les commerçants"],
    explanation: "Le verset commence la liste des bénéficiaires par les pauvres et les indigents.",
    source: "Coran, At-Tawba (9), verset 60",
    reflection: "Quelle aumône pourrais-tu faire cette semaine ?",
    whyNot: {
      "Les voisins":
        "Les voisins ont des droits, mais le verset ne les cite pas parmi les bénéficiaires de la zakat.",
      "Les savants": "Les savants ne sont pas cités dans la liste du verset.",
      "Les commerçants": "Les commerçants ne sont pas cités dans la liste du verset.",
    },
    lesson:
      "La zakat a des bénéficiaires fixés par Allah : on la donne à qui elle revient (Coran 9:60).",
    status: "brouillon",
  },
  {
    id: 59,
    difficulty: "facile",
    theme: "Piliers de l'islam",
    type: "vrai-faux",
    question: "Vrai ou faux : le Hajj est obligatoire pour celui qui en a les moyens.",
    answer: "Vrai",
    wrong: ["Faux"],
    explanation:
      "Le Coran dit que le pèlerinage de la Maison est un devoir pour ceux qui en ont les moyens.",
    source: "Coran, Al-'Imran (3), verset 97",
    reflection: "As-tu l'intention de faire le Hajj ? Comment t'y prépares-tu ?",
    whyNot: {
      Faux: "C'est vrai : le verset en fait un devoir pour ceux qui en ont les moyens (Coran 3:97).",
    },
    lesson:
      "Allah ne demande le Hajj qu'à celui qui en a les moyens : la religion tient compte des capacités (Coran 3:97).",
    status: "brouillon",
  },
  {
    id: 60,
    difficulty: "facile",
    theme: "Hadiths et comportement",
    type: "complete",
    question: "Complète le hadith : « La purification (at-tuhour) est la moitié de… »",
    answer: "la foi",
    wrong: ["la prière", "la richesse", "la santé"],
    explanation: "Le Prophète ﷺ a dit que la purification est la moitié de la foi.",
    source: "Muslim, 223 (hadith d'Abou Malik Al-Ach'ari)",
    reflection: "Comment prends-tu soin de ta propreté et de ton lieu de prière ?",
    whyNot: {
      "la prière": "La prière est le deuxième pilier, mais le hadith dit « la moitié de la foi ».",
      "la richesse": "Le hadith ne parle pas de richesse.",
      "la santé": "Le hadith ne parle pas de santé, mais de foi.",
    },
    lesson: "La purification n'est pas un détail : elle fait partie de la foi (Muslim, 223).",
    status: "brouillon",
  },
  {
    id: 61,
    difficulty: "moyen",
    theme: "Piliers de l'islam",
    type: "qcm",
    question: "La prière en groupe est supérieure à la prière seul de combien de degrés ?",
    answer: "27",
    wrong: ["10", "7", "70"],
    explanation:
      "Le Prophète ﷺ a dit que la prière en groupe dépasse de 27 degrés la prière faite seul.",
    source: "Al-Bukhari, 645 (hadith d'Ibn 'Omar)",
    reflection: "Pries-tu parfois en famille à la maison ?",
    whyNot: {
      "10": "Le hadith dit 27 degrés, pas 10.",
      "7": "Le hadith dit 27 degrés, pas 7.",
      "70": "Le hadith dit 27 degrés, pas 70.",
    },
    lesson:
      "Prier en groupe multiplie la récompense : rejoindre la prière en commun quand on le peut (Al-Bukhari, 645).",
    status: "brouillon",
  },
  {
    id: 62,
    difficulty: "moyen",
    theme: "Adhkar et invocations",
    type: "qcm",
    question: "Selon le hadith, à quel moment de la nuit Allah descend-Il au ciel le plus proche ?",
    answer: "Au dernier tiers de la nuit",
    wrong: ["Au premier tiers de la nuit", "À minuit précise", "Juste après le Maghrib"],
    explanation:
      "Le Prophète ﷺ a dit que notre Seigneur descend chaque nuit au ciel le plus proche, quand il reste le dernier tiers de la nuit.",
    source: "Al-Bukhari, 1145 (hadith d'Abou Hourayra)",
    reflection: "Que demanderais-tu à Allah si tu te levais la nuit ?",
    whyNot: {
      "Au premier tiers de la nuit": "Le hadith précise le dernier tiers, pas le premier.",
      "À minuit précise": "Le hadith ne parle pas de minuit, mais du dernier tiers.",
      "Juste après le Maghrib":
        "Le Maghrib est au début de la nuit ; le hadith parle du dernier tiers.",
    },
    lesson:
      "Le dernier tiers de la nuit est un moment privilégié pour invoquer et demander pardon (Al-Bukhari, 1145).",
    status: "brouillon",
  },
  {
    id: 63,
    difficulty: "moyen",
    theme: "Adhkar et invocations",
    type: "qcm",
    question:
      "En se couchant, combien de fois le Prophète ﷺ a-t-il conseillé à 'Ali et Fatima de dire « Allahou akbar » ?",
    answer: "34",
    wrong: ["33", "10", "100"],
    explanation:
      "Il leur a conseillé de dire Allahou akbar 34 fois, Soubhana Allah 33 fois et Al-hamdou lillah 33 fois, ce qui vaut mieux pour eux qu'un serviteur.",
    source: "Al-Bukhari, 3705",
    reflection: "Quel dhikr fais-tu avant de dormir ?",
    whyNot: {
      "33": "33 est le nombre de Soubhana Allah et d'Al-hamdou lillah ; Allahou akbar se dit 34 fois.",
      "10": "Le hadith dit 34 fois, pas 10.",
      "100": "100 est le total des trois formules (34 + 33 + 33).",
    },
    lesson: "Ce dhikr vaut mieux qu'un serviteur : la force vient d'Allah (Al-Bukhari, 3705).",
    status: "brouillon",
  },
  {
    id: 64,
    difficulty: "facile",
    theme: "Adhkar et invocations",
    type: "qcm",
    question: "Que dit-on avant de manger ?",
    answer: "Bismillah",
    wrong: ["Al-hamdou lillah", "Allahou akbar", "Astaghfirou Allah"],
    explanation:
      "Le Prophète ﷺ a dit à un enfant : « Mentionne le nom d'Allah, mange de ta main droite et mange de ce qui est devant toi ».",
    source: "Al-Bukhari, 5376 (hadith de 'Omar ibn Abi Salama)",
    reflection: "Qui, à table chez toi, rappelle de dire Bismillah ?",
    whyNot: {
      "Al-hamdou lillah": "On loue Allah après avoir mangé ; avant, on mentionne Son nom.",
      "Allahou akbar": "Le takbir n'est pas la formule du repas.",
      "Astaghfirou Allah": "C'est une demande de pardon, pas la formule avant de manger.",
    },
    lesson:
      "Le Prophète ﷺ a enseigné à un enfant trois règles : le nom d'Allah, la main droite, ce qui est devant soi (Al-Bukhari, 5376).",
    status: "brouillon",
  },
  {
    id: 65,
    difficulty: "facile",
    theme: "Adhkar et invocations",
    type: "qcm",
    question: "Que dit-on quand on éternue ?",
    answer: "Al-hamdou lillah",
    wrong: ["Bismillah", "Soubhana Allah", "Allahou akbar"],
    explanation: "Le Prophète ﷺ a dit que celui qui éternue doit dire « Al-hamdou lillah ».",
    source: "Al-Bukhari, 6224 (hadith d'Abou Hourayra)",
    reflection: "Connais-tu la réponse à faire à celui qui éternue ?",
    whyNot: {
      Bismillah: "On dit Bismillah avant de commencer une chose, pas après avoir éternué.",
      "Soubhana Allah": "Le hadith demande de louer Allah : « Al-hamdou lillah ».",
      "Allahou akbar": "Le hadith demande « Al-hamdou lillah », pas le takbir.",
    },
    lesson: "Même un éternuement est une occasion de louer Allah (Al-Bukhari, 6224).",
    status: "brouillon",
  },
  {
    id: 66,
    difficulty: "facile",
    theme: "Hadiths et comportement",
    type: "complete",
    question:
      "Complète le hadith : « Que celui qui croit en Allah et au Jour dernier dise du bien ou qu'il… »",
    answer: "se taise",
    wrong: ["s'en aille", "sourie", "prie"],
    explanation: "Le Prophète ﷺ a appris à ne dire que du bien, sinon à se taire.",
    source: "Al-Bukhari, 6018 (hadith d'Abou Hourayra)",
    reflection: "Dans quelle situation as-tu du mal à te taire ?",
    whyNot: {
      "s'en aille": "Le hadith ne dit pas de partir, mais de se taire.",
      sourie: "Le sourire est une bonne chose, mais le hadith dit « qu'il se taise ».",
      prie: "Le hadith dit « qu'il se taise ».",
    },
    lesson: "Avant de parler, se demander si c'est du bien ; sinon, se taire (Al-Bukhari, 6018).",
    status: "brouillon",
  },
  {
    id: 67,
    difficulty: "moyen",
    theme: "Hadiths et comportement",
    type: "complete",
    question:
      "Complète le hadith : « Aucun de vous n'aura la foi tant qu'il n'aimera pas pour son frère ce qu'il aime pour… »",
    answer: "lui-même",
    wrong: ["ses parents", "ses enfants", "ses voisins"],
    explanation:
      "Le hadith lie la foi au fait de souhaiter aux autres le bien que l'on souhaite pour soi.",
    source: "Al-Bukhari, 13 (hadith d'Anas)",
    reflection: "Quel bien aimerais-tu souhaiter à quelqu'un aujourd'hui ?",
    whyNot: {
      "ses parents": "Le hadith dit « pour lui-même », pas pour ses parents.",
      "ses enfants": "Le hadith dit « pour lui-même », pas pour ses enfants.",
      "ses voisins": "Le hadith dit « pour lui-même », pas pour ses voisins.",
    },
    lesson: "Souhaiter aux autres le bien qu'on veut pour soi est lié à la foi (Al-Bukhari, 13).",
    status: "brouillon",
  },
  {
    id: 68,
    difficulty: "facile",
    theme: "Hadiths et comportement",
    type: "complete",
    question: "Complète le hadith : « Les actions ne valent que par les… »",
    answer: "intentions",
    wrong: ["efforts", "résultats", "paroles"],
    explanation:
      "C'est le premier hadith du Sahih d'Al-Bukhari : chacun est récompensé selon son intention.",
    source: "Al-Bukhari, 1 ; Muslim, 1907",
    reflection: "Pour qui fais-tu vraiment ce que tu fais aujourd'hui ?",
    whyNot: {
      efforts: "Le hadith dit « intentions », pas efforts.",
      résultats: "Le hadith dit « intentions » : on n'est pas jugé que sur le résultat.",
      paroles: "Le hadith dit « intentions », pas paroles.",
    },
    lesson:
      "Chacun sera rétribué selon son intention : purifier l'intention avant d'agir (Al-Bukhari, 1).",
    status: "brouillon",
  },
  {
    id: 69,
    difficulty: "difficile",
    theme: "Hadiths et comportement",
    type: "qcm",
    question:
      "Quel compagnon a rapporté le hadith « Les actions ne valent que par les intentions » ?",
    answer: "'Omar ibn Al-Khattab",
    wrong: ["Abou Hourayra", "Anas ibn Malik", "Ibn 'Abbas"],
    explanation: "Ce hadith est rapporté par 'Omar ibn Al-Khattab.",
    source: "Muslim, 1907",
    reflection: "Renouvelles-tu ton intention avant tes actes ?",
    whyNot: {
      "Abou Hourayra": "Abou Hourayra a rapporté de nombreux hadiths, mais pas celui-ci.",
      "Anas ibn Malik": "Anas a rapporté d'autres hadiths, comme celui de la foi (Al-Bukhari, 13).",
      "Ibn 'Abbas": "Ibn 'Abbas n'est pas le rapporteur de ce hadith.",
    },
    lesson: "Connaître qui rapporte un hadith fait partie de la science du hadith (Muslim, 1907).",
    status: "brouillon",
  },
  {
    id: 70,
    difficulty: "moyen",
    theme: "Hadiths et comportement",
    type: "complete",
    question: "Complète le hadith : « Toute bonne action est une… »",
    answer: "aumône (sadaqa)",
    wrong: ["prière", "dette", "épreuve"],
    explanation: "Le Prophète ﷺ a dit que tout bien que l'on fait est une aumône.",
    source: "Al-Bukhari, 6021 (hadith de Jabir)",
    reflection: "Quelle petite bonne action peux-tu faire aujourd'hui ?",
    whyNot: {
      prière: "Le hadith dit « aumône », pas prière.",
      dette: "Le hadith dit « aumône », pas dette.",
      épreuve: "Le hadith dit « aumône », pas épreuve.",
    },
    lesson:
      "L'aumône ne se limite pas à l'argent : tout bien que l'on fait en est une (Al-Bukhari, 6021).",
    status: "brouillon",
  },
  {
    id: 71,
    difficulty: "facile",
    theme: "Compagnons",
    type: "qcm",
    question: "Quel compagnon le Prophète ﷺ a-t-il chargé de se lever pour appeler à la prière ?",
    answer: "Bilal",
    wrong: ["Abou Bakr", "'Ali", "Zayd ibn Haritha"],
    explanation: "Le Prophète ﷺ a dit : « Ô Bilal, lève-toi et appelle à la prière ».",
    source: "Al-Bukhari, 604 (hadith d'Ibn 'Omar)",
    reflection: "Que ressens-tu quand tu entends l'adhan ?",
    whyNot: {
      "Abou Bakr":
        "Abou Bakr est le plus proche compagnon, mais le hadith nomme Bilal pour l'appel.",
      "'Ali": "Le hadith nomme Bilal, pas 'Ali.",
      "Zayd ibn Haritha":
        "Zayd ibn Haritha est cité par son nom dans le Coran (33:37), mais le hadith nomme Bilal pour l'appel.",
    },
    lesson:
      "L'appel à la prière a été confié à Bilal : chacun sert la communauté avec ce qu'il a (Al-Bukhari, 604).",
    status: "brouillon",
  },
  {
    id: 72,
    difficulty: "moyen",
    theme: "Compagnons",
    type: "qui-suis-je",
    question: "Le Prophète ﷺ a entendu le bruit de mes pas devant lui au Paradis. Qui suis-je ?",
    answer: "Bilal",
    wrong: ["Abou Bakr", "'Omar", "'Othman"],
    explanation: "Le Prophète ﷺ a dit à Bilal qu'il avait entendu ses pas devant lui au Paradis.",
    source: "Al-Bukhari, 1149 (hadith d'Abou Hourayra)",
    reflection: "Quelle petite habitude régulière aimerais-tu garder toute ta vie ?",
    whyNot: {
      "Abou Bakr": "Le hadith s'adresse à Bilal, pas à Abou Bakr.",
      "'Omar": "Le hadith s'adresse à Bilal, pas à 'Omar.",
      "'Othman": "Le hadith s'adresse à Bilal, pas à 'Othman.",
    },
    lesson:
      "Bilal priait après chacune de ses ablutions : une habitude régulière qui mène loin (Al-Bukhari, 1149).",
    status: "brouillon",
  },
  {
    id: 73,
    difficulty: "facile",
    theme: "Compagnons",
    type: "qcm",
    question: "À qui les compagnons ont-ils prêté allégeance comme premier calife ?",
    answer: "Abou Bakr",
    wrong: ["'Omar", "'Ali", "'Othman"],
    explanation:
      "Après la mort du Prophète ﷺ, 'Omar a pris la main d'Abou Bakr et les gens lui ont prêté allégeance.",
    source: "Al-Bukhari, 3668 (hadith de 'Aïcha)",
    reflection: "Quelle qualité d'Abou Bakr aimerais-tu avoir ?",
    whyNot: {
      "'Omar":
        "'Omar a été le premier à prêter allégeance à Abou Bakr, puis il est devenu le deuxième calife.",
      "'Ali": "'Ali est le quatrième calife.",
      "'Othman": "'Othman est le troisième calife.",
    },
    lesson:
      "Les compagnons se sont unis rapidement autour d'Abou Bakr pour préserver la communauté (Al-Bukhari, 3668).",
    status: "brouillon",
  },
  {
    id: 74,
    difficulty: "difficile",
    theme: "Compagnons",
    type: "qcm",
    question:
      "Qui le Prophète ﷺ a-t-il appelé « l'homme de confiance (amin) de cette communauté » ?",
    answer: "Abou 'Oubayda ibn Al-Jarrah",
    wrong: ["Abou Bakr", "Sa'd ibn Abi Waqqas", "Zayd ibn Thabit"],
    explanation:
      "Le Prophète ﷺ a dit que chaque communauté a son homme de confiance, et que celui de cette communauté est Abou 'Oubayda ibn Al-Jarrah.",
    source: "Al-Bukhari, 3744 (hadith d'Anas)",
    reflection: "Les gens peuvent-ils te confier un secret ou un bien ?",
    whyNot: {
      "Abou Bakr":
        "Abou Bakr a d'autres mérites, mais le titre d'amin a été donné à Abou 'Oubayda.",
      "Sa'd ibn Abi Waqqas": "Sa'd est un grand compagnon, mais le hadith nomme Abou 'Oubayda.",
      "Zayd ibn Thabit":
        "Zayd ibn Thabit est connu pour l'écriture du Coran, mais le hadith nomme Abou 'Oubayda.",
    },
    lesson:
      "L'honnêteté et la fiabilité sont des qualités que le Prophète ﷺ a honorées (Al-Bukhari, 3744).",
    status: "brouillon",
  },
  {
    id: 75,
    difficulty: "moyen",
    theme: "Compagnons",
    type: "qcm",
    question: "Qui le Prophète ﷺ aurait-il pris comme ami intime (khalil) s'il en avait pris un ?",
    answer: "Abou Bakr",
    wrong: ["'Omar", "'Ali", "Bilal"],
    explanation:
      "Le Prophète ﷺ a dit qu'il aurait pris Abou Bakr, mais qu'il est son frère et son compagnon.",
    source: "Al-Bukhari, 3656 (hadith d'Ibn 'Abbas)",
    reflection: "Qui est ton meilleur ami dans la foi ?",
    whyNot: {
      "'Omar": "'Omar est un grand compagnon, mais le hadith nomme Abou Bakr.",
      "'Ali": "'Ali est le cousin du Prophète ﷺ, mais le hadith nomme Abou Bakr.",
      Bilal: "Bilal est le muezzin ; le hadith nomme Abou Bakr.",
    },
    lesson: "La fraternité dans l'islam est un lien très fort (Al-Bukhari, 3656).",
    status: "brouillon",
  },
  {
    id: 76,
    difficulty: "moyen",
    theme: "Compagnons",
    type: "qcm",
    question: "Quel compagnon le Prophète ﷺ a-t-il appelé « un sabre parmi les sabres d'Allah » ?",
    answer: "Khalid ibn Al-Walid",
    wrong: ["Hamza", "'Ali", "'Amr ibn Al-'As"],
    explanation:
      "Le Prophète ﷺ a désigné Khalid ibn Al-Walid comme un sabre parmi les sabres d'Allah.",
    source: "Al-Bukhari, 3757 (hadith d'Anas)",
    reflection: "Comment mets-tu tes talents au service du bien ?",
    whyNot: {
      Hamza: "Hamza est un oncle du Prophète ﷺ, mort martyr à Uhud ; le hadith parle de Khalid.",
      "'Ali": "'Ali est un grand combattant, mais le hadith parle de Khalid.",
      "'Amr ibn Al-'As": "'Amr est un compagnon et chef militaire, mais le hadith parle de Khalid.",
    },
    lesson: "Chacun peut mettre ses talents au service d'Allah (Al-Bukhari, 3757).",
    status: "brouillon",
  },
  {
    id: 77,
    difficulty: "moyen",
    theme: "Femmes de l'islam",
    type: "qcm",
    question:
      "Le Prophète ﷺ n'a épousé aucune autre femme tant que celle-ci était en vie. Qui est-ce ?",
    answer: "Khadija",
    wrong: ["'Aïcha", "Hafsa", "Sawda"],
    explanation: "'Aïcha rapporte qu'il n'a épousé aucune autre femme avant la mort de Khadija.",
    source: "Muslim, 2436 (hadith de 'Aïcha)",
    reflection: "Comment montres-tu ta fidélité à ceux que tu aimes ?",
    whyNot: {
      "'Aïcha":
        "'Aïcha a été épousée après la mort de Khadija ; c'est elle qui rapporte ce hadith.",
      Hafsa: "Hafsa a été épousée à Médine, après la mort de Khadija.",
      Sawda: "Sawda a été épousée après la mort de Khadija.",
    },
    lesson: "La fidélité envers ceux qu'on aime dure même après leur départ (Muslim, 2436).",
    status: "brouillon",
  },
  {
    id: 78,
    difficulty: "moyen",
    theme: "Femmes de l'islam",
    type: "qcm",
    question: "À quelle épouse du Prophète ﷺ Jibril a-t-il transmis son salut ?",
    answer: "'Aïcha",
    wrong: ["Hafsa", "Zaynab", "Oumm Salama"],
    explanation: "Le Prophète ﷺ a dit : « Ô 'Aïcha, voici Jibril qui te passe le salut ».",
    source: "Al-Bukhari, 3217 (hadith de 'Aïcha)",
    reflection: "Qui salues-tu chaque jour avec le salam ?",
    whyNot: {
      Hafsa: "Le hadith s'adresse à 'Aïcha, pas à Hafsa.",
      Zaynab: "Le hadith s'adresse à 'Aïcha, pas à Zaynab.",
      "Oumm Salama": "Le hadith s'adresse à 'Aïcha, pas à Oumm Salama.",
    },
    lesson:
      "'Aïcha a répondu au salut de Jibril : rendre le salam est un devoir (Al-Bukhari, 3217).",
    status: "brouillon",
  },
  {
    id: 79,
    difficulty: "facile",
    theme: "Femmes de l'islam",
    type: "qcm",
    question: "De quelle fille le Prophète ﷺ a-t-il dit « Elle est une partie de moi » ?",
    answer: "Fatima",
    wrong: ["Zaynab", "Rouqayya", "Oumm Koulthoum"],
    explanation:
      "Le Prophète ﷺ a dit que Fatima est une partie de lui, et que celui qui la met en colère le met en colère.",
    source: "Al-Bukhari, 3714 (hadith d'Al-Miswar ibn Makhrama)",
    reflection: "Comment montres-tu ton amour à tes enfants ou à tes parents ?",
    whyNot: {
      Zaynab: "Zaynab est une autre fille du Prophète ﷺ ; le hadith parle de Fatima.",
      Rouqayya: "Rouqayya est une autre fille du Prophète ﷺ ; le hadith parle de Fatima.",
      "Oumm Koulthoum":
        "Oumm Koulthoum est une autre fille du Prophète ﷺ ; le hadith parle de Fatima.",
    },
    lesson:
      "Blesser ceux que le Prophète ﷺ aime, c'est le blesser : respecter sa famille (Al-Bukhari, 3714).",
    status: "brouillon",
  },
  {
    id: 80,
    difficulty: "moyen",
    theme: "Femmes de l'islam",
    type: "qcm",
    question:
      "Qui a couru sept fois entre As-Safa et Al-Marwa à la recherche d'eau pour son fils ?",
    answer: "Hajar, la mère d'Isma'il",
    wrong: ["Sarah", "Maryam", "Asiya"],
    explanation:
      "La mère d'Isma'il a couru sept fois entre les deux collines, puis l'eau de Zamzam a jailli.",
    source: "Al-Bukhari, 3364 et 3358",
    reflection: "Que t'apprend la confiance de Hajar en Allah ?",
    whyNot: {
      Sarah: "Sarah est l'autre épouse d'Ibrahim ; elle n'était pas dans cette vallée.",
      Maryam: "Maryam est la mère de 'Issa ; elle n'est pas liée à As-Safa et Al-Marwa.",
      Asiya: "Asiya est le nom donné par la tradition à l'épouse de Pharaon (Coran 66:11).",
    },
    lesson:
      "Hajar a fait confiance à Allah tout en cherchant activement de l'eau : agir et se remettre à Allah (Al-Bukhari, 3364).",
    status: "brouillon",
  },
  {
    id: 81,
    difficulty: "moyen",
    theme: "Hajj et 'Omra",
    type: "qcm",
    question: "Quelle eau a jailli pour la mère d'Isma'il ?",
    answer: "Zamzam",
    wrong: ["Al-Kawthar", "Salsabil", "Le Nil"],
    explanation: "Un ange a creusé la terre à l'endroit de Zamzam et l'eau a jailli.",
    source: "Al-Bukhari, 3364 (hadith d'Ibn 'Abbas)",
    reflection: "Bois-tu l'eau de Zamzam avec une intention ?",
    whyNot: {
      "Al-Kawthar": "Al-Kawthar est l'abondance accordée au Prophète ﷺ (Coran 108:1).",
      Salsabil: "Salsabil est une source du Paradis citée dans le Coran (76:18).",
      "Le Nil": "Le Nil est le fleuve d'Égypte.",
    },
    lesson:
      "Allah a fait jaillir l'eau là où il n'y avait rien : Il n'abandonne pas ceux qui Lui font confiance (Al-Bukhari, 3364).",
    status: "brouillon",
  },
  {
    id: 82,
    difficulty: "difficile",
    theme: "Femmes de l'islam",
    type: "qcm",
    question:
      "Avec Maryam, quelle femme est donnée en exemple aux croyants dans la sourate At-Tahrim ?",
    answer: "L'épouse de Pharaon",
    wrong: ["L'épouse de Nouh", "L'épouse de Lout", "La reine de Saba"],
    explanation:
      "Allah cite l'épouse de Pharaon et Maryam, fille de 'Imran, comme exemples pour les croyants.",
    source: "Coran, At-Tahrim (66), versets 11 et 12",
    reflection: "Quelle femme de l'islam t'inspire le plus ?",
    whyNot: {
      "L'épouse de Nouh": "Le Coran la cite en exemple pour les mécréants (Coran 66:10).",
      "L'épouse de Lout": "Le Coran la cite en exemple pour les mécréants (Coran 66:10).",
      "La reine de Saba":
        "Son histoire est racontée dans la sourate An-Naml, pas citée en exemple dans At-Tahrim.",
    },
    lesson:
      "La foi est personnelle : l'épouse de Pharaon a cru malgré son mari, celles de Nouh et Lout non malgré les leurs (Coran 66:10-11).",
    status: "brouillon",
  },
  {
    id: 83,
    difficulty: "moyen",
    theme: "Femmes de l'islam",
    type: "complete",
    question:
      "Complète le hadith : « La meilleure de ses femmes [de son temps] est Maryam, fille de 'Imran, et la meilleure de ses femmes [de cette communauté] est… »",
    answer: "Khadija",
    wrong: ["'Aïcha", "Fatima", "Hafsa"],
    explanation:
      "Le Prophète ﷺ a cité Maryam et Khadija. Les mots entre crochets sont une précision des traducteurs.",
    source: "Al-Bukhari, 3432 (hadith de 'Ali)",
    reflection: "Que sais-tu de la vie de Khadija ?",
    whyNot: {
      "'Aïcha": "'Aïcha a de grands mérites, mais ce hadith nomme Khadija.",
      Fatima: "Fatima a de grands mérites, mais ce hadith nomme Khadija.",
      Hafsa: "Ce hadith nomme Khadija, pas Hafsa.",
    },
    lesson: "Le Prophète ﷺ a honoré Khadija pour sa foi et son soutien (Al-Bukhari, 3432).",
    status: "brouillon",
  },
  {
    id: 84,
    difficulty: "facile",
    theme: "Noms d'Allah",
    type: "qcm",
    question: "Selon le hadith, combien de noms d'Allah faut-il dénombrer pour entrer au Paradis ?",
    answer: "99",
    wrong: ["100", "33", "1 000"],
    explanation:
      "Le Prophète ﷺ a dit qu'Allah a 99 noms, cent moins un, et que celui qui les dénombre entre au Paradis. Le hadith ne dit pas qu'Allah n'a pas d'autres noms.",
    source: "Al-Bukhari, 2736 (hadith d'Abou Hourayra)",
    reflection: "Quel nom d'Allah te parle le plus ?",
    whyNot: {
      "100": "Le hadith dit 99 : « cent moins un ».",
      "33": "33 est le nombre de certains dhikr, pas celui des noms.",
      "1 000": "Le hadith dit 99.",
    },
    lesson: "Apprendre les noms d'Allah et les comprendre rapproche de Lui (Al-Bukhari, 2736).",
    status: "brouillon",
  },
  {
    id: 85,
    difficulty: "moyen",
    theme: "Noms d'Allah",
    type: "qcm",
    question: "Par quel nom d'Allah commence la sourate 55 ?",
    answer: "Ar-Rahman",
    wrong: ["Ar-Rahim", "Al-Malik", "Al-Ghafour"],
    explanation: "La sourate 55 s'ouvre par le nom Ar-Rahman, le Tout-Miséricordieux.",
    source: "Coran, Ar-Rahman (55), verset 1",
    reflection: "Où vois-tu la miséricorde d'Allah dans ta vie ?",
    whyNot: {
      "Ar-Rahim":
        "Ar-Rahim (le Très-Miséricordieux) est un autre nom ; la sourate 55 s'ouvre par Ar-Rahman.",
      "Al-Malik": "Al-Malik signifie « le Roi » ; ce n'est pas le premier mot de la sourate 55.",
      "Al-Ghafour":
        "Al-Ghafour signifie « le Pardonneur » ; ce n'est pas le premier mot de la sourate 55.",
    },
    lesson:
      "La sourate Ar-Rahman énumère les bienfaits d'Allah : les reconnaître est de la gratitude (Coran 55:1).",
    status: "brouillon",
  },
  {
    id: 86,
    difficulty: "difficile",
    theme: "Noms d'Allah",
    type: "qcm",
    question: "Quel nom d'Allah signifie « le Grand Pourvoyeur » ?",
    answer: "Ar-Razzaq",
    wrong: ["Al-Wahhab", "Al-Ghani", "Al-Karim"],
    explanation: "Le Coran dit qu'Allah est le Grand Pourvoyeur.",
    source: "Coran, Adh-Dhariyat (51), verset 58",
    reflection: "T'inquiètes-tu pour ta subsistance ? Que te rappelle ce nom ?",
    whyNot: {
      "Al-Wahhab": "Al-Wahhab signifie « le Donateur », celui qui donne sans compter.",
      "Al-Ghani": "Al-Ghani signifie « Celui qui n'a besoin de rien ».",
      "Al-Karim": "Al-Karim signifie « le Généreux ».",
    },
    lesson:
      "La subsistance vient d'Allah : on cherche par les moyens permis en comptant sur Lui (Coran 51:58).",
    status: "brouillon",
  },
  {
    id: 87,
    difficulty: "moyen",
    theme: "Noms d'Allah",
    type: "vrai-faux",
    question: "Vrai ou faux : Al-Wadoud (le Bien-Aimant) est un nom d'Allah cité dans le Coran.",
    answer: "Vrai",
    wrong: ["Faux"],
    explanation: "Le verset dit : « Et c'est Lui le Pardonneur, Al-Wadoud ».",
    source: "Coran, Al-Bourouj (85), verset 14",
    reflection: "Comment ressens-tu l'amour d'Allah ?",
    whyNot: { Faux: "C'est vrai : Al-Wadoud est cité dans la sourate Al-Bourouj (Coran 85:14)." },
    lesson:
      "Allah est le Pardonneur et le Bien-Aimant : Son amour accompagne Son pardon (Coran 85:14).",
    status: "brouillon",
  },
  {
    id: 88,
    difficulty: "moyen",
    theme: "Hajj et 'Omra",
    type: "qcm",
    question:
      "Le jour de l'Aïd, combien de cailloux le Prophète ﷺ a-t-il jetés à la stèle près de l'arbre ('Aqaba) ?",
    answer: "Sept",
    wrong: ["Trois", "Cinq", "Neuf"],
    explanation: "Il a jeté sept petits cailloux en disant « Allahou akbar » à chacun.",
    source: "Muslim, 1218 (hadith de Jabir)",
    reflection: "Quel défaut aimerais-tu « jeter » loin de toi ?",
    whyNot: {
      Trois: "Jabir dit sept cailloux, pas trois.",
      Cinq: "Jabir dit sept cailloux, pas cinq.",
      Neuf: "Jabir dit sept cailloux, pas neuf.",
    },
    lesson:
      "Chaque caillou est lancé avec un takbir : le rite est accompagné du rappel d'Allah (Muslim, 1218).",
    status: "brouillon",
  },
  {
    id: 89,
    difficulty: "difficile",
    theme: "Hajj et 'Omra",
    type: "qcm",
    question: "À 'Arafa, quelles prières le Prophète ﷺ a-t-il regroupées ?",
    answer: "Dhohr et 'Asr",
    wrong: ["Maghrib et 'Icha", "Fajr et Dhohr", "'Asr et Maghrib"],
    explanation: "Il a prié le Dhohr puis le 'Asr, sans prière entre les deux.",
    source: "Muslim, 1218 (hadith de Jabir)",
    reflection: "Que ferais-tu de ta journée de 'Arafa ?",
    whyNot: {
      "Maghrib et 'Icha":
        "Le Prophète ﷺ a regroupé Maghrib et 'Icha à Mouzdalifa, pas à 'Arafa (Muslim, 1218).",
      "Fajr et Dhohr": "Le Fajr ne se regroupe avec aucune prière.",
      "'Asr et Maghrib": "Ces deux prières ne se regroupent pas.",
    },
    lesson:
      "À 'Arafa, le Prophète ﷺ a regroupé Dhohr et 'Asr, puis il est resté jusqu'au coucher du soleil (Muslim, 1218).",
    status: "brouillon",
  },
];

export const QUIZ_THEMES: string[] = Array.from(new Set(quizQuestions.map((q) => q.theme)));
