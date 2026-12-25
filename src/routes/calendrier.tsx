import { useEffect, useMemo, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { EggIcon } from "@/components/CycleIcon";
import {
  CAL_TAG_LABELS,
  hijriEvents,
  type CalBackground,
  type CalDot,
  type CalEvent,
  type CalTag,
} from "@/data/calendrier-hijri";
import { HIJRI_MONTHS, HIJRI_OFFSET_KEY, hijriFr, hijriParts } from "@/lib/dateFr";
import { cycleDayKind, cycleView, dayNum, describeCycleDay, isoOf, useCycle, useCycleInCalendar } from "@/lib/cycle";
import { useLocalState } from "@/lib/storage";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/calendrier")({
  head: () => ({
    meta: [
      { title: "Calendrier hégirien" },
      {
        name: "description",
        content: "Calendrier grégorien et hégirien : Ramadan, ʿĪd, Hajj, ʿArafa, Mouharram, jours blancs.",
      },
    ],
  }),
  component: CalendrierPage,
});

const HIJRI_MONTHS_AR = [
  "محرم",
  "صفر",
  "ربيع الأول",
  "ربيع الآخر",
  "جمادى الأولى",
  "جمادى الآخرة",
  "رجب",
  "شعبان",
  "رمضان",
  "شوال",
  "ذو القعدة",
  "ذو الحجة",
];

const WEEKDAYS = ["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."];

/** Fond de case : fête (vert), Hajj (sable), période bénie (mauve). */
const BG_CLASS: Record<CalBackground, string> = {
  fete: "bg-emerald-200/80 dark:bg-emerald-900/60",
  hajj: "bg-stone-300/80 dark:bg-stone-600/60",
  dix: "bg-violet-200/80 dark:bg-violet-900/60",
};

/** Point sous la date : jeûne (jaune), jours blancs (bleu), pas de jeûne (rouge), événement (fuchsia). */
const DOT_CLASS: Record<CalDot, string> = {
  jeune: "bg-yellow-500",
  blancs: "bg-sky-500",
  interdit: "bg-red-500",
  evenement: "bg-fuchsia-600",
};

const TAG_CLASS: Record<CalTag, string> = {
  ...BG_CLASS,
  jeune: "bg-yellow-100 text-yellow-900 dark:bg-yellow-900/40 dark:text-yellow-100",
  blancs: "bg-sky-100 text-sky-900 dark:bg-sky-900/40 dark:text-sky-100",
  interdit: "bg-red-100 text-red-900 dark:bg-red-900/40 dark:text-red-100",
  evenement: "bg-fuchsia-100 text-fuchsia-900 dark:bg-fuchsia-900/40 dark:text-fuchsia-100",
};

const BG_ORDER: CalBackground[] = ["fete", "hajj", "dix"];
const DOT_ORDER: CalDot[] = ["interdit", "jeune", "blancs", "evenement"];

/* ---- Outils de dates (midi local : pas de saut à minuit / heure d'été) ---- */

function noon(y: number, m: number, d: number) {
  return new Date(y, m, d, 12);
}
function addDays(d: Date, n: number) {
  return noon(d.getFullYear(), d.getMonth(), d.getDate() + n);
}
function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
function dayKey(d: Date) {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}
/** Colonne lundi = 0 … dimanche = 6. */
function mondayIndex(d: Date) {
  return (d.getDay() + 6) % 7;
}
function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function gregMonthLabel(d: Date) {
  return new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" }).format(d);
}
function gregDayLabel(d: Date) {
  return capitalize(
    new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d),
  );
}
function shortGreg(d: Date) {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short" }).format(d).replace(".", "");
}

/** Premier jour (grégorien) du mois hijri qui contient `d`. */
function hijriMonthStart(d: Date): Date {
  const h = hijriParts(d);
  if (!h) return d;
  let start = addDays(d, -(h.day - 1));
  // Garde-fou : se recaler si le calcul tombe un jour à côté.
  for (let i = 0; i < 3; i++) {
    const s = hijriParts(start);
    if (!s || s.day === 1) break;
    start = addDays(start, s.day > 15 ? 1 : -1);
  }
  return start;
}

interface DayInfo {
  date: Date;
  hijri: { day: number; month: number; year: number } | null;
  events: CalEvent[];
  background?: CalBackground;
  dot?: CalDot;
}

