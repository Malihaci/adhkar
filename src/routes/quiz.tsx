import { useMemo, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  BookOpen,
  Check,
  ChevronRight,
  MessageCircle,
  Plus,
  Trash2,
  Trophy,
  User,
  Users,
  X,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import {
  QUIZ_DIFFICULTY_LABEL,
  QUIZ_POINTS,
  QUIZ_THEMES,
  type QuizDifficulty,
  type QuizQuestion,
} from "@/data/quiz-questions";
import {
  choicesFor,
  drawOne,
  drawQuestions,
  pointsFor,
  questionsForThemes,
  type AnswerRecord,
} from "@/lib/quiz";
import { useLocalState } from "@/lib/storage";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/quiz")({
  head: () => ({
    meta: [
      { title: "Quiz islamique" },
      {
        name: "description",
        content:
          "Quiz sur la Sīra, le Hajj, les prophètes et le Coran, seul ou en famille, avec les sources.",
      },
    ],
  }),
  component: QuizPage,
});

const SOLO_COUNT = 10;
const BEST_KEY = "quiz:best-solo";

type Mode = "solo" | "famille";
type Reveal = "apres" | "fin";
type Screen = "accueil" | "joueurs" | "choix" | "question" | "fin";

const DIFFICULTIES: QuizDifficulty[] = ["facile", "moyen", "difficile"];

const DIFF_STYLE: Record<QuizDifficulty, string> = {
  facile: "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-100",
  moyen: "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-100",
  difficile: "bg-rose-100 text-rose-900 dark:bg-rose-900/40 dark:text-rose-100",
};

const DIFF_HINT: Record<QuizDifficulty, string> = {
  facile: "Une question pour tous les âges",
  moyen: "Il faut bien connaître le sujet",
  difficile: "Pour les connaisseurs",
};

