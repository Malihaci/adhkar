import type { HadithCourt } from "@/data/hadith-court";

/** Carte d'un hadith court : texte arabe, source, traduction, leçon à retenir,
 * et action à appliquer à partir d'aujourd'hui. Sans navigation : les flèches
 * sont fournies par l'appelant. */
export function HadithCard({ h }: { h: HadithCourt }) {
  return (
    <article className="space-y-3">
      <p lang="ar" dir="rtl" className="py-2 text-center font-arabic text-[1.2rem] leading-[2.2] text-foreground">
        {h.ar}
      </p>
      <p className="text-xs font-semibold text-foreground">Al-Bukhārī {h.n}</p>
      <p className="text-[13px] leading-snug text-foreground">{h.fr}</p>

      <div className="rounded-xl bg-background/70 px-3 py-2.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">À retenir</p>
        <p className="mt-1 text-[13px] leading-snug text-foreground">{h.lesson}</p>
      </div>

      <div className="rounded-xl border border-primary/20 bg-primary/5 px-3 py-2.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">Action à partir d'aujourd'hui</p>
        <p className="mt-1 text-[13px] leading-snug text-foreground">{h.action}</p>
      </div>
    </article>
  );
}
