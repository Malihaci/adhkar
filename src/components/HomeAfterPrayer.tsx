import { Link } from "@tanstack/react-router";
import { ChevronRight, HandHeart } from "lucide-react";
import type { PrayerTimings } from "@/lib/prayerTimes";

/** Durée pendant laquelle la carte reste visible après l'heure de la prière. */
const WINDOW_MIN = 45;

const PRAYERS = [
  ["Fajr", "Fajr"],
  ["Dhuhr", "Dhuhr"],
  ["Asr", "ʿAsr"],
  ["Maghrib", "Maghrib"],
  ["Isha", "ʿIshāʾ"],
] as const;

/** Prière dont l'heure est passée depuis moins de 45 min, sinon null. */
function recentPrayer(now: Date, timings: PrayerTimings | null): string | null {
  if (!timings) return null;
  const t = now.getHours() * 60 + now.getMinutes();
  for (const [key, label] of PRAYERS) {
    const m = String(timings[key as keyof PrayerTimings] ?? "").match(/(\d{1,2}):(\d{2})/);
    if (!m) continue;
    const diff = t - (Number(m[1]) * 60 + Number(m[2]));
    if (diff >= 0 && diff < WINDOW_MIN) return label;
  }
  return null;
}

/** Carte « Adhkār après la prière », affichée juste après chaque prière. */
export function HomeAfterPrayer({ now, timings }: { now: Date; timings: PrayerTimings | null }) {
  const prayer = recentPrayer(now, timings);
  if (!prayer) return null;
  return (
    <Link
      to="/apres-priere"
      className="surface-card flex min-h-[4.5rem] items-center gap-3.5 rounded-[20px] px-3.5 py-3 transition duration-150 active:scale-[0.99]"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
        <HandHeart className="size-[22px]" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          Après la prière de {prayer}
        </span>
        <span className="mt-0.5 block text-[17px] font-semibold leading-tight text-foreground">Adhkār après la prière</span>
      </span>
      <ChevronRight className="size-5 shrink-0 text-primary" aria-hidden />
    </Link>
  );
}
