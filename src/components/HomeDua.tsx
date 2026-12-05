import { useEffect, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { duaListFor, type DuaMoment } from "@/data/dua-du-moment";
import { pickForThisVisit } from "@/lib/rotation";

/** Formules de dhikr (louange, remémoration) qui ne sont pas des douas. */
const DHIKR_IDS = new Set(["hawqala", "hasbunallah"]);

/** Un adhkār de l'application (matin, soir, réveil…) est un dhikr, sauf les invocations tirées du Coran. */
function isDhikr(d: DuaMoment): boolean {
  return DHIKR_IDS.has(d.id) || (!!d.category && d.category !== "dua_coran");
}

/** Doua / dhikr du moment : change à chaque ouverture de l'application, en
 * montrant d'abord ce qui a sa place maintenant et pas encore vu (vendredi :
 * prière sur le Prophète ﷺ). Tout le bloc se replie et se déploie avec la
 * flèche du titre ; les flèches précédente et suivante sont en bas du bloc. */
export function HomeDua({ now }: { now: Date }) {
  const [open, setOpen] = useState(true);
  const [offset, setOffset] = useState(0);
  const [startId, setStartId] = useState<string | null>(null);
  const list = duaListFor(now).filter((d) => d.kind === "dua");
  const n = list.length;
  // Choix fait une fois au montage (lecture du stockage local, côté client).
  useEffect(() => {
    const ids = duaListFor(new Date()).filter((d) => d.kind === "dua").map((d) => d.id);
    setStartId(ids[pickForThisVisit("dua", ids)] ?? null);
  }, []);
  if (n === 0 || startId === null) return null;
  const start = Math.max(0, list.findIndex((d) => d.id === startId));
  const item = list[(((start + offset) % n) + n) % n];
  const dhikr = isDhikr(item);
  return (
    <section aria-label={dhikr ? "Dhikr du moment" : "Doua du moment"} className="rounded-2xl border border-border/60 bg-muted/40 px-4 py-3">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground"
      >
        <span>{dhikr ? "Dhikr du moment" : "Doua du moment"}</span>
        <ChevronDown className={cn("size-4 shrink-0 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div className="mt-2">
          <p lang="ar" dir="rtl" className="py-2 text-center font-arabic text-[1.2rem] leading-[2.2] text-foreground">
            {item.arabic}
          </p>
          <p className="text-[13px] leading-snug text-foreground">{item.french}</p>
          <p className="mt-2 text-[11px] text-muted-foreground">{item.source}</p>
          {item.narrator && (
            <p className="mt-1 text-xs text-muted-foreground">Rapporté par {item.narrator}</p>
          )}
          <p className="mt-2 text-xs leading-snug text-muted-foreground">
            <span className="font-semibold text-foreground">Quand la dire et contexte : </span>
            {item.note}
          </p>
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
        </div>
      )}

      <div className="mt-3 flex items-center justify-end gap-1 border-t border-border/60 pt-1.5">
        <button
          type="button"
          aria-label="Précédent"
          onClick={() => setOffset((o) => o - 1)}
          className="grid size-9 place-items-center rounded-full border border-border bg-background/60 text-primary active:scale-95"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          aria-label="Suivant"
          onClick={() => setOffset((o) => o + 1)}
          className="grid size-9 place-items-center rounded-full border border-border bg-background/60 text-primary active:scale-95"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </section>
  );
}
