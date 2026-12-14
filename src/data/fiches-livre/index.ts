/**
 * Fiches « أول مرة أتدبر القرآن » (عادل محمد خليل), une par fichier (sNNN.ts).
 * Les sourates 35 à 42 sont dans src/data/sourate-fiche-livre.ts.
 */
import type { SourateFicheLivre } from "@/data/sourate-fiche-livre";

const modules = import.meta.glob<SourateFicheLivre>("./s[0-9][0-9][0-9].ts", {
  eager: true,
  import: "default",
});

export const FICHES_LIVRE: Record<number, SourateFicheLivre> = Object.fromEntries(
  Object.values(modules).map((f) => [f.surah, f]),
);
