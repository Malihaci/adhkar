import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Teintes des cartes (même palette que l'accueil) ; on les fait tourner par position. */
export const HUB_COLORS = ["#c49a2c", "#2f7d78", "#8a63c0", "#2d8fbf", "#c0504a", "#4f8a4b", "#b8742a", "#5a60b5"];

/** Classe commune des cartes cliquables : à poser sur un <Link> ou un <button>. */
export const hubCardClass =
  "surface-card relative flex min-h-[5.25rem] flex-col items-center gap-1 rounded-2xl px-1 pb-2 pt-2 text-center transition duration-150 active:scale-[0.97]";

/** Grille de cartes : 3 colonnes. */
export function HubGrid({ children, className, cols = 3 }: { children: ReactNode; className?: string; cols?: 2 | 3 }) {
  return <div className={cn("grid gap-2", cols === 2 ? "grid-cols-2" : "grid-cols-3", className)}>{children}</div>;
}

/** Contenu d'une carte : icône colorée, titre français, arabe en petit, compteur dans le coin. */
export function HubCardBody({
  label,
  arabic,
  color,
  icon,
  note,
  lang,
}: {
  label: string;
  arabic?: string;
  color: string;
  icon: ReactNode;
  note?: string | number;
  /** Une seule langue : « ar » n'affiche que l'arabe, « fr » que le français. Absent : les deux. */
  lang?: "ar" | "fr";
}) {
  return (
    <span style={{ "--c": color } as CSSProperties} className="contents">
      {note !== undefined && (
        <span className="absolute right-2 top-1.5 text-[10px] font-medium text-muted-foreground">{note}</span>
      )}
      <span className="grid size-8 place-items-center rounded-[10px] bg-[color-mix(in_srgb,var(--c)_16%,transparent)] text-[var(--c)] [&_svg]:size-[17px]">
        {icon}
      </span>
      {lang !== "ar" && (
        <span
          className={cn(
            "flex min-h-[1.9rem] items-center font-display leading-[1.15] text-foreground",
            lang === "fr" ? "text-[1.0625rem] font-normal" : "text-[0.9375rem] font-bold",
          )}
        >
          {label}
        </span>
      )}
      {arabic && lang !== "fr" && (
        <span
          lang="ar"
          dir="rtl"
          className={cn(
            "font-arabic leading-[2] text-[var(--c)]",
            lang === "ar" ? "flex min-h-[1.9rem] items-center text-[1.1875rem] font-normal" : "text-[1.0625rem]",
          )}
        >
          {arabic}
        </span>
      )}
    </span>
  );
}
