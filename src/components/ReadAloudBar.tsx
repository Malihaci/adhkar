import { useEffect, useState, type RefObject } from "react";
import { Pause, Play, Square, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { detectLang, segmentsFromDom, useReadAloud, withoutQuran, type ReadSegment } from "@/lib/readAloud";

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

  // Texte sélectionné dans le contenu : lu à la demande (bouton flottant).
  const [selText, setSelText] = useState("");
  useEffect(() => {
    const onSel = () => {
      const sel = window.getSelection();
      const t = sel?.toString().trim() ?? "";
      const root = target?.current;
      const inside = !!root && !!sel?.anchorNode && root.contains(sel.anchorNode);
      // On garde la dernière sélection : un appui sur le bouton peut la faire disparaître.
      if (t && inside) setSelText(t);
      else if (!t) window.setTimeout(() => setSelText((cur) => (window.getSelection()?.toString().trim() ? cur : "")), 400);
    };
    document.addEventListener("selectionchange", onSel);
    return () => document.removeEventListener("selectionchange", onSel);
  }, [target]);

  const readSelection = () => {
    const segs: ReadSegment[] = selText
      .split(/\n+/)
      .map((t) => withoutQuran(t))
      .filter((t) => t.length > 1)
      .map((t) => ({ text: t, lang: detectLang(t) }));
    setSelText("");
    window.getSelection()?.removeAllRanges();
    r.play(segs);
  };

  const toggle = () => {
    if (r.playing) return r.pause();
    r.play(segments ? segments() : segmentsFromDom(target?.current ?? null));
  };
  const cycleRate = () => r.setRate(RATES[(RATES.indexOf(r.rate) + 1) % RATES.length]);

  return (
    <div data-noread className={cn("rounded-2xl border border-border/60 bg-card px-3 py-2", className)}>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={toggle}
          aria-label={r.playing ? "Mettre en pause la lecture" : "Écouter ce contenu"}
          className="flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition active:scale-95"
        >
          {r.playing ? <Pause className="size-4" /> : r.source ? <Play className="size-4" /> : <Volume2 className="size-4" />}
          {r.playing ? "Pause" : r.source ? "Reprendre" : "Écouter"}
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
          Aucune voix {r.missingVoice === "ar" ? "arabe" : "française"} sur ce téléphone : passages sautés. Android :
          Paramètres › Synthèse vocale › Google › installer la langue.
        </p>
      )}
      <p className="mt-1 text-[10px] leading-snug text-muted-foreground/80">
        Astuce : sélectionnez un passage puis « Lire la sélection ». Les citations du Coran ﴿ … ﴾ ne
        sont pas lues par la voix du téléphone.
      </p>
      {selText && (
        <div className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={readSelection}
            className="pointer-events-auto flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-lg transition active:scale-95"
          >
            <Volume2 className="size-4" /> Lire la sélection
          </button>
        </div>
      )}
    </div>
  );
}
