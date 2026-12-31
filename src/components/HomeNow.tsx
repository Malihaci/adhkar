import { Link } from "@tanstack/react-router";
import { Bookmark, BookOpen, ChevronRight, Headphones } from "lucide-react";
import { morningAdhkar, eveningAdhkar } from "@/data/adhkar";
import { coucherAdhkar } from "@/data/adhkar-occasions";
import { SURAH_NAMES } from "@/data/surah-names";
import { useLocalState } from "@/lib/storage";
import { daysElapsedSince, effectiveSchedule, isUpcoming, getWirdResumeTarget, type WirdState } from "@/lib/khatma";
import { adhkarStatus } from "@/lib/todayState";
import type { AdhkarMoment } from "@/lib/dayPeriod";

const RECENT_MS = 36 * 3_600_000;

const DHIKR_META = {
  morning: { label: "Adhkār du matin", sub: "Pour bien commencer la journée", to: "/matin" },
  evening: { label: "Adhkār du soir", sub: "Pour bien finir la journée", to: "/soir" },
  sleep: { label: "Adhkār avant de dormir", sub: "Avant le coucher", to: "/coucher" },
} as const;

/** Bouton principal : or un peu plus soutenu que la carte. */
const CTA =
  "flex h-12 shrink-0 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--gold)_85%,transparent)] bg-[color-mix(in_srgb,var(--gold)_75%,var(--card))] px-4 text-[15px] font-semibold text-[var(--gold-foreground)] transition duration-150 active:scale-[0.99]";

interface Hero {
  title: string;
  sub: string;
  /** 0–100 : barre de progression, seulement quand c'est commencé. */
  pct?: number;
  cta: string;
  to: string;
  search?: Record<string, unknown>;
  /** Adhkār avec récitation enregistrée : bouton casque à côté du bouton principal. */
  listen?: "morning" | "evening";
}

/**
 * Haut de l'accueil v2 : UNE seule action prioritaire (« À faire maintenant »)
 * puis « Continuer ma lecture ». Mêmes règles que l'ancien HomeToday et que les
 * notifications (src/lib/todayState.ts) : dhikr du moment tant qu'il n'est pas
 * terminé, sinon Lecture du jour, sinon lecture restée en attente. Aucune
 * heure de prière n'est affichée ici (décision de l'utilisateur).
 */
