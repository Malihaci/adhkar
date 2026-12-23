/**
 * Liste « Tous les adhkār » : une tuile par situation, dans l'ordre de la
 * journée (réveil → habillement → toilettes/ablution → maison → mosquée →
 * prière → matin/soir → sommeil → épreuves). Chaque tuile ouvre la lecture
 * des textes de la situation (chapitres du livre, occasions ou ajouts sourcés).
 *
 * Ne figurent QUE des textes déjà présents dans l'app ou ajoutés avec source
 * et degré (voir adhkar-ajouts.ts). Situations de la liste de référence
 * volontairement NON ajoutées faute de source vérifiable ici : voir
 * LISTE_NON_AJOUTES.
 */
import type { Dhikr } from "@/data/adhkar";
import { ajoutsAdhkar } from "@/data/adhkar-ajouts";
import { apresPriereAdhkar } from "@/data/adhkar-occasions";
import { LIVRE_CHAPTERS } from "@/data/adhkar-livre-2";
import { livreAll } from "@/data/livre-book";

export type ListeIcon =
  | "reveil" | "habit" | "habit-neuf" | "voeu" | "toilettes" | "sortie-toilettes" | "ablution" | "ablution-fin"
  | "maison-sortie" | "maison-entree" | "marche" | "mosquee-entree" | "mosquee-sortie" | "adhan" | "ouverture"
  | "rukou" | "relever" | "sujud" | "assis" | "sujud-coran" | "tashahhud" | "salawat" | "salam-avant" | "salam-apres"
  | "istikhara" | "matin" | "soir" | "dormir" | "frayeur" | "reve" | "qunut" | "witr" | "angoisse" | "affliction"
  | "iftar" | "souk" | "afflige" | "hilal" | "qadr" | "ennemi" | "groupe" | "doute" | "dette" | "satan" | "peche" | "defaut"
  | "malade" | "pluie" | "pluie-stop" | "pret" | "coeur" | "arafa" | "fajr" | "joie";

export interface ListeEntry {
  id: string;
  title: string;
  ar: string;
  /** Titre court pour la carte (le titre complet sert au lecteur). */
  short?: string;
  icon: ListeIcon;
  /** Textes lus (ouverts dans le lecteur) — absent si `to` est donné. */
  list?: Dhikr[];
  /** Page dédiée (matin, soir, réveil, coucher, sortie) : garde son compteur propre. */
  to?: "/matin" | "/soir" | "/reveil" | "/coucher" | "/sortie";
}

/** Numéro de chapitre d'un id « livre-<n><lettre> » (2 ou 3 chiffres, ou « A0 »). */
export const chapterKey = (id: string) => id.slice(6).replace(/[a-z]+$/, "");

const ch = (...nums: string[]) => livreAll.filter((d) => nums.includes(chapterKey(d.id)));
const one = (id: string) => livreAll.filter((d) => d.id === id);
const aj = (...slugs: string[]) => slugs.map((s) => ajoutsAdhkar.find((d) => d.id === `ajout-${s}`)!).filter(Boolean);
const T = (n: string) => LIVRE_CHAPTERS[n]?.ar ?? "";

