import { Link } from "@tanstack/react-router";
import { ArrowLeft, Settings } from "lucide-react";
import { useSmartBack } from "@/lib/nav";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface Props {
  title: string;
  subtitle?: string;
  /** Titre arabe affiché à droite, sur la même ligne que le titre. */
  titleAr?: string;
  children: ReactNode;
  /** Accueil : aucun bandeau du haut (la basmala est dans l'illustration de la
   * page) et aucune barre de navigation du bas (les accès sont sur la page). */
  homeHeader?: boolean;
  /** Une seule icône ⚙️ par écran (chantier "Paramètres centralisés") — à
   * ne passer que si la page fournit déjà son propre bouton contextuel
   * (ex. Horaires), pour ne jamais en afficher deux à la fois. */
  hideSettings?: boolean;
  /** Destination de l'icône ⚙️ générique — par défaut le centre complet. */
  settingsHref?: "/parametres" | "/parametres/apparence";
  /** Ancre contextuelle (ex. `{ section: "horaires" }`) — ouvre directement
   * la bonne section du centre de paramètres plutôt que de forcer
   * l'utilisateur à la retrouver (chantier "Simplifier Horaires + Accueil"). */
  settingsSearch?: { section?: string };
  /** Flèche « retour » : revient à la page d'où l'on vient. */
  back?: boolean;
}

export function AppShell({
  title,
  subtitle,
  titleAr,
  children,
  homeHeader,
  hideSettings,
  settingsHref = "/parametres",
  settingsSearch,
  back,
}: Props) {
  const goBack = useSmartBack("/");
  return (
    <div className={cn("min-h-dvh bg-background", homeHeader ? "pb-6" : "pb-24")}>
      {!homeHeader && (
      <header className="hero-gradient sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-lg">
        <div
          className={cn(
            "mx-auto flex max-w-3xl items-center gap-4 px-5",
            homeHeader ? "justify-center py-3" : "justify-between py-4",
          )}
        >
          {homeHeader ? (
            <p lang="ar" dir="rtl" className="font-arabic text-lg text-foreground">
              بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ
            </p>
          ) : (
            <>
              {back && (
                <button
                  type="button"
                  onClick={goBack}
                  aria-label="Retour"
                  className="grid size-11 shrink-0 place-items-center rounded-full border border-border bg-card text-foreground transition hover:border-primary/40"
                >
                  <ArrowLeft className="size-5" />
                </button>
              )}
              <div className="min-w-0 flex-1">
                <h1 className="truncate font-display text-2xl font-semibold">{title}</h1>
                {subtitle && <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>}
              </div>
              {titleAr && (
                <p lang="ar" dir="rtl" className="shrink-0 font-arabic text-xl leading-[2] text-muted-foreground">
                  {titleAr}
                </p>
              )}
              {!hideSettings && (
                <Link
                  to={settingsHref}
                  search={settingsSearch}
                  aria-label="Paramètres"
                  className="grid size-11 shrink-0 place-items-center rounded-full border border-border bg-card text-foreground transition hover:border-primary/40 hover:text-primary"
                >
                  <Settings className="size-5" />
                </Link>
              )}
            </>
          )}
        </div>
      </header>
      )}
      <main className={cn("mx-auto max-w-3xl px-4 sm:px-5", homeHeader ? "pb-36 pt-3" : "py-6")}>
        {children}
      </main>
    </div>
  );
}
