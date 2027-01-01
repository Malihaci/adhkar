import { createFileRoute } from "@tanstack/react-router";
import { FoyerListe } from "@/components/FoyerViews";
import { FICHES_EPOUX } from "@/data/foyer-epoux";

export const Route = createFileRoute("/foyer/epoux/")({
  head: () => ({ meta: [{ title: "Le mari — Foyer & comportement" }] }),
  component: () => <FoyerListe cle="epoux" fiches={FICHES_EPOUX} />,
});
