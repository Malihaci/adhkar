import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  BookOpen,
  Bell,
  Building2,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Cloud,
  Headphones,
  Laptop,
  MapPin,
  Moon,
  Navigation,
  Palette,
  Search,
  Sparkles,
  Sun,
  Trash2,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { QuranDisplayModes } from "@/components/QuranDisplayModes";
import { OfflineSettings } from "@/components/OfflineSettings";
import { ChoiceSelect } from "@/components/ChoiceSelect";
import { TajweedLegend } from "@/components/TajweedLegend";
import { useTheme, type ThemeMode } from "@/lib/storage";
import { usePreferences, type ReadingSize } from "@/lib/preferences";
import { useSmartReminderPrefs, wirdModeOf, type WirdReminderMode } from "@/lib/smartReminders";
import {
  CALC_METHODS,
  chosenMethod,
  getCalendarEnd,
  getMosqueCalendar,
  getMosqueCalendarStatus,
  isPresetMosque,
  makeMosqueId,
  parseMosqueCalendarInput,
  setMosqueCalendar,
  usePrayerTimings,
  type MosqueCalendar,
  type PrayerSettings,
} from "@/lib/prayerTimes";
import { MosqueCalibration } from "@/components/MosqueCalibration";
import { CityPicker } from "@/components/CityPicker";
import { NearbyMosques } from "@/components/NearbyMosques";
import { defaultMosqueCalc, searchPlaces, type FoundPlace } from "@/lib/mosqueCalc";
import {
  rememberCurrentMosque,
  removeMyMosque,
  switchToMosque,
  useMyMosques,
  type Position,
  type SavedMosque,
} from "@/lib/myMosques";
import { MOSQUE_PRESETS } from "@/data/mosque-calendars-preset";
import { RECITERS, TAJWEED_COLORS, TAJWEED_LEGEND } from "@/lib/mushaf";
import { belowSourceInfo } from "@/lib/belowContent";
import { cn } from "@/lib/utils";

/** Validité réelle d'un calendrier pré-rempli — jamais une année écrite en dur. */
function presetCoverage(calendar: MosqueCalendar): string {
  const last = getCalendarEnd(calendar);
  if (!last) return "calendrier vide";
  const end = new Date(last + "T23:59:59");
  const label = end.toLocaleDateString("fr-FR");
  return end.getTime() < Date.now() ? `calendrier terminé le ${label}` : `jusqu'au ${label}${last.startsWith("2027") ? " (2027 d'après 2026, à vérifier)" : ""}`;
}

/**
 * Centre unique de paramètres (chantier "Paramètres intelligents et
 * centralisés") — une seule architecture (`src/lib/preferences.ts`) pour
 * Coran, Adhkār, Audio, Général ; Horaires garde son propre panneau complet
 * (source mosquée/calcul, déjà construit) et n'est ici qu'un lien, pour ne
 * jamais dupliquer ce réglage. `?section=coran|adhkar|audio|horaires|general`
 * fait défiler directement vers la bonne section (accès contextuel §2/§14 :
 * chaque écran renvoie ici avec la bonne ancre plutôt que d'obliger
 * l'utilisateur à chercher parmi plusieurs niveaux de menus).
 */
export const Route = createFileRoute("/parametres")({
  validateSearch: (s: Record<string, unknown>): { section?: string } => ({
    section: typeof s.section === "string" ? s.section : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Paramètres" },
      { name: "description", content: "Coran, Adhkār, audio et affichage — tout au même endroit." },
    ],
  }),
  component: ParametresPage,
});

const SIZE_OPTIONS: { key: ReadingSize; label: string }[] = [
  { key: "normal", label: "Normal" },
  { key: "large", label: "Grand" },
  { key: "xlarge", label: "Très grand" },
];

const THEME_OPTIONS: { mode: ThemeMode; label: string; icon: typeof Sun }[] = [
  { mode: "auto", label: "Automatique", icon: Laptop },
  { mode: "light", label: "Clair", icon: Sun },
  { mode: "dark", label: "Sombre", icon: Moon },
];

function ToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <button
        onClick={() => onChange(!checked)}
        role="switch"
        aria-checked={checked}
        aria-label={label}
        className={cn(
          "relative h-7 w-12 shrink-0 rounded-full transition-colors",
          checked ? "bg-primary" : "bg-muted",
        )}
      >
        <span
          className={cn(
            "absolute top-1 size-5 rounded-full bg-background shadow transition-all",
            checked ? "left-6" : "left-1",
          )}
        />
      </button>
    </div>
  );
}

/** Liste déroulante étiquetée — remplace les rangées de boutons. */
function SelectField({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-3 block">
      <span className="mb-1 block text-xs text-muted-foreground">{label}</span>
      <ChoiceSelect title={label} value={value} onChange={onChange}>
        {children}
      </ChoiceSelect>
    </div>
  );
}

function SizeRow({
  value,
  onChange,
  label = "Taille du texte",
}: {
  value: ReadingSize;
  onChange: (v: ReadingSize) => void;
  label?: string;
}) {
  return (
    <SelectField label={label} value={value} onChange={(v) => onChange(v as ReadingSize)}>
      {SIZE_OPTIONS.map((o) => (
        <option key={o.key} value={o.key}>
          {o.label}
        </option>
      ))}
    </SelectField>
  );
}

