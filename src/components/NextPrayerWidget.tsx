import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { formatCountdown, getNextPrayer, PRAYER_LABELS, usePrayerTimings } from "@/lib/prayerTimes";
import { adoptKnownMosque } from "@/lib/myMosques";

/**
 * « Prochaine prière » de l'accueil — même source que la page Horaires et les
 * rappels (`usePrayerTimings`). La provenance détaillée est sur la page
 * Horaires ; ici, seule une mosquée pas encore réglée porte « horaires estimés ».
 */
export function NextPrayerWidget() {
  const { timings, settings, mosqueKind } = usePrayerTimings();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => void adoptKnownMosque(), []);
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);

  if (!timings) return null;
  const next = getNextPrayer(timings, now);
  if (!next) return null;

  const hh = next.time.getHours().toString().padStart(2, "0");
  const mm = next.time.getMinutes().toString().padStart(2, "0");
  const place =
    settings.mode === "auto" && settings.latitude != null ? "Ma position" : settings.city;

  return (
    <Link
      to="/horaires"
      className="surface-card flex flex-col items-center gap-1 rounded-2xl px-4 py-2.5 text-center transition duration-150 active:scale-[0.99]"
    >
      <span className="text-sm font-semibold text-foreground">
        Prochaine prière · {PRAYER_LABELS[next.key]}
      </span>
      <span className="flex items-baseline gap-2">
        <span className="font-sans text-[2rem] font-extrabold leading-none tabular-nums text-primary">
          {hh}:{mm}
        </span>
        <span className="text-[15px] font-medium text-muted-foreground">
          dans {formatCountdown(next.time.getTime() - now.getTime())}
        </span>
      </span>
      {/* Nom de la mosquée et ville ; sans mosquée, la ville du calcul. */}
      <span className="text-sm font-semibold text-foreground">
        {mosqueKind
          ? [settings.mosqueName, settings.mosqueCity].filter(Boolean).join(" · ")
          : (place ?? "Ville non définie")}
      </span>
      {mosqueKind === "calc" && (
        <span className="text-[11px] text-muted-foreground">horaires estimés</span>
      )}
    </Link>
  );
}
