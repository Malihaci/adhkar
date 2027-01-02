import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Building2, Check, ChevronRight, MapPin, Navigation, Plus, Trash2 } from "lucide-react";
import { ChoiceSelect } from "@/components/ChoiceSelect";
import { CityPicker } from "@/components/CityPicker";
import { MosqueCalibration } from "@/components/MosqueCalibration";
import { NearbyMosques, type Around } from "@/components/NearbyMosques";
import type { FoundPlace } from "@/lib/mosqueCalc";
import {
  adoptKnownMosque,
  mosqueTimesToday,
  rememberCurrentMosque,
  removeMyMosque,
  switchToMosque,
  useMyMosques,
  type SavedMosque,
} from "@/lib/myMosques";
import {
  CALC_METHODS,
  chosenMethod,
  getMosqueCalendar,
  getPrayerSettings,
  isPreset2026,
  parseMosqueCalendarInput,
  setMosqueCalendar,
  usePrayerTimings,
  type MosqueCalendar,
  type PrayerSettings,
} from "@/lib/prayerTimes";
import { cn } from "@/lib/utils";

/** Un écran = une seule chose à faire ; le bouton retour du téléphone fonctionne. */
export type PrayerView = "ajouter" | "heures" | "avance";

const view = (vue: PrayerView) =>
  ({ to: "/parametres", search: { section: "horaires", vue } }) as const;

