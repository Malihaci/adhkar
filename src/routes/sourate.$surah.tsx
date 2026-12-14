import { useRef } from "react";
import { ReadAloudBar } from "@/components/ReadAloudBar";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, Bookmark, ChevronLeft, Languages, Lightbulb, PencilLine } from "lucide-react";
import { useLocalState } from "@/lib/storage";
import { fetchChapters } from "@/lib/mushaf";
import { getSurahIntro } from "@/data/surah-intro";
import { SOURATE_GUIDES, type GuideExcerpt, type SourateGuide } from "@/data/sourate-guide";
import { SOURATE_GUIDES_EXTRA } from "@/data/sourate-guide-extra";
import {
  FICHE_LIVRE_SOURCE_AR,
  FICHE_LIVRE_SOURCE_FR,
  SOURATE_FICHES_LIVRE,
  type SourateFicheLivre,
} from "@/data/sourate-fiche-livre";
import { Card, Loading } from "@/routes/tadabbur";

export const Route = createFileRoute("/sourate/$surah")({
  head: ({ params }) => ({
    meta: [{ title: `Découvrir la sourate ${params.surah} — NurMaLiHa` }],
  }),
  component: SouratePage,
});

function SouratePage() {
  const { surah: surahParam } = Route.useParams();
  const navigate = useNavigate();
  const surah = Number(surahParam);
  const [lastPage] = useLocalState<number>("quran-last-page", 1);

  const { data: chapters, isPending } = useQuery({
    queryKey: ["chapters-fr"],
    queryFn: fetchChapters,
    staleTime: Infinity,
  });
  const chapterMeta = chapters?.find((c) => c.id === surah);

  const intro = getSurahIntro(surah);
  /** Guide détaillé (nuzūl, axes, leçons), quand il existe : remplace la traduction des versets. */
  const guide = SOURATE_GUIDES[surah] ?? SOURATE_GUIDES_EXTRA[surah];
  /** Fiche du livre « أول مرة أتدبر القرآن » (arabe d'abord, bouton AR/FR). */
  const fiche = SOURATE_FICHES_LIVRE[surah];
  const [lang, setLang] = useLocalState<"ar" | "fr">("sourate:lang", "ar");
  const ficheAr = lang === "ar";

  const goToMushaf = (page?: number) => {
    if (!chapterMeta) return;
    navigate({ to: "/quran/page/$page", params: { page: String(page ?? chapterMeta.pages[0]) } });
  };
  /** Progression existante : la dernière page lue tombe dans cette sourate (hors toute première page). */
  const resumePage =
    chapterMeta && lastPage > chapterMeta.pages[0] && lastPage <= chapterMeta.pages[1] ? lastPage : null;

  return (
    <div className="flex h-[calc(100dvh-4.5rem-env(safe-area-inset-bottom))] flex-col bg-background">
      <header className="shrink-0 border-b border-border/40 bg-card/80 px-3 py-2.5 backdrop-blur-xl">
        <div className="mx-auto flex max-w-2xl items-center gap-2">
          <Link
            to="/"
            aria-label="Retour"
            className="grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <ChevronLeft className="size-5" />
          </Link>
          <p className="min-w-0 flex-1 truncate font-display text-lg font-bold text-foreground">
            Découvrir une sourate
          </p>
          {fiche && (
            <button
              type="button"
              onClick={() => setLang(ficheAr ? "fr" : "ar")}
              aria-label={ficheAr ? "Afficher en français" : "Afficher en arabe"}
              className="flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-border bg-card px-3 text-sm font-bold transition active:scale-95"
            >
              <Languages className="size-4 text-primary" />
              {ficheAr ? "FR" : "AR"}
            </button>
          )}
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-2xl space-y-4 px-4 pb-8 pt-4">
          {isPending && <Loading />}

          {chapterMeta && (
            <div className="rounded-[20px] bg-gradient-to-br from-primary to-[color-mix(in_srgb,var(--primary)_70%,black)] px-4 py-4 text-center text-primary-foreground">
              <p lang="ar" dir="rtl" className="font-arabic text-3xl font-bold leading-[1.8]">
                {chapterMeta.nameArabic}
              </p>
              <p className="font-display text-xl font-bold leading-tight">
                {chapterMeta.id}. {chapterMeta.nameSimple}
                <span className="font-sans text-sm font-normal opacity-80"> · {chapterMeta.nameFrench}</span>
              </p>
              <p className="mt-1 text-xs opacity-75">
                {[
                  chapterMeta.revelationPlace === "makkah"
                    ? "Mecquoise"
                    : chapterMeta.revelationPlace === "madinah"
                      ? "Médinoise"
                      : null,
                  `${chapterMeta.versesCount} versets`,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => goToMushaf()}
                  aria-label={`Lire dans le Mushaf, page ${chapterMeta.pages[0]}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/15 px-3 text-xs font-semibold transition active:scale-95"
                >
                  <BookOpen className="size-4" />
                  p. {chapterMeta.pages[0]}
                </button>
                {resumePage && (
                  <button
                    type="button"
                    onClick={() => goToMushaf(resumePage)}
                    aria-label={`Reprendre ma lecture, page ${resumePage}`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/15 px-3 text-xs font-semibold transition active:scale-95"
                  >
                    <Bookmark className="size-4" />
                    p. {resumePage}
                  </button>
                )}
                <Link
                  to="/etude/$surah/$ayah"
                  params={{ surah: String(chapterMeta.id), ayah: "1" }}
                  aria-label="Étudier les āyāt"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/15 px-3 text-xs font-semibold transition active:scale-95"
                >
                  <Lightbulb className="size-4" />
                  Étudier
                </Link>
              </div>
            </div>
          )}

          {!intro && !fiche && chapterMeta && (
            <div className="flex items-center gap-3 rounded-2xl bg-gold/15 px-4 py-3 text-sm font-semibold text-foreground">
              <PencilLine className="size-5 shrink-0 text-gold" />
              Fiche détaillée en préparation
            </div>
          )}

          {fiche && <FicheLivreView fiche={fiche} ar={ficheAr} />}

          {!fiche && guide && <GuideView guide={guide} />}

          {!fiche && !guide && intro?.facts.map((fact) => (
            <Card key={fact.label}>
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-primary">{fact.label}</p>
              <p className="text-[0.95rem] leading-[1.85] text-foreground/90">{fact.textFr}</p>
              <p className="mt-3 border-t border-border/40 pt-2 text-[11px] text-muted-foreground">
                Source : {fact.sourceTitle}
                {fact.sourceAuthor ? ` — ${fact.sourceAuthor}` : ""}
                {fact.sourceStatus === "needs_review" ? " · à valider" : ""}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function ExcerptCard({ item }: { item: GuideExcerpt }) {
  return (
    <Card>
      <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-primary">{item.title}</p>
      <p className="mb-2 text-[11px] text-muted-foreground">Versets {item.ayat}</p>
      <p lang="ar" dir="rtl" className="py-2 text-center font-arabic text-[1.15rem] leading-[2.2] text-foreground">
        {item.ar}
      </p>
      <p className="mt-2 text-[0.95rem] leading-[1.85] text-foreground/90">{item.fr}</p>
      <p className="mt-3 border-t border-border/40 pt-2 text-[11px] text-muted-foreground">
        Source : {item.source} · brouillon à relire
      </p>
    </Card>
  );
}

function BookItem({ ar, fr, ayat, source }: { ar: string; fr: string; ayat: string; source: string }) {
  return (
    <Card>
      <p lang="ar" dir="rtl" className="font-arabic text-[1.05rem] leading-[2.1] text-foreground">
        {ar}
      </p>
      <p className="mt-2 text-[0.95rem] leading-[1.85] text-foreground/90">{fr}</p>
      <p className="mt-3 border-t border-border/40 pt-2 text-[11px] text-muted-foreground">
        {ayat ? `Versets ${ayat} · ` : ""}Source : {source} · brouillon à relire
      </p>
    </Card>
  );
}

function GuideView({ guide }: { guide: SourateGuide }) {
  const readRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={readRef} className="space-y-4">
      <ReadAloudBar target={readRef} resetKey={String(guide.surah)} />
      <Card>
        <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-primary">Thème central</p>
        <p lang="ar" dir="rtl" className="font-arabic text-[1.05rem] leading-[2.1] text-foreground">
          {guide.theme}
        </p>
        <p className="mt-2 text-[0.95rem] leading-[1.85] text-foreground/90">{guide.themeFr}</p>
        <p className="mt-3 border-t border-border/40 pt-2 text-[11px] text-muted-foreground">
          Source : أول مرة أتدبر القرآن (عادل محمد خليل) · brouillon à relire
        </p>
      </Card>

      <section className="space-y-2">
        <h2 className="px-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          Contexte de révélation (asbāb al-nuzūl)
        </h2>
        {guide.nuzul.map((item) => (
          <ExcerptCard key={item.title} item={item} />
        ))}
      </section>

      <section className="space-y-2">
        <h2 className="px-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          Grands axes de la sourate
        </h2>
        {guide.bookAxes.map((item) => (
          <BookItem key={item.ar} {...item} />
        ))}
      </section>

      <section className="space-y-2">
        <h2 className="px-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          Éclairages des tafsīrs
        </h2>
        {guide.axes.map((item) => (
          <ExcerptCard key={item.title + item.ayat} item={item} />
        ))}
      </section>

      <section className="space-y-2">
        <h2 className="px-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          Leçons à retenir
        </h2>
        {guide.lessons.map((l) => (
          <BookItem key={l.ar} ar={l.ar} fr={l.fr} ayat={l.ayat} source={l.source} />
        ))}
      </section>
    </div>
  );
}

function FicheLivreView({ fiche, ar }: { fiche: SourateFicheLivre; ar: boolean }) {
  /** Un seul nom = celui de la carte verte : section masquée (pas de doublon). */
  const sections = fiche.sections.filter((sec) => !(sec.titleFr.startsWith("Nom de la sourate") && sec.items.length === 1));
  return (
    <div className="space-y-4" dir={ar ? "rtl" : "ltr"} lang={ar ? "ar" : "fr"}>
      {sections.map((section) => (
        <section key={section.titleAr} className="space-y-2">
          <h2
            className={
              ar
                ? "px-1 font-arabic text-[1.05rem] font-bold leading-[2] text-primary"
                : "px-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground"
            }
          >
            {ar ? section.titleAr : section.titleFr}
          </h2>
          <Card>
            <ol className="space-y-3">
              {section.items.map((item, i) => (
                <li
                  key={i}
                  className={i > 0 ? "border-t border-border/40 pt-3" : undefined}
                >
                  <p
                    className={
                      ar
                        ? "whitespace-pre-line font-arabic text-[1.1rem] leading-[2.2] text-foreground"
                        : "whitespace-pre-line text-[0.95rem] leading-[1.85] text-foreground/90"
                    }
                  >
                    {numberOf(section.items, i)}
                    {ar ? item.ar : item.fr}
                  </p>
                  {(item.refAr || (!ar && item.ayat)) && (
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {ar ? `(${item.refAr})` : [item.ayat && `Āyāt ${item.ayat}`, item.refFr].filter(Boolean).join(" · ")}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </Card>
        </section>
      ))}

      <p className="px-1 text-[11px] leading-relaxed text-muted-foreground">
        {ar
          ? `المصدر: ${FICHE_LIVRE_SOURCE_AR}، ص. ${fiche.pages}`
          : `Source : ${FICHE_LIVRE_SOURCE_FR}, p. ${fiche.pages}. Traduction française : brouillon à relire ; āyāt en français : traduction Hamidullah.`}
      </p>
    </div>
  );
}

/** Numéro « n. » d'un élément, comme dans le livre (les paragraphes d'introduction ne comptent pas). */
function numberOf(items: { plain?: boolean }[], i: number): string {
  // La numérotation repart à 1 après chaque intertitre (élément « plain »).
  if (items[i].plain) return "";
  let start = i;
  while (start > 0 && !items[start - 1].plain) start--;
  let end = i;
  while (end < items.length - 1 && !items[end + 1].plain) end++;
  if (end - start < 1) return "";
  return `${i - start + 1}. `;
}
