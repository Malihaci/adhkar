import { Link, createFileRoute } from "@tanstack/react-router";
import { Heart, Shield } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { HUB_COLORS, HubCardBody, HubGrid, hubCardClass } from "@/components/HubCard";
import { FICHES_EPOUSE } from "@/data/foyer-epouse";
import { FICHES_EPOUX } from "@/data/foyer-epoux";

export const Route = createFileRoute("/foyer/")({
  head: () => ({ meta: [{ title: "Foyer & comportement — NurMaLiHa" }] }),
  component: FoyerPage,
});

function FoyerPage() {
  return (
    <AppShell title="Foyer & comportement" back>
      {/* Un chapitre n'apparaît que lorsqu'il a du contenu. */}
      <HubGrid cols={2}>
        <Link to="/foyer/epouse" className={hubCardClass}>
          <HubCardBody
            label="L'épouse"
            color={HUB_COLORS[1]}
            icon={<Heart />}
            note={`${FICHES_EPOUSE.length} thèmes`}
          />
        </Link>
        <Link to="/foyer/epoux" className={hubCardClass}>
          <HubCardBody label="Le mari" color={HUB_COLORS[2]} icon={<Shield />} note={`${FICHES_EPOUX.length} thèmes`} />
        </Link>
      </HubGrid>
    </AppShell>
  );
}
