import type { ComponentType } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLocalState } from "@/lib/storage";

export interface NavItem {
  key: string;
  label: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  to?: "/" | "/hadith";
  onClick?: () => void;
  active?: boolean;
  disabled?: boolean;
  /** Gros bouton central (compteur) : pastille verte avec avancement. */
  primary?: boolean;
  countLabel?: string;
  progress?: number;
  /** Gros bouton : afficher seulement le compteur (le libellé reste pour les lecteurs d'écran). */
  hideLabel?: boolean;
}

/** Barre flottante unique de l'app (style de l'accueil) : seules les icônes changent selon la page. */
export function FloatingNav({ items, global }: { items: NavItem[]; global?: boolean }) {
  /** Barre globale repliable (comme la barre du Mushaf) : replié = petite pastille à droite. */
  const [folded, setFolded] = useLocalState<boolean>("nav:bar-folded", false);
  const foldable = !!global;
  const isFolded = foldable && folded;

  return (
    <>
      <nav
        data-global-nav={global ? "" : undefined}
        aria-label="Navigation principale"
        style={{ bottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}
        className={cn(
          "fixed inset-x-3 z-40 mx-auto max-w-md rounded-[1.35rem] border border-border/60 bg-card/85 px-1.5 py-1 shadow-[0_8px_24px_-8px_rgba(0,0,0,.35)] backdrop-blur-xl transition-all duration-300",
          isFolded && "pointer-events-none translate-y-[160%] opacity-0",
        )}
      >
        {foldable && (
          <button
            type="button"
            onClick={() => setFolded(true)}
            aria-label="Replier la barre"
            className="absolute -top-3.5 right-3 grid h-5 w-10 place-items-center rounded-full border border-border/60 bg-card/90 text-muted-foreground shadow-sm"
          >
            <ChevronDown className="size-4" />
          </button>
        )}
        <ul className="flex items-center justify-around">
          {items.map((item) => {
            if (item.primary) {
              return (
                <li key={item.key} className="flex-[2.2] px-1">
                  <button
                    type="button"
                    onClick={item.onClick}
                    disabled={item.disabled}
                    aria-label={item.label}
                    className={cn(
                      "relative flex min-h-14 w-full flex-col items-center justify-center overflow-hidden rounded-2xl text-white shadow-md transition active:scale-[0.97]",
                      item.disabled ? "bg-emerald-700" : "bg-emerald-600",
                    )}
                  >
                    <span
                      aria-hidden
                      className="absolute inset-0 bg-white/20 transition-all duration-300"
                      style={{
                        transform: `scaleX(${item.progress ?? 0})`,
                        transformOrigin: "left",
                      }}
                    />
                    <span
                      className={cn(
                        "relative font-bold leading-none tabular-nums",
                        item.hideLabel ? "text-xl" : "text-lg",
                      )}
                    >
                      {item.countLabel}
                    </span>
                    {!item.hideLabel && (
                      <span className="relative mt-0.5 text-xs font-medium leading-tight opacity-90">
                        {item.label}
                      </span>
                    )}
                  </button>
                </li>
              );
            }
            const className = cn(
              "flex w-full flex-col items-center gap-0.5 rounded-xl py-1.5 transition active:scale-95 active:bg-muted disabled:opacity-30",
              item.active ? "text-primary" : "text-muted-foreground",
            );
            const content = (
              <>
                <span className={item.active ? "text-primary" : "text-foreground/80"}>
                  <item.icon className="size-6" strokeWidth={1.75} />
                </span>
                <span className="text-[11px] font-medium leading-tight">{item.label}</span>
              </>
            );
            return (
              <li key={item.key} className="flex-1">
                {item.to ? (
                  <Link to={item.to} aria-label={item.label} className={className}>
                    {content}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={item.onClick}
                    disabled={item.disabled}
                    aria-label={item.label}
                    className={className}
                  >
                    {content}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
      {foldable && (
        <div
          style={{ bottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}
          className={cn(
            "fixed right-3 z-40 flex items-center rounded-full border border-border/60 bg-card/90 p-1 shadow-[0_6px_18px_-8px_rgba(0,0,0,.35)] backdrop-blur-xl transition-all duration-300",
            isFolded ? "opacity-100" : "pointer-events-none translate-y-[160%] opacity-0",
          )}
        >
          <button
            type="button"
            onClick={() => setFolded(false)}
            aria-label="Déplier la barre"
            className="grid h-9 w-14 place-items-center rounded-full text-muted-foreground"
          >
            <ChevronUp className="size-5" />
          </button>
        </div>
      )}
    </>
  );
}
