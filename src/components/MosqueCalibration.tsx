import { useEffect, useState } from "react";
import { Check, MapPin, Users } from "lucide-react";
import {
  calibrateCalendar,
  calibrateMosque,
  defaultMosqueCalc,
  type FoundPlace,
  type PublishedTimes,
} from "@/lib/mosqueCalc";
import { mosquePlace } from "@/lib/myMosques";
import {
  PRAYER_LABELS,
  getCorrection,
  getMosqueCalendar,
  isCalibrationOld,
  resolveBaseTimings,
  resolveMosqueTimings,
  todayISO,
  type PrayerKey,
  type PrayerSettings,
} from "@/lib/prayerTimes";
import {
  fetchReports,
  mosqueKey,
  pickReport,
  shareReport,
  type SharedPick,
} from "@/lib/sharedTimes";
import { cn } from "@/lib/utils";

const INPUT_KEYS: PrayerKey[] = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"];
const SHOWN_KEYS: PrayerKey[] = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

/** Réglage à partir des horaires d'un jour : calendrier corrigé, ou calcul calé. */
function settingsFor(
  settings: PrayerSettings,
  date: string,
  times: PublishedTimes,
  ishaFixed: boolean,
  shared?: number,
): { patch: Partial<PrayerSettings> } | { error: string } {
  const base = resolveBaseTimings(settings, getMosqueCalendar(), date);
  if (base && (base.kind === "calendar" || base.kind === "derived")) {
    const r = calibrateCalendar(base.timings, date, times, ishaFixed);
    return "error" in r ? r : { patch: { mosqueCorrection: { ...r.correction, shared } } };
  }
  if (!settings.mosqueCalc) return { error: "Lieu de la mosquée inconnu." };
  const r = calibrateMosque(settings.mosqueCalc, date, times, ishaFixed);
  return "error" in r ? r : { patch: { mosqueCalc: { ...r.calc, shared } } };
}

/**
 * Régler une mosquée sur ses vrais horaires : reprendre ceux partagés par
 * d'autres, ou recopier ceux du jour (et les partager si on le souhaite).
 */
