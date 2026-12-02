import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DUA_POOL } from "@/data/dua-du-moment";

/** Hadiths authentiques (Al-Bukhārī, Muslim) de l'application. */
const HADITHS = DUA_POOL.filter((d) => d.kind === "hadith");

/** Numéro du jour (jours depuis l'époque, calendrier local). */
function dayNumber(now: Date): number {
  return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
}

/** Hadith authentique. Le premier affiché est celui du matin (avant 12h) ou de
 * l'après-midi ; les flèches parcourent toute la liste, d'un hadith à l'autre. */
export function HomeHadith({ now }: { now: Date }) {
  const [step, setStep] = useState(0);
  const n = HADITHS.length;
  if (n === 0) return null;
  const start = dayNumber(now) * 2 + (now.getHours() >= 12 ? 1 : 0);
  const item = HADITHS[(((start + step) % n) + n) % n];
  return (
    <section aria-label="Hadith authentique" className="rounded-2xl border border-border/60 bg-muted/40 px-4 py-3">
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Hadith authentique</p>

      <p lang="ar" dir="rtl" className="mt-2 py-2 text-center font-arabic text-[1.2rem] leading-[2.2] text-foreground">
        {item.arabic}
      </p>
      <p className="text-xs font-semibold text-foreground">{item.source}</p>
      {item.narrator && <p className="text-xs text-muted-foreground">Rapporté par {item.narrator}</p>}

      <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Signification</p>
      <p className="text-[13px] leading-snug text-foreground">{item.french}</p>
      <p className="mt-2 text-xs leading-snug text-muted-foreground">{item.note}</p>

      {item.actions && item.actions.length > 0 && (
        <div className="mt-3 rounded-xl border border-primary/20 bg-primary/5 px-3 py-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">À mettre en pratique</p>
          <ul className="mt-1.5 space-y-1 text-[13px] leading-snug text-foreground">
            {item.actions.map((a) => (
              <li key={a} className="flex gap-2">
                <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-primary" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {item.dua && (
        <div className="mt-3 rounded-xl bg-background/70 px-3 py-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gold">Doua associée</p>
          <p lang="ar" dir="rtl" className="mt-1 text-center font-arabic text-[1.15rem] leading-[2.2] text-foreground">
            {item.dua.arabic}
          </p>
          <p className="mt-1 text-[13px] leading-snug text-foreground">{item.dua.french}</p>
          <p className="mt-1.5 text-[11px] text-muted-foreground">{item.dua.source}</p>
        </div>
      )}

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
