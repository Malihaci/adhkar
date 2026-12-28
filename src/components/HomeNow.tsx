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

/** Bouton principal : or un peu plus soutenu que la carte (fond or aussi), texte brun (même teinte clair/sombre via les jetons `--gold`). */
const CTA =
  "flex h-[52px] w-full items-center justify-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--gold)_85%,transparent)] bg-[color-mix(in_srgb,var(--gold)_75%,var(--card))] text-[17px] font-semibold text-[var(--gold-foreground)] transition duration-150 active:scale-[0.99]";

interface Hero {
  title: string;
  sub: string;
  /** 0–100 : barre de progression, seulement quand c'est commencé. */
  pct?: number;
  cta: string;
  to: string;
  params?: Record<string, string>;
  search?: Record<string, unknown>;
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

  let hero: Hero | null = null;
  if (status && !status.done && meta && moment) {
    hero = {
      title: meta.label,
      sub: status.started
        ? `${status.completed} sur ${status.total} faits`
        : `${meta.sub} · ${status.total} invocations`,
      pct: status.started ? status.pct : undefined,
      cta: status.started ? "Continuer" : "Commencer",
      to: meta.to,
      search: moment === "morning" || moment === "evening" ? { i: status.firstUndoneIndex ?? 0 } : undefined,
    };
  } else if (today) {
    hero = {
      title: "Lecture du jour",
      sub: `Pages ${today.startPage} → ${today.endPage}`,
      cta: "Lire",
      to: "/quran/page/$page",
      params: { page: String(today.startPage) },
      search: { end: today.endPage, shared: "wird" },
    };
  } else if (overdue) {
    hero = {
      title: overdue.yesterday ? "Lecture d'hier, non lue" : `Lecture restée en attente · jour ${overdue.day}`,
      sub: `Pages ${overdue.startPage} → ${overdue.endPage}`,
      cta: "Lire",
      to: "/quran/page/$page",
      params: { page: String(overdue.startPage) },
      search: { end: overdue.endPage, shared: "wird" },
    };
  }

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

  return (
    <section aria-label="À faire maintenant" className="space-y-3">
      {hero && (
        <div className="rounded-[28px] border border-[color-mix(in_srgb,var(--gold)_45%,transparent)] bg-[color-mix(in_srgb,var(--gold)_20%,var(--card))] p-5 relative">
          <Link
            to="/ecoute-sourates"
            aria-label="Écouter le Coran"
            className="absolute end-4 top-4 flex w-16 flex-col items-center gap-1 text-[var(--gold-foreground)] transition active:scale-95"
          >
            <span className="grid size-14 place-items-center rounded-full border border-[color-mix(in_srgb,var(--gold)_60%,transparent)] bg-card shadow-sm">
              <Headphones className="size-6" aria-hidden />
            </span>
            <span className="text-[11px] font-semibold leading-tight">Écouter</span>
          </Link>
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--gold-foreground)]/80">À faire maintenant</p>
          <h2 className="mt-2 pe-20 font-display text-[1.7rem] font-semibold leading-tight text-foreground">{hero.title}</h2>
          <p className="mt-1.5 pe-20 text-[15px] leading-snug text-muted-foreground">{hero.sub}</p>
          {hero.pct !== undefined && (
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--gold)_30%,transparent)]" aria-hidden>
              <div
                className="h-full rounded-full bg-[var(--gold)] transition-[width] duration-300"
                style={{ width: `${Math.max(hero.pct, 4)}%` }}
              />
            </div>
          )}
          <Link
            to={hero.to}
            params={hero.params as never}
            search={hero.search as never}
            className={`${CTA} ${hero.pct !== undefined ? "mt-4" : "mt-5"}`}
          >
            {hero.cta}
            <ChevronRight className="size-5" aria-hidden />
          </Link>
        </div>
      )}
      {!hero && (
        <Link
          to="/ecoute-sourates"
          className="surface-card flex min-h-[4.5rem] items-center gap-3.5 rounded-[20px] px-3.5 py-3 transition duration-150 active:scale-[0.99]"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
            <Headphones className="size-[22px]" aria-hidden />
          </span>
          <span className="min-w-0 flex-1 text-[17px] font-semibold leading-tight text-foreground">Écouter le Coran</span>
          <ChevronRight className="size-5 shrink-0 text-primary" aria-hidden />
        </Link>
      )}
      {hasBookmark ? (
        <Link
          to="/quran/page/$page"
          params={{ page: String(bookmark!.page) }}
          className="surface-card flex min-h-[4.5rem] items-center gap-3.5 rounded-[20px] px-3.5 py-3 transition duration-150 active:scale-[0.99]"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--gold)]/15 text-[var(--gold)]">
            <Bookmark className="size-[22px] fill-current" aria-hidden />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Mon marque-page</span>
            <span className="mt-0.5 block text-[17px] font-semibold leading-tight text-foreground">
              {SURAH_NAMES[bmSurah - 1]} · āyah {bmAyah} · page {bookmark!.page}
            </span>
          </span>
          <ChevronRight className="size-5 shrink-0 text-primary" aria-hidden />
        </Link>
      ) : (
        showResume && (
        <Link
          to="/quran/page/$page"
          params={{ page: String(lastPage) }}
          className="surface-card flex min-h-[4.5rem] items-center gap-3.5 rounded-[20px] px-3.5 py-3 transition duration-150 active:scale-[0.99]"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
            <BookOpen className="size-[22px]" aria-hidden />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Continuer</span>
            <span className="mt-0.5 block text-[17px] font-semibold leading-tight text-foreground">
              {surahName ? `${surahName} · page ${lastPage}` : `Page ${lastPage} du Mushaf`}
            </span>
          </span>
          <ChevronRight className="size-5 shrink-0 text-primary" aria-hidden />
        </Link>
        )
      )}
    </section>
  );
}
