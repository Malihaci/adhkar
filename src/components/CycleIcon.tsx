import { Droplet, Flower2, Sprout } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CycleDayKind } from "@/lib/cycle";

/**
 * Petits dessins du cycle :
 *  - goutte pleine = règles notées, goutte en contour = règles prévues ;
 *  - graine = fertile ; fleur = très fertile ; fleur entourée = ovulation estimée.
 * `simple` (calendrier hégirien) : une seule graine pour toute la fenêtre fertile,
 * la fleur seulement pour l'ovulation.
 * `onDark` : sur une case colorée (jour choisi, jour de règles), dessin en blanc.
 */
export function CycleIcon({
  kind,
  simple,
  onDark,
  className,
}: {
  kind: CycleDayKind;
  simple?: boolean;
  onDark?: boolean;
  className?: string;
}) {
  const k = simple && kind === "peak" ? "fertile" : kind;
  const c = (color: string) => (onDark ? "text-white" : color);
  if (k === "period") return <Droplet aria-hidden className={cn("fill-current", c("text-rose-500"), className)} />;
  if (k === "predicted") return <Droplet aria-hidden className={cn(c("text-rose-400"), className)} />;
  if (k === "fertile") return <Sprout aria-hidden className={cn(c("text-emerald-600 dark:text-emerald-400"), className)} />;
  if (k === "peak") return <Flower2 aria-hidden className={cn(c("text-pink-500"), className)} />;
  return (
    <span
      aria-hidden
      className={cn(
        "inline-grid place-items-center rounded-full",
        simple ? "" : onDark ? "ring-1 ring-white" : "ring-1 ring-pink-500",
      )}
    >
      <Flower2 className={cn("fill-current", c("text-pink-500"), className)} />
    </span>
  );
}

/** Œuf : marque le jour d'ovulation estimée (sur fond rose foncé). */
export function EggIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 14" className={className} role="img" aria-label="Ovulation">
      <path
        d="M6 1C3.6 1 1.4 5 1.4 8.4 1.4 11 3.4 13 6 13s4.6-2 4.6-4.6C10.6 5 8.4 1 6 1z"
        fill="#fff"
        stroke="#a21caf"
        strokeWidth="1.6"
      />
    </svg>
  );
}
