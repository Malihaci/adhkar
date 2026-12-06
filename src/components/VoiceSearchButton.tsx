import { useEffect, useState } from "react";
import { Mic } from "lucide-react";
import { cn } from "@/lib/utils";
import { useVoiceInput, type VoiceLang } from "@/lib/voiceSearch";

/**
 * Bouton micro rond (même usage que dans la recherche du Coran) : dicte le
 * texte de la recherche. Langue : celle du texte déjà tapé, sinon l'arabe
 * (le navigateur ne détecte pas la langue parlée). Masqué si le navigateur
 * ne propose pas la dictée.
 */
export function VoiceSearchButton({
  value,
  onText,
  className,
}: {
  value: string;
  onText: (text: string) => void;
  className?: string;
}) {
  const voice = useVoiceInput((text) => onText(text));
  // Détection côté client seulement (pas de différence au premier rendu).
  const [supported, setSupported] = useState(false);
  useEffect(() => setSupported(voice.supported), [voice.supported]);
  if (!supported) return null;

  const lang: VoiceLang = value.trim() && !/[؀-ۿ]/.test(value) ? "fr-FR" : "ar-SA";
  return (
    <div className={cn("relative shrink-0", className)}>
      <button
        type="button"
        onClick={() => (voice.listening ? voice.stop() : voice.start(lang))}
        aria-label={voice.listening ? "Arrêter la dictée" : "Rechercher en parlant"}
        className={cn(
          "grid size-11 place-items-center rounded-full border transition active:scale-95",
          voice.listening
            ? "animate-pulse border-red-500 bg-red-500 text-white"
            : "border-border bg-background text-foreground",
        )}
      >
        <Mic className="size-5" />
      </button>
      {voice.error && (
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
