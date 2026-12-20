import { useLocalState } from "@/lib/storage";

export type Lang = "ar" | "fr";

/** Langue d'affichage des adhkār (même clé que le lecteur de dhikr). */
export function useAdhkarLang() {
  return useLocalState<Lang>("adhkar:viewer-lang", "fr");
}

/** Un seul bouton : affiche « AR » en mode français, « FR » en mode arabe. */
export function LangToggle({ lang, onChange }: { lang: Lang; onChange: (l: Lang) => void }) {
  const next: Lang = lang === "fr" ? "ar" : "fr";
  return (
    <button
      type="button"
      onClick={() => onChange(next)}
      aria-label={next === "ar" ? "Afficher en arabe" : "Afficher en français"}
      className="h-11 min-w-12 shrink-0 rounded-full border border-primary/25 bg-primary/10 px-4 text-sm font-bold text-primary transition active:scale-95"
    >
      {next === "ar" ? "AR" : "FR"}
    </button>
  );
}
