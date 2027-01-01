import { useState } from "react";
import { Search } from "lucide-react";
import { searchPlaces, type FoundPlace } from "@/lib/mosqueCalc";
import {
  PRAYER_KEYS,
  PRAYER_LABELS,
  type PrayerSettings,
  type PrayerTimings,
} from "@/lib/prayerTimes";
import { cn } from "@/lib/utils";

/** Choisir une ville : ses horaires sont calculés et affichés aussitôt. */
export function CityPicker({
  settings,
  timings,
  onPick,
}: {
  settings: PrayerSettings;
  timings: PrayerTimings | null;
  onPick: (place: FoundPlace) => void;
}) {
  const [city, setCity] = useState(settings.city ?? "");
  const [cities, setCities] = useState<FoundPlace[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = async () => {
    setBusy(true);
    setError(null);
    try {
      const found = await searchPlaces(city);
      setCities(found);
      if (found.length) onPick(found[0]);
      else setError("Ville introuvable : vérifiez son nom.");
    } catch {
      setError("Recherche impossible : vérifiez la connexion, puis réessayez.");
    } finally {
      setBusy(false);
    }
  };
  const chosen = settings.cityPlace;

  return (
    <div className="mt-2 space-y-2">
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (city.trim()) void search();
        }}
      >
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Nom de la ville"
          aria-label="Ville"
          enterKeyHint="search"
          className="h-11 min-w-0 flex-1 rounded-xl border border-border bg-background px-3 text-sm"
        />
        <button
          disabled={busy || !city.trim()}
          className="flex h-11 shrink-0 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-40"
        >
          <Search className="size-4" /> Calculer
        </button>
      </form>
      {busy && <p className="text-xs text-muted-foreground">Recherche de la ville…</p>}
      {error && (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}

      {cities.length > 1 && (
        <details className="text-xs text-muted-foreground">
          <summary className="min-h-8 cursor-pointer py-1">Ce n'est pas la bonne ville ?</summary>
          <div className="space-y-1.5 pt-1">
            {cities.map((p) => (
              <button
                key={`${p.latitude},${p.longitude}`}
                onClick={() => onPick(p)}
                className={cn(
                  "block min-h-11 w-full rounded-xl border px-3 py-2 text-left",
                  p.latitude === chosen?.latitude && p.longitude === chosen?.longitude
                    ? "border-primary/50 font-semibold text-foreground"
                    : "border-border",
                )}
              >
                {p.place}
              </button>
            ))}
          </div>
        </details>
      )}

      {settings.source === "auto" && timings && !busy && (
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-3">
          <p className="text-xs font-semibold text-foreground">
            Aujourd'hui · {chosen?.place ?? settings.city}
          </p>
          <div className="mt-2 grid grid-cols-3 gap-2 text-center text-[11px] text-muted-foreground">
            {PRAYER_KEYS.map((k) => (
              <span key={k}>
                {PRAYER_LABELS[k]}
                <span className="block text-base font-semibold tabular-nums text-foreground">
                  {timings[k]}
                </span>
              </span>
            ))}
          </div>
          <p className="mt-2 text-[11px] text-muted-foreground">
            Horaires estimés. Choisissez votre mosquée pour être plus précis.
          </p>
        </div>
      )}
    </div>
  );
}