export const LISTE: ListeEntry[] = [
  { id: "reveil", short: "Réveil", title: "Des invocations à réciter lorsqu'on se réveille", ar: "الاستيقاظ", icon: "reveil", to: "/reveil" },
  { id: "habiller", short: "S'habiller", title: "L'invocation à réciter quand on s'habille", ar: "لُبْسُ الثَّوْبِ", icon: "habit", list: aj("habiller") },
  { id: "habit-neuf", short: "Habit neuf", title: "L'invocation à dire lorsqu'on porte des habits neufs", ar: T("45"), icon: "habit-neuf", list: ch("45") },
  { id: "habit-neuf-voeu", short: "Féliciter pour un habit", title: "Des invocations qu'on récite à quelqu'un qui a porté des habits neufs", ar: "لِمَنْ لَبِسَ ثَوْباً جَدِيداً", icon: "voeu", list: aj("habits-neufs-voeu") },
  { id: "toilettes-entree", short: "Entrer aux toilettes", title: "Avant d'entrer dans les toilettes", ar: T("04"), icon: "toilettes", list: ch("04") },
  { id: "toilettes-sortie", short: "Sortir des toilettes", title: "Lorsqu'on sort des toilettes", ar: T("05"), icon: "sortie-toilettes", list: ch("05") },
  { id: "ablution-debut", short: "Début de l'ablution", title: "Quand on commence l'ablution", ar: "بَدْءُ الْوُضُوءِ", icon: "ablution", list: aj("ablution-debut") },
  { id: "ablution-fin", short: "Après l'ablution", title: "Des invocations à réciter après l'ablution", ar: T("06"), icon: "ablution-fin", list: ch("06") },
  { id: "maison-sortie", short: "Sortir de la maison", title: "Quand on sort de la maison", ar: T("A0"), icon: "maison-sortie", to: "/sortie" },
  { id: "maison-entree", short: "Entrer à la maison", title: "L'invocation à réciter lorsqu'on rentre chez soi", ar: T("44"), icon: "maison-entree", list: ch("44") },
  { id: "aller-mosquee", short: "Aller à la mosquée", title: "L'invocation à réciter en allant à la mosquée", ar: "الْمَشْيُ إِلَى الْمَسْجِدِ", icon: "marche", list: [...aj("aller-mosquee"), ...ch("79")] },
  { id: "mosquee-entree", short: "Entrer à la mosquée", title: "En entrant dans la mosquée", ar: "دُخُولُ الْمَسْجِدِ", icon: "mosquee-entree", list: one("livre-08a") },
  { id: "mosquee-sortie", short: "Sortir de la mosquée", title: "En sortant de la mosquée", ar: "الْخُرُوجُ مِنَ الْمَسْجِدِ", icon: "mosquee-sortie", list: one("livre-08b") },
  { id: "adhan", short: "Appel à la prière", title: "Des invocations à réciter pendant l'appel du muezzin", ar: T("07"), icon: "adhan", list: ch("07") },
  { id: "ouverture", short: "Ouverture", title: "Invocations d'ouverture de la prière", ar: T("09"), icon: "ouverture", list: ch("09") },
  { id: "rukou", short: "Inclinaison", title: "Des invocations appropriées au Roukou (l'inclinaison)", ar: T("11"), icon: "rukou", list: ch("11") },
  { id: "relever", short: "Se relever", title: "Invocations en se relevant du Roukou", ar: T("12"), icon: "relever", list: ch("12") },
  { id: "sujud", short: "Prosternation", title: "Des invocations à réciter pendant la prosternation (sujoud)", ar: T("13"), icon: "sujud", list: ch("13") },
  { id: "entre-sujud", short: "Entre 2 prosternations", title: "Invocations assises entre prosternations", ar: "بَيْنَ السَّجْدَتَيْنِ", icon: "assis", list: aj("entre-sujud", "entre-sujud-long") },
  { id: "sujud-coran", short: "Prosternation du Coran", title: "Quand on se prosterne pour la récitation du Coran", ar: "سُجُودُ التِّلَاوَةِ", icon: "sujud-coran", list: aj("sujud-tilawa") },
  { id: "tashahhud", short: "Tachahhud", title: "Pendant le Tashahhud", ar: T("14"), icon: "tashahhud", list: one("livre-14a") },
  { id: "salawat", short: "Prière sur le Prophète", title: "Formule de la prière sur le Prophète", ar: "الصَّلَاةُ عَلَى النَّبِيِّ ﷺ", icon: "salawat", list: one("livre-14b") },
  { id: "avant-salam", short: "Avant le salām", title: "Des invocations après le Tashahhud et avant le salaam", ar: T("15"), icon: "salam-avant", list: ch("15") },
  { id: "apres-salam", short: "Après le salām", title: "Des invocations à réciter après le salaam (salut final)", ar: T("16"), icon: "salam-apres", list: [...apresPriereAdhkar, ...one("livre-16d")] },
  { id: "istikhara", short: "Istikhāra", title: "L'invocation de la consultation (Al-Istikhara)", ar: T("19"), icon: "istikhara", list: ch("19") },
  { id: "matin", short: "Matin", title: "Des invocations à réciter le matin", ar: "أَذْكَارُ الصَّبَاحِ", icon: "matin", to: "/matin" },
  { id: "soir", short: "Soir", title: "Des invocations à réciter le soir", ar: "أَذْكَارُ الْمَسَاءِ", icon: "soir", to: "/soir" },
  { id: "dormir", short: "Avant de dormir", title: "Des invocations à réciter avant de dormir", ar: T("52"), icon: "dormir", to: "/coucher" },
  { id: "frayeur", short: "Frayeur", title: "Angoisse et frayeur au coucher", ar: "إِذَا فَزِعَ فِي النَّوْمِ", icon: "frayeur", list: aj("frayeur-sommeil") },
  { id: "reve", short: "Rêves", title: "Ce qu'il faut faire en cas de rêve ou de vision", ar: "الرُّؤْيَا وَالْحُلُمُ", icon: "reve", list: ch("54", "55") },
  { id: "qunut", short: "Qunūt", title: "Invocation du Qunout dans la prière de Witr", ar: T("17"), icon: "qunut", list: ch("17") },
  { id: "witr", short: "Après le witr", title: "Invocations après la prière du Witr", ar: T("18"), icon: "witr", list: ch("18") },
  { id: "angoisse", short: "Angoisse", title: "Des invocations à réciter en cas d'angoisse et de tristesse", ar: "الْهَمُّ وَالْحَزَنُ", icon: "angoisse", list: aj("angoisse-tristesse") },
  { id: "affliction", short: "Épreuve", title: "Des invocations à réciter en cas d'affliction", ar: T("27"), icon: "affliction", list: ch("27") },
  { id: "ennemi", short: "Contre l'ennemi", title: "Invocation contre un ennemi", ar: T("30"), icon: "ennemi", list: ch("30") },
  { id: "groupe", short: "Peur d'un groupe", title: "Ce que l'on dit quand on craint un groupe de personnes", ar: T("29"), icon: "groupe", list: ch("29") },
  { id: "doutes", short: "Doutes dans la foi", title: "Invocation pour celui qui est atteint de doutes dans sa foi", ar: "وَسْوَسَةُ الْإِيمَانِ", icon: "doute", list: aj("doutes-foi") },
  { id: "dettes", short: "Dettes", title: "Des invocations à réciter pour l'acquittement des dettes", ar: "قَضَاءُ الدَّيْنِ", icon: "dette", list: aj("dettes") },
  { id: "satan-priere", short: "Distractions", title: "Distractions de Satan en prière", ar: T("10"), icon: "satan", list: ch("10") },
  { id: "marche", short: "Entrer au marché", title: "En entrant au marché", ar: "دُخُولُ السُّوقِ", icon: "souk", list: aj("marche") },
  { id: "afflige", short: "Voir un éprouvé", title: "En voyant quelqu'un d'éprouvé", ar: "مَنْ رَأَى صَاحِبَ بَلَاءٍ", icon: "afflige", list: aj("afflige") },
  { id: "hilal", short: "Croissant de lune", title: "En voyant le croissant de lune", ar: "رُؤْيَةُ الْهِلَالِ", icon: "hilal", list: aj("hilal") },
  { id: "iftar", short: "Rupture du jeûne", title: "À la rupture du jeûne", ar: "عِنْدَ الْإِفْطَارِ", icon: "iftar", list: aj("iftar") },
  { id: "qadr", short: "Nuit du Destin", title: "Durant la nuit du Destin", ar: "لَيْلَةُ الْقَدْرِ", icon: "qadr", list: aj("laylat-qadr") },
  { id: "peche", short: "Après un péché", title: "Des invocations à réciter après avoir commis un péché", ar: "بَعْدَ الذَّنْبِ", icon: "peche", list: one("livre-61c") },
  { id: "visite-malade", short: "Visiter un malade", title: "En rendant visite à un malade", ar: "عِيَادَةُ الْمَرِيضِ", icon: "malade", list: aj("visite-malade") },
  { id: "istisqa", short: "Demander la pluie", title: "Demander la pluie", ar: "الِاسْتِسْقَاءُ", icon: "pluie", list: aj("istisqa", "arreter-pluie") },
  { id: "apres-pluie", short: "Quand il pleut", title: "Quand il pleut et après la pluie", ar: "عِنْدَ نُزُولِ الْمَطَرِ", icon: "pluie-stop", list: ch("70") },
  { id: "pret-rembourse", short: "Prêt remboursé", title: "Quand on te rembourse un prêt", ar: "عِنْدَ قَضَاءِ الدَّيْنِ", icon: "pret", list: aj("pret-rembourse") },
  { id: "coeur-ferme", short: "Cœur ferme", title: "Demander un cœur ferme", ar: "ثَبَاتُ الْقَلْبِ", icon: "coeur", list: aj("coeur-ferme") },
  { id: "arafa", short: "Jour de ʿArafa", title: "Le jour de ʿArafa", ar: "يَوْمَ عَرَفَةَ", icon: "arafa", list: aj("arafa") },
  { id: "apres-fajr", short: "Après le Fajr", title: "Après la prière du Fajr", ar: "بَعْدَ سَلَامِ الْفَجْرِ", icon: "fajr", list: aj("apres-fajr") },
  { id: "coucher-suite", short: "Autres au coucher", title: "Autres adhkār du coucher", ar: "أَذْكَارُ النَّوْمِ (تَتِمَّةٌ)", icon: "dormir", list: one("livre-52b").concat(one("livre-52c"), one("livre-52d"), one("livre-52g"), one("livre-52h"), one("livre-52i"), one("livre-52j")) },
  { id: "matinsoir-suite", short: "Autres matin et soir", title: "Autres adhkār du matin et du soir", ar: "أَذْكَارُ الصَّبَاحِ وَالْمَسَاءِ (تَتِمَّةٌ)", icon: "matin", list: one("livre-56a").concat(one("livre-56c"), one("livre-56e")) },
  { id: "joie-deplaisir", short: "Joie, déplaisir", title: "Devant ce que l'on aime ou n'aime pas", ar: "مَا يُحِبُّ وَمَا يَكْرَهُ", icon: "joie", list: aj("joie", "deplaisir") },
];