function SpeedRow({
  value,
  onChange,
  options = [0.5, 0.75, 1, 1.25, 1.5, 2],
  label = "Vitesse",
}: {
  value: number;
  onChange: (v: number) => void;
  options?: number[];
  label?: string;
}) {
  return (
    <SelectField label={label} value={value} onChange={(v) => onChange(Number(v))}>
      {options.map((sp) => (
        <option key={sp} value={sp}>
          {sp}×
        </option>
      ))}
    </SelectField>
  );
}

const WIRD_MODE_OPTIONS: { key: WirdReminderMode; label: string }[] = [
  { key: "after-fajr", label: "Après Fajr" },
  { key: "custom", label: "Heure personnalisée" },
  { key: "off", label: "Désactivé" },
];

/** Ligne avec détails repliés par défaut (§2/§21 mission — "les options
 * détaillées apparaissent seulement en touchant chaque ligne"). */
function DisclosureRow({
  label,
  value,
  children,
}: {
  label: string;
  value?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border py-2.5 last:border-0">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 text-left"
      >
        <span className="text-sm font-medium text-foreground">{label}</span>
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          {value}
          <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
        </span>
      </button>
      {open && <div className="pt-2.5">{children}</div>}
    </div>
  );
}

const SectionCtx = createContext<string | undefined>(undefined);

function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const active = useContext(SectionCtx);
  if (active !== id) return null;
  return (
    <section id={id} className="surface-card scroll-mt-20 space-y-1 p-5">
      <h2 className="font-display text-base font-semibold text-foreground">{title}</h2>
      {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      <div className="pt-1">{children}</div>
    </section>
  );
}

