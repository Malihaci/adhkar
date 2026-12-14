import { useEffect, type RefObject } from "react";
import { Pause, Play, Square, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  READ_ALOUD_ENABLED,
  segmentsFromDom,
  useReadAloud,
  type ReadSegment,
} from "@/lib/readAloud";

const RATES = [0.75, 1, 1.25, 1.5];

/**
 * Barre « Écouter » : lit le contenu affiché (ou les passages fournis), avec
 * l'audio disponible en priorité, sinon la voix du téléphone. Indique toujours
 * ce qu'on entend. `resetKey` : arrête la lecture quand le contenu change
 * (onglet, source, āyah…).
 */
export function ReadAloudBar({
  target,
  segments,
  resetKey,
  className,
}: {
  target?: RefObject<HTMLElement | null>;
  segments?: () => ReadSegment[];
  resetKey?: string;
  className?: string;
}) {
  const r = useReadAloud();
  const { stop } = r;
  useEffect(() => {
    stop();
  }, [resetKey, stop]);

  const toggle = () => {
    if (r.playing) return r.pause();
    r.play(segments ? segments() : segmentsFromDom(target?.current ?? null));
  };
  const cycleRate = () => r.setRate(RATES[(RATES.indexOf(r.rate) + 1) % RATES.length]);
  if (!READ_ALOUD_ENABLED) return null;

  return (
    <div
      data-noread
      className={cn("rounded-2xl border border-border/60 bg-card px-3 py-2", className)}
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={toggle}
          aria-label={
            r.playing
              ? "Mettre en pause la lecture"
              : r.source
                ? "Reprendre la lecture"
                : "Écouter ce contenu"
          }
          className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground transition active:scale-95"
        >
          {r.playing ? (
            <Pause className="size-4" />
          ) : r.source ? (
            <Play className="size-4" />
          ) : (
            <Volume2 className="size-4" />
          )}
        </button>
        {r.source && (
          <button
            type="button"
            onClick={r.stop}
            aria-label="Arrêter la lecture"
            className="grid size-10 place-items-center rounded-full border border-border text-foreground"
          >
            <Square className="size-3.5" />
          </button>
        )}
        <button
          type="button"
          onClick={cycleRate}
          aria-label="Vitesse de lecture"
          className="h-10 rounded-full border border-border px-3 text-xs font-bold tabular-nums text-foreground"
        >
          {r.rate}×
        </button>
        <span className="min-w-0 flex-1 truncate text-right text-[11px] text-muted-foreground">
          {r.source === "audio"
            ? "Audio enregistré"
            : r.source === "device"
              ? "Voix du téléphone"
              : "Lecture à voix haute"}
        </span>
      </div>
      {r.missingVoice && (
        <p className="mt-1.5 text-[11px] leading-snug text-destructive">
          Aucune voix {r.missingVoice === "ar" ? "arabe" : "française"} sur ce téléphone : passages
          sautés. Android : Paramètres › Synthèse vocale › Google › installer la langue.
        </p>
      )}
      <p className="mt-1 text-[10px] leading-snug text-muted-foreground/80">
        Astuce : sélectionnez un passage puis « Lire la sélection ». Les citations du Coran ﴿ … ﴾ ne
        sont jamais lues par la voix du téléphone.
      </p>
    </div>
  );
}