/** Titres courts (≤ 2 lignes sur une carte) des chapitres du livre affichés en tuiles. */
export const CHAPTER_SHORT: Record<string, string> = {
  "01": "Quête du savoir",
  "02": "Apprendre le Coran",
  "03": "Assemblées de rappel",
  "04": "Entrer aux toilettes",
  "05": "Sortir des toilettes",
  "06": "Après l'ablution",
  "07": "Appel à la prière",
  "08": "Mosquée : entrer, sortir",
  "09": "Invocation d'ouverture",
  "10": "Chuchotements",
  "11": "Inclinaison (rukûʿ)",
  "12": "Redressement",
  "13": "Prosternation (sujûd)",
  "15": "Avant le salâm",
  "16": "Après le salâm",
  "17": "Qunût (witr)",
  "18": "Après le witr",
  "20": "Douleur au corps",
  "21": "Prier pour le malade",
  "22": "L'agonisant",
  "23": "Prière funéraire",
  "24": "Condoléances",
  "25": "Après l'enterrement",
  "26": "Visite des tombes",
  "27": "Angoisse",
  "28": "Malheur",
  "29": "Craindre un peuple",
  "30": "Contre l'ennemi",
  "31": "Adieux au voyageur",
  "32": "Départ en voyage",
  "33": "Pendant le voyage",
  "34": "Aube en voyage",
  "35": "Entrer en ville",
  "36": "Retour de voyage",
  "39": "Entre les deux angles",
  "40": "Aṣ-Ṣafâ et Marwa",
  "41": "Al-Mash'ar",
  "42": "Lapidation",
  "45": "Habit neuf",
  "46": "Début du repas",
  "47": "Fin du repas",
  "48": "Manger chez autrui",
  "49": "Pour un marié",
  "50": "Avant l'épouse",
  "51": "Tombée de la nuit",
  "52": "Coucher",
  "53": "Réveil nocturne",
  "56": "Matin et soir",
  "57": "Protéger les enfants",
  "58": "Tasbîḥ, taḥmîd",
  "61": "Istighfâr",
  "62": "Halte en un lieu",
  "63": "« Je t'aime pour Allah »",
  "64": "Faveur d'autrui",
  "65": "Étonnement",
  "66": "Éternuement",
  "68": "Remercier",
  "69": "Vent qui souffle",
  "71": "Coq et âne",
  "72": "Fin d'assemblée",
  "73": "Sincérité",
  "74": "Allah m'observe",
  "77": "Veiller sur le Coran",
  "78": "Prière en groupe",
  "79": "Aller aux mosquées",
  "80": "Bonté aux parents",
  "81": "Liens de parenté",
  "82": "Le voisin",
  "83": "L'invité",
  "84": "Respect des savants",
  "85": "Respect de l'aîné",
  "86": "Visiter le malade",
  "87": "Besoin naturel",
  "88": "Pratiques de la fitra",
  "90": "Éternuer, bâiller",
  "92": "Sandales",
};

