import { useEffect, useRef, useState, type ReactNode } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { Check, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Copy, Bookmark, Sparkles, X } from "lucide-react";
import { ChoiceSelect } from "@/components/ChoiceSelect";
import { SourceInfo } from "@/components/SourceInfo";
import { BELOW_SOURCES, fetchBelowText, belowSourceInfo } from "@/lib/belowContent";
import { fetchSurahText, type AyahText } from "@/lib/quran";
import { getEtudeContent, getPageContent, LOCAL_TA517_PAGES, type EtudeContent } from "@/lib/etude-content";
import { ta517Fr, ta517WordFr } from "@/data/ta517-fr";
import { itemsForAyah, loadTadabburPage, type TaItem } from "@/lib/tadabbur-amal";
import type { BelowSource, ReadingSize } from "@/lib/preferences";
import { cn } from "@/lib/utils";

const TEXT_SIZE: Record<ReadingSize, string> = {
  normal: "text-[0.9rem] leading-[1.8]",
  large: "text-[1rem] leading-[1.85]",
  xlarge: "text-[1.12rem] leading-[1.9]",
};
const AR_TEXT_SIZE: Record<ReadingSize, string> = {
  normal: "text-[1.05rem] leading-[2]",
  large: "text-[1.2rem] leading-[2.05]",
  xlarge: "text-[1.35rem] leading-[2.1]",
};

/** Texte d'une āyah pour la source choisie (mis en cache, partagé). */
export function BelowText({
  verseKey,
  source,
  size,
  enabled = true,
  clamp,
}: {
  verseKey: string;
  source: BelowSource;
  size: ReadingSize;
  enabled?: boolean;
  /** Au-delà de ce nombre de caractères, le texte est replié avec « Lire la suite ». */
  clamp?: number;
}) {
  const info = belowSourceInfo(source);
  const [expanded, setExpanded] = useState(false);
  const [s, a] = verseKey.split(":").map(Number);
  const { data, isPending, isError } = useQuery({
    queryKey: ["below", source, s, a],
    queryFn: () => fetchBelowText(source, s, a),
    staleTime: Infinity,
    enabled: enabled && !!s && !!a && source !== "none",
  });
  if (!enabled || isPending) {
    return <p className="text-sm text-muted-foreground">{enabled ? "Chargement…" : " "}</p>;
  }
  if (isError || !data) {
    return <p className="text-sm text-muted-foreground">Texte indisponible pour cette āyah.</p>;
  }
  const long = !!clamp && data.length > clamp;
  const shown = long && !expanded ? `${data.slice(0, clamp).trimEnd()} …` : data;
  return (
    <div>
      <p
        lang={info?.rtl ? "ar" : undefined}
        dir={info?.rtl ? "rtl" : "ltr"}
        className={cn(
          "select-text whitespace-pre-line text-foreground",
          info?.rtl ? cn("font-arabic", AR_TEXT_SIZE[size]) : TEXT_SIZE[size],
          source === "phonetic" && "italic",
        )}
      >
        {shown}
      </p>
      {long && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-1 text-sm text-blue-600 underline underline-offset-2"
        >
          {expanded ? "Réduire" : "Lire la suite"}
        </button>
      )}
    </div>
  );
}

/** Texte replié au-delà de `limit` caractères, avec « Lire la suite ». */
function ClampP({
  text,
  limit = 500,
  isArabic,
  className,
  info,
}: {
  text: string;
  limit?: number;
  isArabic: boolean;
  className?: string;
  /** « i » collé à la fin du texte. */
  info?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const long = text.length > limit;
  const shown = long && !open ? `${text.slice(0, limit).trimEnd()} …` : text;
  return (
    <div>
      <p
        lang={isArabic ? "ar" : undefined}
        dir={isArabic ? "rtl" : "ltr"}
        className={cn("whitespace-pre-line", className)}
      >
        {shown}
        {info && !long && <> {info}</>}
      </p>
      {long && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="mt-1 text-sm text-blue-600 underline underline-offset-2"
        >
          {open ? "Réduire" : "Lire la suite"}
        </button>
      )}
    </div>
  );
}

