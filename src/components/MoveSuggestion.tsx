import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Building2, MapPin, Navigation, Plus } from "lucide-react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { searchPlaces } from "@/lib/mosqueCalc";
import {
  FAR_KM,
  MOVE_PREFS_KEY,
  distanceKm,
  getMyMosques,
  nearbyMosques,
  referencePosition,
  switchToMosque,
  switchToPosition,
  type MovePrefs,
  type Position,
} from "@/lib/myMosques";
import { getPrayerSettings } from "@/lib/prayerTimes";
import { readJSON, useLocalState } from "@/lib/storage";

const NO_PREFS: MovePrefs = {};
/** Une vérification au plus toutes les 30 min, tous écrans confondus. */
let lastCheck = 0;

async function currentReference(): Promise<Position | null> {
  const s = getPrayerSettings();
  const known = referencePosition(s);
  if (known || s.source === "mosque" || !s.city) return known;
  try {
    const found = await searchPlaces(s.city);
    const country = s.country?.trim().toLowerCase() ?? "";
    return found.find((p) => p.place.toLowerCase().endsWith(country)) ?? null;
  } catch {
    return null;
  }
}

interface Suggestion {
  pos: Position;
  km: number;
  from: string;
  nearby: ReturnType<typeof nearbyMosques>;
}

/**
 * Changement de ville : propose d'adapter les horaires, ne change jamais rien
 * sans accord. La position n'est lue que si la personne l'a déjà autorisée, ou
 * si elle active l'option (`invite`, page Horaires).
 */
export function MoveSuggestion({ invite = false }: { invite?: boolean }) {
  const navigate = useNavigate();
  const [prefs, setPrefs, hydrated] = useLocalState<MovePrefs>(MOVE_PREFS_KEY, NO_PREFS);
  const [granted, setGranted] = useState<boolean | null>(null);
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const mounted = useRef(true);

  const check = useCallback((byUser: boolean) => {
    if (!navigator.geolocation) {
      if (byUser) setMessage("Localisation non disponible sur cet appareil.");
      return;
    }
    lastCheck = Date.now();
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        const pos = { latitude: coords.latitude, longitude: coords.longitude };
        const ref = await currentReference();
        if (!mounted.current) return;
        setGranted(true);
        const km = ref ? distanceKm(pos, ref) : 0;
        const { declined } = readJSON<MovePrefs>(MOVE_PREFS_KEY, NO_PREFS);
        // Position trop vague (ordinateur, VPN) : on ne propose rien.
        const vague = coords.accuracy > (FAR_KM * 1000) / 2;
        const refused = !byUser && declined && distanceKm(pos, declined) <= FAR_KM;
        if (km <= FAR_KM || vague || refused) {
          if (byUser) setMessage("C'est activé : vos horaires correspondent à votre région.");
          return;
        }
        const s = getPrayerSettings();
        setSuggestion({
          pos,
          km,
          from: s.source === "mosque" && s.mosqueName ? s.mosqueName : (s.city ?? "votre ville"),
          nearby: nearbyMosques(pos, getMyMosques()),
        });
      },
      () => {
        if (byUser && mounted.current) {
          setMessage("Position indisponible : autorisez la localisation dans le navigateur.");
        }
      },
      { timeout: 15_000, maximumAge: 10 * 60_000 },
    );
  }, []);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated || prefs.state === "off") return;
    const run = async () => {
      let allowed = false;
      try {
        allowed = (await navigator.permissions.query({ name: "geolocation" })).state === "granted";
      } catch {
        /* API absente (ancien Safari) */
      }
      if (!mounted.current) return;
      setGranted(allowed);
      if (document.visibilityState !== "visible") return;
      if ((allowed || prefs.state === "on") && Date.now() - lastCheck > 30 * 60_000) check(false);
    };
    void run();
    // Une PWA reste souvent ouverte en arrière-plan pendant un trajet.
    document.addEventListener("visibilitychange", run);
    return () => document.removeEventListener("visibilitychange", run);
  }, [hydrated, prefs.state, check]);

  const close = () => setSuggestion(null);
  const decline = () => {
    if (suggestion) setPrefs((p) => ({ ...p, declined: suggestion.pos }));
    close();
  };
  const accept = (action: () => void) => {
    setPrefs((p) => ({ ...p, declined: undefined }));
    action();
    close();
  };
  const showInvite =
    invite && hydrated && prefs.state !== "on" && (granted === false || prefs.state === "off");

  const choice =
    "flex min-h-12 w-full items-center gap-3 rounded-2xl border border-border px-4 py-3 text-left text-sm font-medium text-foreground transition active:scale-[0.99]";

  return (
    <>
      {showInvite && (
        <button
          onClick={() => {
            setPrefs({ state: "on" });
            check(true);
          }}
          className="surface-card flex min-h-12 w-full items-center gap-3 px-5 py-3 text-left text-sm text-foreground"
        >
          <Navigation className="size-4 shrink-0 text-primary" />
          Me proposer de changer d'horaires quand je change de ville
        </button>
      )}
      {invite && message && (
        <p role="status" className="text-center text-xs text-muted-foreground">
          {message}
        </p>
      )}

      <AlertDialog open={!!suggestion} onOpenChange={(open) => !open && decline()}>
        {suggestion && (
          <AlertDialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] max-w-sm gap-3 overflow-y-auto rounded-3xl">
            <MapPin className="mx-auto size-7 text-primary" />
            <AlertDialogTitle className="text-center text-lg">
              Vous avez changé de ville ?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center text-sm">
              Vos horaires sont ceux de {suggestion.from}, à environ {Math.round(suggestion.km)} km
              d'ici. Voulez-vous les adapter ?
            </AlertDialogDescription>

            {suggestion.nearby.map(({ mosque, km }) => (
              <button
                key={mosque.id}
                className={choice}
                onClick={() => accept(() => void switchToMosque(mosque))}
              >
                <Building2 className="size-5 shrink-0 text-primary" />
                <span>
                  <span className="block">{mosque.name}</span>
                  <span className="block text-xs font-normal text-muted-foreground">
                    {mosque.city ? `${mosque.city} · ` : ""}
                    {km < 1 ? "moins d'1 km" : `environ ${Math.round(km)} km`}
                  </span>
                </span>
              </button>
            ))}
            <button
              className={choice}
              onClick={() => accept(() => switchToPosition(suggestion.pos))}
            >
              <Navigation className="size-5 shrink-0 text-primary" />
              <span>
                <span className="block">Calculer pour ma position</span>
                <span className="block text-xs font-normal text-muted-foreground">
                  Calcul automatique, sans mosquée
                </span>
              </span>
            </button>
            <button
              className={choice}
              onClick={() => {
                decline();
                void navigate({ to: "/parametres", search: { section: "horaires" } });
              }}
            >
              <Plus className="size-5 shrink-0 text-primary" /> Ajouter une mosquée d'ici
            </button>

            <AlertDialogCancel className="mt-1 h-11 rounded-full">
              Garder mes horaires
            </AlertDialogCancel>
            <button
              className="h-10 text-xs text-muted-foreground underline"
              onClick={() => {
                setPrefs({ state: "off" });
                close();
              }}
            >
              Ne plus proposer
            </button>
          </AlertDialogContent>
        )}
      </AlertDialog>
    </>
  );
}
