import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { BookOpen, CalendarDays, Check, Shuffle, X } from "lucide-react";
import type { ReactNode } from "react";
import { addDaysISO, redistributeLate, todayISO, type WirdDay, type WirdState } from "@/lib/khatma";

const ROW = "flex w-full items-center gap-3 border-t border-border/70 py-3 text-left transition active:bg-primary/5";

function Dot({ children, solid }: { children: ReactNode; solid?: boolean }) {
  return (
    <span
      className={`grid size-10 shrink-0 place-items-center rounded-full ${solid ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"}`}
    >
      {children}
    </span>
  );
}

function Text({ title, sub }: { title: string; sub: string }) {
  return (
    <span className="min-w-0 flex-1">
      <span className="block text-[15px] font-semibold text-foreground">{title}</span>
      <span className="block text-[13px] text-muted-foreground">{sub}</span>
    </span>
  );
}

/** « Aujourd'hui », « Hier »… d'après la date prévue pour ce jour du programme. */
function dayLabel(startISO: string, day: number): string {
  const date = addDaysISO(startISO, day - 1);
  const today = todayISO();
  if (date === today) return "Aujourd'hui";
  if (date === addDaysISO(today, -1)) return "Hier";
  if (date === addDaysISO(today, -2)) return "Avant-hier";
  return new Date(date + "T00:00:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
}

/**
 * Volet « Ma lecture » : les jours à lire, du plus ancien au plus récent (la
 * lecture se valide dans cet ordre), puis « Déjà lu », répartir le retard et
 * le programme.
 */
export function HomeWirdSheet({
  wird,
  days,
  resumePage,
  onClose,
  onMarkRead,
  onRedistribute,
}: {
  wird: WirdState;
  /** Jours non lus jusqu'à aujourd'hui, le plus ancien d'abord (au moins un). */
  days: WirdDay[];
  resumePage: number;
  onClose: () => void;
  onMarkRead: (day: number) => void;
  onRedistribute: (next: WirdState) => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const first = days[0]!;
  const last = days[days.length - 1]!;
  const late = days.length - 1;
  const lastIsToday = addDaysISO(wird.startDateISO, last.day - 1) === todayISO();
  const spread = redistributeLate(wird);

  return (
    <div className="fixed inset-0 z-[60] bg-black/40" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Ma lecture"
        onClick={(e) => e.stopPropagation()}
        className="absolute inset-x-0 bottom-0 mx-auto flex max-h-[85dvh] max-w-3xl flex-col rounded-t-[28px] border-t border-border bg-card shadow-[var(--shadow-elevated)]"
      >
        <div className="flex items-start justify-between gap-2 px-5 pb-2 pt-4">
          <div>
            <h2 className="font-display text-[1.4rem] font-semibold leading-tight text-foreground">Ma lecture</h2>
            <p className="text-[13px] text-muted-foreground">
              {late > 0 ? `Retard de ${late} jour${late > 1 ? "s" : ""} : commence par le plus ancien.` : "Lecture du jour"}
            </p>
          </div>
          <button
            type="button"
            aria-label="Fermer"
            onClick={onClose}
            className="grid size-11 place-items-center rounded-full text-muted-foreground active:scale-95"
          >
            <X className="size-5" />
          </button>
        </div>
        <div className="overflow-y-auto px-5 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <Link
            to="/quran/page/$page"
            params={{ page: String(resumePage) }}
            search={{ end: first.endPage, shared: "wird" } as never}
            className={ROW}
          >
            <Dot solid>
              <BookOpen className="size-5" aria-hidden />
            </Dot>
            <Text
              title={`${dayLabel(wird.startDateISO, first.day)} : pages ${first.startPage} → ${first.endPage}`}
              sub={resumePage > first.startPage ? `Reprendre page ${resumePage}` : "Commencer ici"}
            />
          </Link>
          {days.slice(1).map((d) => (
            <div key={d.day} className={`${ROW} opacity-60`}>
              <span className="w-10 shrink-0 text-center text-[13px] font-semibold text-muted-foreground">puis</span>
              <Text
                title={`${dayLabel(wird.startDateISO, d.day)} : pages ${d.startPage} → ${d.endPage}`}
                sub={`Jour ${d.day}`}
              />
            </div>
          ))}
          <p className="pb-1 pt-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Autres choix</p>
          {late > 0 && lastIsToday && (
            <button type="button" className={ROW} onClick={() => onMarkRead(last.day - 1)}>
              <Dot>
                <Check className="size-5" aria-hidden />
              </Dot>
              <Text title="Déjà lu jusqu'à hier" sub="Sur mon Mushaf : il reste la lecture d'aujourd'hui" />
            </button>
          )}
          <button type="button" className={ROW} onClick={() => onMarkRead(last.day)}>
            <Dot>
              <Check className="size-5" aria-hidden />
            </Dot>
            <Text title={late > 0 ? "Déjà lu, aujourd'hui aussi" : "Déjà lu"} sub="Sur mon Mushaf : je suis à jour" />
          </button>
          {late > 0 && spread !== wird && (
            <button type="button" className={ROW} onClick={() => onRedistribute(spread)}>
              <Dot>
                <Shuffle className="size-5" aria-hidden />
              </Dot>
              <Text title="Répartir le retard" sub="Des portions un peu plus grandes chaque jour" />
            </button>
          )}
          <Link to="/wird" className={ROW}>
            <Dot>
              <CalendarDays className="size-5" aria-hidden />
            </Dot>
            <Text title="Voir mon programme" sub="Mon Wird" />
          </Link>
        </div>
      </div>
    </div>
  );
}
