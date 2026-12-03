import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HADITH_COURT } from "@/data/hadith-court";
import { DUA_POOL } from "@/data/dua-du-moment";
import { HadithCard, type HadithDua } from "@/components/HadithCard";

/** Doua associée à un hadith curé, indexée par numéro d'Al-Bukhārī (texte de DUA_POOL). */
const DUA_BY_HADITH = new Map<number, HadithDua>();
for (const d of DUA_POOL) {
  if (d.kind !== "hadith" || !d.dua) continue;
  const m = /Al-Bukhārī (\d+)/.exec(d.source);
  if (m) DUA_BY_HADITH.set(Number(m[1]), { arabic: d.dua.arabic, french: d.dua.french, source: d.dua.source });
}

/** Numéro du jour (jours depuis l'époque, calendrier local). */
function dayNumber(now: Date): number {
  return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
}

/** Hadith du jour : un hadith court d'Al-Bukhārī, qui change chaque jour.
 * Les flèches passent au hadith précédent ou suivant. La liste complète
 * d'Al-Bukhārī est dans le menu Plus. */
export function HomeHadith({ now }: { now: Date }) {
  const [step, setStep] = useState(0);
  const n = HADITH_COURT.length;
  const start = dayNumber(now);
  const h = HADITH_COURT[(((start + step) % n) + n) % n];
  return (
    <section aria-label="Hadith du jour" className="rounded-2xl border border-border/60 bg-muted/40 px-4 py-3">
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Hadith du jour</p>
      <div className="mt-2">
        <HadithCard h={h} dua={DUA_BY_HADITH.get(h.n)} />
      </div>
      <div className="mt-3 flex items-center justify-end gap-1 border-t border-border/60 pt-1.5">
        <button
          type="button"
          aria-label="Hadith précédent"
          onClick={() => setStep((s) => s - 1)}
          className="grid size-9 place-items-center rounded-full border border-border bg-background/60 text-primary active:scale-95"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          aria-label="Hadith suivant"
          onClick={() => setStep((s) => s + 1)}
          className="grid size-9 place-items-center rounded-full border border-border bg-background/60 text-primary active:scale-95"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </section>
  );
}