export function PrayerSettingsPanel({ vue }: { vue?: PrayerView }) {
  const { settings, setSettings, mosqueKind, isPending } = usePrayerTimings();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [calendar, setCalendar] = useState<MosqueCalendar | null>(() => getMosqueCalendar());
  const update = (patch: Partial<PrayerSettings>) => setSettings((prev) => ({ ...prev, ...patch }));
  const refresh = () => {
    setCalendar(getMosqueCalendar());
    void queryClient.invalidateQueries({ queryKey: ["prayer-timings"] });
  };

  useEffect(() => {
    void adoptKnownMosque().then((changed) => {
      if (changed) refresh();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => rememberCurrentMosque(), [settings, calendar]);

  const hasMosque = settings.source === "mosque" && !!settings.mosqueName && mosqueKind !== null;

  /** Mosquée choisie : ses heures si on les a, sinon on les demande une fois. */
  const openMosque = async (mosque: SavedMosque) => {
    await switchToMosque(mosque);
    refresh();
    const known = await mosqueTimesToday({
      ...mosque,
      calc: getPrayerSettings().mosqueCalc,
      correction: getPrayerSettings().mosqueCorrection,
      calendar: getMosqueCalendar() ?? undefined,
    });
    void navigate(known ? { to: "/horaires" } : view("heures"));
  };

  if (vue === "ajouter") {
    return (
      <AddMosque
        school={settings.school}
        onMosque={openMosque}
        onNoMosque={(patch) => {
          update({ source: "auto", ...patch });
          void navigate({ to: "/horaires" });
        }}
      />
    );
  }

  if (vue === "heures") {
    if (!hasMosque) {
      return isPending ? null : (
        <button onClick={() => void navigate(view("ajouter"))} className={primary}>
          <Plus className="size-5" /> Ajouter ma mosquée
        </button>
      );
    }
    return (
      <>
        <p className="mb-3 flex items-center gap-2 text-base text-muted-foreground">
          <Building2 className="size-5 shrink-0 text-primary" />
          {[settings.mosqueName, settings.mosqueCity].filter(Boolean).join(" · ")}
        </p>
        <MosqueCalibration
          key={settings.mosqueId}
          settings={settings}
          onSave={(patch) => {
            update(patch);
            void navigate({ to: "/horaires" });
          }}
          onLater={() => void navigate({ to: "/horaires" })}
        />
      </>
    );
  }

  if (vue === "avance") {
    return (
      <Advanced
        settings={settings}
        hasMosque={hasMosque}
        calendar={calendar}
        onChange={update}
        onCalendar={refresh}
      />
    );
  }

  return (
    <div className="space-y-4">
      <MosqueList settings={settings} hasMosque={hasMosque} onOpen={openMosque} />
      <button onClick={() => void navigate(view("ajouter"))} className={primary}>
        <Plus className="size-5" /> {hasMosque ? "Ajouter une mosquée" : "Ajouter ma mosquée"}
      </button>
      {hasMosque && (
        <button onClick={() => void navigate(view("heures"))} className={secondary}>
          Corriger les heures
        </button>
      )}
      <button
        onClick={() => void navigate(view("avance"))}
        className="flex min-h-11 w-full items-center justify-center gap-1 text-sm text-muted-foreground"
      >
        Réglages avancés <ChevronRight className="size-4" />
      </button>
    </div>
  );
}

const primary =
  "flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-3 text-lg font-semibold text-primary-foreground disabled:opacity-50";
const secondary =
  "flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl border border-primary/40 px-3 text-base font-semibold text-primary";

/** La mosquée en cours d'abord, cochée ; un appui sur une autre suffit pour changer. */
function MosqueList({
  settings,
  hasMosque,
  onOpen,
}: {
  settings: PrayerSettings;
  hasMosque: boolean;
  onOpen: (mosque: SavedMosque) => void;
}) {
  const saved = useMyMosques();
  const others = saved.filter((m) => !hasMosque || m.id !== settings.mosqueId);
  const [removing, setRemoving] = useState<string | null>(null);
  const place =
    settings.mode === "auto" && settings.latitude != null ? "Ma position" : settings.city;
  const Icon = hasMosque ? Building2 : MapPin;

  return (
    <div className="space-y-2">
      <div className="flex min-h-16 items-center gap-3 rounded-2xl border-2 border-primary bg-primary/5 px-4 py-3">
        <Icon className="size-5 shrink-0 text-primary" />
        <span className="min-w-0 flex-1">
          <span className="block text-base font-semibold text-foreground">
            {hasMosque ? settings.mosqueName : (place ?? "Aucune ville")}
          </span>
          <span className="block text-sm text-muted-foreground">
            {hasMosque ? settings.mosqueCity : "Heures estimées, sans mosquée"}
          </span>
        </span>
        <Check aria-label="En cours" className="size-6 shrink-0 text-primary" />
      </div>
      {others.map((m) => (
        <div key={m.id} className="flex items-center rounded-2xl border border-border">
          <button
            onClick={() => onOpen(m)}
            className="flex min-h-16 min-w-0 flex-1 items-center gap-3 px-4 py-3 text-left"
          >
            <Building2 className="size-5 shrink-0 text-muted-foreground" />
            <span className="min-w-0">
              <span className="block text-base font-semibold text-foreground">{m.name}</span>
              <span className="block text-sm text-muted-foreground">{m.city}</span>
            </span>
          </button>
          {/* Deux appuis : un geste involontaire ne supprime rien. */}
          <button
            onClick={() => (removing === m.id ? removeMyMosque(m.id) : setRemoving(m.id))}
            onBlur={() => setRemoving(null)}
            aria-label={removing === m.id ? `Confirmer : retirer ${m.name}` : `Retirer ${m.name}`}
            className={cn(
              "grid min-h-12 min-w-12 shrink-0 place-items-center px-3 text-sm font-semibold",
              removing === m.id ? "text-destructive" : "text-muted-foreground",
            )}
          >
            {removing === m.id ? "Retirer ?" : <Trash2 className="size-5" />}
          </button>
        </div>
      ))}
    </div>
  );
}

/** « Autour de moi » ou une ville, puis on touche sa mosquée. */
function AddMosque({
  school,
  onMosque,
  onNoMosque,
}: {
  school: 0 | 1;
  onMosque: (mosque: SavedMosque) => void;
  onNoMosque: (patch: Partial<PrayerSettings>) => void;
}) {
  const [around, setAround] = useState<Around | null>(null);
  const [city, setCity] = useState<FoundPlace | null>(null);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Liste autour de soi déjà affichée : le bouton n'a plus rien à faire.
  const aroundMe = !!around && !around.city && !around.label;

  const locate = () => {
    setError(null);
    if (!navigator.geolocation) {
      setError("La position n'est pas disponible. Écrivez votre ville.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocating(false);
        setCity(null);
        setAround({ latitude: coords.latitude, longitude: coords.longitude });
      },
      () => {
        setLocating(false);
        setError("La position n'est pas disponible. Écrivez votre ville.");
      },
      { timeout: 15_000, maximumAge: 5 * 60_000 },
    );
  };

  // Position déjà autorisée : la liste s'affiche sans rien toucher.
  useEffect(() => {
    let active = true;
    navigator.permissions
      ?.query({ name: "geolocation" })
      .then((p) => {
        if (active && p.state === "granted") locate();
      })
      .catch(() => {
        /* API absente (ancien Safari) : le bouton reste là */
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-4">
      {!aroundMe && (
        <button onClick={locate} disabled={locating} className={primary}>
          <Navigation className="size-5" />
          {locating ? "Recherche de votre position…" : "Mosquées autour de moi"}
        </button>
      )}
      <CityPicker
        placeholder={aroundMe ? "Écrivez une autre ville" : "Ou écrivez votre ville"}
        onCity={(place) => {
          setError(null);
          setCity(place);
          setAround({ ...place, city: place.place.split(",")[0] });
        }}
        onMosque={(m) => {
          // Elle arrive en tête de liste, avec ses heures si on les a.
          setError(null);
          setCity(null);
          setAround({
            latitude: m.latitude,
            longitude: m.longitude,
            city: m.city,
            label: m.name,
            timeZone: "Europe/Paris",
          });
        }}
      />
      {error && (
        <p role="alert" className="text-base text-foreground">
          {error}
        </p>
      )}
      {around && (
        <>
          <NearbyMosques school={school} around={around} onPick={onMosque} />
          {!around.label && (
            <button
              onClick={() =>
                onNoMosque(
                  city
                    ? {
                        mode: "manual",
                        city: city.place.split(",")[0],
                        country: city.place.split(", ").pop(),
                        cityPlace: city,
                      }
                    : { mode: "auto", latitude: around.latitude, longitude: around.longitude },
                )
              }
              className="min-h-11 w-full text-sm text-muted-foreground underline"
            >
              Continuer sans mosquée, avec des heures estimées
            </button>
          )}
        </>
      )}
    </div>
  );
}

/** Réglages rarement utiles, à l'écart du reste. */
function Advanced({
  settings,
  hasMosque,
  calendar,
  onChange,
  onCalendar,
}: {
  settings: PrayerSettings;
  hasMosque: boolean;
  calendar: MosqueCalendar | null;
  onChange: (patch: Partial<PrayerSettings>) => void;
  onCalendar: () => void;
}) {
  if (hasMosque) {
    return <CalendarImport settings={settings} calendar={calendar} onChanged={onCalendar} />;
  }
  return (
    <div className="space-y-4 pt-1">
      <div>
        <p className="mb-1.5 text-sm font-medium text-foreground">Méthode de calcul</p>
        <ChoiceSelect
          title="Méthode de calcul"
          ariaLabel="Méthode de calcul"
          value={chosenMethod(settings) ?? "region"}
          onChange={(v) => onChange({ method: v === "region" ? "region" : Number(v) })}
          className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
        >
          <option value="region">Habituelle de la région (conseillée)</option>
          {CALC_METHODS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </ChoiceSelect>
      </div>
      <div>
        <p className="mb-1.5 text-sm font-medium text-foreground">Heure de ʿAsr</p>
        <div className="flex gap-1 rounded-full border border-border p-1">
          {([0, 1] as const).map((school) => (
            <button
              key={school}
              onClick={() => onChange({ school })}
              aria-pressed={settings.school === school}
              className={cn(
                "min-h-10 flex-1 rounded-full px-2 text-xs font-semibold transition",
                settings.school === school
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground",
              )}
            >
              {school === 0 ? "Shafi'i, Maliki, Hanbali" : "Hanafi (plus tard)"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Calendrier annuel obtenu auprès de la mosquée, collé à la main (rare). */
function CalendarImport({
  settings,
  calendar,
  onChanged,
}: {
  settings: PrayerSettings;
  calendar: MosqueCalendar | null;
  onChanged: () => void;
}) {
  const [input, setInput] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const mine = calendar?.mosqueId === settings.mosqueId ? calendar : null;
  const [confirming, setConfirming] = useState(false);

  if (mine && isPreset2026(mine)) {
    return (
      <p className="pt-1 text-sm text-muted-foreground">
        Le calendrier de cette mosquée est déjà dans l'application : rien à régler ici.
      </p>
    );
  }
  if (mine) {
    return (
      <div className="space-y-2 pt-1 text-sm">
        <p className="text-foreground">
          Calendrier ajouté : {Object.keys(mine.days).length} jours.
          {message && <span className="block text-primary">{message}</span>}
        </p>
        <button
          onClick={() => {
            if (!confirming) return setConfirming(true);
            setMosqueCalendar(null);
            setConfirming(false);
            setMessage(null);
            onChanged();
          }}
          className="h-11 w-full rounded-xl border border-destructive/40 text-sm font-semibold text-destructive"
        >
          {confirming ? "Confirmer la suppression" : "Supprimer ce calendrier"}
        </button>
      </div>
    );
  }
  const add = () => {
    if (!settings.mosqueId || !settings.mosqueName) return;
    const result = parseMosqueCalendarInput(input, settings.mosqueId, settings.mosqueName);
    if ("error" in result) {
      setMessage(result.error);
      return;
    }
    setMosqueCalendar(result.calendar);
    setInput("");
    setMessage("Calendrier ajouté.");
    onChanged();
  };
  return (
    <div className="space-y-2 pt-1">
      <p className="text-sm text-muted-foreground">
        Votre mosquée vous a donné son calendrier en format informatique (JSON) ? Collez-le ici.
      </p>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        aria-label="Calendrier de la mosquée"
        placeholder='[{"date":"2027-01-01","fajr":"06:48","sunrise":"08:43","dhuhr":"12:59","asr":"14:47","maghrib":"17:10","isha":"19:00"}]'
        rows={4}
        className="w-full rounded-xl border border-border bg-background px-3 py-2 font-mono text-xs"
      />
      {message && <p className="text-sm text-destructive">{message}</p>}
      <button
        onClick={add}
        disabled={!input.trim()}
        className="h-11 w-full rounded-xl border border-primary/40 text-sm font-semibold text-primary disabled:opacity-40"
      >
        Ajouter ce calendrier
      </button>
    </div>
  );
}
