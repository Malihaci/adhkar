import { createFileRoute } from "@tanstack/react-router";
import { FoyerListe } from "@/components/FoyerViews";
import { FICHES_ENFANTS } from "@/data/foyer-enfants";

export const Route = createFileRoute("/foyer/enfants/")({
  head: () => ({ meta: [{ title: "Les enfants — Foyer & comportement" }] }),
  component: () => <FoyerListe cle="enfants" fiches={FICHES_ENFANTS} />,
});
