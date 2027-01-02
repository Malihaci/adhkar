import { useEffect, useState } from "react";
import { Building2, MapPin, Search } from "lucide-react";
import { searchPlaces, type FoundPlace } from "@/lib/mosqueCalc";
import { searchMosquesByName, type OsmMosque } from "@/lib/osmMosques";

/** Un seul champ : une ville, ou le nom d'une mosquée, proposées en écrivant. */
export function CityPicker({
  placeholder,
  onCity,
  onMosque,
}: {
  placeholder: string;
  onCity: (place: FoundPlace) => void;
  onMosque: (mosque: Omit<OsmMosque, "km">) => void;
}) {
  const [text, setText] = useState("");
  const [cities, setCities] = useState<FoundPlace[]>([]);
  const [mosques, setMosques] = useState<Omit<OsmMosque, "km">[]>([]);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setMessage(null);
    if (text.trim().length < 3) {
      setCities([]);
      setMosques([]);
      return;
    }
    let active = true;
    const id = window.setTimeout(async () => {
      const [found, named] = await Promise.all([
        searchPlaces(text).catch(() => null),
        searchMosquesByName(text).catch(() => []),
      ]);
      if (!active) return;
      setCities(found ?? []);
      setMosques(named);
      if (!found && !named.length) setMessage("Pas de connexion : réessayez plus tard.");
      else if (!found?.length && !named.length) setMessage("Rien trouvé : vérifiez le nom.");
    }, 300);
    return () => {
      active = false;
      window.clearTimeout(id);
    };
  }, [text]);

  const choose = (action: () => void) => {
    setText("");
    (document.activeElement as HTMLElement | null)?.blur();
    action();
  };
  const row = "flex min-h-14 w-full items-center gap-3 px-4 py-2.5 text-left active:bg-primary/5";

  return (
    <div className="space-y-2">
      <form
        className="relative"
        onSubmit={(e) => {
          e.preventDefault();
          if (cities.length) choose(() => onCity(cities[0]));
        }}
      >
        <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholder}
          aria-label="Ville ou mosquée"
          autoComplete="off"
          enterKeyHint="search"
          className="h-14 w-full rounded-2xl border border-border bg-background pl-12 pr-3 text-base"
        />
      </form>
      {cities.length + mosques.length > 0 && (
        <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-background">
          {cities.map((p) => (
            <li key={`${p.latitude},${p.longitude}`}>
              <button onClick={() => choose(() => onCity(p))} className={row}>
                <MapPin className="size-5 shrink-0 text-muted-foreground" />
                <span>
                  <span className="block text-base font-semibold text-foreground">
                    {p.place.split(",")[0]}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {p.place.split(", ").slice(1).join(", ")}
                  </span>
                </span>
              </button>
            </li>
          ))}
          {mosques.map((m) => (
            <li key={m.id}>
              <button onClick={() => choose(() => onMosque(m))} className={row}>
                <Building2 className="size-5 shrink-0 text-primary" />
                <span>
                  <span className="block text-base font-semibold text-foreground">{m.name}</span>
                  <span className="text-sm text-muted-foreground">{m.city}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {message && (
        <p role="alert" className="text-sm text-foreground">
          {message}
        </p>
      )}
    </div>
  );
}
