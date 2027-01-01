import { createFileRoute } from "@tanstack/react-router";
import { FoyerFiche } from "@/components/FoyerViews";
import { FICHES_EPOUX } from "@/data/foyer-epoux";

export const Route = createFileRoute("/foyer/epoux/$fiche")({
  head: () => ({ meta: [{ title: "Le mari — Foyer & comportement" }] }),
  component: Page,
});

function Page() {
  const { fiche } = Route.useParams();
  return <FoyerFiche cle="epoux" fiches={FICHES_EPOUX} fiche={fiche} />;
}