function dayInfo(date: Date): DayInfo {
  const hijri = hijriParts(date);
  const events = hijri ? hijriEvents(hijri.month, hijri.day) : [];
  const background = BG_ORDER.find((b) => events.some((e) => e.background === b));
  const dot = DOT_ORDER.find((k) => events.some((e) => e.dot === k));
  return { date, hijri, events, background, dot };
}

/** Prochaines dates (premier jour de chaque événement), à partir d'aujourd'hui. */
function upcoming(from: Date, count: number, skip?: Set<string>) {
  const out: { date: Date; event: CalEvent }[] = [];
  const seen = new Set<string>();
  let prevIds = new Set(dayInfo(addDays(from, -1)).events.map((e) => e.id));
  for (let i = 0; i < 400 && out.length < count; i++) {
    const d = addDays(from, i);
    const info = dayInfo(d);
    const ids = new Set(info.events.map((e) => e.id));
    for (const e of info.events) {
      // Une seule ligne par période (début), et les jours blancs une seule fois.
      if (prevIds.has(e.id) || seen.has(e.id) || skip?.has(e.id)) continue;
      seen.add(e.id);
      out.push({ date: d, event: e });
      if (out.length >= count) break;
    }
    prevIds = ids;
  }
  return out;
}

/** Grands rendez-vous affichés en cartes avec le nombre de jours restants. */
const BIG_EVENTS = [
  { id: "debut-ramadan", label: "Ramadan" },
  { id: "aid-al-fitr", label: "ʿĪd al-Fitr" },
  { id: "tarwiya", label: "Hajj" },
  { id: "aid-al-adha", label: "ʿĪd al-Adha" },
] as const;
const BIG_IDS = new Set<string>(BIG_EVENTS.map((e) => e.id));

function daysUntil(from: Date, to: Date) {
  const t = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.round((t(to) - t(from)) / 86400000);
}
/** « aujourd'hui », « demain » ou « dans N j ». */
function inDaysLabel(n: number) {
  return n <= 0 ? "aujourd'hui" : n === 1 ? "demain" : `dans ${n} j`;
}
/** Première date (à partir de `from`) où l'événement commence, ou null. */
function firstDateOf(id: string, from: Date): Date | null {
  for (let i = 0; i < 420; i++) {
    const d = addDays(from, i);
    if (dayInfo(d).events.some((e) => e.id === id)) return d;
  }
  return null;
}

