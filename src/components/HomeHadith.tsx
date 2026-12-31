import { useEffect, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { HADITH_COURT } from "@/data/hadith-court";
import { HADITHS_ACCUEIL } from "@/data/hadith-accueil";
import { HADITHS_AUTRES } from "@/data/hadiths-autres";
import { ACTIONS_ACCUEIL } from "@/data/hadith-accueil-actions";
import { NAWAWI_40 } from "@/data/nawawi-40";
import { NAWAWI_ESSENTIEL } from "@/data/nawawi-40-essentiel";
import { NAWAWI_SHARH } from "@/data/nawawi-40-sharh";
import { matnAr, matnFr } from "@/lib/matn";
import { fmtSource, narratorOf } from "@/lib/sourceFmt";
import { DUA_POOL } from "@/data/dua-du-moment";
import type { HadithDua, HadithShown } from "@/components/HadithCard";
import { SourceInfo } from "@/components/SourceInfo";
import { onAppReturn, pickNextEachTime } from "@/lib/rotation";
import { ListenButton } from "@/components/ListenButton";

/** Doua associée à un hadith curé, indexée par numéro d'Al-Bukhārī (texte de DUA_POOL). */
const DUA_BY_HADITH = new Map<string, HadithDua>();
for (const d of DUA_POOL) {
  if (d.kind !== "hadith" || !d.dua) continue;
  const m = /Al-Bukhārī (\d+)/.exec(d.source);
  if (m) DUA_BY_HADITH.set(`court-${m[1]}`, { arabic: d.dua.arabic, french: d.dua.french, source: d.dua.source });
}

/** Doua liée à un hadith d'un autre recueil : invocation sous la pluie, rapportée par Al-Bukhārī (n° 1032). */
DUA_BY_HADITH.set("autres-2540", {
  arabic: "اللَّهُمَّ صَيِّباً نَافِعاً",
  french: "Ô Allah ! Fais que ce soit une pluie bénéfique.",
  source: "Al-Bukhārī 1032 · à dire en voyant la pluie tomber (phonétique : Allāhumma ṣayyiban nāfiʿan)",
});

/** Accueil : hadiths courts seulement (longueur du français). Exception : les 40 d'an-Nawawī, dont les longs
 * affichent leur phrase essentielle (NAWAWI_ESSENTIEL). */
const MAX_SHORT = 260;

/** Chaque hadith : corps seul, geste concret (qui ne répète pas le hadith), référence et rapporteur dans le « i ». */
const court: HadithShown[] = HADITH_COURT.map((h) => ({
  id: `court-${h.n}`,
  label: `Al-Bukhārī ${h.n}`,
  ar: h.ar,
  fr: matnFr(h.fr),
  narrator: narratorOf(h.fr) ?? undefined,
  lesson: h.lesson,
  quand: h.quand,
  action: h.action,
}));
const extra: HadithShown[] = HADITHS_ACCUEIL.filter((h) => ACTIONS_ACCUEIL[h.id]).map((h) => ({
  id: h.id,
  label: h.label,
  ar: h.ar,
  fr: matnFr(h.fr),
  narrator: narratorOf(h.fr) ?? undefined,
  action: ACTIONS_ACCUEIL[h.id],
}));
/** Hadiths d'autres recueils (onglet « Autres » de la page Hadiths), avec leur degré dans le « i ». */
const autres: HadithShown[] = HADITHS_AUTRES.filter((h) => ACTIONS_ACCUEIL[`autres-${h.n}`]).map((h) => ({
  id: `autres-${h.n}`,
  label: `${h.label ?? ""}${h.grade ? ` (${h.grade})` : ""}`,
  ar: matnAr(h.ar),
  fr: matnFr(h.fr),
  narrator: narratorOf(h.fr) ?? undefined,
  action: ACTIONS_ACCUEIL[`autres-${h.n}`],
}));
/** Les 40 hadiths d'an-Nawawī : recueil et degré indiqués. */
const nawawi: HadithShown[] = NAWAWI_40.map((h) => ({
  id: `nawawi-${h.n}`,
  label: `${fmtSource(h.source)}${h.grade ? ` (${h.grade})` : ""} · 40 hadiths d'an-Nawawī, n° ${h.n}`,
  ar: matnAr(h.ar),
  fr: matnFr(h.fr),
  narrator: narratorOf(h.fr) ?? undefined,
  lesson: h.lesson,
  action: h.action,
}));

const POOL: HadithShown[] = [];
for (let i = 0; i < Math.max(court.length, extra.length, nawawi.length, autres.length); i++) {
  for (const list of [court, extra, autres]) if (list[i] && list[i].fr.length <= MAX_SHORT) POOL.push(list[i]);
  // Les 40 : tous ; un long n'affiche que sa phrase essentielle.
  if (nawawi[i]) POOL.push(nawawi[i]);
}
const IDS = POOL.map((h) => h.id);

/** Doua proposées avec un hadith quand il n'en a pas une qui lui est liée. */
const DUAS = DUA_POOL.filter((d) => d.kind === "dua" && /Bukh|Muslim/.test(d.source) && d.arabic.length <= 160);

/** Un hadith à retenir, d'Al-Bukhārī / Muslim (et les 40 d'an-Nawawī) : un nouveau
 * à chaque affichage de l'accueil et à chaque retour dans l'application, sans
 * répéter tant que tous n'ont pas été vus. Les flèches passent au précédent
 * ou au suivant. */
export function HomeHadith({ embedded = false }: { now: Date; embedded?: boolean }) {
  const [step, setStep] = useState(0);
  const [start, setStart] = useState<number | null>(null);
  // Flèche du titre : explication, leçon, mise en pratique et doua ; se referme en changeant de hadith.
  const [moreId, setMoreId] = useState<string | null>(null);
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
  const more = moreId === h.id;
  const nawawiN = h.id.startsWith("nawawi-") ? Number(h.id.slice(7)) : 0;
  const sharh = nawawiN ? NAWAWI_SHARH[nawawiN] : undefined;
  const key = nawawiN && h.fr.length > MAX_SHORT ? NAWAWI_ESSENTIEL[nawawiN] : undefined;
  // Carte repliée d'un long hadith : la phrase essentielle seule.
  const shown = key && !more ? key : h;
  const own = DUA_BY_HADITH.get(h.id);
  const pick = DUAS.length ? DUAS[(i * 7) % DUAS.length] : undefined;
  const dua: HadithDua | undefined = own ?? (pick ? { arabic: pick.arabic, french: pick.french, source: pick.source } : undefined);

  const refInfo = (
    <SourceInfo
      title="Référence du hadith"
      notes={
        <>
          <p>{h.label}</p>
          {h.narrator && <p>Rapporté par {h.narrator} (qu'Allah l'agrée).</p>}
        </>
      }
    />
  );
  // Un hadith d'an-Nawawī est cité entre guillemets seulement s'il n'en contient pas déjà.
  const body = shown.fr.includes("«") ? shown.fr : `« ${shown.fr} »`;

  return (
    <section
      aria-label="Un hadith à retenir"
      className={embedded ? undefined : "rounded-[28px] border border-primary/15 bg-[color-mix(in_srgb,var(--primary)_8%,var(--card))] px-5 py-4"}
    >
      {!embedded && (
        <button
          type="button"
          aria-expanded={more}
          aria-label={more ? "Replier le hadith" : "Voir l'explication, la leçon et les actions"}
          onClick={() => setMoreId(more ? null : h.id)}
          className="flex min-h-9 w-full items-center justify-between gap-2 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground"
        >
          <span>Hadith du jour</span>
          <ChevronDown className={`size-5 shrink-0 transition-transform ${more ? "rotate-180" : ""}`} />
        </button>
      )}
      <article className={embedded ? "space-y-2.5" : "mt-2 space-y-2.5"}>
        <p lang="ar" dir="rtl" className="py-1 text-center font-arabic text-[1.2rem] leading-[2.2] text-foreground">
          {shown.ar}
        </p>
        <p className="text-[13px] leading-snug text-foreground">
          {body} {refInfo}
          {key && (
            <button
              type="button"
              aria-expanded={more}
              onClick={() => setMoreId(more ? null : h.id)}
              className="ml-1 inline-flex min-h-9 items-center align-middle text-[13px] font-semibold text-primary underline"
            >
              {more ? "moins" : "Extrait · plus"}
            </button>
          )}
        </p>
        {more && sharh && (
          <div className="rounded-xl bg-background/70 px-3 py-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
              Explication · Ibn Daqīq al-ʿĪd
            </p>
            <p className="mt-1 text-[13px] leading-snug text-foreground">
              {sharh.fr}{" "}
              <SourceInfo
                title="Source de l'explication"
                notes={
                  <p>
                    Ibn Daqīq al-ʿĪd (m. 702 H), Sharḥ al-Arbaʿīn an-Nawawiyya, p. {sharh.page} (shamela.ws). Extrait ;
                    traduction française en brouillon, à relire.
                  </p>
                }
              />
            </p>
            <details key={h.id} className="mt-1.5">
              <summary className="cursor-pointer text-[13px] font-semibold text-primary underline">Source en arabe</summary>
              <p lang="ar" dir="rtl" className="mt-1 text-right font-naskh text-[1rem] leading-[2.2] text-foreground">
                {sharh.ar}
              </p>
            </details>
          </div>
        )}
        {more && h.lesson && (
          <div className="rounded-xl bg-background/70 px-3 py-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">Leçon à retenir</p>
            <p className="mt-1 text-[13px] leading-snug text-foreground">
              {h.lesson}{" "}
              <SourceInfo
                title="À propos de ce texte"
                notes={<p>Leçon rédigée par l'application, sans source savante : brouillon à relire.</p>}
              />
            </p>
            {h.quand && <p className="mt-2 text-[13px] leading-snug text-muted-foreground">Quand : {h.quand}</p>}
          </div>
        )}
        {more && h.action && (
          <div className="rounded-xl border border-primary/20 bg-primary/5 px-3 py-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">À mettre en pratique</p>
            <p className="mt-1 text-[13px] leading-snug text-foreground">
              {h.action}{" "}
              <SourceInfo
                title="À propos de ce texte"
                notes={<p>Suggestion rédigée par l'application, brouillon à relire.</p>}
              />
            </p>
          </div>
        )}
        {more && dua && (
          <div className="rounded-xl bg-background/70 px-3 py-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gold">
              {own ? "Doua liée au hadith" : "Doua du jour"}
            </p>
            <p lang="ar" dir="rtl" className="mt-1 text-center font-arabic text-[1.1rem] leading-[2.2] text-foreground">
              {dua.arabic}
            </p>
            <p className="mt-1 text-[13px] leading-snug text-foreground">
              {dua.french}{" "}
              <SourceInfo title="Source de la doua" notes={<p>{fmtSource(dua.source)}</p>} />
            </p>
          </div>
        )}
      </article>
      <div className="mt-3 flex items-center justify-end gap-1 border-t border-border/60 pt-1.5">
        <ListenButton
          key={`${h.id}-${more}`}
          className="mr-1"
          segments={() => [
            { text: shown.ar, lang: "ar" },
            { text: shown.fr, lang: "fr" },
          ]}
        />
        <button
          type="button"
          aria-label="Hadith précédent"
          onClick={() => setStep((s) => s - 1)}
          className="grid size-11 place-items-center rounded-full border border-primary/25 bg-[color-mix(in_srgb,var(--primary)_24%,var(--card))] text-foreground active:scale-95"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          aria-label="Hadith suivant"
          onClick={() => setStep((s) => s + 1)}
          className="grid size-11 place-items-center rounded-full border border-primary/25 bg-[color-mix(in_srgb,var(--primary)_24%,var(--card))] text-foreground active:scale-95"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </section>
  );
}
