import { createFileRoute } from "@tanstack/react-router";
import { FoyerFiche } from "@/components/FoyerViews";
import { FICHES_EPOUSE } from "@/data/foyer-epouse";

export const Route = createFileRoute("/foyer/epouse/$fiche")({
  head: () => ({ meta: [{ title: "L'épouse — Foyer & comportement" }] }),
  component: Page,
});

function Page() {
  const { fiche } = Route.useParams();
  return <FoyerFiche cle="epouse" fiches={FICHES_EPOUSE} fiche={fiche} />;
}
