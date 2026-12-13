import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { formatCountdown, getNextPrayer, PRAYER_LABELS, usePrayerTimings } from "@/lib/prayerTimes";

/**
 * Masqué temporairement : l'horaire affiché n'est pas encore correct.
 * Remettre à `true` une fois la source vérifiée.
 */
const NEXT_PRAYER_WIDGET_ENABLED = false;

/**
 * Zone "Prochaine prière" de l'accueil — réutilise EXACTEMENT la même
 * source que la page Horaires et le moteur de rappels (`usePrayerTimings`,
 * src/lib/prayerTimes.ts) : jamais un second calcul indépendant.
 */
export function NextPrayerWidget() {
  const { timings } = usePrayerTimings();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    if (!NEXT_PRAYER_WIDGET_ENABLED) return;
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);

  if (!NEXT_PRAYER_WIDGET_ENABLED) return null;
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
    </Link>
  );
}
