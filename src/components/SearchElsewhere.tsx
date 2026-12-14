import { Link } from "@tanstack/react-router";
import { BookOpen, ScrollText, Sparkles } from "lucide-react";
import { readJSON } from "@/lib/storage";

type Where = "coran" | "hadith" | "adhkar";

/**
 * « Chercher aussi dans… » : la même recherche dans les autres parties de
 * l'application (Coran, Hadiths, Adhkār), affichée sous les résultats.
 */
export function SearchElsewhere({
  query,
  current,
  onNavigate,
}: {
  query: string;
  current: Where;
  onNavigate?: () => void;
}) {
  const q = query.trim();
  if (q.length < 2) return null;
  const page = String(readJSON<number | null>("quran-last-page", null) ?? 1);
  const cls =
    "flex min-h-11 items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-sm font-medium text-foreground transition hover:border-primary/40";
  return (
    <div className="mt-3 space-y-1.5">
      <p className="px-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        Chercher « {q} » aussi dans
      </p>
      <div className="grid grid-cols-2 gap-1.5">
        {current !== "coran" && (
          <Link
            to="/quran/page/$page"
            params={{ page }}
            search={{ q }}
            onClick={onNavigate}
            className={cls}
          >
            <BookOpen className="size-4 shrink-0 text-primary" /> le Coran
          </Link>
        )}
        {current !== "hadith" && (
          <Link to="/hadith" search={{ q }} onClick={onNavigate} className={cls}>
            <ScrollText className="size-4 shrink-0 text-primary" /> les hadiths
          </Link>
        )}
        {current !== "adhkar" && (
          <Link to="/adhkar-adab" search={{ q }} onClick={onNavigate} className={cls}>
            <Sparkles className="size-4 shrink-0 text-primary" /> les adhkār
          </Link>
        )}
      </div>
    </div>
  );
}