function CalendrierPage() {
  // Dates lues après le montage seulement (même rendu serveur/client).
  const [today, setToday] = useState<Date | null>(null);
  const [selected, setSelected] = useState<Date | null>(null);
  const [anchor, setAnchor] = useState<Date | null>(null);
  const [mode, setMode] = useState<"greg" | "hijri">("greg");
  const [offset, setOffset] = useLocalState<number>(HIJRI_OFFSET_KEY, 0);
  // Mon cycle : seulement si l'utilisatrice l'a activé dans « Mon cycle ».
  const [cycleOn] = useCycleInCalendar();
  const [cycleData] = useCycle();
  const cycle = useMemo(() => {
    if (!cycleOn || !today) return null;
    const v = cycleView(cycleData, isoOf(today));
    return v.periods.length ? v : null;
  }, [cycleOn, cycleData, today]);
  const cycleOf = (d: Date) => (cycle ? cycleDayKind(dayNum(isoOf(d)), cycle) : null);

  useEffect(() => {
    const n = new Date();
    const t = noon(n.getFullYear(), n.getMonth(), n.getDate());
    setToday(t);
    setSelected(t);
    setAnchor(t);
  }, []);

  // `offset` est lu par hijriParts : on le met dans les dépendances pour recalculer.
  const grid = useMemo(() => {
    if (!anchor) return null;
    const cells: (DayInfo | null)[] = [];
    let start: Date;
    const days: Date[] = [];
    if (mode === "greg") {
      start = noon(anchor.getFullYear(), anchor.getMonth(), 1);
      const len = new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0).getDate();
      for (let i = 0; i < len; i++) days.push(addDays(start, i));
    } else {
      start = hijriMonthStart(anchor);
      const m = hijriParts(start)?.month;
      for (let i = 0; i < 30; i++) {
        const d = addDays(start, i);
        if (hijriParts(d)?.month !== m) break;
        days.push(d);
      }
    }
    for (let i = 0; i < mondayIndex(start); i++) cells.push(null);
    for (const d of days) cells.push(dayInfo(d));
    while (cells.length % 7) cells.push(null);
    return { cells, start };
  }, [anchor, mode, offset]); // eslint-disable-line react-hooks/exhaustive-deps

  const sel = useMemo(() => (selected ? dayInfo(selected) : null), [selected, offset]); // eslint-disable-line react-hooks/exhaustive-deps
  const next = useMemo(() => (today ? upcoming(today, 5, BIG_IDS) : []), [today, offset]); // eslint-disable-line react-hooks/exhaustive-deps
  const big = useMemo(
    () =>
      today
        ? BIG_EVENTS.map((b) => ({ ...b, date: firstDateOf(b.id, today) }))
            .filter((b): b is { id: (typeof BIG_EVENTS)[number]["id"]; label: string; date: Date } => !!b.date)
        : [],
    [today, offset], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const arafaDate = useMemo(() => (today ? firstDateOf("arafa", today) : null), [today, offset]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!grid || !selected || !today || !sel) {
    return (
      <AppShell title="Calendrier" titleAr="التقويم" hideSettings>
        <div className="surface-card p-8 text-center text-sm text-muted-foreground">Chargement…</div>
      </AppShell>
    );
  }

  const startH = hijriParts(grid.start);
  const title =
    mode === "greg"
      ? gregMonthLabel(grid.start)
      : startH
        ? `${HIJRI_MONTHS[startH.month - 1]} ${startH.year}`
        : "";
  const titleAr = mode === "hijri" && startH ? `${HIJRI_MONTHS_AR[startH.month - 1]} ${startH.year}` : "";
  // Sous le titre : l'autre calendrier, pour le jour choisi (aujourd'hui par défaut).
  const subtitle = mode === "greg" ? hijriFr(selected) : gregDayLabel(selected);

  const move = (dir: 1 | -1) => {
    if (mode === "greg") {
      setAnchor(noon(grid.start.getFullYear(), grid.start.getMonth() + dir, 1));
    } else {
      // Milieu du mois voisin, puis recalage sur son 1er jour au rendu.
      setAnchor(addDays(grid.start, dir === 1 ? 45 : -15));
    }
  };
  const goToday = () => {
    setAnchor(today);
    setSelected(today);
  };
  const main = sel.events[0];
  const tags: CalTag[] = Array.from(new Set<CalTag>(sel.events.flatMap((e) => e.tags)));
  const hadiths = sel.events.flatMap((e) => e.hadiths).filter((h, i, all) => all.findIndex((x) => x.ar === h.ar) === i);

  return (
    <AppShell title="Calendrier" titleAr="التقويم" hideSettings>
      <div className="space-y-4">
        {/* En-tête : mois affiché, puis la date de l'autre calendrier pour le jour choisi. */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Mois précédent"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-primary/10 text-primary"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="min-w-0 flex-1 text-center">
            <h2 className="font-display text-2xl font-bold text-foreground">{title}</h2>
            {titleAr && (
              <p lang="ar" dir="rtl" className="font-arabic text-lg leading-[2] text-primary">
                {titleAr}
              </p>
            )}
            <p className="text-base text-muted-foreground">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Mois suivant"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-primary/10 text-primary"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>

        {/* Grille */}
        <div className="surface-card px-2 pb-3 pt-3">
          <div className="mb-1 grid grid-cols-7 text-center text-xs text-muted-foreground">
            {WEEKDAYS.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {grid.cells.map((c, i) => {
              if (!c) return <div key={`vide-${i}`} className="h-14" />;
              const isSel = sameDay(c.date, selected);
              const isToday = sameDay(c.date, today);
              const big = mode === "greg" ? String(c.date.getDate()) : String(c.hijri?.day ?? "");
              const small = mode === "greg" ? String(c.hijri?.day ?? "") : shortGreg(c.date);
              const ck = cycleOf(c.date);
              const ckBg =
                ck === "period"
                  ? "bg-rose-600 text-white"
                  : ck === "predicted"
                    ? "border-[1.5px] border-dashed border-rose-400"
                    : ck === "fertile" || ck === "peak"
                      ? "bg-pink-200 text-pink-950 dark:bg-pink-400/30 dark:text-pink-50"
                      : ck === "ovulation"
                        ? "bg-fuchsia-700 text-white"
                        : null;
              const ckOnDark = ck === "period" || ck === "ovulation";
              const cycleText = ck && cycle ? describeCycleDay(dayNum(isoOf(c.date)), cycle) : null;
              const label = `${gregDayLabel(c.date)}, ${hijriFr(c.date)}${c.events[0] ? `, ${c.events[0].title}` : ""}${cycleText ? `, ${cycleText}` : ""}`;
              return (
                <button
                  key={dayKey(c.date)}
                  type="button"
                  onClick={() => setSelected(c.date)}
                  aria-label={label}
                  aria-pressed={isSel}
                  className={cn(
                    "relative flex h-14 flex-col items-center justify-center gap-0.5 rounded-xl transition",
                    isSel ? "bg-primary text-primary-foreground" : (ckBg ?? (c.background && BG_CLASS[c.background])),
                    isToday && !isSel && "ring-2 ring-inset ring-primary",
                  )}
                >
                  <span className={cn("text-base leading-5", isSel || isToday ? "font-bold" : "font-medium")}>
                    {big}
                  </span>
                  {ck === "ovulation" && !isSel && <EggIcon className="absolute right-1 top-1 size-3.5" />}
                  <span
                    className={cn(
                      "whitespace-nowrap text-[10px] leading-3",
                      isSel ? "text-primary-foreground/80" : ckOnDark ? "text-white/85" : "text-muted-foreground",
                    )}
                  >
                    {small}
                  </span>
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      c.dot ? (isSel ? "bg-primary-foreground" : DOT_CLASS[c.dot]) : "bg-transparent",
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex rounded-full bg-muted p-1" role="group" aria-label="Calendrier affiché">
            {(
              [
                ["greg", "Grégorien"],
                ["hijri", "Hégirien"],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => {
                  setMode(m);
                  setAnchor(selected);
                }}
                className={cn(
                  "h-9 rounded-full px-3.5 text-sm font-semibold transition",
                  mode === m ? "bg-card text-primary shadow-sm" : "text-muted-foreground",
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={goToday}
            className="h-9 rounded-full border border-border px-3.5 text-sm font-semibold text-foreground"
          >
            Aujourd'hui
          </button>
        </div>

        {/* Fiche du jour choisi */}
        <section className="surface-card space-y-3 p-5" aria-live="polite">
          <div>
            <p className="text-sm font-semibold text-primary">{hijriFr(selected)}</p>
            <p className="text-sm text-muted-foreground">{gregDayLabel(selected)}</p>
          </div>
          {cycle && cycleOf(selected) && (
            <p className="flex items-center gap-2 rounded-xl bg-rose-500/10 px-3 py-2 text-sm">
              <i
                aria-hidden
                className={cn(
                  "size-3.5 shrink-0 rounded-full",
                  cycleOf(selected) === "period" && "bg-rose-600",
                  cycleOf(selected) === "predicted" && "border border-dashed border-rose-400",
                  (cycleOf(selected) === "fertile" || cycleOf(selected) === "peak") && "bg-pink-300",
                  cycleOf(selected) === "ovulation" && "bg-fuchsia-700",
                )}
              />
              <span>
                <span className="font-semibold">Mon cycle</span> · {describeCycleDay(dayNum(isoOf(selected)), cycle)}
                {cycleOf(selected) !== "period" && (
                  <span className="block text-[11px] text-muted-foreground">Estimation, pas une mesure.</span>
                )}
              </span>
            </p>
          )}
          {main ? (
            <>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((t) => (
                  <span key={t} className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", TAG_CLASS[t])}>
                    {CAL_TAG_LABELS[t]}
                  </span>
                ))}
              </div>
              {sel.events.map((e) => (
                <div key={e.id}>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {e.title}{" "}
                    <span lang="ar" dir="rtl" className="font-arabic font-normal text-primary">
                      {e.ar}
                    </span>
                  </h3>
                  {e.desc && <p className="text-sm text-muted-foreground">{e.desc}</p>}
                </div>
              ))}
              {hadiths.map((h) => (
                <figure key={h.ar} className="space-y-2 rounded-xl bg-muted/60 p-4">
                  <p lang="ar" dir="rtl" className="font-arabic text-xl leading-[2.1] text-foreground">
                    {h.ar}
                  </p>
                  <p className="text-sm leading-relaxed text-foreground/90">« {h.fr} »</p>
                  <figcaption className="text-xs font-semibold text-primary">
                    {h.source}
                    {h.translationStatus === "draft" && (
                      <span className="ml-1.5 font-normal text-muted-foreground">· traduction brouillon</span>
                    )}
                  </figcaption>
                </figure>
              ))}
            </>
          ) : null}
        </section>

        {/* Grands rendez-vous : jours restants */}
        {big.length > 0 && (
          <section className="space-y-2">
            <h2 className="px-1 font-display text-lg font-semibold">Les grands rendez-vous</h2>
            <div className="-mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {big.map((b, i) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setSelected(b.date);
                    setAnchor(b.date);
                  }}
                  className={cn(
                    "flex w-[7.25rem] shrink-0 snap-start flex-col rounded-2xl border px-2.5 py-2 text-left",
                    i === 0 ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground",
                  )}
                >
                  <span className="text-xs font-semibold">{b.label}</span>
                  <span className="flex items-baseline gap-1">
                    <span className="font-display text-2xl font-bold leading-tight">{Math.max(0, daysUntil(today, b.date))}</span>
                    <span className="text-xs font-semibold">jours</span>
                  </span>
                  <span className="text-[11.5px] font-semibold">{shortGreg(b.date)} {b.date.getFullYear()}</span>
                  <span className="text-[11px] leading-snug opacity-90">{hijriFr(b.date)}</span>
                </button>
              ))}
            </div>
            <p className="px-1 text-xs leading-snug text-muted-foreground">
              {arafaDate ? `Jour de ʿArafa : ${shortGreg(arafaDate)}. ` : ""}Dates calculées (Umm al-Qurā), prévisionnelles ;
              les jours restants suivent votre réglage de date hégirienne.
            </p>
          </section>
        )}

        {/* Prochaines dates */}
        {next.length > 0 && (
          <section className="space-y-2">
            <h2 className="px-1 font-display text-lg font-semibold">Prochaines dates</h2>
            <div className="surface-card divide-y divide-border overflow-hidden">
              {next.map(({ date, event }) => (
                <button
                  key={`${event.id}-${dayKey(date)}`}
                  type="button"
                  onClick={() => {
                    setSelected(date);
                    setAnchor(date);
                  }}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left"
                >
                  <span className="w-20 shrink-0">
                    <span className="block text-sm font-bold text-primary">{shortGreg(date)}</span>
                    <span className="block text-[11px] text-muted-foreground">{hijriFr(date)}</span>
                  </span>
                  <span className="min-w-0 flex-1 text-sm font-semibold text-foreground">{event.title}</span>
                  <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">
                    {inDaysLabel(daysUntil(today, date))}
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Légende (repliée) */}
        <details className="surface-card group px-4 py-3 text-xs text-muted-foreground">
          <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-foreground">
            Légende des couleurs
            <ChevronRight className="size-4 transition-transform group-open:rotate-90" aria-hidden />
          </summary>
          <div className="mt-3 space-y-1.5">
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {BG_ORDER.map((b) => (
                <span key={b} className="flex items-center gap-1.5">
                  <span className={cn("h-3 w-4 rounded", BG_CLASS[b])} />
                  {CAL_TAG_LABELS[b]}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {DOT_ORDER.map((k) => (
                <span key={k} className="flex items-center gap-1.5">
                  <span className={cn("size-2 rounded-full", DOT_CLASS[k])} />
                  {CAL_TAG_LABELS[k]}
                </span>
              ))}
            </div>
            {cycle && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <Link to="/cycle" className="font-semibold text-foreground underline-offset-2 hover:underline">
                  Mon cycle :
                </Link>
                <span className="flex items-center gap-1.5"><i className="size-3 rounded-full bg-rose-600" /> Règles</span>
                <span className="flex items-center gap-1.5"><i className="size-3 rounded-full border border-dashed border-rose-400" /> Prévues</span>
                <span className="flex items-center gap-1.5"><i className="size-3 rounded-full bg-pink-200 dark:bg-pink-400/30" /> Fertile</span>
                <span className="flex items-center gap-1.5"><i className="size-3 rounded-full bg-fuchsia-700" /> Ovulation</span>
              </div>
            )}
          </div>
        </details>


        {/* Ajustement : suivre l'annonce de sa mosquée */}
        <section className="surface-card space-y-2 p-4">
          <p className="text-sm font-semibold text-foreground">Ajuster la date hégirienne</p>
          <div className="flex gap-2" role="group" aria-label="Décalage de la date hégirienne">
            {[-1, 0, 1].map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={offset === v}
                onClick={() => setOffset(v)}
                className={cn(
                  "h-10 flex-1 rounded-xl border text-sm font-semibold transition",
                  offset === v ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground",
                )}
              >
                {v === 0 ? "Calcul" : v > 0 ? "+1 jour" : "−1 jour"}
              </button>
            ))}
          </div>
          <p className="text-xs leading-snug text-muted-foreground">
            Dates calculées (calendrier Umm al-Qurā), prévisionnelles. Si votre mosquée annonce le début du mois un
            jour plus tôt ou plus tard, décalez ici : tout le calendrier suit.
          </p>
        </section>
      </div>
    </AppShell>
  );
}
