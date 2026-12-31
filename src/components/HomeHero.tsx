import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { CalendarDays } from "lucide-react";
import { gregorianFr, hijriFr } from "@/lib/dateFr";

/**
 * En-tête d'accueil : la date du jour en français (grégorienne),
 * et la date hijri écrite en français (lien vers le calendrier). Les dates ne sont lues qu'après le
 * montage (même rendu serveur/client, pas de décalage d'hydratation).
 */
export function HomeHero() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  const hijri = now ? hijriFr(now) : "";
  return (
    // Bandeau clair pleine largeur ; la première carte de l'accueil vient le chevaucher.
    <header className="-mx-4 -mt-3 rounded-b-[34px] bg-[color-mix(in_srgb,var(--primary)_17%,var(--card))] px-5 pb-16 pt-3 sm:-mx-5">
      <p lang="ar" dir="rtl" className="text-center font-arabic text-[1.15rem] leading-[2.2] text-foreground">
        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
      </p>
      <div className="mt-1 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="min-h-[1.75rem] font-display text-[1.45rem] font-bold leading-tight text-foreground">
            {now ? gregorianFr(now) : ""}
          </p>
          {hijri && (
            <Link to="/calendrier" className="block text-[14px] font-semibold text-primary">
              {hijri}
            </Link>
          )}
        </div>
        <Link
          to="/calendrier"
          aria-label="Ouvrir le calendrier"
          className="grid size-12 shrink-0 place-items-center rounded-full bg-card text-primary transition active:scale-95"
        >
          <CalendarDays className="size-5" />
        </Link>
      </div>
    </header>
  );
}
