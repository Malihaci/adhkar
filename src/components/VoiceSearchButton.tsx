import { useEffect, useState } from "react";
import { Mic } from "lucide-react";
import { cn } from "@/lib/utils";
import { useVoiceInput, type VoiceLang } from "@/lib/voiceSearch";

const LAST_KEY = "voice:last-lang";
const CHOICES: { lang: VoiceLang; label: string }[] = [
  { lang: "ar-SA", label: "عربي" },
  { lang: "fr-FR", label: "Français" },
];

/**
 * Bouton micro rond pour toutes les recherches (Coran, Hadith, Adhkār).
 * La dictée du téléphone ne détecte pas la langue parlée : un appui sur le
 * micro propose « عربي » ou « Français », puis l'écoute commence. La dernière
 * langue choisie est mise en avant. Masqué si le navigateur n'a pas la dictée.
 */
export function VoiceSearchButton({
  onText,
  className,
}: {
  onText: (text: string) => void;
  className?: string;
}) {
  const voice = useVoiceInput((text) => onText(text));
  const [supported, setSupported] = useState(false);
  const [choosing, setChoosing] = useState(false);
  const [last, setLast] = useState<VoiceLang>("ar-SA");
  useEffect(() => {
    setSupported(voice.supported);
    try {
      const v = window.localStorage.getItem(LAST_KEY);
      if (v === "ar-SA" || v === "fr-FR") setLast(v);
    } catch {
      /* stockage indisponible */
    }
  }, [voice.supported]);
  if (!supported) return null;

  const startIn = (lang: VoiceLang) => {
    setChoosing(false);
    setLast(lang);
    try {
      window.localStorage.setItem(LAST_KEY, lang);
    } catch {
      /* stockage indisponible */
    }
    voice.start(lang);
  };

  return (
    <div className={cn("relative shrink-0", className)}>
      <button
        type="button"
        onClick={() => (voice.listening ? voice.stop() : setChoosing((c) => !c))}
        aria-label={voice.listening ? "Arrêter la dictée" : "Rechercher en parlant"}
        aria-expanded={choosing}
        className={cn(
          "grid size-11 place-items-center rounded-full border transition active:scale-95",
          voice.listening
            ? "animate-pulse border-red-500 bg-red-500 text-white"
            : choosing
              ? "border-primary bg-primary/10 text-primary"
              : "border-border bg-background text-foreground",
        )}
      >
        <Mic className="size-5" />
      </button>

      {choosing && !voice.listening && (
        <div className="absolute right-0 top-full z-20 mt-1.5 w-44 rounded-2xl border border-border bg-card p-1.5 shadow-lg">
          <p className="px-2 pb-1 pt-0.5 text-[11px] text-muted-foreground">Je vais parler en…</p>
          {CHOICES.map((c) => (
            <button
              key={c.lang}
              type="button"
              onClick={() => startIn(c.lang)}
              className={cn(
                "flex h-11 w-full items-center gap-2 rounded-xl px-3 text-sm font-semibold transition",
                c.lang === last
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted",
              )}
            >
              <Mic className="size-4 shrink-0" />
              <span
                lang={c.lang === "ar-SA" ? "ar" : "fr"}
                className={c.lang === "ar-SA" ? "font-arabic text-base" : ""}
              >
                {c.label}
              </span>
            </button>
          ))}
        </div>
      )}

      {voice.listening && (
        <p className="absolute right-0 top-full z-20 mt-1 whitespace-nowrap rounded-full bg-red-500 px-3 py-1 text-[11px] font-semibold text-white">
          {last === "ar-SA" ? "أستمع… (عربي)" : "J'écoute… (français)"}
        </p>
      )}

      {voice.error && !voice.listening && !choosing && (
        <p
          role="alert"
          className="absolute right-0 top-full z-10 mt-1 w-60 rounded-xl bg-destructive/10 px-3 py-2 text-xs text-destructive"
        >
          {voice.error}
        </p>
      )}
    </div>
  );
}