function ParametresPage() {
  const search = Route.useSearch();
  const { prefs, updateQuran, updateAdhkar, updateGeneral } = usePreferences();
  const { mode, setMode } = useTheme();
  const [smart, setSmart] = useSmartReminderPrefs();
  const updateSmart = (patch: Partial<typeof smart>) => setSmart((prev) => ({ ...prev, ...patch }));

  // --- Horaires (déplacé depuis la page Horaires — chantier "Simplifier
  // Horaires + Accueil" : la page principale ne garde que l'essentiel, tout
  // le réglage vit ici). Logique inchangée, simplement transplantée.
  const { settings, setSettings, mosqueKind, timings } = usePrayerTimings();
  const [places, setPlaces] = useState<FoundPlace[]>([]);
  const [placeStatus, setPlaceStatus] = useState<"idle" | "loading" | "notfound" | "offline">("idle");
  const [around, setAround] = useState<
    (Position & { city?: string; timeZone?: string }) | null
  >(null);
  const [geoError, setGeoError] = useState<string | null>(null);
  const [mosqueDraft, setMosqueDraft] = useState({
    name: settings.mosqueName ?? "",
    city: settings.mosqueCity ?? "",
  });
  const [calendar, setCalendarState] = useState<MosqueCalendar | null>(() => getMosqueCalendar());
  const [calendarInput, setCalendarInput] = useState("");
  const [calendarError, setCalendarError] = useState<string | null>(null);
  const [calendarImported, setCalendarImported] = useState<number | null>(null);
  const queryClient = useQueryClient();

  const updatePrayerSettings = (patch: Partial<PrayerSettings>) => {
    // Changement de source/mosquée/localisation : sauvegarde immédiate —
    // horaires, prochaine prière, accueil et rappels se rechargent tous
    // depuis cette même clé (une seule source centrale), jamais d'ancien
    // calendrier conservé.
    setSettings({ ...settings, ...patch });
  };

  const myMosques = useMyMosques().filter((m) => !isPresetMosque(m.id));
  useEffect(() => rememberCurrentMosque(), [settings, calendar]);

  const saveMosque = async () => {
    const name = mosqueDraft.name.trim();
    const city = mosqueDraft.city.trim();
    const mosqueId = makeMosqueId(name, city);
    const known = myMosques.find((m) => m.id === mosqueId);
    if (known && settings.mosqueId !== mosqueId) {
      await openMosque(known);
      return;
    }
    updatePrayerSettings({
      source: "mosque",
      mosqueName: name || undefined,
      mosqueCity: city || undefined,
      // Nouvel identifiant dès que nom/ville change — un calendrier déjà
      // importé pour une AUTRE mosquée ne doit jamais être réutilisé par
      // erreur (§10 chantier "horaires réels des mosquées").
      mosqueId,
      // Même mosquée enregistrée à nouveau : son réglage est conservé.
      mosqueCalc: settings.mosqueId === mosqueId ? settings.mosqueCalc : undefined,
      mosqueCorrection: settings.mosqueId === mosqueId ? settings.mosqueCorrection : undefined,
    });
    setPlaces([]);
    setPlaceStatus("loading");
    try {
      const found = await searchPlaces(city);
      setPlaces(found);
      setPlaceStatus(found.length ? "idle" : "notfound");
      if (!found.length) return;
      // `prev` : la mosquée a pu changer pendant la recherche.
      setSettings((prev) =>
        prev.mosqueId === mosqueId && !prev.mosqueCalc
          ? { ...prev, mosqueCalc: defaultMosqueCalc(found[0], prev.school) }
          : prev,
      );
    } catch {
      setPlaceStatus("offline");
    }
  };

  /**
   * Import manuel d'un calendrier réellement publié par la mosquée — JAMAIS
   * récupéré automatiquement (aucune source publique/autorisée exploitable
   * trouvée, voir l'analyse préalable). L'utilisateur colle ici le
   * calendrier qu'il a obtenu directement de sa mosquée.
   */
  const importCalendar = () => {
    if (!settings.mosqueId || !settings.mosqueName) {
      setCalendarError("Enregistrez d'abord le nom de votre mosquée ci-dessus.");
      return;
    }
    const result = parseMosqueCalendarInput(calendarInput, settings.mosqueId, settings.mosqueName);
    if ("error" in result) {
      setCalendarError(result.error);
      setCalendarImported(null);
      return;
    }
    setMosqueCalendar(result.calendar);
    setCalendarState(result.calendar);
    setCalendarError(null);
    setCalendarImported(result.daysCount);
    setCalendarInput("");
    void queryClient.invalidateQueries({ queryKey: ["prayer-timings"] });
  };

  /** Passe à une mosquée de la liste ; celle en cours y reste avec ses réglages. */
  const openMosque = async (mosque: SavedMosque) => {
    await switchToMosque(mosque);
    setMosqueDraft({ name: mosque.name, city: mosque.city ?? "" });
    setPlaces([]);
    setPlaceStatus("idle");
    setCalendarState(getMosqueCalendar());
    setCalendarError(null);
    setCalendarImported(null);
    void queryClient.invalidateQueries({ queryKey: ["prayer-timings"] });
  };

  /**
   * Mosquées pré-remplies (sur demande explicite) — capturées une fois
   * depuis la page publique mawaqit.net de chacune (jamais un appel
   * automatisé à l'API MAWAQIT, voir la provenance détaillée dans
   * src/data/mosque-calendars-preset.ts).
   */
  const selectPreset = (preset: (typeof MOSQUE_PRESETS)[number]) => {
    void openMosque({ id: preset.id, name: preset.name, city: preset.city });
  };

  /** Mosquée choisie dans « Trouver ma mosquée » : un réglage existant est gardé. */
  const pickMosque = (mosque: SavedMosque) => {
    if (mosque.id === settings.mosqueId) return;
    void openMosque(myMosques.find((m) => m.id === mosque.id) ?? mosque);
  };

  /** Ville choisie : calcul immédiat, puis ses mosquées juste en dessous. */
  const pickCity = (place: FoundPlace) => {
    const city = place.place.split(",")[0];
    updatePrayerSettings({
      source: "auto",
      mode: "manual",
      city,
      country: place.place.split(", ").pop(),
      cityPlace: place,
    });
    setAround({ ...place, city });
  };

  const removeCalendar = () => {
    setMosqueCalendar(null);
    setCalendarState(null);
    setCalendarImported(null);
    void queryClient.invalidateQueries({ queryKey: ["prayer-timings"] });
  };

  const useMyLocation = () => {
    setGeoError(null);
    if (!navigator.geolocation) {
      setGeoError("Localisation non disponible sur cet appareil.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        // Propose aussitôt les mosquées autour (liste juste en dessous).
        setAround({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
        updatePrayerSettings({
          mode: "auto",
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
      },
      () => setGeoError("Localisation refusée — utilisez une ville manuellement."),
      { timeout: 10_000 },
    );
  };

  const mosqueSelected = settings.source === "mosque" && !!settings.mosqueName;
  const calendarStatus = getMosqueCalendarStatus(calendar, settings.mosqueId);

  const sec = ["coran", "adhkar", "audio", "notifications", "horaires", "hors-ligne", "general"].includes(
    search.section ?? "",
  )
    ? search.section
    : undefined;
  const [query, setQuery] = useState("");

  const sizeLabel = (k: ReadingSize) => SIZE_OPTIONS.find((o) => o.key === k)?.label ?? "";
  const reciterName = RECITERS.find((r) => r.id === prefs.quran.reciterId)?.name ?? "";
  const rows = useMemo(
    () =>
      [
        {
          id: "coran",
          title: "Coran",
          icon: BookOpen,
          value: `${prefs.quran.belowMode === "ayah" ? "Une āyah par bloc" : (belowSourceInfo(prefs.quran.belowSource)?.label ?? "Mushaf, arabe seul")} · texte ${sizeLabel(prefs.quran.textSize).toLowerCase()}`,
          keys: "mushaf traduction tafsir phonétique tajwid taille fond écran allumé",
        },
        {
          id: "adhkar",
          title: "Adhkār",
          icon: Sparkles,
          value: [prefs.adhkar.francais && "Français", prefs.adhkar.phonetique && "phonétique"]
            .filter(Boolean)
            .join(" + ") || "Arabe seul",
          keys: "français phonétique taille matin soir",
        },
        {
          id: "audio",
          title: "Audio",
          icon: Headphones,
          value: `${reciterName} · ${prefs.quran.speed}×`,
          keys: "récitant récitateur vitesse voix lecture continue",
        },
        {
          id: "notifications",
          title: "Rappels",
          icon: Bell,
          value: smart.enabled ? "Mode intelligent" : "Désactivés",
          keys: "notifications prières adhkār lecture du jour défis ne pas déranger",
        },
        {
          id: "horaires",
          title: "Horaires de prière",
          icon: Clock,
          value: settings.source === "mosque" && settings.mosqueName ? settings.mosqueName : (settings.city ?? "Ville non définie"),
          keys: "mosquée localisation méthode calcul asr",
        },
        {
          id: "general",
          title: "Apparence",
          icon: Palette,
          value: THEME_OPTIONS.find((t) => t.mode === mode)?.label ?? "",
          keys: "thème clair sombre animations accessibilité",
        },
        {
          id: "hors-ligne",
          title: "Hors ligne et données",
          icon: Cloud,
          value: "Télécharger, supprimer",
          keys: "téléchargement audio données stockage",
        },
      ] as const,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [prefs, smart.enabled, settings, mode],
  );
  const q = query.trim().toLowerCase();
  const shownRows = q ? rows.filter((r) => (r.title + " " + r.keys).toLowerCase().includes(q)) : rows;

  return (
    <AppShell title="Paramètres" subtitle="الإعدادات">
      <SectionCtx.Provider value={sec}>
      <div className="space-y-4">
        {sec ? (
          <Link
            to="/parametres"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary"
          >
            <ArrowLeft className="size-4" /> Paramètres
          </Link>
        ) : (
          <>
            <label className="relative block">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un réglage (taille, récitant, mosquée…)"
                className="h-12 w-full rounded-2xl border border-border bg-card pl-11 pr-4 text-sm outline-none focus:border-primary"
              />
            </label>
            <ul className="surface-card divide-y divide-border/60 overflow-hidden">
              {shownRows.map((r) => (
                <li key={r.id}>
                  <Link
                    to="/parametres"
                    search={{ section: r.id }}
                    className="flex items-center gap-3 px-4 py-3.5 transition hover:bg-muted/50"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                      <r.icon className="size-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-foreground">{r.title}</span>
                      <span className="block truncate text-xs text-muted-foreground">{r.value}</span>
                    </span>
                    <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                  </Link>
                </li>
              ))}
              {shownRows.length === 0 && (
                <li className="px-4 py-8 text-center text-sm text-muted-foreground">Aucun réglage trouvé.</li>
              )}
            </ul>
          </>
        )}

        <Section id="coran" title="Coran" subtitle="S'applique au Mushaf et au mode ayah par ayah">
          <QuranDisplayModes quran={prefs.quran} onChange={(layers) => updateQuran(layers)} />
          <div className="h-2" />
          <ToggleRow
            label="Tajwīd (couleurs, Mushaf (arabe) uniquement)"
            checked={prefs.quran.tajweed}
            onChange={(v) => updateQuran({ tajweed: v })}
          />
          {prefs.quran.tajweed && <TajweedLegend className="mb-2 rounded-xl border-y-0 border" />}
          <SizeRow value={prefs.quran.textSize} onChange={(v) => updateQuran({ textSize: v })} />
          <SelectField
            label="Fond de la page"
            value={prefs.quran.pageBackground ?? "cream"}
            onChange={(v) => updateQuran({ pageBackground: v as "cream" | "white" })}
          >
            <option value="cream">Crème</option>
            <option value="white">Blanc</option>
          </SelectField>
          <ToggleRow
            label="Écran toujours allumé pendant la lecture"
            checked={prefs.quran.keepAwake}
            onChange={(v) => updateQuran({ keepAwake: v })}
          />
        </Section>

        <Section id="adhkar" title="Adhkār" subtitle="S'applique à toutes les catégories (matin, soir, coucher…)">
          <ToggleRow
            label="Arabe"
            checked={prefs.adhkar.arabic}
            onChange={(v) => updateAdhkar({ arabic: v })}
          />
          <ToggleRow
            label="Français"
            checked={prefs.adhkar.francais}
            onChange={(v) => updateAdhkar({ francais: v })}
          />
          <ToggleRow
            label="Phonétique"
            checked={prefs.adhkar.phonetique}
            onChange={(v) => updateAdhkar({ phonetique: v })}
          />
          <SizeRow value={prefs.adhkar.textSize} onChange={(v) => updateAdhkar({ textSize: v })} />
          <div className="mt-3">
            <ToggleRow
              label="Lecture continue"
              checked={prefs.adhkar.continuous}
              onChange={(v) => updateAdhkar({ continuous: v })}
            />
          </div>
        </Section>

        <Section id="audio" title="Audio">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Récitation du Coran
          </p>
          <SelectField
            label="Récitant"
            value={prefs.quran.reciterId}
            onChange={(v) => updateQuran({ reciterId: v })}
          >
            {RECITERS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </SelectField>
          <SpeedRow value={prefs.quran.speed} onChange={(v) => updateQuran({ speed: v })} />

          <div className="mt-5 border-t border-border pt-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Audio Adhkār
            </p>
            <SelectField
              label="Voix"
              value={prefs.adhkar.audioProfile}
              onChange={(v) => updateAdhkar({ audioProfile: v as "afasy" | "ghamdi" })}
            >
              <option value="afasy">Version actuelle</option>
              <option value="ghamdi">Sa‘d al-Ghâmidî</option>
            </SelectField>
            {prefs.adhkar.audioProfile === "ghamdi" && (
              <p className="mt-2 rounded-xl border border-gold/30 bg-gold/5 px-3 py-2 text-[11px] leading-relaxed text-foreground">
                En préparation — aucun fichier audio de Sa‘d al-Ghâmidî dont l'utilisation dans
                l'application est vérifiée et autorisée n'a été trouvé pour l'instant (le fichier
                proposé en ligne ne porte aucune licence de réutilisation claire). L'architecture est
                prête ; cette voix restera honnêtement indisponible tant qu'une source légitime n'est
                pas fournie.
              </p>
            )}
            <SpeedRow
              value={prefs.adhkar.speed}
              onChange={(v) => updateAdhkar({ speed: v })}
              options={[0.75, 1, 1.25, 1.5]}
            />
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
              Récitation Cheikh Al-‘Afâsy (Adhkār) — réglage indépendant du récitateur Coran, jamais
              mélangés. "Tout écouter" (piste continue matin/soir) reste disponible depuis l'écran
              Adhkār.
            </p>
          </div>
        </Section>

        <Section
          id="notifications"
          title="Notifications"
          subtitle="Un seul mode intelligent pour prières, Adhkār et Lecture du jour"
        >
          <ToggleRow
            label="Mode intelligent"
            checked={smart.enabled}
            onChange={(v) => updateSmart({ enabled: v })}
          />
          <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
            Propose Adhkār et Lecture du jour seulement s'ils ne sont pas déjà terminés, avec au
            moins 30 minutes entre deux rappels. Ce qui reste à faire apparaît toujours sur l'accueil.
          </p>

          <div className={cn("mt-3", !smart.enabled && "pointer-events-none opacity-40")}>
            <DisclosureRow label="Prières" value={smart.prayers ? "Activé" : "Désactivé"}>
              <ToggleRow
                label="Notifications de prière"
                checked={smart.prayers}
                onChange={(v) => updateSmart({ prayers: v })}
              />
              <a href="/rappels" className="text-xs font-medium text-primary underline-offset-2 hover:underline">
                Régler chaque prière (rappel avant, Adhān…)
              </a>
            </DisclosureRow>

            <DisclosureRow label="Adhkār" value={smart.adhkar ? "Activé" : "Désactivé"}>
              <ToggleRow
                label="Adhkār du matin et du soir"
                checked={smart.adhkar}
                onChange={(v) => updateSmart({ adhkar: v })}
              />
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                Matin après Fajr, soir après le vrai ʿAsr — uniquement si non terminés. Un appui ouvre le premier dhikr restant.
              </p>
              {smart.adhkar &&
                (["morning", "evening"] as const).map((k) => {
                  const key = k === "morning" ? "morningTime" : "eveningTime";
                  const value = smart[key];
                  const fallback = k === "morning" ? "07:00" : "18:00";
                  return (
                    <div key={k} className="flex items-center gap-2">
                      <span className="min-w-0 flex-1 text-sm text-foreground">
                        {k === "morning" ? "Matin" : "Soir"}
                        <span className="block text-[11px] text-muted-foreground">
                          {value ? "À une heure précise" : k === "morning" ? "Après Fajr" : "Après ʿAsr"}
                        </span>
                      </span>
                      <select
                        value={value ? "time" : "auto"}
                        onChange={(e) => updateSmart({ [key]: e.target.value === "time" ? fallback : undefined })}
                        className="h-10 rounded-xl border border-border bg-background px-2 text-xs"
                        aria-label={k === "morning" ? "Déclenchement du matin" : "Déclenchement du soir"}
                      >
                        <option value="auto">Selon la prière</option>
                        <option value="time">Heure précise</option>
                      </select>
                      {value && (
                        <input
                          type="time"
                          value={value}
                          onChange={(e) => updateSmart({ [key]: e.target.value })}
                          className="h-10 w-24 rounded-xl border border-border bg-background px-2 text-sm"
                        />
                      )}
                    </div>
                  );
                })}
            </DisclosureRow>

            <DisclosureRow
              label="Lecture du jour"
              value={
                !smart.wird
                  ? "Désactivé"
                  : (WIRD_MODE_OPTIONS.find((o) => o.key === wirdModeOf(smart))?.label ?? "")
              }
            >
              <ToggleRow
                label="Rappel Lecture du jour"
                checked={smart.wird}
                onChange={(v) => updateSmart({ wird: v })}
              />
              {smart.wird && (
                <>
                  <p className="mb-1.5 mt-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Rappel de la Lecture du jour
                  </p>
                  <div className="space-y-1.5">
                    {WIRD_MODE_OPTIONS.map((o) => (
                      <button
                        key={o.key}
                        onClick={() => updateSmart({ wirdMode: o.key })}
                        className={cn(
                          "flex w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm transition",
                          wirdModeOf(smart) === o.key
                            ? "border-primary/50 bg-primary/5 text-foreground"
                            : "border-border text-muted-foreground",
                        )}
                      >
                        <span
                          className={cn(
                            "size-4 shrink-0 rounded-full border-2",
                            wirdModeOf(smart) === o.key ? "border-primary bg-primary" : "border-border",
                          )}
                        />
                        {o.label}
                      </button>
                    ))}
                  </div>
                  {wirdModeOf(smart) === "custom" && (
                    <input
                      type="time"
                      value={smart.wirdCustomTime}
                      onChange={(e) => updateSmart({ wirdCustomTime: e.target.value })}
                      className="mt-2 h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
                    />
                  )}
                  <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                    Le Wird se lit à tout moment de la journée — ce rappel n'est qu'une aide, jamais
                    une contrainte, et reprend toujours là où vous en étiez.
                  </p>
                </>
              )}
            </DisclosureRow>

            <ToggleRow
              label="Défis"
              checked={smart.challenges !== false}
              onChange={(v) => updateSmart({ challenges: v })}
            />

            <DisclosureRow label="Ne pas déranger" value={`${smart.quietStart} — ${smart.quietEnd}`}>
              <div className="grid grid-cols-2 gap-2">
                <label className="block">
                  <span className="mb-1 block text-xs text-muted-foreground">Début</span>
                  <input
                    type="time"
                    value={smart.quietStart}
                    onChange={(e) => updateSmart({ quietStart: e.target.value })}
                    className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs text-muted-foreground">Fin</span>
                  <input
                    type="time"
                    value={smart.quietEnd}
                    onChange={(e) => updateSmart({ quietEnd: e.target.value })}
                    className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
                  />
                </label>
              </div>
            </DisclosureRow>
          </div>
        </Section>

        <Section id="horaires" title="Horaires" subtitle="Mosquée, localisation, méthode">
          <div className="surface-card space-y-1 bg-background p-4 text-center">
            {mosqueSelected ? (
              <>
                <p className="flex items-center justify-center gap-1.5 text-sm font-semibold text-foreground">
                  <Building2 className="size-4" /> {settings.mosqueName}
                </p>
                {settings.mosqueCity && (
                  <p className="text-xs text-muted-foreground">{settings.mosqueCity}</p>
                )}
              </>
            ) : (
              <p className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-4" />{" "}
                {settings.mode === "auto" && settings.latitude != null
                  ? "Ma position"
                  : (settings.city ?? "Ville non définie")}
              </p>
            )}
          </div>

          {mosqueSelected && mosqueKind === "calendar" && (
            <p className="mt-2 rounded-2xl border border-primary/30 bg-primary/5 px-4 py-3 text-center text-xs leading-relaxed text-foreground">
              Horaires réellement publiés par {settings.mosqueName}, importés manuellement le{" "}
              {calendar?.importedAt ? new Date(calendar.importedAt).toLocaleDateString("fr-FR") : ""}{" "}
              — jamais recalculés tant que ce calendrier couvre le jour.
            </p>
          )}
          {mosqueSelected && mosqueKind === "derived" && (
            <p className="mt-2 rounded-2xl border border-gold/30 bg-gold/5 px-4 py-3 text-center text-xs leading-relaxed text-foreground">
              Horaires 2027 établis d'après le calendrier 2026 de {settings.mosqueName}, heure
              d'été corrigée — à vérifier auprès de la mosquée.
            </p>
          )}
          {mosqueSelected && mosqueKind === null && (
            <p className="mt-2 rounded-2xl border border-gold/30 bg-gold/5 px-4 py-3 text-center text-xs leading-relaxed text-foreground">
              Aucune source autorisée ne permet de récupérer automatiquement les horaires publiés
              par cette mosquée (API MAWAQIT privée, non ouverte aux applications tierces ; la
              plupart des sites de mosquées ne publient qu'une image, pas de données exploitables).
              Enregistrez votre mosquée avec sa ville ci-dessous, puis recopiez ses horaires du
              jour : l'app calculera les suivants.
            </p>
          )}
          {calendarStatus && calendarStatus.daysRemaining <= 30 && (
            <p className="mt-2 rounded-2xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-center text-xs leading-relaxed text-foreground">
              {calendarStatus.daysRemaining <= 0
                ? `Le calendrier de ${settings.mosqueName} s'est terminé le ${new Date(calendarStatus.lastDate + "T00:00:00").toLocaleDateString("fr-FR")} — demandez un nouveau calendrier à votre mosquée, sinon l'app repasse au calcul automatique.`
                : `Le calendrier de ${settings.mosqueName} se termine le ${new Date(calendarStatus.lastDate + "T00:00:00").toLocaleDateString("fr-FR")} (dans ${calendarStatus.daysRemaining} j) — pensez à en importer un nouveau pour l'année suivante.`}
            </p>
          )}

          <p className="mb-1.5 mt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Source des horaires
          </p>
          <div className="flex gap-1 rounded-full border border-border p-1">
            <button
              onClick={() => updatePrayerSettings({ source: "mosque" })}
              className={cn(
                "flex-1 rounded-full py-2 text-xs font-semibold transition",
                settings.source === "mosque" ? "bg-primary text-primary-foreground" : "text-muted-foreground",
              )}
            >
              Ma mosquée
            </button>
            <button
              onClick={() => updatePrayerSettings({ source: "auto" })}
              className={cn(
                "flex-1 rounded-full py-2 text-xs font-semibold transition",
                settings.source === "auto" ? "bg-primary text-primary-foreground" : "text-muted-foreground",
              )}
            >
              Calcul automatique
            </button>
          </div>

          {settings.source === "mosque" && (
            <div className="mt-3 space-y-2 rounded-2xl border border-border bg-muted/30 p-3">
              <p className="text-xs leading-relaxed text-muted-foreground">
                Choisissez votre mosquée, puis réglez-la sur ses horaires du jour.
              </p>

              {mosqueKind !== null && (
                <MosqueCalibration
                  key={settings.mosqueId}
                  settings={settings}
                  places={places}
                  onChange={updatePrayerSettings}
                />
              )}

              <NearbyMosques settings={settings} onPick={pickMosque} />

              {myMosques.length > 0 && (
                <>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Mes mosquées
                  </p>
                  <div className="space-y-1.5">
                    {myMosques.map((m) => (
                      <div
                        key={m.id}
                        className={cn(
                          "flex items-center rounded-xl border text-xs",
                          settings.mosqueId === m.id ? "border-primary/50 bg-primary/5" : "border-border",
                        )}
                      >
                        <button
                          onClick={() => settings.mosqueId !== m.id && void openMosque(m)}
                          className="min-h-11 flex-1 px-3 py-2.5 text-left"
                        >
                          <span className="block font-semibold text-foreground">{m.name}</span>
                          <span className="text-muted-foreground">{m.city}</span>
                        </button>
                        {settings.mosqueId === m.id ? (
                          <Check className="mr-3 size-4 shrink-0 text-primary" />
                        ) : (
                          <button
                            onClick={() => removeMyMosque(m.id)}
                            aria-label={`Retirer ${m.name}`}
                            className="grid size-11 shrink-0 place-items-center text-destructive"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              )}

              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Mosquées pré-remplies
              </p>
              <div className="space-y-1.5">
                {MOSQUE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => selectPreset(preset)}
                    className={cn(
                      "flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-xs transition",
                      settings.mosqueId === preset.id ? "border-primary/50 bg-primary/5" : "border-border",
                    )}
                  >
                    <span>
                      <span className="block font-semibold text-foreground">{preset.name}</span>
                      <span className="text-muted-foreground">{preset.city} · {presetCoverage(preset.calendar)}</span>
                    </span>
                    {settings.mosqueId === preset.id && (
                      <Check className="size-4 shrink-0 text-primary" />
                    )}
                  </button>
                ))}
              </div>
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                Calendrier capturé une fois depuis la page publique de chaque mosquée — jamais
                resynchronisé automatiquement, à remplacer chaque année.
              </p>

              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Votre mosquée n'est pas dans la liste ?
              </p>
              <input
                value={mosqueDraft.name}
                onChange={(e) => setMosqueDraft((d) => ({ ...d, name: e.target.value }))}
                placeholder="Nom de la mosquée"
                className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
              />
              <input
                value={mosqueDraft.city}
                onChange={(e) => setMosqueDraft((d) => ({ ...d, city: e.target.value }))}
                placeholder="Ville"
                className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
              />
              <button
                onClick={saveMosque}
                disabled={!mosqueDraft.name.trim() || !mosqueDraft.city.trim() || placeStatus === "loading"}
                className="h-11 w-full rounded-xl bg-primary text-sm font-semibold text-primary-foreground disabled:opacity-40"
              >
                {placeStatus === "loading" ? "Recherche de la ville…" : "Enregistrer cette mosquée"}
              </button>
              {placeStatus === "notfound" && (
                <p className="text-xs text-destructive">Ville introuvable : vérifiez son nom.</p>
              )}
              {placeStatus === "offline" && (
                <p className="text-xs text-destructive">
                  Recherche de la ville impossible : vérifiez la connexion, puis réessayez.
                </p>
              )}

              {calendar && calendar.mosqueId === settings.mosqueId ? (
                <div className="space-y-2 rounded-xl border border-primary/30 bg-primary/5 p-3">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                    <Check className="size-3.5 text-primary" /> Calendrier importé le{" "}
                    {new Date(calendar.importedAt).toLocaleDateString("fr-FR")} (
                    {Object.keys(calendar.days).length} jours)
                  </p>
                  <button
                    onClick={removeCalendar}
                    className="flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-destructive/40 text-xs font-semibold text-destructive"
                  >
                    <Trash2 className="size-3.5" /> Supprimer le calendrier
                  </button>
                </div>
              ) : (
                <div className="space-y-2 border-t border-border pt-2">
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Vous avez obtenu directement de votre mosquée un calendrier (horaires
                    réellement publiés) ? Collez-le ici — jamais récupéré automatiquement. Format
                    attendu, un tableau JSON :{" "}
                    <code className="break-all rounded bg-muted px-1 py-0.5 text-[10px] whitespace-normal">
                      [{"{"}"date":"2026-10-01","fajr":"06:17","sunrise":"07:50","dhuhr":"13:45","asr":"16:49","maghrib":"19:33","isha":"21:00"{"}"}
                      , …]
                    </code>
                  </p>
                  <textarea
                    value={calendarInput}
                    onChange={(e) => setCalendarInput(e.target.value)}
                    placeholder='[{"date":"2026-10-01","fajr":"06:17",...}]'
                    rows={4}
                    className="w-full rounded-xl border border-border bg-background px-3 py-2 font-mono text-xs"
                  />
                  {calendarError && <p className="text-xs text-destructive">{calendarError}</p>}
                  {calendarImported !== null && !calendarError && (
                    <p className="text-xs text-primary">
                      {calendarImported} jour(s) importé(s) avec succès.
                    </p>
                  )}
                  <button
                    onClick={importCalendar}
                    disabled={!calendarInput.trim()}
                    className="h-10 w-full rounded-xl border border-primary/40 text-sm font-semibold text-primary disabled:opacity-40"
                  >
                    Importer ce calendrier
                  </button>
                </div>
              )}
            </div>
          )}

          <p className="mb-1.5 mt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Calcul automatique — localisation et méthode
          </p>
          <div className="flex gap-1 rounded-full border border-border p-1">
            <button
              onClick={() => {
                setAround(null);
                updatePrayerSettings({ mode: "manual" });
              }}
              className={cn(
                "flex-1 rounded-full py-2 text-xs font-semibold transition",
                settings.mode === "manual" ? "bg-primary text-primary-foreground" : "text-muted-foreground",
              )}
            >
              Ville manuelle
            </button>
            <button
              onClick={useMyLocation}
              className={cn(
                "flex flex-1 items-center justify-center gap-1 rounded-full py-2 text-xs font-semibold transition",
                settings.mode === "auto" ? "bg-primary text-primary-foreground" : "text-muted-foreground",
              )}
            >
              <Navigation className="size-3.5" /> Ma position
            </button>
          </div>
          {geoError && <p className="mt-1 text-xs text-destructive">{geoError}</p>}

          {settings.source === "auto" && settings.mode === "auto" && (
            <div className="mt-3 rounded-2xl border border-primary/30 bg-primary/5 p-3">
              <NearbyMosques settings={settings} around={around} onPick={pickMosque} />
            </div>
          )}

          {settings.mode === "manual" && (
            <>
              <CityPicker settings={settings} timings={timings} onPick={pickCity} />
              {settings.source === "auto" && (
                <div className="mt-3">
                  <NearbyMosques settings={settings} around={around} listOnly onPick={pickMosque} />
                </div>
              )}
            </>
          )}

          <p className="mb-1.5 mt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Méthode de calcul
          </p>
          <select
            value={chosenMethod(settings) ?? "region"}
            onChange={(e) =>
              updatePrayerSettings({
                method: e.target.value === "region" ? "region" : Number(e.target.value),
              })
            }
            className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
          >
            <option value="region">Habituelle de la région (conseillée)</option>
            {CALC_METHODS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>

          <p className="mb-1.5 mt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            École ʿAsr
          </p>
          <div className="flex gap-1 rounded-full border border-border p-1">
            <button
              onClick={() => updatePrayerSettings({ school: 0 })}
              className={cn(
                "flex-1 rounded-full py-2 text-xs font-semibold transition",
                settings.school === 0 ? "bg-primary text-primary-foreground" : "text-muted-foreground",
              )}
            >
              Shafi'i / Maliki / Hanbali
            </button>
            <button
              onClick={() => updatePrayerSettings({ school: 1 })}
              className={cn(
                "flex-1 rounded-full py-2 text-xs font-semibold transition",
                settings.school === 1 ? "bg-primary text-primary-foreground" : "text-muted-foreground",
              )}
            >
              Hanafi
            </button>
          </div>

          <p className="mt-4 text-center text-[11px] leading-relaxed text-muted-foreground">
            Horaires calculés sur votre téléphone, même hors ligne. Votre mosquée peut avoir
            quelques minutes de différence.
          </p>
          <a
            href="/horaires"
            className="mt-2 block text-center text-xs font-medium text-primary underline-offset-2 hover:underline"
          >
            Voir la page Horaires
          </a>
        </Section>

        <Section id="hors-ligne" title="Hors ligne" subtitle="Tout utiliser sans connexion">
          <OfflineSettings />
        </Section>

        <Section id="general" title="Général / accessibilité">
          <SelectField label="Thème" value={mode} onChange={(v) => setMode(v as ThemeMode)}>
            {THEME_OPTIONS.map(({ mode: m, label }) => (
              <option key={m} value={m}>
                {label}
              </option>
            ))}
          </SelectField>
          <div className="mt-4 border-t border-border pt-3">
            <ToggleRow
              label="Réduire les animations"
              checked={prefs.general.reduceMotion}
              onChange={(v) => updateGeneral({ reduceMotion: v })}
            />
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              Limite les transitions/mouvements visuels de l'interface.
            </p>
          </div>
        </Section>

        {sec && (
          <p className="text-center text-xs leading-relaxed text-muted-foreground">
            Les changements s'appliquent immédiatement, partout où ils sont utilisés.
          </p>
        )}
      </div>
      </SectionCtx.Provider>
    </AppShell>
  );
}
