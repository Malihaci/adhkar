import { useEffect, useRef } from "react";
import { ReadAloudBar } from "@/components/ReadAloudBar";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, Bookmark, ChevronLeft, ChevronRight, PencilLine, Search } from "lucide-react";
import { useLocalState } from "@/lib/storage";
import { fetchChapters } from "@/lib/mushaf";
import { getSurahIntro } from "@/data/surah-intro";
import { SOURATE_GUIDES, type GuideExcerpt, type SourateGuide } from "@/data/sourate-guide";
import { SOURATE_GUIDES_EXTRA } from "@/data/sourate-guide-extra";
import { Card, Loading } from "@/routes/tadabbur";
import { QuranRefLink } from "@/components/QuranRefLink";

/** Numéros d'āyāt d'une référence (« 9, 12, 13 », « 33-37 », « Āyāt 24 »), sans doublon. */
function ayahNumbers(text: string): number[] {
  const out: number[] = [];
  for (const part of text.split(/[,،;]/)) {
    const range = /(\d+)\s*[-–]\s*(\d+)/.exec(part);
    if (range) {
      for (let n = Number(range[1]); n <= Number(range[2]) && n - Number(range[1]) < 300; n++) out.push(n);
    } else {
      for (const m of part.matchAll(/\d+/g)) out.push(Number(m[0]));
    }
  }
  return [...new Set(out)];
}

/** Āyāt citées : chaque numéro ouvre le Mushaf à la page de cette āyah, surlignée. */
function AyahLinks({ surah, text }: { surah: number; text: string }) {
  const nums = ayahNumbers(text);
  if (!nums.length) return null;
  return (
    <div className="mt-2 flex flex-wrap items-center gap-2">
      <span className="text-xs text-muted-foreground">Versets</span>
      {nums.map((n) => (
        <QuranRefLink
          key={n}
          verseKey={`${surah}:${n}`}
          className="rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-base font-bold tabular-nums text-primary"
        >
          {n}
        </QuranRefLink>
      ))}
    </div>
  );
}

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

  /** Sourate précédente / suivante (flèches ou glissement horizontal). */
  const goSurah = (n: number) => {
    if (n < 1 || n > 114) return;
    navigate({ to: "/sourate/$surah", params: { surah: String(n) } });
  };
  const scrollRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [surah]);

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
          <button
            type="button"
            onClick={() => goSurah(surah - 1)}
            disabled={surah <= 1}
            aria-label="Sourate précédente"
            className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-primary disabled:opacity-30"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => goSurah(surah + 1)}
            disabled={surah >= 114}
            aria-label="Sourate suivante"
            className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-primary disabled:opacity-30"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </header>

      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-y-auto"
        onTouchStart={(e) => {
          const t = e.touches[0];
          swipeStart.current = { x: t.clientX, y: t.clientY };
        }}
        onTouchEnd={(e) => {
          const s = swipeStart.current;
          swipeStart.current = null;
          if (!s) return;
          const t = e.changedTouches[0];
          const dx = t.clientX - s.x;
          const dy = t.clientY - s.y;
          // Glissement franc et surtout horizontal : gauche = suivante, droite = précédente.
          if (Math.abs(dx) > 60 && Math.abs(dx) > 1.5 * Math.abs(dy)) goSurah(surah + (dx < 0 ? 1 : -1));
        }}
      >
        <div className="mx-auto max-w-2xl space-y-4 px-4 pb-8 pt-4">
          {isPending && <Loading />}

          {chapterMeta && (
            <div className="rounded-[20px] bg-gradient-to-br from-primary to-[color-mix(in_srgb,var(--primary)_70%,black)] px-4 py-6 text-center text-primary-foreground">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] opacity-75">
                Sourate {chapterMeta.id}
              </p>
              <p lang="ar" dir="rtl" className="mt-1 font-arabic text-4xl font-bold leading-[1.7]">
                {chapterMeta.nameArabic}
              </p>
              <p className="font-display text-3xl font-bold leading-tight">{chapterMeta.nameSimple}</p>
              <p className="mt-1 text-sm opacity-80">{chapterMeta.nameFrench}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {[
                  `${chapterMeta.versesCount} versets`,
                  `Page ${chapterMeta.pages[0]}`,
                ].map((c) => (
                  <span key={c} className="inline-flex h-7 items-center rounded-full bg-white/15 px-3 text-xs font-medium">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}

          {chapterMeta && (
            <div className="space-y-2">
              <button
                onClick={() => goToMushaf()}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-primary text-[15px] font-semibold text-primary-foreground transition duration-150 active:scale-[0.98]"
              >
                <BookOpen className="size-[18px]" />
                Lire dans le Mushaf
              </button>
              {resumePage && (
                <button
                  onClick={() => goToMushaf(resumePage)}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[color-mix(in_srgb,#8a63c0_16%,transparent)] text-[15px] font-semibold text-[color-mix(in_srgb,#8a63c0_75%,var(--foreground))] transition duration-150 active:scale-[0.98]"
                >
                  <Bookmark className="size-[18px]" />
                  Reprendre ma lecture · page {resumePage}
                </button>
              )}
              <Link
                to="/etude/$surah/$ayah"
                params={{ surah: String(chapterMeta.id), ayah: "1" }}
                className="surface-card flex h-12 w-full items-center justify-center gap-2 rounded-2xl text-[15px] font-semibold text-foreground transition duration-150 active:scale-[0.98]"
              >
                <Search className="size-[18px]" />
                Étudier les āyāt
              </Link>
            </div>
          )}

          {!intro && chapterMeta && (
            <div className="flex items-center gap-3 rounded-2xl bg-gold/15 px-4 py-3 text-sm font-semibold text-foreground">
              <PencilLine className="size-5 shrink-0 text-gold" />
              Fiche détaillée en préparation
            </div>
          )}

          {guide && <GuideView guide={guide} />}

          {!guide && intro?.facts.map((fact) => (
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

function ExcerptCard({ item, surah }: { item: GuideExcerpt; surah: number }) {
  return (
    <Card>
      <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-primary">{item.title}</p>
      <AyahLinks surah={surah} text={item.ayat} />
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

function BookItem({ ar, fr, ayat, source, surah }: { ar: string; fr: string; ayat: string; source: string; surah: number }) {
  return (
    <Card>
      <p lang="ar" dir="rtl" className="font-arabic text-[1.05rem] leading-[2.1] text-foreground">
        {ar}
      </p>
      <p className="mt-2 text-[0.95rem] leading-[1.85] text-foreground/90">{fr}</p>
      <AyahLinks surah={surah} text={ayat} />
      <p className="mt-3 border-t border-border/40 pt-2 text-[11px] text-muted-foreground">
        Source : {source} · brouillon à relire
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
          <ExcerptCard key={item.title} item={item} surah={guide.surah} />
        ))}
      </section>

      <section className="space-y-2">
        <h2 className="px-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          Grands axes de la sourate
        </h2>
        {guide.bookAxes.map((item) => (
          <BookItem key={item.ar} {...item} surah={guide.surah} />
        ))}
      </section>

      <section className="space-y-2">
        <h2 className="px-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          Éclairages des tafsīrs
        </h2>
        {guide.axes.map((item) => (
          <ExcerptCard key={item.title + item.ayat} item={item} surah={guide.surah} />
        ))}
      </section>

      <section className="space-y-2">
        <h2 className="px-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          Leçons à retenir
        </h2>
        {guide.lessons.map((l) => (
          <BookItem key={l.ar} ar={l.ar} fr={l.fr} ayat={l.ayat} source={l.source} surah={guide.surah} />
        ))}
      </section>
    </div>
  );
}
