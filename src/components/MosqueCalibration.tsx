import { useState } from "react";
import { Check, MapPin } from "lucide-react";
import {
  calibrateMosque,
  computeMosqueTimings,
  defaultMosqueCalc,
  type FoundPlace,
} from "@/lib/mosqueCalc";
import {
  PRAYER_LABELS,
  isCalibrationOld,
  todayISO,
  type PrayerKey,
  type PrayerSettings,
} from "@/lib/prayerTimes";
import { cn } from "@/lib/utils";

const INPUT_KEYS: PrayerKey[] = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"];
const EMPTY = { Fajr: "", Sunrise: "", Dhuhr: "", Asr: "", Maghrib: "", Isha: "" };

/**
 * Nouvelle mosquée : vérifier la ville trouvée, puis recopier les horaires du
 * jour affichés par la mosquée. L'app en déduit ses réglages de calcul.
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
  const [times, setTimes] = useState<Record<PrayerKey, string>>(EMPTY);
  const [error, setError] = useState<string | null>(null);
  const calc = settings.mosqueCalc;
  if (!calc) return null;

  const today = computeMosqueTimings(calc, todayISO());
  const ready = INPUT_KEYS.every((k) => k === "Sunrise" || times[k]);

  const calibrate = () => {
    const result = calibrateMosque(calc, todayISO(), {
      ...times,
      Sunrise: times.Sunrise || undefined,
    });
    if ("error" in result) {
      setError(result.error);
      return;
    }
    setError(null);
    setTimes(EMPTY);
    onChange({ mosqueCalc: result.calc });
  };

  return (
    <div className="space-y-3 rounded-xl border border-primary/30 bg-primary/5 p-3">
      <p className="flex items-start gap-1.5 text-xs text-foreground">
        <MapPin className="size-3.5 shrink-0 text-primary" /> {calc.place ?? "Ma position"}
      </p>
      {places.length > 1 && (
        <div className="space-y-1">
          <p className="text-[11px] text-muted-foreground">Ce n'est pas la bonne ville ?</p>
          {places.map((p) => (
            <button
              key={`${p.latitude},${p.longitude}`}
              onClick={() =>
                onChange({ mosqueCalc: defaultMosqueCalc(p, settings.methodId, settings.school) })
              }
              className={cn(
                "block w-full rounded-lg border px-3 py-2 text-left text-xs",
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

      {calc.calibratedOn ? (
        <p className="flex items-start gap-1.5 text-xs text-foreground">
          <Check className="size-3.5 shrink-0 text-primary" />
          <span>
            Réglé sur les horaires de la mosquée du{" "}
            {new Date(calc.calibratedOn + "T00:00:00").toLocaleDateString("fr-FR")}.
            {isCalibrationOld(calc) &&
              " Cela fait plus d'un mois : recopiez les horaires du jour pour rester précis."}
          </span>
        </p>
      ) : (
        <p className="text-xs leading-relaxed text-foreground">
          Pour obtenir les mêmes horaires que votre mosquée, recopiez ceux d'aujourd'hui (l'adhān,
          pas l'iqāma).
        </p>
      )}

      <div className="grid grid-cols-2 gap-2">
        {INPUT_KEYS.map((k) => (
          <label key={k} className="text-[11px] text-muted-foreground">
            {PRAYER_LABELS[k]}
            {k === "Sunrise" && " (facultatif)"}
            <input
              type="time"
              value={times[k]}
              onChange={(e) => setTimes((t) => ({ ...t, [k]: e.target.value }))}
              className="mt-0.5 h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground"
            />
            {today && <span className="block">Dans l'app : {today[k]}</span>}
          </label>
        ))}
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
      <button
        onClick={calibrate}
        disabled={!ready}
        className="h-11 w-full rounded-xl bg-primary text-sm font-semibold text-primary-foreground disabled:opacity-40"
      >
        Régler sur ces horaires
      </button>
      <p className="text-[11px] leading-relaxed text-muted-foreground">
        Les jours suivants sont calculés : 1 ou 2 minutes d'écart possibles, davantage l'été pour
        Fajr et ʿIshāʾ. Recopiez les horaires chaque mois, et chaque semaine de mai à août.
      </p>
    </div>
  );
}
