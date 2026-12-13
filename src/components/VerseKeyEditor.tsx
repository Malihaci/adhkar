import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

/**
 * Numéro « sourate:āyah » modifiable directement dans l'en-tête : deux petits
 * champs ; validation à « Entrée » ou en quittant le champ. Une valeur hors
 * limites est ramenée dans les bornes (1–114, 1–nombre d'āyāt).
 */
export function VerseKeyEditor({
  surah,
  ayah,
  versesCountOf,
  onGo,
}: {
  surah: number;
  ayah: number;
  versesCountOf: (surah: number) => number | undefined;
  onGo: (surah: number, ayah: number) => void;
}) {
  const [s, setS] = useState(String(surah));
  const [a, setA] = useState(String(ayah));
  const ayahRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    setS(String(surah));
    setA(String(ayah));
  }, [surah, ayah]);
  const commit = (nextS = s, nextA = a) => {
    const sn = Math.min(114, Math.max(1, Math.floor(Number(nextS)) || surah));
    const max = versesCountOf(sn) ?? 286;
    const an = Math.min(max, Math.max(1, Math.floor(Number(nextA)) || 1));
    setS(String(sn));
    setA(String(an));
    if (sn !== surah || an !== ayah) onGo(sn, an);
  };
  const field =
    "h-7 rounded-md border-b border-dashed border-primary/60 bg-transparent px-0.5 text-center tabular-nums text-primary outline-none focus:border-solid focus:bg-primary/5";
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") (e.target as HTMLInputElement).blur();
  };
  return (
    <span className="inline-flex shrink-0 items-center">
      <input
        aria-label="Numéro de la sourate"
        inputMode="numeric"
        value={s}
        onChange={(e) => setS(e.target.value.replace(/\D/g, "").slice(0, 3))}
        onFocus={(e) => e.target.select()}
        onBlur={(e) => {
          // Passage au champ āyah : on attend la fin de la saisie.
          if (e.relatedTarget !== ayahRef.current) commit();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") ayahRef.current?.focus();
        }}
        className={cn(field, "w-[3ch]")}
      />
      <span>:</span>
      <input
        ref={ayahRef}
        aria-label="Numéro de l'āyah"
        inputMode="numeric"
        value={a}
        onChange={(e) => setA(e.target.value.replace(/\D/g, "").slice(0, 3))}
        onFocus={(e) => e.target.select()}
        onBlur={() => commit()}
        onKeyDown={onKey}
        className={cn(field, "w-[3.5ch]")}
      />
    </span>
  );
}
