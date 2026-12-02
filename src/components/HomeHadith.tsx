import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DUA_POOL } from "@/data/dua-du-moment";
import { loadBukhari, type BukhariHadith } from "@/lib/bukhari";

/** Gestes et douas déjà rédigés dans l'application, indexés par numéro de hadith
 * d'Al-Bukhārī (repris de la source de chaque entrée). */
const CURATED = new Map<number, (typeof DUA_POOL)[number]>();
for (const d of DUA_POOL) {
  if (d.kind !== "hadith") continue;
  const m = /Al-Bukhārī (\d+)/.exec(d.source);
  if (m) CURATED.set(Number(m[1]), d);
}

/** Numéro du jour (jours depuis l'époque, calendrier local). */
function dayNumber(now: Date): number {
  return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
}

/** Hadith authentique d'Al-Bukhārī. Le premier affiché change chaque jour, et
 * le matin (avant 12h) ou l'après-midi ; les flèches parcourent toute la liste.
 * Rien n'est affiché tant que le texte n'est pas chargé. */
export function HomeHadith({ now }: { now: Date }) {
  const [list, setList] = useState<BukhariHadith[]>([]);
  const [step, setStep] = useState(0);
  useEffect(() => {
    let alive = true;
    loadBukhari().then((l) => alive && setList(l));
    return () => {
      alive = false;
    };
  }, []);

  const start = dayNumber(now) * 2 + (now.getHours() >= 12 ? 1 : 0);
  const n = list.length;
  if (n === 0) return null;
  const item = list[(((start + step) % n) + n) % n];
  const extra = CURATED.get(item.n);

  return (
    <section aria-label="Hadith authentique" className="rounded-2xl border border-border/60 bg-muted/40 px-4 py-3">
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Hadith authentique</p>

      <p lang="ar" dir="rtl" className="mt-2 py-2 text-center font-arabic text-[1.2rem] leading-[2.2] text-foreground">
        {item.ar}
      </p>
      <p className="text-xs font-semibold text-foreground">Al-Bukhārī {item.n}</p>

      <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Signification</p>
      <p className="text-[13px] leading-snug text-foreground">{item.fr}</p>
      {extra?.note && <p className="mt-2 text-xs leading-snug text-muted-foreground">{extra.note}</p>}

      {extra?.actions && extra.actions.length > 0 && (
        <div className="mt-3 rounded-xl border border-primary/20 bg-primary/5 px-3 py-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">À mettre en pratique</p>
          <ul className="mt-1.5 space-y-1 text-[13px] leading-snug text-foreground">
            {extra.actions.map((a) => (
              <li key={a} className="flex gap-2">
                <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-primary" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {extra?.dua && (
        <div className="mt-3 rounded-xl bg-background/70 px-3 py-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gold">Doua associée</p>
          <p lang="ar" dir="rtl" className="mt-1 text-center font-arabic text-[1.15rem] leading-[2.2] text-foreground">
            {extra.dua.arabic}
          </p>
          <p className="mt-1 text-[13px] leading-snug text-foreground">{extra.dua.french}</p>
          <p className="mt-1.5 text-[11px] text-muted-foreground">{extra.dua.source}</p>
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
