import { Link } from "@tanstack/react-router";

/**
 * « Ma progression du jour » (accueil) : avancement des adhkār du matin.
 * Remplace la carte « Prochaine prière » (horaires non vérifiés, masqués).
 * Les chiffres viennent de la même progression du jour que « À faire aujourd'hui ».
 */
export function DayProgressCard({ done, total }: { done: number; total: number }) {
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <section
      aria-label="Ma progression du jour"
      className="surface-card flex flex-col gap-3 rounded-2xl px-4 py-4"
    >
      <div className="flex items-center gap-3">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-gold/15">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            aria-hidden="true"
            className="text-gold"
          >
            <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
          </svg>
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="text-[17px] font-bold text-foreground">Ma progression du jour</span>
          <span className="text-sm text-muted-foreground">
            Adhkār du matin · {done} sur {total} faits
          </span>
        </div>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-gold/15"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-label="Avancement des adhkār du matin"
      >
        <div className="h-full rounded-full bg-gold" style={{ width: `${pct}%` }} />
      </div>
      <Link
        to="/matin"
        className="self-end rounded-full bg-gold/15 px-4 py-2 text-[15px] font-bold text-gold"
      >
        Reprendre
      </Link>
    </section>
  );
}
