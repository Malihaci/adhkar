import type { Dhikr } from "@/data/adhkar";

/** Avertissement visible sur une invocation faible ou au degré non vérifié. */
export function WeakBadge({ dhikr }: { dhikr: Dhikr }) {
  if (!dhikr.weak && !dhikr.unverified) return null;
  return (
    <span className="mt-1 inline-block rounded-full bg-destructive px-2 py-0.5 text-[11px] font-bold text-white">
      {dhikr.weak ? "⚠ Dou'a faible (ḍaʿīf)" : "⚠ Degré non vérifié"}
    </span>
  );
}
