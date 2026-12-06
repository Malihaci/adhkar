import { Pause, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReadAloud, type ReadSegment } from "@/lib/readAloud";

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
  return (
    <button
      type="button"
      data-noread
      onClick={() => (r.playing ? r.pause() : r.play(segments()))}
      aria-label={r.playing ? "Mettre en pause la lecture" : "Écouter"}
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-background px-3 text-xs font-semibold text-foreground transition active:scale-95",
        r.playing && "border-primary bg-primary text-primary-foreground",
        className,
      )}
    >
      {r.playing ? <Pause className="size-3.5" /> : <Volume2 className="size-3.5" />}
      {r.playing ? "Pause" : r.source ? "Reprendre" : "Écouter"}
      {r.source === "device" && <span className="font-normal opacity-70">· voix du téléphone</span>}
    </button>
  );
}
