import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { formatCountdown, getNextPrayer, PRAYER_LABELS, usePrayerTimings } from "@/lib/prayerTimes";

/**
 * Affiché uniquement quand un calendrier de mosquée (publié par la mosquée,
 * voir `mosque-calendars-preset.ts`) couvre le jour : jamais d'horaire calculé
 * présenté sur l'accueil tant que l'exactitude n'est pas garantie.
 */

/**
 * Zone "Prochaine prière" de l'accueil — réutilise EXACTEMENT la même
 * source que la page Horaires et le moteur de rappels (`usePrayerTimings`,
 * src/lib/prayerTimes.ts) : jamais un second calcul indépendant.
 */
export function NextPrayerWidget() {
  const { timings, settings, mosqueActive } = usePrayerTimings();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    if (!mosqueActive) return;
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, [mosqueActive]);

  if (!mosqueActive) return null;
  if (!timings) return null;
  const next = getNextPrayer(timings, now);
  if (!next) return null;

  const hh = next.time.getHours().toString().padStart(2, "0");
  const mm = next.time.getMinutes().toString().padStart(2, "0");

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
      <span className="text-[11px] text-muted-foreground">
        Horaires : {settings.mosqueName} (via Mawaqit)
      </span>
    </Link>
  );
}