/** Ne charge le contenu d'une āyah que lorsqu'elle approche de l'écran (un appel par āyah). */
export function LazyBelow({
  verseKey,
  source,
  size,
}: {
  verseKey: string;
  source: BelowSource;
  size: ReadingSize;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return (
    <div ref={ref} className="min-h-6">
      <BelowText verseKey={verseKey} source={source} size={size} enabled={seen} />
    </div>
  );
}

/** Onglets d'une āyah : français seulement, masqués s'ils n'ont pas de contenu. */
const STUDY_TABS = [
  { id: "tadabbur", label: "Méditation" },
  { id: "amal", label: "Agir" },
  { id: "tawjihat", label: "Conseils" },
  { id: "asbab", label: "Révélation" },
  { id: "hadith", label: "Hadiths" },
] as const;
type StudyTab = (typeof STUDY_TABS)[number]["id"];

interface StudyItem {
  key: string;
  source: string;
  author?: string;
  text: string;
  /** Français si disponible, sinon arabe : indiqué au lecteur. */
  isArabic: boolean;
  /** Texte arabe de la source quand `text` est une traduction (lien « Source en arabe »). */
  arabic?: string;
  /** Question de réflexion (« السؤال »), dans la langue de `text`. */
  question?: string;
  status?: string;
  /** Portée affichée dans « Méditer la page » (ex. « Āyah 3 »). */
  scope?: string;
}

const taScope = (i: TaItem) =>
  i.scope === "PAGE" || i.verseStart == null
    ? "Toute la page"
    : i.verseStart === i.verseEnd
      ? `Āyah ${i.verseStart}`
      : `Āyāt ${i.verseStart}–${i.verseEnd}`;

function fromTadabbur(i: TaItem): StudyItem {
  const t = ta517Fr(i);
  return {
    key: i.id,
    source: i.sourceTitle,
    author: i.reference,
    text: t ? t.fr : i.originalText,
    isArabic: !t,
    arabic: t ? [i.originalText, i.question].filter(Boolean).join("\n") : undefined,
    question: t ? t.questionFr : i.question,
    status: t ? "Traduction de l'application · brouillon à relire" : "Texte arabe · traduction à venir",
    scope: taScope(i),
  };
}

function fromEtude(c: EtudeContent): StudyItem {
  const fr = c.translationFr?.trim();
  const range = c.verseRange?.split("-").map((k) => k.split(":")[1]);
  return {
    key: c.id,
    source: c.sourceTitle,
    author: c.sourceAuthor ?? c.collection,
    text: fr || c.textAr,
    isArabic: !fr,
    arabic: fr ? [c.textAr, c.reflectionQuestionAr].filter(Boolean).join("\n") : undefined,
    question: fr ? c.reflectionQuestionFr : c.reflectionQuestionAr,
    status: c.translationStatus === "draft" ? "Brouillon à relire" : undefined,
    scope:
      c.scopeType === "verse" && c.verseKey
        ? `Āyah ${c.verseKey.split(":")[1]}`
        : range
          ? `Āyāt ${range[0]}–${range[1]}`
          : "Toute la page",
  };
}

/** Un point (Méditation, Agir, Conseils…) : français d'abord, « Source en arabe » en lien. */
function StudyCard({ it, showScope }: { it: StudyItem; showScope?: boolean }) {
  const [ar, setAr] = useState(false);
  return (
    <div className="border-s-[3px] border-primary/60 bg-muted/30 px-3 py-2.5 rounded-md">
      <div className="flex flex-wrap justify-between gap-2 text-xs text-muted-foreground">
        <span className="font-semibold text-foreground">{showScope && it.scope ? it.scope : it.source}</span>
        {it.author && <span dir="auto">{it.author}</span>}
      </div>
      <ClampP
        text={it.text}
        isArabic={it.isArabic}
        limit={500}
        className={cn(
          "mt-1.5 text-[0.95rem] leading-[1.8] text-foreground",
          it.isArabic && "font-arabic leading-[2]",
        )}
        info={it.status ? <SourceInfo title="À propos de ce texte" notes={<p>{it.status}.</p>} /> : undefined}
      />
      {it.question && (
        <p
          lang={it.isArabic ? "ar" : undefined}
          dir={it.isArabic ? "rtl" : "ltr"}
          className={cn("mt-1.5 text-sm italic text-muted-foreground", it.isArabic && "font-arabic leading-[2]")}
        >
          {it.question}
        </p>
      )}
      {it.arabic && (
        <>
          <button
            type="button"
            onClick={() => setAr((v) => !v)}
            className="mt-1 text-sm text-blue-600 underline underline-offset-2"
          >
            {ar ? "Masquer l'arabe" : "Source en arabe"}
          </button>
          {ar && (
            <ClampP
              text={it.arabic}
              isArabic
              limit={800}
              className="mt-1.5 font-arabic text-[0.95rem] leading-[2] text-foreground"
            />
          )}
        </>
      )}
    </div>
  );
}

/** Points de la āyah, par onglet (517 pour Méditation/Agir/Conseils ; le reste depuis le modèle d'étude). */
function useStudyItems(verseKey: string): { byTab: Record<StudyTab, StudyItem[]> } {
  const [s, a] = verseKey.split(":").map(Number);
  const { data: ayahs } = useQuery<AyahText[]>({
    queryKey: ["surah-text", s],
    queryFn: () => fetchSurahText(s),
    staleTime: Infinity,
    enabled: !!s,
  });
  const { data: page } = useQuery({
    queryKey: ["ta-page", s, a, ayahs?.length ?? 0],
    queryFn: () => loadTadabburPage(s, a, ayahs ?? []),
    staleTime: Infinity,
    enabled: !!ayahs?.length,
  });
  // Pages traduites à la main depuis les PDF : on les préfère au texte du CDN
  // (même source 517, en français). Ailleurs : 517 du CDN (traduit s'il l'est),
  // plus les autres sources locales de l'āyah (ex. حصاد).
  const pageNo = ayahs?.find((x) => x.n === a)?.page;
  const localPage = pageNo != null && LOCAL_TA517_PAGES.has(pageNo);
  const ta = (cat: "tadabbur" | "amal" | "tawjihat") => [
    ...getEtudeContent(verseKey, cat).map(fromEtude),
    ...(localPage ? [] : itemsForAyah(page, cat, a).map(fromTadabbur)),
  ];
  return {
    byTab: {
      tadabbur: ta("tadabbur"),
      amal: ta("amal"),
      tawjihat: ta("tawjihat"),
      asbab: getEtudeContent(verseKey, "asbab_nuzul").map(fromEtude),
      hadith: getEtudeContent(verseKey, "hadith").map(fromEtude),
    },
  };
}

const STUDY_MIN_H = 200;

/**
 * Volet d'UNE āyah (maquette validée) : ‹ › et × en haut, puis le Tafsīr
 * (liste à choisir), puis les onglets, puis le contenu de l'onglet choisi.
 * Glisser à gauche/droite pour changer d'āyah ; la poignée règle la hauteur.
 */
export function AyahStudyPanel({
  verseKeys,
  verseKey,
  size,
  onSelect,
  onClose,
  onHeight,
}: {
  verseKeys: string[];
  verseKey: string;
  size: ReadingSize;
  onSelect: (key: string) => void;
  onClose: () => void;
  onHeight: (px: number) => void;
}) {
  const [tab, setTab] = useState<StudyTab>("tadabbur");
  const [tafsir, setTafsir] = useState<BelowSource>("saadi");
  const [tafsirOpen, setTafsirOpen] = useState(false);
  const [showAr, setShowAr] = useState(false);
  const [height, setHeight] = useState(() =>
    typeof window === "undefined" ? 420 : Math.round(window.innerHeight * 0.55),
  );
  const drag = useRef<{ y: number; h: number } | null>(null);
  const swipeX = useRef<number | null>(null);
  const { byTab } = useStudyItems(verseKey);

  const available = STUDY_TABS.filter((t) => byTab[t.id].length > 0);
  const activeTab: StudyTab = available.some((t) => t.id === tab) ? tab : (available[0]?.id ?? "tadabbur");
  const idx = verseKeys.indexOf(verseKey);
  const goTo = (d: number) => {
    const next = verseKeys[idx + d];
    if (next) onSelect(next);
  };
  const tafsirOptions = BELOW_SOURCES.filter((x) => x.group === "Tafsir");
  const tafsirLabel = belowSourceInfo(tafsir)?.label ?? "";
  // Texte arabe en lien : seulement quand le tafsir est en français (Mukhtaṣar).
  const arSource: BelowSource | null = tafsir === "mukhtasar-fr" ? "mukhtasar-ar" : null;
  const [, a] = verseKey.split(":");

  useEffect(() => {
    onHeight(height);
    return () => onHeight(0);
  }, [height, onHeight]);

  const maxH = () => Math.round(window.innerHeight * 0.85);
  const shown = Math.min(Math.max(height, STUDY_MIN_H), maxH());

  return (
    <section
      aria-label={`Méditation de l'āyah ${verseKey}`}
      style={{ bottom: 0, height: `${shown}px` }}
      className="fixed inset-x-0 z-[25] flex flex-col rounded-t-2xl bg-card shadow-[0_-6px_20px_-12px_rgba(0,0,0,.35)]"
    >
      <div
        aria-label="Glisser pour agrandir ou réduire"
        onPointerDown={(e) => {
          drag.current = { y: e.clientY, h: shown };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          setHeight(Math.min(Math.max(drag.current.h + (drag.current.y - e.clientY), STUDY_MIN_H), maxH()));
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        className="relative flex h-6 shrink-0 touch-none items-center justify-center"
      >
        <span className="h-1 w-11 rounded-full bg-border" aria-hidden />
      </div>

      <div className="flex shrink-0 items-center gap-2 px-3 pb-2">
        <button
          type="button"
          onClick={() => goTo(-1)}
          disabled={idx <= 0}
          aria-label="Āyah précédente"
          className="grid size-9 place-items-center rounded-full bg-muted/60 text-foreground disabled:opacity-30"
        >
          <ChevronLeft className="size-5" />
        </button>
        <span className="flex-1 text-center text-sm font-semibold text-primary">Āyah {a}</span>
        <button
          type="button"
          onClick={() => goTo(1)}
          disabled={idx < 0 || idx >= verseKeys.length - 1}
          aria-label="Āyah suivante"
          className="grid size-9 place-items-center rounded-full bg-muted/60 text-foreground disabled:opacity-30"
        >
          <ChevronRight className="size-5" />
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la méditation"
          className="grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-muted"
        >
          <X className="size-5" />
        </button>
      </div>

      <div
        className="min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain px-4 pb-6"
        onPointerDown={(e) => {
          swipeX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (swipeX.current == null) return;
          const dx = e.clientX - swipeX.current;
          swipeX.current = null;
          if (Math.abs(dx) > 60) goTo(dx < 0 ? 1 : -1);
        }}
      >
        <div className="mx-auto max-w-2xl space-y-4">
          {/* 1. Tafsīr : toujours présent pour chaque āyah */}
          <div className="space-y-2">
            <button
              type="button"
              aria-expanded={tafsirOpen}
              onClick={() => setTafsirOpen((o) => !o)}
              className="flex min-h-11 w-full items-center justify-between rounded-lg border border-border bg-background px-3 text-start text-sm font-semibold"
            >
              Tafsīr : {tafsirLabel}
              <ChevronDown className={cn("size-4 transition-transform", tafsirOpen && "rotate-180")} />
            </button>
            {tafsirOpen && (
              <div className="flex flex-col gap-1">
                {tafsirOptions.map((x) => (
                  <button
                    key={x.id}
                    type="button"
                    onClick={() => {
                      setTafsir(x.id);
                      setTafsirOpen(false);
                      setShowAr(false);
                    }}
                    aria-pressed={x.id === tafsir}
                    className={cn(
                      "min-h-11 rounded-lg px-3 text-start text-sm",
                      x.id === tafsir ? "bg-primary/10 font-semibold text-primary" : "hover:bg-muted",
                    )}
                  >
                    {x.label}
                  </button>
                ))}
              </div>
            )}
            <BelowText verseKey={verseKey} source={tafsir} size={size} clamp={600} />
            {arSource && (
              <button
                type="button"
                onClick={() => setShowAr((v) => !v)}
                className="text-sm text-blue-600 underline underline-offset-2"
              >
                {showAr ? "Masquer le texte arabe" : "Source en arabe"}
              </button>
            )}
            {arSource && showAr && <BelowText verseKey={verseKey} source={arSource} size={size} clamp={600} />}
          </div>

          {/* 2. Onglets, sous le tafsīr ; seulement ceux qui ont du contenu */}
          {available.length > 0 && (
            <>
              <div className="flex gap-1.5" role="tablist">
                {available.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={t.id === activeTab}
                    onClick={() => setTab(t.id)}
                    className={cn(
                      "min-h-11 flex-1 rounded-lg px-1 text-[13px] leading-tight",
                      t.id === activeTab ? "bg-foreground font-semibold text-background" : "bg-muted/60 text-muted-foreground",
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="space-y-3">
                {byTab[activeTab].map((it) => (
                  <StudyCard key={it.key} it={it} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * Méditer la page : tadabbur de toute la page, mots-clés (معاني الكلمات du 517),
 * tafsīr al-Mukhtaṣar (français) de chaque āyah, et lien vers la fiche sourate.
 */
export function PageStudyPanel({
  verseKeys,
  verseKey,
  size,
  onClose,
  onHeight,
}: {
  verseKeys: string[];
  verseKey: string;
  size: ReadingSize;
  onClose: () => void;
  onHeight: (px: number) => void;
}) {
  const [s, a] = verseKey.split(":").map(Number);
  const { data: ayahs } = useQuery<AyahText[]>({
    queryKey: ["surah-text", s],
    queryFn: () => fetchSurahText(s),
    staleTime: Infinity,
    enabled: !!s,
  });
  const pageNo = ayahs?.find((x) => x.n === a)?.page;
  const { data: page } = useQuery({
    queryKey: ["ta-page", s, a, ayahs?.length ?? 0],
    queryFn: () => loadTadabburPage(s, a, ayahs ?? []),
    staleTime: Infinity,
    enabled: !!ayahs?.length,
  });
  const localPage = pageNo != null && LOCAL_TA517_PAGES.has(pageNo);
  const points: StudyItem[] =
    localPage && pageNo != null
      ? getPageContent(pageNo, verseKeys, "tadabbur").map(fromEtude)
      : (page?.items ?? []).filter((i) => i.category === "tadabbur").map(fromTadabbur);
  const words = page?.wordMeanings ?? [];
  const [height, setHeight] = useState(() =>
    typeof window === "undefined" ? 420 : Math.round(window.innerHeight * 0.55),
  );
  const drag = useRef<{ y: number; h: number } | null>(null);
  const shown = Math.min(Math.max(height, STUDY_MIN_H), Math.round(window.innerHeight * 0.85));

  useEffect(() => {
    onHeight(shown);
    return () => onHeight(0);
  }, [shown, onHeight]);

  return (
    <section
      aria-label={`Méditation de la page ${pageNo ?? ""}`}
      style={{ bottom: 0, height: `${shown}px` }}
      className="fixed inset-x-0 z-[25] flex flex-col rounded-t-2xl bg-card shadow-[0_-6px_20px_-12px_rgba(0,0,0,.35)]"
    >
      <div
        aria-label="Glisser pour agrandir ou réduire"
        onPointerDown={(e) => {
          drag.current = { y: e.clientY, h: shown };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          setHeight(Math.min(Math.max(drag.current.h + (drag.current.y - e.clientY), STUDY_MIN_H), Math.round(window.innerHeight * 0.85)));
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        className="relative flex h-6 shrink-0 touch-none items-center justify-center"
      >
        <span className="h-1 w-11 rounded-full bg-border" aria-hidden />
      </div>

      <div className="flex shrink-0 items-center gap-2 px-3 pb-2">
        <span className="flex-1 text-sm font-semibold text-primary">Page {pageNo ?? ""} · Méditer la page</span>
        <Link
          to="/sourate/$surah"
          params={{ surah: String(s) }}
          className="rounded-full bg-muted/60 px-3 py-1.5 text-xs font-semibold text-foreground"
        >
          Fiche de la sourate
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la page"
          className="grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-muted"
        >
          <X className="size-5" />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-6">
        <div className="mx-auto max-w-2xl space-y-6">
          <section className="space-y-3">
            <h3 className="text-sm font-semibold">Méditation de la page</h3>
            {points.length === 0 && <p className="text-sm text-muted-foreground">Aucun point pour cette page.</p>}
            {points.map((it) => (
              <StudyCard key={it.key} it={it} showScope />
            ))}
          </section>

          <section className="space-y-2">
            <h3 className="text-sm font-semibold">Mots-clés de la page</h3>
            {words.length === 0 && <p className="text-sm text-muted-foreground">Aucun mot-clé pour cette page.</p>}
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {words.map((w, idx) => {
                const fr = pageNo != null ? ta517WordFr(s, pageNo, w.word) : undefined;
                return (
                  <div key={`${w.word}-${idx}`} className="rounded-md border border-border px-3 py-2">
                    <p lang="ar" dir="rtl" className="font-arabic text-base leading-[2]">{w.word}</p>
                    {fr ? (
                      <p className="text-sm leading-[1.7] text-muted-foreground">{fr}</p>
                    ) : (
                      <p lang="ar" dir="rtl" className="font-arabic text-sm leading-[2] text-muted-foreground">{w.meaning}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="text-sm font-semibold">Tafsīr de la page · al-Mukhtaṣar (français)</h3>
            {verseKeys.map((k) => (
              <div key={k} className="space-y-1">
                <span className="text-xs font-semibold text-primary">({k.split(":")[1]})</span>
                <BelowText verseKey={k} source="mukhtasar-fr" size={size} clamp={400} />
              </div>
            ))}
          </section>
        </div>
      </div>
    </section>
  );
}

const HEIGHT_KEY = "nm-below-height";
const MIN_H = 96;

/**
 * Volet d'UNE āyah sous la page du Mushaf : aucun bouton d'action, le texte
 * est sélectionnable (pour copier, on le sélectionne). Poignée = hauteur
 * réglable ; la flèche replie le volet en une fine barre.
 */
export function BelowPanel({
  verseKeys,
  verseKey,
  source,
  size,
  onSelect,
  onHeight,
  onSourceChange,
  onClose,
  verseArabic,
  bottomOffset = "0px",
  bookmarkKey,
  onToggleBookmark,
}: {
  /** Toutes les āyāt de la page (dans l'ordre). */
  verseKeys: string[];
  /** L'āyah suivie : touchée, récitée ou, à défaut, la première de la page. */
  verseKey: string;
  onSelect: (key: string) => void;
  source: Exclude<BelowSource, "none">;
  size: ReadingSize;
  /** Hauteur occupée par le volet (px), pour réserver la place sous la page. */
  onHeight: (px: number) => void;
  /** Change la source (tafsir, traduction…) directement depuis le volet. */
  onSourceChange?: (s: BelowSource) => void;
  /** Ferme complètement le volet (la source repasse sur « aucun »). */
  onClose?: () => void;
  /** Texte arabe de chaque āyah de la page, pour la copie (āyah + tafsir). */
  verseArabic?: Record<string, string>;
  /** Hauteur de la barre du bas fixe : le volet descend jusqu'au bord de l'écran derrière elle (fond opaque), le texte garde ce padding interne. */
  bottomOffset?: string;
  /** Āyah du marque-page actuel (s'il y en a un) et bascule pour l'āyah suivie. */
  bookmarkKey?: string | null;
  onToggleBookmark?: (key: string) => void;
}) {
  const info = belowSourceInfo(source);
  const [height, setHeight] = useState(180);
  const [collapsed, setCollapsed] = useState(false);
  const drag = useRef<{ y: number; h: number } | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const qc = useQueryClient();
  const [copied, setCopied] = useState(false);
  const [study, setStudy] = useState<null | "ayah" | "page">(null);

  /** Copie l'āyah suivie avec le texte de la source affichée (tafsir, traduction…). */
  const copyCurrent = async () => {
    const [sn, an] = verseKey.split(":").map(Number);
    let body = "";
    try {
      body = await qc.fetchQuery({
        queryKey: ["below", source, sn, an],
        queryFn: () => fetchBelowText(source, sn, an),
        staleTime: Infinity,
      });
    } catch {
      /* texte indisponible : on copie au moins l'āyah */
    }
    const ayah = verseArabic?.[verseKey];
    const text = [
      ayah ? `${verseKey}\n${ayah}` : verseKey,
      body ? `${info?.label ?? ""} :\n${body}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copiez le texte :", text);
    }
  };

  const firstKey = verseKeys[0];
  const lastPage = useRef<string | undefined>(undefined);
  const lastKey = useRef<string | undefined>(undefined);

  // L'āyah suivie vient se placer en haut de la liste. Les āyāt se chargent
  // au fil de l'eau (la hauteur change) : on réaligne tant que le contenu bouge,
  // et on repart tout en haut dès que la page change.
  useEffect(() => {
    const box = listRef.current;
    if (!box || collapsed) return;
    const pageChanged = lastPage.current !== firstKey;
    lastPage.current = firstKey;
    const keyChanged = lastKey.current !== verseKey;
    lastKey.current = verseKey;
    const place = (smooth: boolean) => {
      const el = box.querySelector<HTMLElement>(`[data-k="${verseKey}"]`);
      if (!el) return;
      const top = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
      box.scrollTo({ top: Math.max(0, top), behavior: smooth ? "smooth" : "auto" });
    };
    if (pageChanged) box.scrollTo({ top: 0, behavior: "auto" });
    place(!pageChanged && keyChanged);
    const inner = box.firstElementChild;
    if (!inner || typeof ResizeObserver === "undefined") return;
    let userTouched = false;
    const stop = () => {
      userTouched = true;
    };
    box.addEventListener("pointerdown", stop, { once: true });
    box.addEventListener("wheel", stop, { once: true });
    const ro = new ResizeObserver(() => {
      if (!userTouched) place(false);
    });
    ro.observe(inner);
    const t = window.setTimeout(() => ro.disconnect(), 1800);
    return () => {
      window.clearTimeout(t);
      ro.disconnect();
      box.removeEventListener("pointerdown", stop);
      box.removeEventListener("wheel", stop);
    };
  }, [verseKey, firstKey, collapsed, verseKeys.length]);

  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem(HEIGHT_KEY));
      if (saved >= MIN_H) setHeight(saved);
      else setHeight(Math.round(window.innerHeight * 0.24));
    } catch {
      /* stockage indisponible */
    }
  }, []);

  const maxH = () => Math.round(window.innerHeight * 0.7);
  const shown = collapsed ? 40 : Math.min(Math.max(height, MIN_H), maxH());

  useEffect(() => {
    if (!study) onHeight(shown);
    return () => {
      if (!study) onHeight(0);
    };
  }, [shown, onHeight, study]);

  if (study === "ayah") {
    return (
      <AyahStudyPanel
        verseKeys={verseKeys}
        verseKey={verseKey}
        size={size}
        onSelect={onSelect}
        onClose={() => setStudy(null)}
        onHeight={onHeight}
      />
    );
  }
  if (study === "page") {
    return (
      <PageStudyPanel
        verseKeys={verseKeys}
        verseKey={verseKey}
        size={size}
        onClose={() => setStudy(null)}
        onHeight={onHeight}
      />
    );
  }

  return (
    <section
      aria-label="Contenu de l'āyah"
      style={{ bottom: 0, height: `calc(${shown}px + ${bottomOffset})` }}
      className="fixed inset-x-0 z-[25] flex flex-col rounded-t-2xl border-t border-border/50 bg-card shadow-[0_-6px_20px_-12px_rgba(0,0,0,.35)] transition-[height] duration-300"
    >
      <div
        onPointerDown={(e) => {
          if (collapsed) return;
          drag.current = { y: e.clientY, h: shown };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const next = drag.current.h + (drag.current.y - e.clientY);
          setHeight(Math.min(Math.max(next, MIN_H), maxH()));
        }}
        onPointerUp={() => {
          if (!drag.current) return;
          drag.current = null;
          try {
            window.localStorage.setItem(HEIGHT_KEY, String(height));
          } catch {
            /* ignoré */
          }
        }}
        className="flex h-10 shrink-0 touch-none items-center gap-2 px-3"
      >
        <span className="mx-auto absolute left-1/2 top-1.5 h-1 w-10 -translate-x-1/2 rounded-full bg-border" aria-hidden />
        <div
          className="mt-1 flex min-w-0 flex-1 items-center gap-1.5"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
        >
          <span className="shrink-0 text-xs font-semibold text-primary">{verseKey}</span>
          {onSourceChange ? (
            <ChoiceSelect
              title="Contenu sous le Mushaf"
              ariaLabel="Changer la source affichée"
              value={source}
              onChange={(v) => onSourceChange(v as BelowSource)}
              className="h-8 w-auto min-w-0 max-w-full rounded-full border-0 bg-muted/60 px-3 text-xs font-normal text-muted-foreground"
            >
              {[...new Set(BELOW_SOURCES.map((x) => x.group))].map((g) => (
                <optgroup key={g} label={g}>
                  {BELOW_SOURCES.filter((x) => x.group === g).map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </ChoiceSelect>
          ) : (
            <span className="truncate text-xs text-muted-foreground">{info?.label}</span>
          )}
        </div>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => void copyCurrent()}
          aria-label="Copier l'āyah avec son texte"
          className="mt-1 grid size-8 shrink-0 place-items-center rounded-full text-primary hover:bg-muted"
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        </button>
        {onToggleBookmark && (
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => onToggleBookmark(verseKey)}
            aria-label={bookmarkKey === verseKey ? "Retirer le marque-page" : "Marquer cette āyah"}
            aria-pressed={bookmarkKey === verseKey}
            className="mt-1 grid size-8 shrink-0 place-items-center rounded-full text-primary hover:bg-muted"
          >
            <Bookmark className={cn("size-4", bookmarkKey === verseKey && "fill-gold text-gold")} />
          </button>
        )}
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setStudy("ayah")}
          aria-label="Méditer cette āyah"
          className="mt-1 flex h-8 shrink-0 items-center gap-1 rounded-full bg-primary/10 px-2.5 text-xs font-semibold text-primary"
        >
          <Sparkles className="size-3.5" /> Méditer
        </button>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setStudy("page")}
          aria-label="Méditer la page"
          className="mt-1 flex h-8 shrink-0 items-center rounded-full bg-muted/60 px-2.5 text-xs font-semibold text-foreground"
        >
          Page
        </button>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Déplier" : "Replier"}
          className="mt-1 grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted"
        >
          {collapsed ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
        </button>
        {onClose && (
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={onClose}
            aria-label="Fermer le volet"
            className="mt-1 grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted"
          >
            <X className="size-4" />
          </button>
        )}
      </div>
      {!collapsed && (
        <div ref={listRef} className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain" style={{ paddingBottom: `calc(${bottomOffset} + 0.75rem)` }}>
          <div className="mx-auto max-w-2xl">
            {verseKeys.map((k) => {
              const on = k === verseKey;
              return (
                <button
                  key={k}
                  type="button"
                  data-k={k}
                  onClick={() => onSelect(k)}
                  className={cn(
                    "block w-full border-b border-border/40 px-4 py-2.5 text-left transition-colors",
                    on ? "bg-primary/10" : "hover:bg-muted/40",
                  )}
                >
                  <span className="mb-0.5 block text-xs font-semibold text-primary">({k.split(":")[1]})</span>
                  <LazyBelow verseKey={k} source={source} size={size} />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
