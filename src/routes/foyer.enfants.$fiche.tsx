import { createFileRoute } from "@tanstack/react-router";
import { FoyerFiche } from "@/components/FoyerViews";
import { FICHES_ENFANTS } from "@/data/foyer-enfants";

export const Route = createFileRoute("/foyer/enfants/$fiche")({
  head: () => ({ meta: [{ title: "Les enfants — Foyer & comportement" }] }),
  component: Page,
});

function Page() {
  const { fiche } = Route.useParams();
  return <FoyerFiche cle="enfants" fiches={FICHES_ENFANTS} fiche={fiche} />;
}