function QuizPage() {
  const [screen, setScreen] = useState<Screen>("accueil");
  const [mode, setMode] = useState<Mode>("solo");
  const [themes, setThemes] = useState<string[]>([]);
  const [reveal, setReveal] = useState<Reveal>("apres");

  // Partie en cours
  const [questions, setQuestions] = useState<QuizQuestion[]>([]); // solo : la liste tirée
  const [current, setCurrent] = useState<QuizQuestion | null>(null);
  const [choices, setChoices] = useState<string[]>([]);
  const [chosen, setChosen] = useState<string | null>(null);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [usedIds, setUsedIds] = useState<Set<number>>(new Set());

  // Famille
  const [players, setPlayers] = useState<string[]>(["", ""]);
  const [perPlayer, setPerPlayer] = useState(5);
  const [turns, setTurns] = useState<string[]>([]); // ordre des tours (joueur par tour)
  const [turn, setTurn] = useState(0);

  const [best, setBest] = useLocalState<number>(BEST_KEY, 0);

  const pool = useMemo(() => questionsForThemes(themes), [themes]);
  const cleanPlayers = players.map((p) => p.trim()).filter(Boolean);

  const scores = useMemo(() => {
    const s: Record<string, number> = {};
    for (const p of cleanPlayers) s[p] = 0;
    for (const a of answers) if (a.player) s[a.player] = (s[a.player] ?? 0) + a.points;
    return s;
  }, [answers, cleanPlayers.join("|")]);

  const show = (q: QuizQuestion) => {
    setCurrent(q);
    setChoices(choicesFor(q));
    setChosen(null);
  };

  const startSolo = () => {
    const list = drawQuestions(pool, SOLO_COUNT);
    setQuestions(list);
    setAnswers([]);
    if (list[0]) show(list[0]);
    setScreen("question");
  };

  const startFamille = () => {
    const order: string[] = [];
    for (let i = 0; i < perPlayer; i++) order.push(...cleanPlayers);
    setTurns(order);
    setTurn(0);
    setAnswers([]);
    setUsedIds(new Set());
    setScreen("choix");
  };

  const pickDifficulty = (d: QuizDifficulty) => {
    const q = drawOne(pool, d, usedIds);
    if (!q) {
      setScreen("fin");
      return;
    }
    setUsedIds((prev) => new Set(prev).add(q.id));
    show(q);
    setScreen("question");
  };

  const answer = (choice: string) => {
    if (!current || chosen !== null) return;
    const correct = choice === current.answer;
    const record: AnswerRecord = {
      question: current,
      chosen: choice,
      correct,
      player: mode === "famille" ? turns[turn] : undefined,
      points: correct ? (mode === "famille" ? pointsFor(current) : 1) : 0,
    };
    const next = [...answers, record];
    setAnswers(next);
    if (mode === "solo" && reveal === "fin") {
      goNextSolo(next);
    } else {
      setChosen(choice);
    }
  };

  const finishSolo = (list: AnswerRecord[]) => {
    const score = list.filter((a) => a.correct).length;
    if (score > best) setBest(score);
    setScreen("fin");
  };

  const goNextSolo = (list: AnswerRecord[] = answers) => {
    const idx = list.length;
    if (idx >= questions.length) finishSolo(list);
    else show(questions[idx]);
  };

  const goNextFamille = () => {
    if (turn + 1 >= turns.length) {
      setScreen("fin");
    } else {
      setTurn(turn + 1);
      setScreen("choix");
    }
  };

  const ranking = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const topScore = ranking[0]?.[1] ?? 0;
  const winners = ranking.filter(([, s]) => s === topScore).map(([p]) => p);
  const canBonus = mode === "famille" && winners.length > 1 && pool.some((q) => !usedIds.has(q.id));

  const startBonus = () => {
    setTurns((t) => [...t, ...winners]);
    setTurn(turns.length);
    setScreen("choix");
  };

  const resetToHome = () => {
    setScreen("accueil");
    setCurrent(null);
    setChosen(null);
  };

  // ───────────────────────── Accueil ─────────────────────────
  if (screen === "accueil") {
    return (
      <AppShell title="Quiz islamique" titleAr="مسابقة إسلامية" hideSettings>
        <div className="space-y-5">
          <p className="rounded-2xl bg-accent px-4 py-3 text-xs leading-relaxed text-accent-foreground">
            Questions en cours de relecture : chaque réponse indique sa source (Coran, Al-Bukhārī ou
            Muslim).
          </p>

          <section className="space-y-2">
            <h2 className="px-1 text-sm font-semibold text-muted-foreground">Mode de jeu</h2>
            <ModeButton
              active={mode === "solo"}
              icon={User}
              title="Solo"
              text={`${SOLO_COUNT} questions, la réponse et la source après chaque question`}
              onClick={() => setMode("solo")}
            />
            <ModeButton
              active={mode === "famille"}
              icon={Users}
              title="En famille"
              text="2 à 6 joueurs sur un seul téléphone. Facile 1 pt · Moyen 2 pts · Difficile 3 pts"
              onClick={() => setMode("famille")}
            />
          </section>

          <section className="space-y-2">
            <h2 className="px-1 text-sm font-semibold text-muted-foreground">
              Thèmes <span className="font-normal">({themes.length ? themes.length : "tous"})</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {QUIZ_THEMES.map((t) => {
                const on = themes.includes(t);
                return (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={on}
                    onClick={() =>
                      setThemes((prev) => (on ? prev.filter((x) => x !== t) : [...prev, t]))
                    }
                    className={cn(
                      "min-h-11 rounded-full px-4 text-sm font-medium transition",
                      on
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground",
                    )}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
            <p className="px-1 text-xs text-muted-foreground">
              {pool.length} questions disponibles
            </p>
          </section>

          {mode === "solo" && (
            <section className="space-y-2">
              <h2 className="px-1 text-sm font-semibold text-muted-foreground">
                Quand voir les réponses ?
              </h2>
              <div className="flex gap-1 rounded-full bg-muted p-1">
                {(
                  [
                    ["apres", "Après chaque question"],
                    ["fin", "À la fin du quiz"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setReveal(key)}
                    className={cn(
                      "min-h-11 flex-1 rounded-full text-sm font-semibold transition",
                      reveal === key ? "bg-card text-primary shadow-sm" : "text-muted-foreground",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </section>
          )}

          <button
            type="button"
            disabled={pool.length === 0}
            onClick={() => (mode === "solo" ? startSolo() : setScreen("joueurs"))}
            className="flex min-h-14 w-full items-center justify-center rounded-2xl bg-primary text-base font-semibold text-primary-foreground shadow-[var(--shadow-soft)] disabled:opacity-50"
          >
            {mode === "solo" ? "Commencer" : "Choisir les joueurs"}
          </button>
          {mode === "solo" && best > 0 && (
            <p className="text-center text-xs text-muted-foreground">
              Meilleur score solo : {best} / {SOLO_COUNT}
            </p>
          )}
        </div>
      </AppShell>
    );
  }

  // ───────────────────────── Joueurs ─────────────────────────
  if (screen === "joueurs") {
    const canStart = cleanPlayers.length >= 2 && new Set(cleanPlayers).size === cleanPlayers.length;
    return (
      <AppShell title="Défi en famille" subtitle="Le téléphone passe de main en main" hideSettings>
        <div className="space-y-5">
          <div className="space-y-2">
            {players.map((p, i) => (
              <div key={i} className="flex items-center gap-2">
                <label className="sr-only" htmlFor={`joueur-${i}`}>
                  Nom du joueur {i + 1}
                </label>
                <input
                  id={`joueur-${i}`}
                  value={p}
                  maxLength={20}
                  placeholder={`Joueur ${i + 1}`}
                  onChange={(e) =>
                    setPlayers((prev) => prev.map((x, j) => (j === i ? e.target.value : x)))
                  }
                  className="min-h-12 flex-1 rounded-xl border border-border bg-card px-4 text-base"
                />
                {players.length > 2 && (
                  <button
                    type="button"
                    aria-label={`Retirer le joueur ${i + 1}`}
                    onClick={() => setPlayers((prev) => prev.filter((_, j) => j !== i))}
                    className="grid size-12 place-items-center rounded-xl border border-border text-muted-foreground"
                  >
                    <Trash2 className="size-4" />
                  </button>
                )}
              </div>
            ))}
            {players.length < 6 && (
              <button
                type="button"
                onClick={() => setPlayers((prev) => [...prev, ""])}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-border text-sm font-medium text-muted-foreground"
              >
                <Plus className="size-4" /> Ajouter un joueur
              </button>
            )}
          </div>

          <section className="space-y-2">
            <h2 className="px-1 text-sm font-semibold text-muted-foreground">
              Questions par joueur
            </h2>
            <div className="flex gap-1 rounded-full bg-muted p-1">
              {[3, 5, 10].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPerPlayer(n)}
                  className={cn(
                    "min-h-11 flex-1 rounded-full text-sm font-semibold transition",
                    perPlayer === n ? "bg-card text-primary shadow-sm" : "text-muted-foreground",
                  )}
                >
                  {n}
                </button>
              ))}
            </div>
            <p className="px-1 text-xs text-muted-foreground">
              À chaque tour, le joueur choisit : Facile = 1 pt · Moyen = 2 pts · Difficile = 3 pts.
              Une mauvaise réponse ne fait pas perdre de points.
            </p>
          </section>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={resetToHome}
              className="min-h-14 flex-1 rounded-2xl bg-secondary text-base font-semibold text-secondary-foreground"
            >
              Retour
            </button>
            <button
              type="button"
              disabled={!canStart}
              onClick={startFamille}
              className="min-h-14 flex-[2] rounded-2xl bg-primary text-base font-semibold text-primary-foreground disabled:opacity-50"
            >
              Lancer le défi
            </button>
          </div>
          {!canStart && (
            <p className="text-center text-xs text-muted-foreground">
              Au moins 2 joueurs, avec des noms différents.
            </p>
          )}
        </div>
      </AppShell>
    );
  }

  // ───────────────────────── Choix de la difficulté ─────────────────────────
  if (screen === "choix") {
    const player = turns[turn];
    return (
      <AppShell
        title="Défi en famille"
        subtitle={`Tour ${turn + 1} / ${turns.length}`}
        hideSettings
      >
        <div className="space-y-5">
          <Scoreboard scores={scores} current={player} />
          <div className="text-center">
            <p className="font-display text-2xl font-semibold">Au tour de {player}</p>
            <p className="text-sm text-muted-foreground">Choisis ta question</p>
          </div>
          <div className="space-y-3">
            {DIFFICULTIES.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => pickDifficulty(d)}
                className={cn(
                  "flex min-h-20 w-full items-center gap-3 rounded-2xl px-5 text-left",
                  DIFF_STYLE[d],
                )}
              >
                <span className="flex-1">
                  <span className="block text-lg font-bold">{QUIZ_DIFFICULTY_LABEL[d]}</span>
                  <span className="block text-sm opacity-80">{DIFF_HINT[d]}</span>
                </span>
                <span className="text-xl font-bold">
                  {QUIZ_POINTS[d]} pt{QUIZ_POINTS[d] > 1 ? "s" : ""}
                </span>
              </button>
            ))}
          </div>
        </div>
      </AppShell>
    );
  }

  // ───────────────────────── Question ─────────────────────────
  if (screen === "question" && current) {
    const isSolo = mode === "solo";
    const player = turns[turn];
    const revealed = chosen !== null;
    const correct = chosen === current.answer;
    const isLast = isSolo ? answers.length >= questions.length : turn + 1 >= turns.length;
    const nextPlayer = turns[turn + 1];

    return (
      <AppShell
        title={isSolo ? "Quiz solo" : "Défi en famille"}
        subtitle={
          isSolo
            ? `Question ${Math.min(answers.length + (revealed ? 0 : 1), questions.length)} / ${questions.length}`
            : `Au tour de ${player}`
        }
        hideSettings
      >
        <div className="space-y-4">
          {isSolo ? (
            <div className="h-2 rounded-full bg-muted" aria-hidden="true">
              <div
                className="h-2 rounded-full bg-primary transition-all"
                style={{ width: `${(answers.length / Math.max(questions.length, 1)) * 100}%` }}
              />
            </div>
          ) : (
            <Scoreboard scores={scores} current={player} />
          )}

          <div className="surface-card space-y-3 rounded-2xl p-5">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                {current.theme}
              </span>
              <span
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold",
                  DIFF_STYLE[current.difficulty],
                )}
              >
                {QUIZ_DIFFICULTY_LABEL[current.difficulty]}
                {!isSolo &&
                  ` · ${QUIZ_POINTS[current.difficulty]} pt${QUIZ_POINTS[current.difficulty] > 1 ? "s" : ""}`}
              </span>
            </div>
            <h2 className="text-lg font-semibold leading-snug text-foreground">
              {current.question}
            </h2>
          </div>

          <div className={cn("grid gap-2", current.type === "vrai-faux" && "grid-cols-2")}>
            {choices.map((c) => {
              const isAnswer = c === current.answer;
              const isChosen = c === chosen;
              return (
                <button
                  key={c}
                  type="button"
                  disabled={revealed}
                  onClick={() => answer(c)}
                  className={cn(
                    "flex min-h-14 items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-base font-medium transition",
                    !revealed && "border-border bg-card hover:border-primary",
                    revealed &&
                      isAnswer &&
                      "border-emerald-300 bg-emerald-100 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-100",
                    revealed &&
                      isChosen &&
                      !isAnswer &&
                      "border-rose-300 bg-rose-100 text-rose-800 dark:border-rose-700 dark:bg-rose-900/30 dark:text-rose-100",
                    revealed &&
                      !isAnswer &&
                      !isChosen &&
                      "border-transparent bg-card text-muted-foreground",
                  )}
                >
                  {revealed && isAnswer && <Check className="size-5 shrink-0" aria-hidden="true" />}
                  {revealed && isChosen && !isAnswer && (
                    <X className="size-5 shrink-0" aria-hidden="true" />
                  )}
                  <span className="flex-1">{c}</span>
                  {revealed && isChosen && (
                    <span className="text-xs">{isAnswer ? "Bonne réponse" : "Ta réponse"}</span>
                  )}
                </button>
              );
            })}
          </div>

          {revealed && (
            <>
              <div className="surface-card space-y-2 rounded-2xl p-4">
                <p
                  className={cn(
                    "text-sm font-bold",
                    correct
                      ? "text-emerald-600 dark:text-emerald-300"
                      : "text-rose-600 dark:text-rose-300",
                  )}
                >
                  {correct
                    ? isSolo
                      ? "Bonne réponse !"
                      : `Bonne réponse ! +${pointsFor(current)} pour ${player}`
                    : `Réponse : ${current.answer}`}
                </p>
                <p className="text-sm leading-relaxed text-foreground">{current.explanation}</p>
                <p className="rounded-xl bg-muted px-3 py-2 text-xs font-semibold text-primary">
                  Source : {current.source}
                </p>
              </div>
              {choices.some((c) => c !== current.answer && current.whyNot[c]) && (
                <div className="surface-card space-y-2 rounded-2xl p-4">
                  <p className="text-sm font-bold text-foreground">
                    Pourquoi pas les autres réponses ?
                  </p>
                  <ul className="space-y-2">
                    {choices
                      .filter((c) => c !== current.answer && current.whyNot[c])
                      .map((c) => (
                        <li key={c} className="text-sm leading-relaxed">
                          <span className="font-semibold text-rose-600 dark:text-rose-300">
                            {c} :{" "}
                          </span>
                          <span className="text-foreground">{current.whyNot[c]}</span>
                        </li>
                      ))}
                  </ul>
                </div>
              )}
              <div className="flex gap-3 rounded-2xl bg-secondary p-4 text-secondary-foreground">
                <BookOpen className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide">Leçon à retenir</p>
                  <p className="text-sm leading-relaxed">{current.lesson}</p>
                </div>
              </div>
              <div className="flex gap-3 rounded-2xl bg-accent p-4 text-accent-foreground">
                <MessageCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide">Question pour toi</p>
                  <p className="text-sm leading-relaxed">{current.reflection}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => (isSolo ? goNextSolo() : goNextFamille())}
                className="flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-primary text-base font-semibold text-primary-foreground"
              >
                {isLast
                  ? isSolo
                    ? "Voir mon score"
                    : "Voir le classement"
                  : isSolo
                    ? "Question suivante"
                    : `Passe le téléphone à ${nextPlayer}`}
                <ChevronRight className="size-5" />
              </button>
            </>
          )}

          {!revealed && (
            <button
              type="button"
              onClick={resetToHome}
              className="w-full py-2 text-sm text-muted-foreground underline"
            >
              Quitter la partie
            </button>
          )}
        </div>
      </AppShell>
    );
  }

  // ───────────────────────── Fin ─────────────────────────
  const soloScore = answers.filter((a) => a.correct).length;
  return (
    <AppShell
      title={mode === "solo" ? "Quiz solo" : "Défi en famille"}
      subtitle="Résultats"
      hideSettings
    >
      <div className="space-y-5">
        {mode === "solo" ? (
          <div className="rounded-3xl bg-primary p-6 text-center text-primary-foreground">
            <p lang="ar" dir="rtl" className="font-arabic text-2xl leading-[2]">
              مَا شَاءَ اللّٰهُ
            </p>
            <p className="font-display text-5xl font-semibold">
              {soloScore} / {answers.length}
            </p>
            <p className="text-sm opacity-90">bonnes réponses</p>
            {best > 0 && (
              <p className="mt-3 inline-block rounded-full bg-gold px-3 py-1 text-xs font-bold text-gold-foreground">
                Meilleur score : {best} / {SOLO_COUNT}
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <div className="text-center">
              <Trophy className="mx-auto size-10 text-gold" aria-hidden="true" />
              <p className="font-display text-3xl font-semibold">
                {winners.length === 1
                  ? `${winners[0]} a gagné !`
                  : `Égalité : ${winners.join(" et ")}`}
              </p>
              <p className="text-sm text-muted-foreground">
                {topScore} point{topScore > 1 ? "s" : ""}
              </p>
            </div>
            <ol className="surface-card divide-y divide-border rounded-2xl px-4">
              {ranking.map(([p, s], i) => (
                <li key={p} className="flex items-center gap-3 py-3">
                  <span className="w-6 font-bold text-primary">{i + 1}</span>
                  <span className="flex-1 font-semibold">{p}</span>
                  <span className="text-sm text-muted-foreground">
                    {s} pt{s > 1 ? "s" : ""}
                  </span>
                </li>
              ))}
            </ol>
            {canBonus && (
              <button
                type="button"
                onClick={startBonus}
                className="min-h-12 w-full rounded-2xl bg-gold text-sm font-semibold text-gold-foreground"
              >
                Question bonus pour départager
              </button>
            )}
          </div>
        )}

        <section className="space-y-2">
          <h2 className="px-1 font-display text-lg font-semibold">Correction et sources</h2>
          <ul className="surface-card divide-y divide-border rounded-2xl px-4">
            {answers.map((a, i) => (
              <li key={i} className="flex gap-3 py-3">
                {a.correct ? (
                  <Check className="mt-0.5 size-4 shrink-0 text-emerald-500" aria-label="Juste" />
                ) : (
                  <X className="mt-0.5 size-4 shrink-0 text-rose-500" aria-label="Faux" />
                )}
                <div className="min-w-0 space-y-0.5">
                  <p className="text-sm font-semibold">{a.question.question}</p>
                  <p className="text-sm">
                    {!a.correct && (
                      <s className="mr-1 text-rose-600 dark:text-rose-300">{a.chosen}</s>
                    )}
                    {a.question.answer}
                    {a.player && <span className="text-muted-foreground"> · {a.player}</span>}
                  </p>
                  <p className="text-xs font-semibold text-primary">{a.question.source}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex gap-2">
          <Link
            to="/"
            className="flex min-h-14 flex-1 items-center justify-center rounded-2xl bg-secondary text-base font-semibold text-secondary-foreground"
          >
            Accueil
          </Link>
          <button
            type="button"
            onClick={() => (mode === "solo" ? startSolo() : startFamille())}
            className="min-h-14 flex-1 rounded-2xl bg-primary text-base font-semibold text-primary-foreground"
          >
            {mode === "solo" ? "Rejouer" : "Revanche"}
          </button>
        </div>
        <button
          type="button"
          onClick={resetToHome}
          className="w-full py-2 text-sm text-muted-foreground underline"
        >
          Changer de mode ou de thèmes
        </button>
      </div>
    </AppShell>
  );
}

function ModeButton({
  active,
  icon: Icon,
  title,
  text,
  onClick,
}: {
  active: boolean;
  icon: typeof User;
  title: string;
  text: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "surface-card flex min-h-16 w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition",
        active && "ring-2 ring-primary",
      )}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground">
        <Icon className="size-5" />
      </span>
      <span className="min-w-0">
        <span className="block font-semibold text-foreground">{title}</span>
        <span className="block text-sm text-muted-foreground">{text}</span>
      </span>
    </button>
  );
}

function Scoreboard({ scores, current }: { scores: Record<string, number>; current?: string }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {Object.entries(scores).map(([p, s]) => (
        <div
          key={p}
          className={cn(
            "min-w-20 flex-1 rounded-xl px-3 py-2 text-center",
            p === current ? "bg-primary text-primary-foreground" : "surface-card",
          )}
        >
          <p className="truncate text-xs opacity-80">{p}</p>
          <p className="text-lg font-bold tabular-nums">{s}</p>
        </div>
      ))}
    </div>
  );
}
