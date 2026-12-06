import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HADITH_COURT } from "@/data/hadith-court";
import { DUA_POOL } from "@/data/dua-du-moment";
import { HadithCard, type HadithDua } from "@/components/HadithCard";
import { pickForThisVisit } from "@/lib/rotation";
import { ListenButton } from "@/components/ListenButton";

/** Doua associée à un hadith curé, indexée par numéro d'Al-Bukhārī (texte de DUA_POOL). */
const DUA_BY_HADITH = new Map<number, HadithDua>();
for (const d of DUA_POOL) {
  if (d.kind !== "hadith" || !d.dua) continue;
  const m = /Al-Bukhārī (\d+)/.exec(d.source);
  if (m) DUA_BY_HADITH.set(Number(m[1]), { arabic: d.dua.arabic, french: d.dua.french, source: d.dua.source });
}

/** Un hadith à retenir : un hadith court d'Al-Bukhārī, qui change à chaque
 * ouverture de l'application, dans l'ordre et sans répéter tant que tous
 * n'ont pas été vus. Les flèches passent au hadith précédent ou suivant. La
 * liste complète d'Al-Bukhārī est dans l'onglet Hadith. */
export function HomeHadith(_props: { now: Date }) {
  const [step, setStep] = useState(0);
  const [start, setStart] = useState<number | null>(null);
  const n = HADITH_COURT.length;
  useEffect(() => {
    setStart(pickForThisVisit("hadith", HADITH_COURT.map((x) => String(x.n))));
  }, []);
  if (start === null || n === 0) return null;
  const h = HADITH_COURT[(((start + step) % n) + n) % n];
  return (
    <section aria-label="Un hadith à retenir" className="rounded-2xl border border-border/60 bg-muted/40 px-4 py-3">
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Un hadith à retenir</p>
      <div className="mt-2">
        <HadithCard h={h} dua={DUA_BY_HADITH.get(h.n)} />
      </div>
      <div className="mt-3 flex items-center justify-end gap-1 border-t border-border/60 pt-1.5">
        <ListenButton
          key={h.n}
          className="mr-1"
          segments={() => [
            { text: h.ar, lang: "ar" },
            { text: h.fr, lang: "fr" },
          ]}
        />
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
