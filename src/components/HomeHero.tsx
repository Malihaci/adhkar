import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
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
    <header className="px-1 pb-1 pt-2">
      {/* Salutation retirée : seule la basmala (en haut de l'accueil) reste. */}
      <p className="min-h-[1.25rem] text-sm font-semibold text-foreground/80">
        {now ? gregorianFr(now) : ""}
      </p>
      {hijri && (
        <Link to="/calendrier" className="block text-[13.5px] font-semibold text-primary">
          {hijri}
        </Link>
      )}
    </header>
  );
}
