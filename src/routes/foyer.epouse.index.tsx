import { Link, createFileRoute } from "@tanstack/react-router";
import { Check, ChevronRight } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { FICHES_EPOUSE } from "@/data/foyer-epouse";
import { useFoyerActions } from "@/lib/foyer-actions";

export const Route = createFileRoute("/foyer/epouse/")({
  head: () => ({ meta: [{ title: "L'épouse — Foyer & comportement" }] }),
  component: EpousePage,
});

function EpousePage() {
  const { isDone } = useFoyerActions();
  return (
    <AppShell title="L'épouse" subtitle="Foyer & comportement" back>
      <ul className="space-y-2">
        {FICHES_EPOUSE.map((f, i) => (
          <li key={f.id}>
            <Link
              to="/foyer/epouse/$fiche"
              params={{ fiche: f.id }}
              className="surface-card flex items-center gap-3 rounded-2xl px-4 py-3 transition active:scale-[0.98]"
            >
              <span className="w-6 shrink-0 text-sm font-semibold text-muted-foreground">{i + 1}</span>
              <span className="min-w-0 flex-1 font-display text-lg leading-tight">{f.titre}</span>
              {isDone(f.id) && <Check aria-label="Action faite cette semaine" className="size-4 shrink-0 text-primary" />}
              <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-snug text-muted-foreground">
        Traductions françaises : brouillon à relire.
      </p>
    </AppShell>
  );
}
