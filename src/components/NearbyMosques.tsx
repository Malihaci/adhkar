import { useEffect, useRef, useState } from "react";
import { Navigation, Search } from "lucide-react";
import { defaultMosqueCalc, searchPlaces, type FoundPlace } from "@/lib/mosqueCalc";
import { nearbyMosques, type Position, type SavedMosque } from "@/lib/myMosques";
import { fetchMosquesAround, type OsmMosque } from "@/lib/osmMosques";
import { isPresetMosque, type PrayerSettings } from "@/lib/prayerTimes";
import { fetchReports, mosqueKey } from "@/lib/sharedTimes";

interface Result {
  title: string;
  timeZone: string;
  city?: string;
  ready: ReturnType<typeof nearbyMosques>;
  mosques: OsmMosque[];
}

const distance = (km: number) =>
  km < 1 ? `${Math.max(1, Math.round(km * 10)) * 100} m` : `${km.toFixed(1).replace(".", ",")} km`;

/** Mosquées autour de soi ou d'une ville : on touche la sienne pour l'ajouter. */
export function NearbyMosques({
  settings,
  around,
  listOnly = false,
  onPick,
}: {
  settings: PrayerSettings;
  /** Position qui vient d'être obtenue : la recherche part aussitôt. */
  around?: (Position & { city?: string; timeZone?: string }) | null;
  /** Sans les champs de recherche : la ville est déjà choisie au-dessus. */
  listOnly?: boolean;
  onPick: (mosque: SavedMosque) => void;
}) {
  const [city, setCity] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [cities, setCities] = useState<FoundPlace[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const [shared, setShared] = useState<Set<string>>(new Set());

  const show = async (pos: Position, title: string, timeZone: string, inCity?: string) => {
    setResult(null);
    setMessage(null);
    setBusy(true);
    // Les mosquées dont on a déjà le calendrier s'affichent même si la recherche échoue.
    const ready = nearbyMosques(pos, []);
    try {
      const mosques = await fetchMosquesAround(pos);
      setResult({ title, timeZone, city: inCity, ready, mosques });
      if (!mosques.length && !ready.length) {
        setMessage("Aucune mosquée trouvée ici : ajoutez la vôtre à la main plus bas.");
      }
      void markShared(mosques);
    } catch {
      setResult({ title, timeZone, city: inCity, ready, mosques: [] });
      setMessage("Liste indisponible pour le moment : réessayez, ou ajoutez la mosquée à la main.");
    } finally {
      setBusy(false);
    }
  };

  const markShared = async (mosques: OsmMosque[]) => {
    try {
      const keys = await Promise.all(mosques.map((m) => mosqueKey(m)));
      const reports = await fetchReports(keys);
      setShared(new Set(mosques.filter((_, i) => reports[keys[i]]?.length).map((m) => m.id)));
    } catch {
      /* simple indication : sans elle, la liste reste utilisable */
    }
  };

  const showAround = (pos: NonNullable<typeof around>) =>
    show(
      pos,
      pos.city ?? "Autour de vous",
      pos.timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone,
      pos.city,
    );
  const latestShowAround = useRef(showAround);
  latestShowAround.current = showAround;
  useEffect(() => {
    if (!around) return;
    setCities([]);
    void latestShowAround.current(around);
  }, [around]);

  const aroundMe = () => {
    setCities([]);
    if (!navigator.geolocation) {
      setMessage("Localisation non disponible sur cet appareil.");
      return;
    }
    setBusy(true);
    setMessage(null);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => void showAround({ latitude: coords.latitude, longitude: coords.longitude }),
      () => {
        setBusy(false);
        setMessage("Position indisponible : autorisez la localisation, ou cherchez par ville.");
      },
      { timeout: 15_000, maximumAge: 5 * 60_000 },
    );
  };

  const showCity = (p: FoundPlace) => void show(p, p.place, p.timeZone, p.place.split(",")[0]);

  const searchCity = async () => {
    setBusy(true);
    setMessage(null);
    setResult(null);
    try {
      const found = await searchPlaces(city);
      setCities(found);
      if (found.length) showCity(found[0]);
      else {
        setBusy(false);
        setMessage("Ville introuvable : vérifiez son nom.");
      }
    } catch {
      setBusy(false);
      setMessage("Recherche impossible : vérifiez la connexion, puis réessayez.");
    }
  };

  const row =
    "flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-border bg-background px-3 py-2.5 text-left text-xs";

  if (listOnly && !busy && !message && !result) return null;

  return (
    <div className="space-y-2">
      {!listOnly && (
        <>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Trouver ma mosquée
          </p>
          <button
            onClick={aroundMe}
            disabled={busy}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground disabled:opacity-50"
          >
            <Navigation className="size-4" /> Autour de moi
          </button>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (city.trim()) void searchCity();
            }}
          >
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Ou dans une ville"
              aria-label="Chercher les mosquées d'une ville"
              className="h-11 min-w-0 flex-1 rounded-xl border border-border bg-background px-3 text-sm"
            />
            <button
              disabled={busy || !city.trim()}
              aria-label="Chercher"
              className="grid size-11 shrink-0 place-items-center rounded-xl border border-primary/40 text-primary disabled:opacity-40"
            >
              <Search className="size-4" />
            </button>
          </form>
        </>
      )}

      {busy && (
        <p role="status" className="text-xs text-muted-foreground">
          Recherche des mosquées…
        </p>
      )}
      {message && (
        <p role="status" className="text-xs text-foreground">
          {message}
        </p>
      )}

      {cities.length > 1 && !busy && (
        <details className="text-xs text-muted-foreground">
          <summary className="min-h-8 cursor-pointer">Ce n'est pas la bonne ville ?</summary>
          <div className="space-y-1.5 pt-1">
            {cities.map((p) => (
              <button
                key={`${p.latitude},${p.longitude}`}
                onClick={() => showCity(p)}
                className={row}
              >
                {p.place}
              </button>
            ))}
          </div>
        </details>
      )}

      {result && (
        <>
          <p className="text-xs font-semibold text-foreground">
            {result.title} : touchez votre mosquée
          </p>
          <div className="max-h-80 space-y-1.5 overflow-y-auto">
            {result.ready
              .filter(({ mosque }) => isPresetMosque(mosque.id))
              .map(({ mosque }) => (
                <button key={mosque.id} onClick={() => onPick(mosque)} className={row}>
                  <span>
                    <span className="block font-semibold text-foreground">{mosque.name}</span>
                    <span className="text-muted-foreground">{mosque.city}</span>
                  </span>
                  <span className="shrink-0 text-primary">Calendrier disponible</span>
                </button>
              ))}
            {result.mosques.map((m) => {
              const mosqueCity = m.city ?? result.city;
              return (
                <button
                  key={m.id}
                  className={row}
                  onClick={() =>
                    onPick({
                      id: m.id,
                      name: m.name,
                      city: mosqueCity,
                      calc: defaultMosqueCalc(
                        {
                          latitude: m.latitude,
                          longitude: m.longitude,
                          timeZone: result.timeZone,
                          place: [m.street, mosqueCity].filter(Boolean).join(", ") || m.name,
                        },
                        settings.school,
                      ),
                    })
                  }
                >
                  <span className="min-w-0">
                    <span className="block font-semibold text-foreground">{m.name}</span>
                    <span className="text-muted-foreground">
                      {[m.street, mosqueCity].filter(Boolean).join(", ")}
                    </span>
                  </span>
                  <span className="shrink-0 text-right text-muted-foreground">
                    {distance(m.km)}
                    {shared.has(m.id) && (
                      <span className="block text-primary">Horaires partagés</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}
      <p className="text-[11px] text-muted-foreground">
        Mosquées : ©{" "}
        <a href="https://www.openstreetmap.org/copyright" className="underline">
          contributeurs OpenStreetMap
        </a>{" "}
        · Villes : Open-Meteo, GeoNames
      </p>
    </div>
  );
}
