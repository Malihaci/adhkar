import { Pause, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { READ_ALOUD_ENABLED, useReadAloud, type ReadSegment } from "@/lib/readAloud";

/**
 * Petit bouton « Écouter » pour une carte (hadith, doua…). Même lecteur que
 * la barre « Écouter » : audio fourni en priorité, sinon voix du téléphone.
 */
export function ListenButton({
  segments,
  className,
}: {
  segments: () => ReadSegment[];
  className?: string;
}) {
  const r = useReadAloud();
  const label = r.playing
    ? "Mettre en pause la lecture"
    : r.source === "device"
      ? "Reprendre (voix du téléphone)"
      : "Écouter";
  if (!READ_ALOUD_ENABLED) return null;
  return (
    <button
      type="button"
      data-noread
      onClick={() => (r.playing ? r.pause() : r.play(segments()))}
      aria-label={label}
      title={label}
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-full border border-border bg-background/60 text-primary transition active:scale-95",
        r.playing && "border-primary bg-primary text-primary-foreground",
        className,
      )}
    >
      {r.playing ? <Pause className="size-4" /> : <Volume2 className="size-4" />}
    </button>
  );
}
