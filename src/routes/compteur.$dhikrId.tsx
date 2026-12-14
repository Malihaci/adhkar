import { useRef, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Info, RotateCcw, Swords } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { CounterPad } from "@/components/CounterPad";
import {
  FREE_COUNTER_ID,
  SALAT_DHIKR_ID,
  SALAT_FORMULA,
  addToLog,
  dhikrShortTitle,
  getCounterDhikr,
  isFriday,
  reportedNumber,
  todayKey,
  useDhikrLog,
  useFridayChallenge,
  usePersonalCounters,
} from "@/lib/dhikrCounter";
import { cn } from "@/lib/utils";
import { usePageShare } from "@/lib/pageShare";
import { SALAWAT } from "@/data/salawat";

export const Route = createFileRoute("/compteur/$dhikrId")({
  head: () => ({ meta: [{ title: "Compteur de dhikr" }] }),
  component: CounterPage,
});

const GOAL_CHOICES = [33, 100, 500, 1000];

function CounterPage() {
  const { dhikrId } = Route.useParams();
  const dhikr = dhikrId === FREE_COUNTER_ID ? null : getCounterDhikr(dhikrId);
  const [counters, setCounters] = usePersonalCounters();
  const [log, setLog] = useDhikrLog();
  const [friday] = useFridayChallenge();
  const [sessionTaps, setSessionTaps] = useState(0);
  const [advanced, setAdvanced] = useState(false);
  const [customGoal, setCustomGoal] = useState("");
  const lastTap = useRef(0);

  const entry = counters[dhikrId] ?? { count: 0 };
  const fridayMode = dhikrId === SALAT_DHIKR_ID && isFriday();
  const todayCount = log[todayKey()]?.[dhikrId] ?? 0;
  // Le vendredi, la salāt se compte contre l'objectif personnel du jour.
  const shownCount = fridayMode ? todayCount : entry.count;
  const goal = fridayMode ? friday.goal : entry.goal;
  const reported = reportedNumber(dhikrId);
  const isSalat = dhikrId === SALAT_DHIKR_ID;
  const [formulaId, setFormulaId] = useState<string | null>(null);
  const chosen = SALAWAT.find((f) => f.id === formulaId);
  const salatArabic = chosen?.arabic ?? SALAT_FORMULA.arabic;
  const salatFrench = chosen?.french ?? SALAT_FORMULA.french;
  usePageShare({
    title: dhikrShortTitle(dhikrId),
    text: isSalat
      ? [
          "السلام عليكم ورحمة الله وبركاته 🌿",
          ...(fridayMode ? ["Défi du vendredi : la prière sur le Prophète ﷺ"] : []),
          salatArabic,
          salatFrench,
        ].join("\n\n")
      : undefined,
    url: typeof window !== "undefined" ? window.location.href : undefined,
  });

  const bump = (delta: 1 | -1) => {
    setCounters((c) => {
      const cur = c[dhikrId] ?? { count: 0 };
      return { ...c, [dhikrId]: { ...cur, count: Math.max(0, cur.count + delta) } };
    });
    setLog((l) => addToLog(l, dhikrId, delta));
  };

  const setGoal = (g: number | undefined) =>
    setCounters((c) => ({ ...c, [dhikrId]: { ...(c[dhikrId] ?? { count: 0 }), goal: g } }));

  if (dhikrId !== FREE_COUNTER_ID && !dhikr) {
    return (
      <AppShell title="Compteur" hideSettings>
        <p className="surface-card p-6 text-center text-sm text-muted-foreground">
          Dhikr introuvable.
        </p>
      </AppShell>
    );
  }

  return (
    <AppShell title="Compteur" subtitle={dhikrShortTitle(dhikrId)} hideSettings>
      <div className="-mt-3 space-y-3">
        {fridayMode && (
          <p className="rounded-full bg-primary/8 px-4 py-1.5 text-center text-xs font-medium text-primary">
            Vendredi 🌿 · Objectif personnel : {friday.goal}
          </p>
        )}

        {dhikr && (
          <div className="surface-card space-y-1 px-4 py-3 text-center">
            <p lang="ar" dir="rtl" className="font-arabic text-xl leading-relaxed text-foreground">
              {isSalat ? salatArabic : dhikr.arabic}
            </p>
            <p className="text-xs leading-snug text-muted-foreground">
              {isSalat ? salatFrench : dhikr.translation}
            </p>
          </div>
        )}

        <CounterPad
          count={shownCount}
          goal={goal}
          goalLabel="Objectif personnel"
          canUndo={sessionTaps > 0 && shownCount > 0}
          onIncrement={() => {
            lastTap.current = Date.now();
            setSessionTaps((n) => n + 1);
            bump(1);
          }}
          onUndo={() => {
            setSessionTaps((n) => Math.max(0, n - 1));
            bump(-1);
          }}
        />

        <button
          type="button"
          disabled={shownCount === 0}
          onClick={() => {
            if (!window.confirm("Remettre ce compteur à zéro ?")) return;
            if (fridayMode) {
              setLog((l) => addToLog(l, dhikrId, -todayCount));
              setCounters((c) => {
                const cur = c[dhikrId] ?? { count: 0 };
                return { ...c, [dhikrId]: { ...cur, count: Math.max(0, cur.count - todayCount) } };
              });
            } else {
              setCounters((c) => ({
                ...c,
                [dhikrId]: { ...(c[dhikrId] ?? { count: 0 }), count: 0 },
              }));
            }
            setSessionTaps(0);
          }}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-border bg-card text-sm font-medium text-muted-foreground transition disabled:opacity-40"
        >
          <RotateCcw className="size-4" /> Réinitialiser le compteur
        </button>

        {reported && (
          <div className="surface-card flex gap-3 p-4 text-sm">
            <Info className="mt-0.5 size-4 shrink-0 text-primary" />
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">
                Nombre rapporté : {reported.count}
              </span>
              <br />
              {reported.reference}
            </p>
          </div>
        )}

        {!fridayMode && (
          <div className="space-y-2">
            <p className="text-center text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Objectif personnel (facultatif)
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {GOAL_CHOICES.map((g) => (
                <button
                  key={g}
                  onClick={() => setGoal(entry.goal === g ? undefined : g)}
                  className={cn(
                    "min-h-11 min-w-16 rounded-full border px-4 text-sm font-semibold tabular-nums transition",
                    entry.goal === g
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground",
                  )}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        )}

        {isSalat && (
          <details className="surface-card px-4 py-3">
            <summary className="min-h-8 cursor-pointer text-sm font-semibold text-foreground">
              Autres formules de salāt sur le Prophète ﷺ
            </summary>
            <p className="mt-2 text-xs text-muted-foreground">
              Touchez une formule pour l'afficher en haut et la réciter en comptant.
            </p>
            <ul className="mt-3 space-y-2">
              {SALAWAT.map((f) => (
                <li key={f.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setFormulaId(f.id);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={cn(
                      "w-full rounded-2xl border p-3 text-left transition",
                      formulaId === f.id ? "border-primary bg-primary/5" : "border-border bg-card",
                    )}
                  >
                    <p className="text-xs font-semibold text-primary">{f.title}</p>
                    <p
                      lang="ar"
                      dir="rtl"
                      className="mt-1 font-arabic text-lg leading-relaxed text-foreground"
                    >
                      {f.arabic}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-muted-foreground">{f.french}</p>
                    <p className="mt-1 text-[11px] text-muted-foreground/80">{f.source}</p>
                  </button>
                </li>
              ))}
            </ul>
            {formulaId && (
              <button
                type="button"
                onClick={() => setFormulaId(null)}
                className="mt-3 min-h-10 w-full rounded-full border border-border text-xs font-medium text-muted-foreground"
              >
                Revenir à la formule par défaut
              </button>
            )}
            <p className="mt-3 text-[11px] leading-snug text-muted-foreground">
              Remarque : la formule « mères des croyants » (Abū Dāwūd) est à vérifier auprès d'un
              savant quant à son degré d'authenticité ; les autres sont dans les deux Ṣaḥīḥ.
            </p>
          </details>
        )}

        <Link
          to="/defis/nouveau"
          search={{ dhikr: dhikrId }}
          className="surface-card flex min-h-14 items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-0.5"
        >
          <Swords className="size-4 text-primary" /> Créer un défi avec ce dhikr
        </Link>

        <div className="text-center">
          <button
            onClick={() => setAdvanced((v) => !v)}
            className="min-h-11 text-xs font-medium text-muted-foreground underline-offset-4 hover:underline"
          >
            Options
          </button>
          {advanced && (
            <div className="surface-card mt-2 space-y-3 p-4">
              {!fridayMode && (
                <div className="flex items-center gap-2">
                  <input
                    inputMode="numeric"
                    value={customGoal}
                    onChange={(e) => setCustomGoal(e.target.value.replace(/\D/g, "").slice(0, 7))}
                    placeholder="Autre objectif"
                    className="h-11 min-w-0 flex-1 rounded-xl border border-border bg-background px-3 text-sm"
                  />
                  <button
                    onClick={() => {
                      const n = Number(customGoal);
                      if (n > 0) setGoal(n);
                      setCustomGoal("");
                    }}
                    className="h-11 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground"
                  >
                    OK
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
