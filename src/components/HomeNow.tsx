import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bookmark, BookOpen, ChevronRight, Headphones } from "lucide-react";
import { morningAdhkar, eveningAdhkar } from "@/data/adhkar";
import { coucherAdhkar } from "@/data/adhkar-occasions";
import { SURAH_NAMES } from "@/data/surah-names";
import { useLocalState } from "@/lib/storage";
import {
  daysElapsedSince,
  effectiveSchedule,
  getWirdResumeTarget,
  isUpcoming,
  prayersStillOpen,
  redistributeLate,
  splitLabel,
  type WirdState,
} from "@/lib/khatma";
import { PRAYER_LABELS, usePrayerTimings } from "@/lib/prayerTimes";
import { adhkarStatus } from "@/lib/todayState";
import type { AdhkarMoment } from "@/lib/dayPeriod";

const RECENT_MS = 36 * 3_600_000;

const DHIKR_META = {
  morning: { label: "Adhkār du matin", sub: "Pour bien commencer la journée", to: "/matin" },
  evening: { label: "Adhkār du soir", sub: "Pour bien finir la journée", to: "/soir" },
  sleep: { label: "Adhkār avant de dormir", sub: "Avant le coucher", to: "/coucher" },
} as const;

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
  const [wird, setWird] = useLocalState<WirdState | null>("adhkar:wird", null);
  const { timings } = usePrayerTimings();
  // « Déjà lu » (Mushaf papier) : choix des jours, puis possibilité d'annuler.
  const [asking, setAsking] = useState(false);
  const [undo, setUndo] = useState<WirdState | null>(null);
  const [lastPage] = useLocalState<number>("quran-last-page", 1);
  const [lastAt] = useLocalState<number>("quran-last-read-at", 0);
  const [lastSurah] = useLocalState<{ page: number; surah: number } | null>("quran-last-surah", null);

  const dhikrList =
    moment === "morning" ? morningAdhkar : moment === "evening" ? eveningAdhkar : moment === "sleep" ? coucherAdhkar : null;
  const status = dhikrList ? adhkarStatus(dhikrList, counts) : null;
  const meta = moment ? DHIKR_META[moment] : null;

  // Wird : toujours le plus ancien jour non lu (on lit le Coran dans l'ordre, et
  // c'est ce jour que la lecture valide). Rien si l'on est à jour.
  let reading: { day: number; startPage: number; endPage: number } | null = null;
  let lateDays = 0;
  let totalDays = 0;
  if (wird && !isUpcoming(wird)) {
    const schedule = effectiveSchedule(wird);
    totalDays = schedule.length;
    const next = wird.lastCompletedDay + 1;
    const elapsed = daysElapsedSince(wird.startDateISO);
    const expected = Number.isFinite(elapsed) ? Math.min(elapsed + 1, totalDays) : next;
    if (next <= expected) {
      reading = schedule.find((d) => d.day === next) ?? null;
      lateDays = expected - next;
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

  // Reprise dans la portion du jour : la dernière page ouverte, si elle y est.
  const resumePage = reading ? (lastPage > reading.startPage && lastPage <= reading.endPage ? lastPage : reading.startPage) : 1;
  const pagesLeft = reading ? reading.endPage - resumePage + 1 : 0;
  // Répartition sur les prières qui restent aujourd'hui.
  const openPrayers = timings ? prayersStillOpen(timings) : [];
  const afterPrayer =
    reading && openPrayers.length > 0 && pagesLeft > 1
      ? `Après ${PRAYER_LABELS[openPrayers[0]!]} : environ ${splitLabel(pagesLeft, openPrayers.length)} page${
          Math.ceil(pagesLeft / openPrayers.length) > 1 ? "s" : ""
        }`
      : null;
  // Avancement en pages (les jours répartis ne comptent pas comme lus).
  const firstPage = wird?.startPage ?? 1;
  const readPct = reading ? ((reading.startPage - firstPage) / (605 - firstPage)) * 100 : 0;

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

  /** Marque comme lus tous les jours jusqu'à `day`, sans ouvrir le Mushaf. */
  const markRead = (day: number) => {
    if (!wird) return;
    setUndo(wird);
    setAsking(false);
    setWird({ ...wird, lastCompletedDay: Math.min(totalDays, day) });
  };
  const choice = "min-h-11 rounded-full border border-primary/25 px-4 text-[13px] font-semibold text-primary active:scale-95";

  if (!hero && !reading && !showResume && !hasBookmark && !undo) return null;

  return (
    <section aria-label="À faire maintenant" className={`space-y-3 ${!hero && !reading ? "order-1" : ""}`}>
      {hero && (
        <div className="relative rounded-[24px] border border-[color-mix(in_srgb,var(--gold)_45%,transparent)] bg-[color-mix(in_srgb,var(--gold)_20%,var(--card))] p-4 shadow-[var(--shadow-elevated)] transition active:scale-[0.99]">
          <Link
            to={hero.to}
            search={hero.search as never}
            aria-label={`${hero.cta} : ${hero.title}`}
            className="absolute inset-0 rounded-[24px]"
          />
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
                className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full border border-[color-mix(in_srgb,var(--gold)_85%,transparent)] bg-card text-[var(--gold-foreground)] dark:text-gold transition duration-150 active:scale-95"
              >
                <Headphones className="size-[22px]" aria-hidden />
              </Link>
            )}
            <ChevronRight className="size-5 shrink-0 text-[var(--gold-foreground)] dark:text-gold" aria-hidden />
          </div>
          {hero.pct !== undefined && (
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--gold)_30%,transparent)]" aria-hidden>
              <div
                className="anim-grow h-full rounded-full bg-[var(--gold)] transition-[width] duration-300"
                style={{ width: `${Math.max(hero.pct, 4)}%` }}
              />
            </div>
          )}
        </div>
      )}
      {/* Carte « Coran » : la lecture du jour puis le marque-page (ou la reprise). */}
      {(reading && wird) || hasBookmark || showResume ? (
        <div className="surface-card divide-y divide-border/70 overflow-hidden rounded-[24px]">
          {reading && wird && (
            <Link
              to="/quran/page/$page"
              params={{ page: String(resumePage) }}
              search={{ end: reading.endPage, shared: "wird" } as never}
              className="flex items-center gap-2.5 px-4 py-3 transition active:bg-primary/5"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                <BookOpen className="size-[22px]" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  {lateDays > 0 ? `En retard de ${lateDays} jour${lateDays > 1 ? "s" : ""}` : "Wird"} · jour {reading.day} sur {totalDays}
                </span>
                <span className="block text-[17px] font-bold leading-tight text-foreground">
                  Pages {reading.startPage} → {reading.endPage}
                </span>
                <span className="block text-[13px] text-muted-foreground">
                  {resumePage > reading.startPage ? "Reste " : ""}
                  {pagesLeft} page{pagesLeft > 1 ? "s" : ""}
                  {resumePage > reading.startPage ? `, reprendre page ${resumePage}` : " à lire"}
                </span>
                {afterPrayer && <span className="block text-[13px] font-semibold text-primary">{afterPrayer}</span>}
                <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-primary/15" aria-hidden>
                  <span
                    className="anim-grow block h-full rounded-full bg-primary"
                    style={{ width: `${readPct}%` }}
                  />
                </span>
              </span>
              <ChevronRight className="size-5 shrink-0 text-muted-foreground" aria-hidden />
            </Link>
          )}
          {reading && wird && (
            <div className="flex flex-wrap items-center gap-2 px-4 py-2.5">
              {asking ? (
                <>
                  <span className="w-full text-[13px] text-muted-foreground">J'ai lu sur mon Mushaf :</span>
                  <button type="button" className={choice} onClick={() => markRead(reading.day + lateDays - 1)}>
                    jusqu'à hier
                  </button>
                  <button type="button" className={choice} onClick={() => markRead(reading.day + lateDays)}>
                    aujourd'hui aussi
                  </button>
                  <button
                    type="button"
                    className="min-h-11 px-2 text-[13px] text-muted-foreground underline"
                    onClick={() => setAsking(false)}
                  >
                    Fermer
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className={choice}
                    onClick={() => (lateDays > 0 ? setAsking(true) : markRead(reading.day))}
                  >
                    ✓ Déjà lu
                  </button>
                  {lateDays > 0 && (
                    <button type="button" className={choice} onClick={() => setWird(redistributeLate(wird))}>
                      Répartir le retard
                    </button>
                  )}
                </>
              )}
            </div>
          )}
          {hasBookmark ? (
            <Link
              to="/quran/page/$page"
              params={{ page: String(bookmark!.page) }}
              aria-label="Mon marque-page"
              className="flex items-center gap-2.5 px-4 py-3 transition active:bg-primary/5"
            >
              <span className="grid w-11 shrink-0 place-items-center">
                <Bookmark className="size-5 fill-current text-[var(--gold)]" aria-hidden />
              </span>
              <span className="min-w-0 flex-1 truncate text-[15px] text-muted-foreground">
                <b className="font-semibold text-foreground">{SURAH_NAMES[bmSurah - 1]} {bmAyah}</b> · page {bookmark!.page}
              </span>
              <ChevronRight className="size-5 shrink-0 text-muted-foreground" aria-hidden />
            </Link>
          ) : (
            showResume && (
              <Link
                to="/quran/page/$page"
                params={{ page: String(lastPage) }}
                aria-label="Continuer ma lecture"
                className="flex items-center gap-2.5 px-4 py-3 transition active:bg-primary/5"
              >
                <span className="grid w-11 shrink-0 place-items-center">
                  <BookOpen className="size-5 text-primary" aria-hidden />
                </span>
                <span className="min-w-0 flex-1 truncate text-[15px] font-semibold text-foreground">
                  {surahName ? `${surahName} · page ${lastPage}` : `Page ${lastPage} du Mushaf`}
                </span>
                <ChevronRight className="size-5 shrink-0 text-muted-foreground" aria-hidden />
              </Link>
            )
          )}
        </div>
      ) : null}
      {undo && (
        <p role="status" className="flex items-center justify-between gap-2 px-2 text-[13px] text-muted-foreground">
          Lecture enregistrée.
          <button
            type="button"
            className="min-h-11 px-2 font-semibold text-primary underline"
            onClick={() => {
              setWird(undo);
              setUndo(null);
            }}
          >
            Annuler
          </button>
        </p>
      )}
    </section>
  );
}
