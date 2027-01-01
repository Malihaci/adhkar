import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { Baby, Heart, Search, Shield } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { HUB_COLORS, HubCardBody, HubGrid, hubCardClass } from "@/components/HubCard";
import { FICHES_ENFANTS } from "@/data/foyer-enfants";
import { FICHES_EPOUSE } from "@/data/foyer-epouse";
import { FICHES_EPOUX } from "@/data/foyer-epoux";
import { chercherFoyer } from "@/lib/foyer-search";

export const Route = createFileRoute("/foyer/")({
  // La recherche reste dans l'adresse : on la retrouve en revenant d'une fiche.
  validateSearch: (s: Record<string, unknown>): { q?: string } =>
    typeof s.q === "string" && s.q ? { q: s.q } : {},
  head: () => ({ meta: [{ title: "Foyer & comportement — NurMaLiHa" }] }),
  component: FoyerPage,
});

const ROUTES = {
  epouse: "/foyer/epouse/$fiche",
  epoux: "/foyer/epoux/$fiche",
  enfants: "/foyer/enfants/$fiche",
} as const;

function FoyerPage() {
  const { q = "" } = Route.useSearch();
  const navigate = useNavigate({ from: "/foyer/" });
  const resultats = chercherFoyer(q);

  return (
    <AppShell title="Foyer & comportement" back>
      <label className="surface-card mb-3 flex min-h-12 items-center gap-2 rounded-full px-4">
        <Search className="size-4 shrink-0 text-muted-foreground" />
        <input
          type="search"
          value={q}
          onChange={(e) => navigate({ search: e.target.value ? { q: e.target.value } : {}, replace: true })}
          placeholder="Mot, sujet, hadith, verset…"
          aria-label="Rechercher dans Foyer & comportement"
          className="min-w-0 flex-1 bg-transparent text-base outline-none"
        />
      </label>

      {q.trim() ? (
        <>
          <p className="mb-2 px-1 text-xs text-muted-foreground" aria-live="polite">
            {resultats.length ? `${resultats.length} fiche(s)` : "Aucun résultat. Essayez un autre mot."}
          </p>
          <ul className="space-y-2">
            {resultats.map((r) => (
              <li key={r.id}>
                <Link
                  to={ROUTES[r.cle]}
                  params={{ fiche: r.id }}
                  className="surface-card block rounded-2xl px-4 py-3"
                >
                  <p className="text-xs font-semibold text-muted-foreground">{r.nom}</p>
                  <p className="font-display text-lg leading-tight">{r.titre}</p>
                  <p dir="auto" className="mt-1 text-sm leading-loose text-foreground/80">
                    {r.extrait}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : (
        // Un chapitre n'apparaît que lorsqu'il a du contenu.
        <HubGrid cols={2}>
          <Link to="/foyer/epouse" className={hubCardClass}>
            <HubCardBody label="L'épouse" color={HUB_COLORS[1]} icon={<Heart />} note={`${FICHES_EPOUSE.length} thèmes`} />
          </Link>
          <Link to="/foyer/epoux" className={hubCardClass}>
            <HubCardBody label="Le mari" color={HUB_COLORS[2]} icon={<Shield />} note={`${FICHES_EPOUX.length} thèmes`} />
          </Link>
          <Link to="/foyer/enfants" className={hubCardClass}>
            <HubCardBody label="Les enfants" color={HUB_COLORS[3]} icon={<Baby />} note={`${FICHES_ENFANTS.length} thèmes`} />
          </Link>
        </HubGrid>
      )}
    </AppShell>
  );
}
