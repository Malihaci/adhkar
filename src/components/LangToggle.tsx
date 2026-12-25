import { useSyncExternalStore } from "react";
import { usePreferences } from "@/lib/preferences";

export type Lang = "ar" | "fr";

/** Choix rapide de la session : jamais enregistré, il disparaît au prochain lancement. */
let override: Lang | null = null;
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => void listeners.delete(cb);
};

/**
 * Langue d'affichage des cartes et des titres. Par défaut : Paramètres → Adhkār
 * (français si activé, sinon arabe). Le bouton AR/FR change seulement la session.
 * Le lecteur de dhikr ne l'utilise pas : il suit uniquement Paramètres.
 */
export function useAdhkarLang(): [Lang, (l: Lang) => void] {
  const { prefs } = usePreferences();
  const fallback: Lang = prefs.adhkar.francais || !prefs.adhkar.arabic ? "fr" : "ar";
  const current = useSyncExternalStore(subscribe, () => override, () => null);
  const set = (l: Lang) => {
    override = l === fallback ? null : l;
    listeners.forEach((cb) => cb());
  };
  return [current ?? fallback, set];
}

/** Un seul bouton : affiche « AR » en mode français, « FR » en mode arabe. */
export function LangToggle({ lang, onChange }: { lang: Lang; onChange: (l: Lang) => void }) {
  const next: Lang = lang === "fr" ? "ar" : "fr";
  return (
    <button
      type="button"
      data-tour="lang-toggle"
      onClick={() => onChange(next)}
      aria-label={next === "ar" ? "Afficher en arabe" : "Afficher en français"}
      className="h-11 min-w-12 shrink-0 rounded-full border border-primary/25 bg-primary/10 px-4 text-sm font-bold text-primary transition active:scale-95"
    >
      {next === "ar" ? "AR" : "FR"}
    </button>
  );
}