/** Chapitres du livre dont TOUS les textes figurent déjà dans la liste ordonnée (pas répétés dans « Autres chapitres »). */
export const LISTE_CHAPTERS_USED = (() => {
  const used = new Set(LISTE.flatMap((e) => (e.list ?? []).map((d) => d.id)));
  const byCh = new Map<string, Dhikr[]>();
  for (const d of livreAll) byCh.set(chapterKey(d.id), [...(byCh.get(chapterKey(d.id)) ?? []), d]);
  return new Set([...byCh.entries()].filter(([, l]) => l.every((d) => used.has(d.id))).map(([k]) => k).concat(["16", "A0", "53", "52", "56"]));
})();

/** Texte d'une tuile de la liste, par id de dhikr ajouté (pour continuer dans la bonne liste). */
export const listeOfAjout = (dhikrId: string): ListeEntry | undefined =>
  LISTE.find((e) => e.list?.some((d) => d.id === dhikrId));

/**
 * Situations de la liste de référence NON ajoutées (pas de source vérifiable
 * depuis le conteneur, ou texte déjà couvert par une autre tuile).
 */
export const LISTE_NON_AJOUTES = [
  "Avant de se déshabiller (at-Tirmidhī 606 parle de l'entrée aux toilettes, déjà couverte)",
  "Quand on se retourne pendant la nuit (an-Nasāʾī, ʿAmal al-yawm — hors base consultable)",
  "Rencontre avec l'ennemi ou une autorité (même texte que « craint un groupe » : Abū Dāwūd 1537)",
  "Craindre l'injustice d'un dirigeant (al-Adab al-mufrad — hors base consultable)",
  "Devant une difficulté (Ibn Ḥibbān — hors base consultable)",
  "Mauvais œil : Ibn Mājah 3509 ordonne d'invoquer la bénédiction mais ne donne pas de formule fixe (formule « Allāhumma bārik ʿalayh » : autre rapport, à vérifier)",
  "Fermer les yeux du défunt (Muslim 920), craindre le shirk (Aḥmad), devant un miroir (Aḥmad) — non vérifiés ici",
];

