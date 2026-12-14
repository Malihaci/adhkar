import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HADITH_COURT } from "@/data/hadith-court";
import { HADITHS_ACCUEIL } from "@/data/hadith-accueil";
import { NAWAWI_40 } from "@/data/nawawi-40";
import { DUA_POOL } from "@/data/dua-du-moment";
import { HadithCard, type HadithDua, type HadithShown } from "@/components/HadithCard";
import { onAppReturn, pickNextEachTime } from "@/lib/rotation";
import { ListenButton } from "@/components/ListenButton";

/** Doua associée à un hadith curé, indexée par numéro d'Al-Bukhārī (texte de DUA_POOL). */
const DUA_BY_HADITH = new Map<string, HadithDua>();
for (const d of DUA_POOL) {
  if (d.kind !== "hadith" || !d.dua) continue;
  const m = /Al-Bukhārī (\d+)/.exec(d.source);
  if (m)
    DUA_BY_HADITH.set(`court-${m[1]}`, {
      arabic: d.dua.arabic,
      french: d.dua.french,
      source: d.dua.source,
    });
}

const court: HadithShown[] = HADITH_COURT.map((h) => ({
  ...h,
  id: `court-${h.n}`,
  label: `Al-Bukhārī ${h.n}`,
}));
/** 40 d'an-Nawawī : seulement ceux rapportés par Al-Bukhārī et/ou Muslim (le n° 1 est déjà dans `court`). */
const nawawi: HadithShown[] = NAWAWI_40.filter(
  (h) => h.n !== 1 && /^(Al-Bukhārī|Muslim)/.test(h.source),
).map((h) => ({
  id: `nawawi-${h.n}`,
  label: `${h.source} · 40 hadiths d'an-Nawawī, n° ${h.n}`,
  ar: h.ar,
  fr: h.fr,
  lesson: h.lesson,
  action: h.action,
}));
const extra: HadithShown[] = HADITHS_ACCUEIL;

/** Les trois listes entremêlées, pour ne pas enchaîner dix hadiths d'une même liste. */
const POOL: HadithShown[] = [];
for (let i = 0; i < Math.max(court.length, nawawi.length, extra.length); i++) {
  for (const list of [court, extra, nawawi]) if (list[i]) POOL.push(list[i]);
}
const IDS = POOL.map((h) => h.id);

/** Un hadith à retenir, uniquement d'Al-Bukhārī ou de Muslim : un nouveau à
 * chaque affichage de l'accueil et à chaque retour dans l'application, sans
 * répéter tant que tous n'ont pas été vus. Les flèches passent au précédent
 * ou au suivant. */
export function HomeHadith(_props: { now: Date }) {
  const [step, setStep] = useState(0);
  const [start, setStart] = useState<number | null>(null);
  const n = POOL.length;
  useEffect(() => {
    const next = () => {
      setStep(0);
      setStart(pickNextEachTime("hadith", IDS));
    };
    next();
    return onAppReturn(next);
  }, []);
  if (start === null || n === 0) return null;
  const h = POOL[(((start + step) % n) + n) % n];
  return (
    <section
      aria-label="Un hadith à retenir"
      className="rounded-2xl border border-border/60 bg-muted/40 px-4 py-3"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
        Un hadith à retenir
      </p>
      <div className="mt-2">
        <HadithCard h={h} dua={DUA_BY_HADITH.get(h.id)} />
      </div>
      <div className="mt-3 flex items-center justify-end gap-1 border-t border-border/60 pt-1.5">
        <ListenButton
          key={h.id}
          className="mr-1"
          segments={() => [
            { text: h.ar, lang: "ar" },
            { text: h.fr, lang: "fr" },
          ]}
        />
        <button
          type="button"
          aria-label="Hadith précédent"
          onClick={() => setStep((s) => s - 1)}
          className="grid size-9 place-items-center rounded-full border border-border bg-background/60 text-primary active:scale-95"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          aria-label="Hadith suivant"
          onClick={() => setStep((s) => s + 1)}
          className="grid size-9 place-items-center rounded-full border border-border bg-background/60 text-primary active:scale-95"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </section>
  );
}