export function MosqueCalibration({
  settings,
  places,
  onChange,
}: {
  settings: PrayerSettings;
  places: FoundPlace[];
  onChange: (patch: Partial<PrayerSettings>) => void;
}) {
  // Seulement les heures modifiées : les autres cases montrent celles de l'app.
  const [edited, setEdited] = useState<Partial<Record<PrayerKey, string>>>({});
  const [fixedChoice, setIshaFixed] = useState<boolean | null>(null);
  const [compared, setCompared] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [shared, setShared] = useState<SharedPick | null>(null);

  const today = todayISO();
  const calc = settings.mosqueCalc;
  const place = mosquePlace(settings);
  const current = resolveMosqueTimings(settings, getMosqueCalendar(), today);
  const base = resolveBaseTimings(settings, getMosqueCalendar(), today);
  const tuned =
    base && (base.kind === "calendar" || base.kind === "derived")
      ? getCorrection(settings, base.kind)
      : calc;
  // Ouvert d'office pour une mosquée pas encore réglée ; ne se referme pas seul.
  const [open, setOpen] = useState(current?.kind === "calc");
  const times = Object.fromEntries(
    INPUT_KEYS.map((k) => [k, edited[k] ?? current?.timings[k] ?? ""]),
  ) as Record<PrayerKey, string>;
  const ishaFixed = fixedChoice ?? !!tuned?.ishaFixed;
  const ready = INPUT_KEYS.every((k) => k === "Sunrise" || times[k]);

  const { mosqueId, mosqueName, mosqueCity } = settings;
  const latitude = place?.latitude;
  const longitude = place?.longitude;
  const timeZone = place?.timeZone;
  useEffect(() => {
    let active = true;
    setShared(null);
    if (!mosqueId || !mosqueName || latitude == null || longitude == null || !timeZone) return;
    const at = { latitude, longitude, timeZone };
    void (async () => {
      try {
        const key = await mosqueKey({ id: mosqueId, name: mosqueName, city: mosqueCity, ...at });
        const reports = (await fetchReports([key]))[key] ?? [];
        if (active) setShared(pickReport(reports, at));
      } catch {
        /* hors ligne ou partage indisponible : on peut toujours recopier */
      }
    })();
    return () => {
      active = false;
    };
  }, [mosqueId, mosqueName, mosqueCity, latitude, longitude, timeZone]);

  if (!current) return null;

  const calibrate = async (share: boolean) => {
    const published = { ...times, Sunrise: times.Sunrise || undefined };
    const result = settingsFor(settings, today, published, ishaFixed);
    setStatus(null);
    if ("error" in result) {
      setError(result.error);
      return;
    }
    setError(null);
    setEdited({});
    setIshaFixed(null);
    setCompared(false);
    onChange(result.patch);
    if (!share || !place || !mosqueId || !mosqueName) {
      setStatus("Horaires réglés.");
      return;
    }
    const at = { latitude: place.latitude, longitude: place.longitude };
    const key = await mosqueKey({ id: mosqueId, name: mosqueName, city: mosqueCity, ...at });
    const ok = await shareReport(key, place, { date: today, times: published, ishaFixed });
    setStatus(
      ok
        ? "Horaires réglés et partagés. Jazāk Allāhu khayran."
        : "Horaires réglés sur votre téléphone, mais le partage n'a pas fonctionné.",
    );
  };

  const applyShared = (pick: SharedPick) => {
    const result = settingsFor(settings, pick.date, pick.times, pick.ishaFixed, pick.agree);
    if ("error" in result) {
      setError(result.error);
      return;
    }
    setError(null);
    setStatus("Horaires partagés appliqués : vérifiez-les auprès de votre mosquée.");
    onChange(result.patch);
  };

  return (
    <details
      open={open}
      onToggle={(e) => setOpen(e.currentTarget.open)}
      className="rounded-xl border border-primary/30 bg-primary/5 p-3"
    >
      <summary className="min-h-8 cursor-pointer text-sm font-semibold text-primary">
        Régler sur les horaires de la mosquée
      </summary>
      <div className="space-y-3 pt-2">
        <p className="flex items-start gap-1.5 text-xs text-foreground">
          <MapPin className="size-3.5 shrink-0 text-primary" />
          {[settings.mosqueName, calc?.place ?? settings.mosqueCity].filter(Boolean).join(" · ")}
        </p>
        {places.length > 1 && calc && (
          <div className="space-y-1">
            <p className="text-[11px] text-muted-foreground">Ce n'est pas la bonne ville ?</p>
            {places.map((p) => (
              <button
                key={`${p.latitude},${p.longitude}`}
                onClick={() => onChange({ mosqueCalc: defaultMosqueCalc(p, settings.school) })}
                className={cn(
                  "block min-h-9 w-full rounded-lg border px-3 py-2 text-left text-xs",
                  p.latitude === calc.latitude && p.longitude === calc.longitude
                    ? "border-primary/50 font-semibold"
                    : "border-border",
                )}
              >
                {p.place}
              </button>
            ))}
          </div>
        )}

        {tuned?.calibratedOn && (
          <p className="flex items-start gap-1.5 text-xs text-foreground">
            <Check className="size-3.5 shrink-0 text-primary" />
            <span>
              Réglé sur les horaires du{" "}
              {new Date(tuned.calibratedOn + "T00:00:00").toLocaleDateString("fr-FR")}
              {tuned.shared ? ", recopiés par d'autres utilisateurs" : ""}.
              {isCalibrationOld(tuned) &&
                " Cela fait plus d'un mois : recopiez les horaires du jour pour rester précis."}
            </span>
          </p>
        )}

        {shared && (
          <div className="space-y-2 rounded-xl border border-border bg-background p-3">
            <p className="flex items-start gap-1.5 text-xs text-foreground">
              <Users className="size-3.5 shrink-0 text-primary" />
              <span>
                {shared.agree > 1
                  ? `Horaires confirmés par ${shared.agree} utilisateurs`
                  : "Horaires recopiés par 1 utilisateur, pas encore confirmés"}
                . Pour aujourd'hui :
              </span>
            </p>
            <div className="grid grid-cols-5 gap-1 text-center text-[11px] text-muted-foreground">
              {SHOWN_KEYS.map((k) => (
                <span key={k}>
                  {PRAYER_LABELS[k]}
                  <span className="block text-sm font-semibold tabular-nums text-foreground">
                    {shared.today[k]}
                  </span>
                </span>
              ))}
            </div>
            <button
              onClick={() => applyShared(shared)}
              className="h-11 w-full rounded-xl border border-primary/40 text-sm font-semibold text-primary"
            >
              Utiliser ces horaires
            </button>
          </div>
        )}

        <p className="text-xs leading-relaxed text-foreground">
          Ces heures sont celles de l'app pour aujourd'hui. Corrigez seulement celles qui sont
          différentes dans votre mosquée (l'adhān, pas l'iqāma).
        </p>
        <div className="grid grid-cols-2 gap-2">
          {INPUT_KEYS.map((k) => (
            <label key={k} className="text-[11px] text-muted-foreground">
              {PRAYER_LABELS[k]}
              {k === "Sunrise" && " (facultatif)"}
              <input
                type="time"
                value={times[k]}
                onChange={(e) => setEdited((t) => ({ ...t, [k]: e.target.value }))}
                className="mt-0.5 h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground"
              />
              {edited[k] !== undefined && edited[k] !== current.timings[k] && (
                <span className="block">Avant : {current.timings[k] || "—"}</span>
              )}
            </label>
          ))}
        </div>
        <label className="flex min-h-11 items-center gap-2 text-xs text-foreground">
          <input
            type="checkbox"
            checked={ishaFixed}
            onChange={(e) => setIshaFixed(e.target.checked)}
            className="size-5 shrink-0 accent-primary"
          />
          ʿIshāʾ est à heure fixe en ce moment (par exemple 19:00 tous les soirs)
        </label>
        {error && (
          <p role="alert" className="text-xs text-destructive">
            {error}
          </p>
        )}
        {status && (
          <p role="status" className="text-xs text-primary">
            {status}
          </p>
        )}
        <label className="flex min-h-11 items-center gap-2 text-xs text-foreground">
          <input
            type="checkbox"
            checked={compared}
            onChange={(e) => setCompared(e.target.checked)}
            className="size-5 shrink-0 accent-primary"
          />
          J'ai comparé ces heures avec celles de ma mosquée (nécessaire pour partager)
        </label>
        <button
          onClick={() => void calibrate(true)}
          disabled={!ready || !compared}
          className="h-11 w-full rounded-xl bg-primary text-sm font-semibold text-primary-foreground disabled:opacity-40"
        >
          Régler et partager
        </button>
        <button
          onClick={() => void calibrate(false)}
          disabled={!ready}
          className="h-11 w-full rounded-xl border border-primary/40 text-sm font-semibold text-primary disabled:opacity-40"
        >
          Régler seulement pour moi
        </button>
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          Partage anonyme : seuls les horaires et le lieu de la mosquée sont envoyés. Les jours
          suivants sont calculés : 1 ou 2 minutes d'écart possibles, davantage l'été pour Fajr et
          ʿIshāʾ. Recopiez les horaires chaque mois, et chaque semaine de mai à août.
        </p>
      </div>
    </details>
  );
}