/** Sections de la liste : chaque tuile est une petite carte rangée dans une section, dans l'ordre de la journée. */
export interface ListeSection {
  id: string;
  label: string;
  ar: string;
}
export const SECTIONS: ListeSection[] = [
  { id: "reveil", label: "Réveil", ar: "الاستيقاظ" },
  { id: "habillement", label: "Habillement", ar: "اللباس" },
  { id: "purif", label: "Toilettes et ablution", ar: "الخلاء والوضوء" },
  { id: "maison", label: "Maison", ar: "البيت" },
  { id: "mosquee", label: "Mosquée", ar: "المسجد" },
  { id: "avant", label: "Avant la prière", ar: "قبل الصلاة" },
  { id: "priere", label: "Dans la prière", ar: "في الصلاة" },
  { id: "apres", label: "Après la prière", ar: "بعد الصلاة" },
  { id: "matinsoir", label: "Matin et soir", ar: "الصباح والمساء" },
  { id: "sommeil", label: "Sommeil et rêves", ar: "النوم والرؤيا" },
  { id: "epreuves", label: "Angoisse, peur et épreuves", ar: "الكرب والخوف" },
  { id: "occasions", label: "Occasions de l'année", ar: "مناسبات" },
  { id: "voyage", label: "Voyage et ḥajj", ar: "السفر والحج" },
  { id: "repas", label: "Repas et boisson", ar: "الطعام والشراب" },
  { id: "sante", label: "Maladie", ar: "المرض" },
  { id: "deuil", label: "Deuil et défunt", ar: "الجنازة والتعزية" },
  { id: "social", label: "Vie sociale, mariage et caractère", ar: "المعاشرة والأخلاق" },
  { id: "nature", label: "Pluie, vent, animaux", ar: "الريح والمطر" },
  { id: "dhikr", label: "Tasbīḥ, istighfār et rappels", ar: "التسبيح والاستغفار" },
  { id: "savoir", label: "Mérites, adorations et droits d'Allah", ar: "الفضائل والعبادات" },
];

