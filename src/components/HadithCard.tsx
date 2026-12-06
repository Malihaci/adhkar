import { ListenButton } from "@/components/ListenButton";
import type { HadithCourt } from "@/data/hadith-court";

/** Doua associée au hadith : orientation pour l'invocation (Coran, Prophète, Compagnon). */
export interface HadithDua {
  arabic: string;
  french: string;
  source: string;
}

/** Carte d'un hadith : corps du hadith, explication, quand le mettre en pratique,
 * action à appliquer, et doua associée quand elle existe. Sans navigation : les
 * flèches sont fournies par l'appelant. */
export function HadithCard({ h, dua }: { h: HadithCourt; dua?: HadithDua }) {
  return (
    <article className="space-y-3">
      <p lang="ar" dir="rtl" className="py-2 text-center font-arabic text-[1.2rem] leading-[2.2] text-foreground">
        {h.ar}
      </p>
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold text-foreground">Al-Bukhārī {h.n}</p>
        <ListenButton
          segments={() => [
            { text: h.ar, lang: "ar" },
            { text: h.fr, lang: "fr" },
          ]}
        />
      </div>
      <p className="text-[13px] leading-snug text-foreground">{h.fr}</p>

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Explication</p>
        <p className="mt-1 text-[13px] leading-snug text-foreground">{h.lesson}</p>
      </div>

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Quand</p>
        <p className="mt-1 text-[13px] leading-snug text-foreground">{h.quand}</p>
      </div>

      <div className="rounded-xl border border-primary/20 bg-primary/5 px-3 py-2.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">À mettre en pratique</p>
        <p className="mt-1 text-[13px] leading-snug text-foreground">{h.action}</p>
      </div>

      <p className="text-[11px] leading-snug text-muted-foreground">
        Explication, « Quand » et action : rédigées par l'application, sans source savante —
        brouillon à relire.
      </p>

      {dua && (
        <div className="rounded-xl bg-background/70 px-3 py-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gold">Doua associée</p>
          <p lang="ar" dir="rtl" className="mt-1 text-center font-arabic text-[1.15rem] leading-[2.2] text-foreground">
            {dua.arabic}
          </p>
          <p className="mt-1 text-[13px] leading-snug text-foreground">{dua.french}</p>
          <p className="mt-1.5 text-[11px] text-muted-foreground">{dua.source}</p>
        </div>
      )}
    </article>
  );
}
