import { Star } from "lucide-react";
import { useLocalState } from "@/lib/storage";

/** Favoris des tuiles du menu Adhkār (même clé que la feuille Adhkār). */
export function useTileFavs() {
  const [favs, setFavs] = useLocalState<string[]>("adhkar:fav-tiles", []);
  const toggle = (id: string) => setFavs(favs.includes(id) ? favs.filter((x) => x !== id) : [...favs, id]);
  return { favs, toggle };
}

/** Étoile posée au coin d'une carte (côté début : gauche en arabe, droite en français = `end`). */
export function FavStar({ id, label }: { id: string; label: string }) {
  const { favs, toggle } = useTileFavs();
  const fav = favs.includes(id);
  return (
    <button
      type="button"
      onClick={() => toggle(id)}
      aria-label={fav ? `Retirer ${label} des favoris` : `Ajouter ${label} aux favoris`}
      aria-pressed={fav}
      className="absolute end-0.5 top-0.5 grid size-8 place-items-center rounded-full"
    >
      <Star className={fav ? "size-4 fill-gold text-gold" : "size-4 text-muted-foreground/60"} />
    </button>
  );
}
