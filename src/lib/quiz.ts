import {
  QUIZ_POINTS,
  quizQuestions,
  type QuizDifficulty,
  type QuizQuestion,
} from "@/data/quiz-questions";

/** Mélange de Fisher-Yates (copie, ne modifie pas le tableau d'origine). */
export function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Les choix affichés : « Vrai / Faux » gardent leur ordre, les autres sont mélangés. */
export function choicesFor(q: QuizQuestion): string[] {
  if (q.type === "vrai-faux") return ["Vrai", "Faux"];
  return shuffle([q.answer, ...q.wrong]);
}

export function pointsFor(q: QuizQuestion): number {
  return QUIZ_POINTS[q.difficulty];
}

export function questionsForThemes(themes: string[]): QuizQuestion[] {
  if (themes.length === 0) return quizQuestions;
  return quizQuestions.filter((q) => themes.includes(q.theme));
}

/** Tire `count` questions au hasard, sans doublon. */
export function drawQuestions(pool: QuizQuestion[], count: number): QuizQuestion[] {
  return shuffle(pool).slice(0, count);
}

/**
 * Tire une question de la difficulté demandée, jamais déjà posée dans la
 * partie. Si ce niveau est épuisé pour les thèmes choisis, prend une question
 * restante d'un autre niveau (la difficulté réelle est alors celle affichée).
 */
export function drawOne(
  pool: QuizQuestion[],
  difficulty: QuizDifficulty,
  usedIds: Set<number>,
): QuizQuestion | null {
  const fresh = pool.filter((q) => !usedIds.has(q.id));
  const same = fresh.filter((q) => q.difficulty === difficulty);
  const list = same.length ? same : fresh;
  if (!list.length) return null;
  return list[Math.floor(Math.random() * list.length)];
}

export interface AnswerRecord {
  question: QuizQuestion;
  chosen: string;
  correct: boolean;
  /** Joueur (mode famille) ; absent en solo. */
  player?: string;
  points: number;
}