export function HomeNow({
  counts,
  moment,
}: {
  counts: Record<string, number>;
  moment: AdhkarMoment;
}) {
  const [wird] = useLocalState<WirdState | null>("adhkar:wird", null);
  const [lastPage] = useLocalState<number>("quran-last-page", 1);
  const [lastAt] = useLocalState<number>("quran-last-read-at", 0);
  const [lastSurah] = useLocalState<{ page: number; surah: number } | null>("quran-last-surah", null);

  const dhikrList =
    moment === "morning" ? morningAdhkar : moment === "evening" ? eveningAdhkar : moment === "sleep" ? coucherAdhkar : null;
  const status = dhikrList ? adhkarStatus(dhikrList, counts) : null;
  const meta = moment ? DHIKR_META[moment] : null;

  let overdue: { day: number; startPage: number; endPage: number; yesterday: boolean } | null = null;
  let today: { day: number; startPage: number; endPage: number } | null = null;
  if (wird && !isUpcoming(wird)) {
    const schedule = effectiveSchedule(wird);
    const next = wird.lastCompletedDay + 1;
    const elapsed = daysElapsedSince(wird.startDateISO);
    const expected = Number.isFinite(elapsed) ? Math.min(elapsed + 1, schedule.length) : next;
    if (next <= schedule.length) {
      const late = next < expected ? schedule.find((d) => d.day === next) : undefined;
      if (late) overdue = { ...late, yesterday: next === expected - 1 };
      const cur = schedule.find((d) => d.day === expected);
      if (cur && wird.lastCompletedDay < expected) today = cur;
    }
  }

  const hero: Hero | null =
    status && !status.done && meta && moment
      ? {
          title: meta.label,
          sub: status.started ? `${status.completed} sur ${status.total} faits` : `${status.total} invocations`,
          pct: status.started ? status.pct : undefined,
          cta: status.started ? "Continuer" : "Commencer",
          to: meta.to,
          listen: moment === "morning" || moment === "evening" ? moment : undefined,
          search: moment === "morning" || moment === "evening" ? { i: status.firstUndoneIndex ?? 0 } : undefined,
        }
      : null;

  // Lecture du jour (Wird) : toujours sur sa propre carte, à côté des adhkār.
  const reading = today ?? overdue;
  const totalDays = wird ? effectiveSchedule(wird).length : 0;

  // « Continuer » : seulement si le Coran a été lu récemment et que la Lecture
  // du jour ne propose pas déjà la même chose.
  const showResume =
    !!lastAt && Date.now() - lastAt <= RECENT_MS && lastPage > 1 && !getWirdResumeTarget(wird, lastPage);
  // Marque-page manuel (posé depuis la lecture du Mushaf) : prioritaire sur « Continuer ».
  const [bookmark] = useLocalState<{ key?: string; page?: number } | null>("nm-quran-bookmark", null);
  const [bmSurah, bmAyah] = (bookmark?.key ?? "").split(":").map(Number);
  const hasBookmark = !!bookmark?.page && bmSurah >= 1 && bmSurah <= 114 && bmAyah >= 1;
  const surahName =
    lastSurah && lastSurah.page === lastPage ? SURAH_NAMES[lastSurah.surah - 1] : undefined;

  if (!hero && !reading && !showResume && !hasBookmark) return null;

  return (
    <section aria-label="À faire maintenant" className="space-y-3">
      {hero && (
        <div className="rounded-[24px] border border-[color-mix(in_srgb,var(--gold)_45%,transparent)] bg-[color-mix(in_srgb,var(--gold)_20%,var(--card))] p-4 shadow-[var(--shadow-elevated)]">
          <div className="flex items-center gap-2.5">
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-[1.35rem] font-semibold leading-tight text-foreground">{hero.title}</h2>
              <p className="mt-0.5 text-[13px] text-muted-foreground">{hero.sub}</p>
            </div>
            {hero.listen && (
              <Link
                to="/ecoute"
                search={{ m: hero.listen }}
                aria-label={`Écouter les ${hero.title}`}
                className="grid size-12 shrink-0 place-items-center rounded-full border border-[color-mix(in_srgb,var(--gold)_85%,transparent)] bg-card text-[var(--gold-foreground)] dark:text-gold transition duration-150 active:scale-95"
              >
                <Headphones className="size-[22px]" aria-hidden />
              </Link>
            )}
            <Link to={hero.to} search={hero.search as never} className={CTA}>
              {hero.cta}
            </Link>
          </div>
          {hero.pct !== undefined && (
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--gold)_30%,transparent)]" aria-hidden>
              <div
                className="h-full rounded-full bg-[var(--gold)] transition-[width] duration-300"
                style={{ width: `${Math.max(hero.pct, 4)}%` }}
              />
            </div>
          )}
        </div>
      )}
      {reading && wird && (
        <div className="surface-card rounded-[24px] p-4">
          <div className="flex items-center gap-2.5">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
              <BookOpen className="size-[22px]" aria-hidden />
            </span>
            <Link to="/wird" className="min-w-0 flex-1">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {today ? "Lecture du jour · Wird" : "En attente · Wird"}
              </span>
              <span className="block text-[17px] font-bold leading-tight text-foreground">
                Pages {reading.startPage} → {reading.endPage}
              </span>
              <span className="block text-[13px] text-muted-foreground">
                Jour {reading.day} sur {totalDays}
              </span>
            </Link>
            <Link
              to="/quran/page/$page"
              params={{ page: String(reading.startPage) }}
              search={{ end: reading.endPage, shared: "wird" } as never}
              className="flex h-12 shrink-0 items-center rounded-full bg-primary px-5 text-[15px] font-semibold text-primary-foreground transition active:scale-95"
            >
              Lire
            </Link>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-primary/15" aria-hidden>
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${(wird.lastCompletedDay / totalDays) * 100}%` }}
            />
          </div>
        </div>
      )}
      {hasBookmark ? (
        <Link
          to="/quran/page/$page"
          params={{ page: String(bookmark!.page) }}
          aria-label="Mon marque-page"
          className="surface-card flex min-h-[3.25rem] items-center gap-3 rounded-[20px] px-4 py-2 transition duration-150 active:scale-[0.99]"
        >
          <Bookmark className="size-5 shrink-0 fill-current text-[var(--gold)]" aria-hidden />
          <span className="min-w-0 flex-1 truncate text-[15px] text-muted-foreground">
            <b className="font-semibold text-foreground">{SURAH_NAMES[bmSurah - 1]} {bmAyah}</b> · page {bookmark!.page}
          </span>
          <ChevronRight className="size-5 shrink-0 text-primary" aria-hidden />
        </Link>
      ) : (
        showResume && (
          <Link
            to="/quran/page/$page"
            params={{ page: String(lastPage) }}
            aria-label="Continuer ma lecture"
            className="surface-card flex min-h-[3.25rem] items-center gap-3 rounded-[20px] px-4 py-2 transition duration-150 active:scale-[0.99]"
          >
            <BookOpen className="size-5 shrink-0 text-primary" aria-hidden />
            <span className="min-w-0 flex-1 truncate text-[15px] font-semibold text-foreground">
              {surahName ? `${surahName} · page ${lastPage}` : `Page ${lastPage} du Mushaf`}
            </span>
            <ChevronRight className="size-5 shrink-0 text-primary" aria-hidden />
          </Link>
        )
      )}
    </section>
  );
}
