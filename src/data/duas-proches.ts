/**
 * Duʿāʾ pour les proches : parents, enfants, époux/épouse, frères et sœurs,
 * malades, défunts. Rien n'est écrit ici : chaque rubrique ne fait que réunir
 * des textes DÉJÀ présents dans l'app avec leur source (duʿāʾ du Coran,
 * chapitres du livre « Adhkâr et ādāb », ruqya, ajouts sourcés).
 */
import type { Dhikr } from "@/data/adhkar";
import { ajoutsAdhkar } from "@/data/adhkar-ajouts";
import { ruqyaAdhkar } from "@/data/adhkar-ruqya";
import { duasCoran } from "@/data/duas-coran";
import { livreAll } from "@/data/livre-book";

export interface ProchesCategory {
  id: string;
  label: string;
  ar: string;
  /** Ids de textes précis. */
  ids: string[];
  /** Chapitres du livre (numéro). */
  chapters?: string[];
}

export const PROCHES: ProchesCategory[] = [
  {
    id: "parents",
    label: "Parents",
    ar: "الوالدان",
    ids: ["dua-isra-irhamhuma", "dua-nuh-ighfir-li", "dua-ahqaf-awzi-ni", "dua-ibrahim-muqim-salat"],
  },
  {
    id: "enfants",
    label: "Enfants",
    ar: "الأبناء",
    ids: [
      "dua-zakariyya-dhurriyya",
      "dua-ibrahim-muqim-salat",
      "dua-furqan-qurrata-a-yun",
      "dua-ahqaf-awzi-ni",
      "dua-ibrahim-salihin",
      "dua-ibrahim-baladan-2",
    ],
    chapters: ["57"],
  },
  {
    id: "epoux",
    label: "Époux, épouse",
    ar: "شريك الحياة",
    ids: ["dua-furqan-qurrata-a-yun"],
    chapters: ["49", "50"],
  },
  {
    id: "freres",
    label: "Frères, sœurs et amis",
    ar: "الإخوة والأخوات",
    ids: ["dua-musa-ighfir-li", "dua-hashr-ghill", "ajout-frere-absent"],
    chapters: ["63"],
  },
  {
    id: "malades",
    label: "Malades",
    ar: "المرضى",
    ids: ["ruqya-6", "ruqya-7", "dua-ayyub-massaniya"],
    chapters: ["20", "21"],
  },
  {
    id: "defunts",
    label: "Défunts",
    ar: "الموتى",
    ids: [],
    chapters: ["23", "25", "26", "24"],
  },
];

const POOL: Dhikr[] = [...duasCoran, ...ruqyaAdhkar, ...livreAll, ...ajoutsAdhkar];
const chapterOf = (id: string) => id.slice(6).replace(/[a-z]+$/, "");

export const prochesList = (cat: ProchesCategory): Dhikr[] => {
  const seen = new Set<string>();
  const out: Dhikr[] = [];
  const push = (d?: Dhikr) => {
    if (d && !seen.has(d.id)) {
      seen.add(d.id);
      out.push(d);
    }
  };
  for (const id of cat.ids) push(POOL.find((d) => d.id === id));
  for (const ch of cat.chapters ?? []) for (const d of livreAll) if (chapterOf(d.id) === ch) push(d);
  return out;
};
