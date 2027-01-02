import { createContext, useContext, useMemo, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  Bell,
  ChevronDown,
  ChevronRight,
  Clock,
  Cloud,
  Headphones,
  Laptop,
  Moon,
  Palette,
  Search,
  Sparkles,
  Sun,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { QuranDisplayModes } from "@/components/QuranDisplayModes";
import { OfflineSettings } from "@/components/OfflineSettings";
import { ChoiceSelect } from "@/components/ChoiceSelect";
import { TajweedLegend } from "@/components/TajweedLegend";
import { useTheme, type ThemeMode } from "@/lib/storage";
import { usePreferences, type ReadingSize } from "@/lib/preferences";
import { useSmartReminderPrefs, wirdModeOf, type WirdReminderMode } from "@/lib/smartReminders";
import { usePrayerTimings } from "@/lib/prayerTimes";
import { PrayerSettingsPanel, type PrayerView } from "@/components/PrayerSettingsPanel";
import { RECITERS, TAJWEED_COLORS, TAJWEED_LEGEND } from "@/lib/mushaf";
import { belowSourceInfo } from "@/lib/belowContent";
import { cn } from "@/lib/utils";

const PRAYER_VIEW_TITLES: Record<PrayerView | "liste", string> = {
  liste: "Mes mosquées",
  ajouter: "Ajouter une mosquée",
  heures: "Les heures de ma mosquée",
  avance: "Réglages avancés",
};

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
  validateSearch: (s: Record<string, unknown>): { section?: string; vue?: PrayerView } => ({
    section: typeof s.section === "string" ? s.section : undefined,
    vue:
      s.vue === "ajouter" || s.vue === "heures" || s.vue === "avance" ? s.vue : undefined,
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

  const { settings } = usePrayerTimings();

  const sec = ["coran", "adhkar", "audio", "notifications", "horaires", "hors-ligne", "general"].includes(
    search.section ?? "",
  )
    ? search.section
    : undefined;
  const vue = sec === "horaires" ? search.vue : undefined;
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
            search={vue ? { section: "horaires" } : {}}
            className="inline-flex min-h-11 items-center gap-1.5 text-base font-medium text-primary"
          >
            <ArrowLeft className="size-5" /> {vue ? "Mes mosquées" : "Paramètres"}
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

        <Section id="horaires" title={PRAYER_VIEW_TITLES[vue ?? "liste"]}>
          <PrayerSettingsPanel vue={vue} />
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

        {sec && sec !== "horaires" && (
          <p className="text-center text-xs leading-relaxed text-muted-foreground">
            Les changements s'appliquent immédiatement, partout où ils sont utilisés.
          </p>
        )}
      </div>
      </SectionCtx.Provider>
    </AppShell>
  );
}
