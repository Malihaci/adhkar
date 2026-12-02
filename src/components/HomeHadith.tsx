import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DUA_POOL, type DuaMoment } from "@/data/dua-du-moment";

/** Hadiths authentiques (Al-Bukhārī, Muslim) : deux par jour. */
const HADITHS: DuaMoment[] = DUA_POOL.filter((d) => d.kind === "hadith");

/** Numéro du jour (jours depuis l'époque, calendrier local). */
function dayNumber(now: Date): number {
  const utc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.floor(utc / 86400000);
}

/** Libellé du jour relatif à aujourd'hui. */
function dayLabel(delta: number): string {
  if (delta === 0) return "Aujourd'hui";
  if (delta === 1) return "Demain";
  if (delta === -1) return "Hier";
  return delta > 0 ? `Dans ${delta} jours` : `Il y a ${-delta} jours`;
}

/** Hadith authentique : 2 par jour. Chaque flèche passe au hadith suivant ou
 * précédent ; la liste continue d'un jour à l'autre. */
export function HomeHadith({ now }: { now: Date }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const n = HADITHS.length;
  if (n === 0) return null;
  const today = dayNumber(now) * 2; // premier hadith du jour
  const g = today + step; // position globale dans la suite
  const item = HADITHS[((g % n) + n) % n];
  const pos = ((g % 2) + 2) % 2; // 0 = 1er du jour, 1 = 2e du jour
  const dayDelta = Math.floor(g / 2) - Math.floor(today / 2);
  const go = (d: number) => {
    setStep((s) => s + d);
    setOpen(false);
  };
  return (
    <section
      aria-label="Hadith authentique"
      className="rounded-2xl border border-border/60 bg-muted/40 px-4 py-3"
    >
      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
        <span>Hadith authentique · {dayLabel(dayDelta)}</span>
        <span className="shrink-0 font-normal tabular-nums">{pos + 1} / 2</span>
      </div>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="block w-full text-left">
        <span
          lang="ar"
          dir="rtl"
          className="mt-1 block py-2 text-center font-arabic text-[1.2rem] leading-[2.2] text-foreground"
        >
          {item.arabic}
        </span>
        <span className="block text-xs font-semibold text-foreground">{item.source}</span>
        {item.narrator && (
          <span className="block text-xs text-muted-foreground">Rapporté par {item.narrator}</span>
        )}
        <span className="mt-2 block text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          Signification
        </span>
        <span className="block text-[13px] leading-snug text-foreground">{item.french}</span>
        {open && <span className="mt-2 block text-xs leading-snug text-muted-foreground">{item.note}</span>}
      </button>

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

      <div className="mt-2 flex items-center justify-end gap-1 border-t border-border/60 pt-1.5">
        <button
          type="button"
          aria-label="Hadith précédent"
          onClick={() => go(-1)}
          className="grid size-9 place-items-center rounded-full border border-border bg-background/60 text-primary active:scale-95"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          aria-label="Hadith suivant"
          onClick={() => go(1)}
          className="grid size-9 place-items-center rounded-full border border-border bg-background/60 text-primary active:scale-95"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </section>
  );
}
