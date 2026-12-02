import { useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { duaListFor } from "@/data/dua-du-moment";

/** Libellé du jour, ex. « Mercredi ». */
function weekdayLabel(now: Date): string {
  const name = now.toLocaleDateString("fr-FR", { weekday: "long" });
  return name.charAt(0).toUpperCase() + name.slice(1);
}

/** Doua du jour : choisie selon le moment et le jour (vendredi : prière sur le Prophète ﷺ).
 * Uniquement des invocations ; les hadiths ont leur bloc. Replié par défaut ;
 * les flèches parcourent la liste du moment. */
export function HomeDua({ now }: { now: Date }) {
  const [open, setOpen] = useState(false);
  const [offset, setOffset] = useState(0);
  const list = duaListFor(now).filter((d) => d.kind === "dua");
  const n = list.length;
  const index = ((offset % n) + n) % n;
  const item = list[index];
  const go = (step: number) => {
    setOffset((o) => o + step);
    setOpen(false);
  };
  return (
    <section
      aria-label="Doua du jour"
      className="rounded-2xl border border-border/60 bg-muted/40 px-4 py-3"
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="block w-full text-left"
      >
        <span className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          <span>Doua du jour · {weekdayLabel(now)}</span>
          <span className="flex shrink-0 items-center gap-2 font-normal tabular-nums">
            {index + 1} / {n}
            <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
          </span>
        </span>
        {item.reason && (
          <span className="mt-1 inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold normal-case tracking-normal text-primary">
            {item.reason}
          </span>
        )}
        <span
          lang="ar"
          dir="rtl"
          className={cn(
            "mt-1 block py-2 text-center font-arabic text-[1.2rem] leading-[2.2] text-foreground",
            !open && "line-clamp-2",
          )}
        >
          {item.arabic}
        </span>
      </button>
      <button type="button" onClick={() => setOpen((o) => !o)} className="mt-1 block w-full text-left">
        <p className={cn("text-[13px] leading-snug text-foreground", !open && "line-clamp-2")}>
          {item.french}
        </p>
        {open && (
          <div className="mt-3 space-y-2 rounded-xl bg-background/70 px-3 py-2.5 text-xs leading-snug">
            {item.narrator && (
              <p>
                <span className="font-semibold text-foreground">Rapporté par : </span>
                <span className="text-muted-foreground">{item.narrator}</span>
              </p>
            )}
            <p>
              <span className="font-semibold text-foreground">Quand la dire et contexte : </span>
              <span className="text-muted-foreground">{item.note}</span>
            </p>
          </div>
        )}
      </button>
      <div className="mt-2 flex items-center justify-between gap-2 border-t border-border/60 pt-1.5">
        <p className="min-w-0 text-[11px] text-muted-foreground">{item.source}</p>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            aria-label="Doua précédente"
            onClick={() => go(-1)}
            className="grid size-9 place-items-center rounded-full border border-border bg-background/60 text-primary active:scale-95"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Doua suivante"
            onClick={() => go(1)}
            className="grid size-9 place-items-center rounded-full border border-border bg-background/60 text-primary active:scale-95"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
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
    </section>
  );
}
