import { useEffect, useState } from "react";
import { livreAdhkar2 } from "@/data/adhkar-livre-2";
import { usePrayerTimings } from "@/lib/prayerTimes";

/** Doua de la rupture du jeûne (Abū Dāwūd, ḥasan), déjà présente dans les adhkār du livre. */
const IFTAR_DUA = livreAdhkar2.find((d) => d.arabic.includes("ذَهَبَ الظَّمَأُ"));

/** Fenêtre d'affichage : 15 minutes avant et après le Maghrib. */
const WINDOW_MS = 15 * 60_000;

/** Doua de l'iftar, affichée seulement 15 minutes avant et après le Maghrib. */
export function HomeIftar() {
  const { timings } = usePrayerTimings();
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  if (!timings || !IFTAR_DUA) return null;
  const [h, m] = timings.Maghrib.split(":").map(Number);
  const maghrib = new Date(now);
  maghrib.setHours(h, m, 0, 0);
  if (Math.abs(now.getTime() - maghrib.getTime()) > WINDOW_MS) return null;

  return (
    <section
      aria-label="Doua de l'iftar"
      className="rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gold">
        Doua de l'iftar
      </p>
      <p
        lang="ar"
        dir="rtl"
        className="mt-2 py-2 text-center font-arabic text-[1.2rem] leading-[2.2] text-foreground"
      >
        {IFTAR_DUA.arabic}
      </p>
      <p className="text-[13px] leading-snug text-foreground">{IFTAR_DUA.translation}</p>
      <p className="mt-2 text-xs leading-snug text-muted-foreground">{IFTAR_DUA.explanation}</p>
      <p className="mt-1.5 text-[11px] text-muted-foreground">{IFTAR_DUA.reference}</p>
    </section>
  );
}
