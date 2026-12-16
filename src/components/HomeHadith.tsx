import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HADITH_COURT } from "@/data/hadith-court";
import { HADITHS_ACCUEIL } from "@/data/hadith-accueil";
import { LECONS_ACCUEIL } from "@/data/hadith-accueil-lecons";
import { NAWAWI_40 } from "@/data/nawawi-40";
import { matnAr, matnFr } from "@/lib/matn";
import { DUA_POOL } from "@/data/dua-du-moment";
import type { HadithDua, HadithShown } from "@/components/HadithCard";
import { onAppReturn, pickNextEachTime } from "@/lib/rotation";
import { ListenButton } from "@/components/ListenButton";

/** Doua associée à un hadith curé, indexée par numéro d'Al-Bukhārī (texte de DUA_POOL). */
const DUA_BY_HADITH = new Map<string, HadithDua>();
for (const d of DUA_POOL) {
  if (d.kind !== "hadith" || !d.dua) continue;
  const m = /Al-Bukhārī (\d+)/.exec(d.source);
  if (m) DUA_BY_HADITH.set(`court-${m[1]}`, { arabic: d.dua.arabic, french: d.dua.french, source: d.dua.source });
}

/** Corps du hadith seul : sans « Rapporté par X » ni « J'ai entendu le Messager d'Allah dire : ». */
function matn(fr: string): string {
  let t = fr.replace(/^Rapporté par [^:]{1,60} :\s*/, "");
  t = t.replace(/^[^«:]{0,120}?(?:dit|dire|répondu)\s*:\s*/i, "");
  const m = /^«\s*([^«»]+?)\s*»$/.exec(t);
  return (m ? m[1] : t).trim();
}

const MAX_MATN = 300;

/** Hadiths courts d'Al-Bukhārī et de Muslim qui ont un enseignement. */
const POOL: HadithShown[] = [];
const court: HadithShown[] = HADITH_COURT.map((h) => ({ ...h, id: `court-${h.n}`, label: `Al-Bukhārī ${h.n}`, fr: matn(h.fr) }));
const extra: HadithShown[] = HADITHS_ACCUEIL.filter((h) => LECONS_ACCUEIL[h.id]).map((h) => ({
  ...h,
  fr: matn(h.fr),
  lesson: LECONS_ACCUEIL[h.id],
}));
/** Les 40 hadiths d'an-Nawawī, sans chaîne de transmission ; recueil et degré indiqués. */
const nawawi: HadithShown[] = NAWAWI_40.map((h) => ({
  id: `nawawi-${h.n}`,
  label: `${h.source}${h.grade ? ` (${h.grade})` : ""} · 40 hadiths d'an-Nawawī, n° ${h.n}`,
  ar: matnAr(h.ar),
  fr: matnFr(h.fr),
  lesson: h.lesson,
}));
// Court et accueil : seulement les courts. an-Nawawī : tous (les longs sont repliés).
for (let i = 0; i < Math.max(court.length, extra.length, nawawi.length); i++) {
  for (const list of [court, extra]) if (list[i] && list[i].fr.length <= MAX_MATN) POOL.push(list[i]);
  if (nawawi[i]) POOL.push(nawawi[i]);
}
const IDS = POOL.map((h) => h.id);

/** Doua proposées avec un hadith : celle liée au hadith si elle existe, sinon une du lot (Coran, Al-Bukhārī, Muslim). */
const DUAS = DUA_POOL.filter((d) => d.kind === "dua" && /Bukh|Muslim/.test(d.source) && d.arabic.length <= 160);

/** Un hadith à retenir, uniquement d'Al-Bukhārī ou de Muslim : un nouveau à
 * chaque affichage de l'accueil et à chaque retour dans l'application, sans
 * répéter tant que tous n'ont pas été vus. Les flèches passent au précédent
 * ou au suivant. */
export function HomeHadith(_props: { now: Date }) {
  const [step, setStep] = useState(0);
  const [start, setStart] = useState<number | null>(null);
  const [fullId, setFullId] = useState<string | null>(null);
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
  const i = (((start + step) % n) + n) % n;
  const h = POOL[i];
  const collapsed = h.fr.length > MAX_MATN && fullId !== h.id;
  const own = DUA_BY_HADITH.get(h.id);
  const dua: HadithDua | undefined =
    own ?? (DUAS.length ? { arabic: DUAS[(i * 7) % DUAS.length].arabic, french: DUAS[(i * 7) % DUAS.length].french, source: DUAS[(i * 7) % DUAS.length].source } : undefined);
  return (
    <section aria-label="Un hadith à retenir" className="rounded-2xl border border-border/60 bg-muted/40 px-4 py-3">
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Un hadith à retenir</p>
      <article className="mt-2 space-y-2.5">
        {collapsed ? (
          <button
            type="button"
            onClick={() => setFullId(h.id)}
            className="w-full rounded-xl border border-border bg-background/60 px-3 py-2 text-[13px] font-medium text-primary"
          >
            Lire le hadith en entier
          </button>
        ) : (
          <>
            <p lang="ar" dir="rtl" className="py-1 text-center font-arabic text-[1.2rem] leading-[2.2] text-foreground">
              {h.ar}
            </p>
            <p className="text-[13px] leading-snug text-foreground">« {h.fr} »</p>
          </>
        )}
        <p className="text-[11px] text-muted-foreground">{h.label}</p>
        {h.lesson && (
          <div className="rounded-xl border border-primary/20 bg-primary/5 px-3 py-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">Ce qu'on retient</p>
            <p className="mt-1 text-[13px] leading-snug text-foreground">{h.lesson}</p>
          </div>
        )}
        {dua && (
          <div className="rounded-xl bg-background/70 px-3 py-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gold">Doua</p>
            <p lang="ar" dir="rtl" className="mt-1 text-center font-arabic text-[1.1rem] leading-[2.2] text-foreground">
              {dua.arabic}
            </p>
            <p className="mt-1 text-[13px] leading-snug text-foreground">{dua.french}</p>
            <p className="mt-1 text-[11px] text-muted-foreground">{dua.source}</p>
          </div>
        )}
        <p className="text-[11px] leading-snug text-muted-foreground">
          Enseignement rédigé par l'application, brouillon à relire.
        </p>
      </article>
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
