import { AyahText } from "@/components/AyahText";
import { QuranRefLink } from "@/components/QuranRefLink";
import { quranDhikrView } from "@/lib/quranDhikr";
import type { Dhikr } from "@/data/adhkar";

/**
 * Texte arabe d'un dhikr. S'il s'agit du Coran : numéros de āyāt dans le texte
 * et « Sourate … · āyah … » après — pour voir d'un coup d'œil que ce sont des versets.
 */
export function QuranDhikrText({
  dhikr,
  className,
  suffix,
}: {
  dhikr: Dhikr;
  className?: string;
  suffix?: React.ReactNode;
}) {
  const view = quranDhikrView(dhikr);
  if (!view) return <AyahText text={dhikr.arabic} className={className}>{suffix}</AyahText>;
  return (
    <div className="space-y-2">
      <AyahText text={view.arabic} className={className}>{suffix}</AyahText>
      <p className="text-center text-xs font-semibold text-gold">
        <QuranRefLink verseKey={dhikr.verseKeys![0]}>{view.ref}</QuranRefLink>
      </p>
    </div>
  );
}