/** Section de chaque tuile de la liste ordonnée. */
export const ENTRY_SECTION: Record<string, string> = {
  reveil: "reveil",
  habiller: "habillement", "habit-neuf": "habillement", "habit-neuf-voeu": "habillement",
  "toilettes-entree": "purif", "toilettes-sortie": "purif", "ablution-debut": "purif", "ablution-fin": "purif",
  "maison-sortie": "maison", "maison-entree": "maison",
  "aller-mosquee": "mosquee", "mosquee-entree": "mosquee", "mosquee-sortie": "mosquee", adhan: "avant",
  ouverture: "priere", rukou: "priere", relever: "priere", sujud: "priere", "entre-sujud": "priere", "sujud-coran": "priere",
  tashahhud: "priere", salawat: "priere", "avant-salam": "priere", istikhara: "priere", qunut: "priere", witr: "priere",
  "satan-priere": "priere",
  "apres-salam": "apres",
  matin: "matinsoir", soir: "matinsoir",
  dormir: "sommeil", "coucher-suite": "sommeil", "matinsoir-suite": "matinsoir", frayeur: "sommeil", reve: "sommeil",
  angoisse: "epreuves", affliction: "epreuves", ennemi: "epreuves", groupe: "epreuves", doutes: "epreuves", dettes: "epreuves", peche: "epreuves",
  marche: "occasions", hilal: "occasions", iftar: "occasions", qadr: "occasions",
  afflige: "epreuves", "visite-malade": "sante",
  istisqa: "nature", "apres-pluie": "nature",
  "pret-rembourse": "social", "coeur-ferme": "dhikr", arafa: "voyage", "apres-fajr": "apres", "joie-deplaisir": "occasions",
};

/** Section d'un chapitre du livre selon son thème. */
export const THEME_SECTION: Record<string, string> = {
  merites: "savoir", haqqallah: "savoir", ibadat: "savoir", liqa: "savoir",
  purification: "purif", nadafa: "purif", priere: "priere", maladie: "sante", janaza: "deuil", epreuve: "epreuves",
  voyage: "voyage", hajj: "voyage", maison: "maison", libas: "habillement", repas: "repas", tamam: "repas",
  mariage: "social", relations: "social", societe: "social", mara: "social", haqqkhalq: "social", assemblee: "social",
  kalam: "social", akhlaq: "social", sifat: "social", interdits: "social",
  sommeil: "sommeil", reves: "sommeil", matinsoir: "matinsoir", dhikr: "dhikr", generaux: "dhikr", nature: "nature",
};

/** Regroupements ouverts depuis la feuille Adhkār (un seul clic = plusieurs sections). */
export const SECTION_GROUPS: Record<string, string[]> = {
  priere: ["avant", "priere", "apres"],
  mosquee: ["mosquee", "avant"],
};
