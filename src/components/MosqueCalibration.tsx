import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { calibrateCalendar, calibrateMosque, type PublishedTimes } from "@/lib/mosqueCalc";
import { mosquePlace } from "@/lib/myMosques";
import {
  PRAYER_LABELS,
  getCorrection,
  getMosqueCalendar,
  resolveBaseTimings,
  resolveMosqueTimings,
  todayISO,
  type PrayerKey,
  type PrayerSettings,
} from "@/lib/prayerTimes";
import { mosqueKey, shareReport } from "@/lib/sharedTimes";

const KEYS = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"] as const;

const minutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));
function shift(hhmm: string, by: number): string {
  const m = (minutes(hhmm) + by + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

/** Réglage à partir des heures d'un jour : calendrier corrigé, ou calcul calé. */
function settingsFor(
  settings: PrayerSettings,
  date: string,
  times: PublishedTimes,
  ishaFixed: boolean,
): { patch: Partial<PrayerSettings> } | { error: string } {
  const base = resolveBaseTimings(settings, getMosqueCalendar(), date);
  if (base && (base.kind === "calendar" || base.kind === "derived")) {
    const r = calibrateCalendar(base.timings, date, times, ishaFixed);
    return "error" in r ? r : { patch: { mosqueCorrection: r.correction } };
  }
  if (!settings.mosqueCalc) return { error: "Lieu de la mosquée inconnu." };
  const r = calibrateMosque(settings.mosqueCalc, date, times, ishaFixed);
  return "error" in r ? r : { patch: { mosqueCalc: r.calc } };
}

/** Les 5 heures du jour à recopier, déjà remplies ; les jours suivants s'en déduisent. */
export function MosqueCalibration({
  settings,
  onSave,
  onLater,
}: {
  settings: PrayerSettings;
  onSave: (patch: Partial<PrayerSettings>) => void;
  onLater: () => void;
}) {
  const [edited, setEdited] = useState<Partial<Record<PrayerKey, string>>>({});
  const [error, setError] = useState<string | null>(null);
  const today = todayISO();
  const current = resolveMosqueTimings(settings, getMosqueCalendar(), today);
  if (!current) return null;

  const times = { ...current.timings, ...edited };
  const set = (k: PrayerKey, v: string) => setEdited((t) => ({ ...t, [k]: v }));

  const save = () => {
    const published: PublishedTimes = {
      Fajr: times.Fajr,
      Dhuhr: times.Dhuhr,
      Asr: times.Asr,
      Maghrib: times.Maghrib,
      Isha: times.Isha,
    };
    // Heure ronde (19:00, 19:30…) : ʿIshāʾ à heure fixe l'hiver, jamais avant le calcul.
    const wasFixed =
      (current.kind === "calibrated" || current.kind === "shared"
        ? settings.mosqueCalc
        : getCorrection(settings, "derived")
      )?.ishaFixed === times.Isha;
    const round = wasFixed || minutes(times.Isha) % 15 === 0;
    let fixed = round;
    let result = settingsFor(settings, today, published, fixed);
    if (round && "error" in result) {
      fixed = false;
      result = settingsFor(settings, today, published, fixed);
    }
    if ("error" in result) {
      setError(result.error);
      return;
    }
    // Des heures estimées, laissées telles quelles, n'apprennent rien aux autres.
    const place = mosquePlace(settings);
    const { mosqueId: id, mosqueName: name, mosqueCity: city } = settings;
    const changed = KEYS.some((k) => times[k] !== current.timings[k]);
    if (changed && place && id && name) {
      const at = { latitude: place.latitude, longitude: place.longitude };
      void mosqueKey({ id, name, city, ...at })
        .then((key) => shareReport(key, place, { date: today, times: published, ishaFixed: fixed }))
        .catch(() => false);
    }
    onSave(result.patch);
  };

  const step =
    "grid size-12 shrink-0 place-items-center rounded-full border border-primary/40 text-primary active:bg-primary/10";

  return (
    <div className="space-y-4">
      <p className="text-base leading-relaxed text-foreground">
        Mettez les mêmes heures que votre mosquée aujourd'hui.
      </p>
      <div className="divide-y divide-border">
        {KEYS.map((k) => (
          <div key={k} className="flex items-center justify-between gap-2 py-2">
            <span className="min-w-0 text-base font-semibold text-foreground">
              {PRAYER_LABELS[k]}
            </span>
            <span className="flex items-center gap-1">
              <button
                onClick={() => times[k] && set(k, shift(times[k], -1))}
                aria-label={`${PRAYER_LABELS[k]} : une minute de moins`}
                className={step}
              >
                <Minus className="size-5" />
              </button>
              {/* Toujours sur 24 h ; le champ du téléphone est posé dessus, invisible. */}
              <span className="relative grid h-12 w-20 place-items-center rounded-xl text-2xl font-semibold tabular-nums text-foreground focus-within:ring-2 focus-within:ring-primary">
                {times[k] || "--:--"}
                <input
                  type="time"
                  value={times[k]}
                  onChange={(e) => set(k, e.target.value)}
                  onClick={(e) => {
                    try {
                      e.currentTarget.showPicker();
                    } catch {
                      /* non disponible : le champ s'ouvre comme d'habitude */
                    }
                  }}
                  aria-label={PRAYER_LABELS[k]}
                  className="absolute inset-0 size-full cursor-pointer opacity-0"
                />
              </span>
              <button
                onClick={() => times[k] && set(k, shift(times[k], 1))}
                aria-label={`${PRAYER_LABELS[k]} : une minute de plus`}
                className={step}
              >
                <Plus className="size-5" />
              </button>
            </span>
          </div>
        ))}
      </div>
      {error && (
        <p role="alert" className="text-base text-destructive">
          {error}
        </p>
      )}
      <button
        onClick={save}
        disabled={KEYS.some((k) => !times[k])}
        className="h-14 w-full rounded-2xl bg-primary text-lg font-semibold text-primary-foreground disabled:opacity-40"
      >
        Enregistrer
      </button>
      <button onClick={onLater} className="h-12 w-full text-base font-medium text-primary">
        Plus tard
      </button>
      <p className="text-center text-xs text-muted-foreground">
        Ces heures aideront aussi les autres fidèles de cette mosquée. Rien sur vous n'est publié.
      </p>
    </div>
  );
}
