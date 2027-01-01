import { createFileRoute } from "@tanstack/react-router";
import { FoyerListe } from "@/components/FoyerViews";
import { FICHES_EPOUSE } from "@/data/foyer-epouse";

export const Route = createFileRoute("/foyer/epouse/")({
  head: () => ({ meta: [{ title: "L'épouse — Foyer & comportement" }] }),
  component: () => <FoyerListe cle="epouse" fiches={FICHES_EPOUSE} />,
});
