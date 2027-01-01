import { useLocalState } from "@/lib/storage";

/** Lundi (date locale) de la semaine en cours : la case « action » repart à zéro chaque semaine. */
function weekKey(now = new Date()): string {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export function useFoyerActions() {
  const [done, setDone] = useLocalState<Record<string, string>>("foyer:actions", {});
  return {
    isDone: (id: string) => done[id] === weekKey(),
    toggle: (id: string) =>
      setDone((prev) => {
        const next = { ...prev };
        if (next[id] === weekKey()) delete next[id];
        else next[id] = weekKey();
        return next;
      }),
  };
}
