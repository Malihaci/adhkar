/**
 * Index unique des adhkār (occasions + livre « Al-Adhkâr wa-l-Âdâb ») :
 *  - recherche en français ET en arabe (voyelles/signes ignorés) ;
 *  - regroupements « Maison » et « Prière » (occasions + chapitres du livre) ;
 *  - « liste naturelle » d'un dhikr, pour enchaîner sur le suivant sans sortir.
 */
import type { Dhikr } from "@/data/adhkar";
import {
  ALL_ADHKAR,
  apresPriereAdhkar,
  coucherAdhkar,
  sortieAdhkar,
  voyageAdhkar,
} from "@/data/adhkar-occasions";
import { LIVRE_THEMES } from "@/data/adhkar-livre-2";
import { livreAll } from "@/data/livre-book";
import { RUQYA_TYPES } from "@/data/adhkar-ruqya";

import { normalizeText } from "@/lib/normalize";

export { normalizeText };

export interface AdhkarGroup {
  id: string;
  label: string;
  ar: string;
  list: Dhikr[];
}

/** Sans doublon : un même texte arabe n'apparaît qu'une fois (occasion d'abord). */
function dedupe(list: Dhikr[]): Dhikr[] {
  const seen = new Set<string>();
  return list.filter((d) => {
    const k = normalizeText(d.arabic);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

const livreTheme = (t: string) => livreAll.filter((d) => d.theme === t);

const themes = (...ts: string[]) => ts.flatMap(livreTheme);

/**
 * Tuiles du menu Adhkār : les chapitres du livre « Adhkār et ādāb » sont répartis
 * ici (plus de tuile séparée). Un tap ouvre directement la lecture, sans liste.
 */
export const ADHKAR_GROUPS: AdhkarGroup[] = [
  // Tuile « Ruqya » : ouvre le choix des 3 types (voir RUQYA_TYPES) ; la
  // liste complète sert au compte et à « continuer » après une recherche.
  { id: "ruqya", label: "Ruqya", ar: "الرقية الشرعية", list: RUQYA_TYPES[0].list },
  {
    id: "maison",
    label: "Maison",
    ar: "البيت",
    list: dedupe([...sortieAdhkar, ...themes("maison", "libas", "nadafa")]),
  },
  {
    id: "priere",
    label: "Prière",
    ar: "الصلاة",
    list: dedupe([...themes("purification", "priere", "ibadat"), ...apresPriereAdhkar]),
  },
  {
    id: "voyage",
    label: "Voyage",
    ar: "السفر",
    list: dedupe([...voyageAdhkar, ...themes("voyage", "hajj")]),
  },
  {
    id: "dormir",
    label: "Avant de dormir",
    ar: "النوم",
    list: dedupe([...coucherAdhkar, ...themes("sommeil", "reves")]),
  },
  { id: "repas", label: "Repas", ar: "الطعام", list: dedupe(themes("repas", "tamam")) },
  {
    id: "sante",
    label: "Santé, épreuves",
    ar: "المرض والمصيبة",
    list: dedupe(themes("maladie", "epreuve", "janaza")),
  },
  {
    id: "social",
    label: "Vie sociale",
    ar: "آداب المعاشرة",
    list: dedupe(
      themes(
        "relations",
        "societe",
        "mara",
        "mariage",
        "haqqkhalq",
        "assemblee",
        "kalam",
        "akhlaq",
        "sifat",
        "interdits",
      ),
    ),
  },
  {
    id: "tasbih",
    label: "Tasbīḥ, istighfār",
    ar: "التسبيح والاستغفار",
    list: dedupe(
      themes("dhikr", "generaux", "haqqallah", "merites", "liqa", "nature", "matinsoir"),
    ),
  },
].filter((g) => g.list.length > 0);

/** Thèmes du livre déjà absorbés dans une tuile (pas répétés dans la grille). */
export const GROUPED_THEMES = new Set([
  "maison",
  "libas",
  "nadafa",
  "purification",
  "priere",
  "ibadat",
  "voyage",
  "hajj",
  "sommeil",
  "reves",
  "repas",
  "tamam",
  "maladie",
  "epreuve",
  "janaza",
  "relations",
  "societe",
  "mara",
  "mariage",
  "haqqkhalq",
  "assemblee",
  "kalam",
  "akhlaq",
  "sifat",
  "interdits",
  "dhikr",
  "generaux",
  "haqqallah",
  "merites",
  "liqa",
  "nature",
  "matinsoir",
]);

export const groupById = (id: string | undefined) =>
  ADHKAR_GROUPS.find((g) => g.id === id) ?? RUQYA_TYPES.find((g) => g.id === id);

export { RUQYA_TYPES };

/** Tout ce qui est cherchable, sans doublon d'id. */
const SEARCHABLE: Dhikr[] = (() => {
  const seen = new Set<string>();
  return [...ALL_ADHKAR, ...livreAll].filter((d) => {
    if (seen.has(d.id)) return false;
    seen.add(d.id);
    return true;
  });
})();

/**
 * Recherche « par contexte » : en plus de son propre texte, chaque dhikr est
 * retrouvé par le nom de sa tuile, de son chapitre du livre et par quelques
 * mots de la même situation (« مرض », « malade » → tuile Santé…). Ces mots ne
 * servent qu'à chercher : ils ne sont jamais affichés comme texte du dhikr.
 */
const CONTEXT_WORDS: Record<string, string[]> = {
  sante: [
    "مرض",
    "مريض",
    "سقم",
    "شفاء",
    "عافية",
    "وجع",
    "ألم",
    "مصيبة",
    "malade",
    "maladie",
    "guérison",
    "douleur",
    "santé",
    "épreuve",
  ],
  voyage: ["سفر", "مسافر", "ركوب", "voyage", "voyager", "trajet", "voiture"],
  dormir: ["نوم", "منام", "رؤيا", "dormir", "sommeil", "coucher", "rêve"],
  repas: ["طعام", "أكل", "شرب", "manger", "repas", "boire", "nourriture"],
  priere: ["صلاة", "مسجد", "وضوء", "أذان", "prière", "mosquée", "ablutions", "adhan"],
  maison: ["بيت", "منزل", "خروج", "دخول", "maison", "sortir", "entrer", "vêtement"],
  tasbih: ["تسبيح", "استغفار", "ذكر", "تهليل", "tasbih", "istighfar", "dhikr"],
  ruqya: ["رقية", "عين", "سحر", "حسد", "ruqya", "mauvais oeil", "sorcellerie", "jalousie"],
  social: ["زواج", "نكاح", "سلام", "mariage", "salam", "famille", "voisin"],
};

const contextOf = new Map<string, string[]>();
const addCtx = (id: string, ...xs: (string | undefined)[]) =>
  contextOf.set(id, [...(contextOf.get(id) ?? []), ...xs.filter((x): x is string => !!x)]);
for (const g of [...ADHKAR_GROUPS, ...RUQYA_TYPES]) {
  for (const d of g.list) addCtx(d.id, g.label, g.ar, ...(CONTEXT_WORDS[g.id] ?? []));
}
for (const t of LIVRE_THEMES) {
  for (const d of livreTheme(t.theme)) addCtx(d.id, t.label, t.ar);
}

/** Équivalences arabe ↔ français : un dhikr qui parle de l'un est trouvé par l'autre. */
const SYNONYMS: string[][] = [
  ["jeune", "jeuneur", "iftar", "ramadan", "صوم", "صيام", "صائم", "رمضان", "افطار"],
  ["malade", "maladie", "مرض", "مريض"],
  ["pluie", "مطر"],
  ["voyage", "سفر"],
  ["mariage", "زواج", "نكاح"],
  ["mort", "deces", "funerailles", "موت", "جنازه", "ميت"],
  ["colere", "غضب"],
  ["peur", "خوف"],
  ["tristesse", "angoisse", "soucis", "هم", "حزن", "كرب"],
  ["dette", "dettes", "دين"],
  ["pardon", "استغفار", "مغفره"],
];
const hasWord = (h: string, w: string) =>
  new RegExp(`(^|[^\\p{L}])(ال|ب|و|ف|ل)?${w}([^\\p{L}]|$)`, "u").test(h);

/** Texte propre du dhikr (titre, arabe, traduction…). */
const haystack = new Map<string, string>(
  SEARCHABLE.map((d) => [
    d.id,
    normalizeText(
      [d.title, d.titleAr, d.arabic, d.translation, d.phonetic, d.reference, d.context]
        .filter(Boolean)
        .join(" "),
    ),
  ]),
);
/** Contexte (tuile, chapitre, situation). */
const ctxHaystack = new Map<string, string>(
  SEARCHABLE.map((d) => {
    const own = haystack.get(d.id) ?? "";
    const syn = SYNONYMS.filter((set) => set.some((w) => hasWord(own, w))).flat();
    return [d.id, normalizeText([...(contextOf.get(d.id) ?? []), ...syn].join(" "))];
  }),
);

export function searchAdhkar(query: string, limit = 60): Dhikr[] {
  const q = normalizeText(query);
  if (!q) return [];
  // « الصوم » trouve aussi « صوم », « بصوم », « صومه »…
  const words = q.split(" ").map((w) => (/^ال[\u0621-\u064A]{3,}$/.test(w) ? w.slice(2) : w));
  // Un mot entier compte plus qu'un début de mot (« مرض » avant « مرضاة »).
  const whole = (h: string, w: string) =>
    new RegExp(
      `(^|[^\\p{L}])(ال|ب|و|ف|ل)?${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^\\p{L}]|$)`,
      "u",
    ).test(h);
  const scored: { d: Dhikr; score: number }[] = [];
  const seenText = new Set<string>();
  for (const d of SEARCHABLE) {
    const own = haystack.get(d.id) ?? "";
    const ctx = ctxHaystack.get(d.id) ?? "";
    if (!words.every((w) => own.includes(w) || ctx.includes(w))) continue;
    const k = normalizeText(d.arabic);
    if (seenText.has(k)) continue;
    seenText.add(k);
    let score = 0;
    for (const w of words) {
      if (whole(own, w)) score += 3;
      else if (own.includes(w)) score += 1;
      else if (whole(ctx, w)) score += 2;
    }
    scored.push({ d, score });
  }
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.d);
}

export function findDhikr(id: string | undefined): Dhikr | undefined {
  return id ? SEARCHABLE.find((d) => d.id === id) : undefined;
}

/** Liste dans laquelle on continue après ce dhikr (suivant / précédent). */
export function naturalList(d: Dhikr): { list: Dhikr[]; label: string } {
  if (d.id.startsWith("livre-") && d.theme) {
    const g = ADHKAR_GROUPS.find((x) => x.list.some((y) => y.id === d.id));
    if (g) return { list: g.list, label: g.label };
    const th = LIVRE_THEMES.find((t) => t.theme === d.theme);
    return { list: livreTheme(d.theme), label: th?.label ?? "Adhkār et ādāb" };
  }
  const g = ADHKAR_GROUPS.find((x) => x.list.some((y) => y.id === d.id));
  if (g) return { list: g.list, label: g.label };
  return { list: ALL_ADHKAR.filter((x) => x.category === d.category), label: "Adhkār" };
}
