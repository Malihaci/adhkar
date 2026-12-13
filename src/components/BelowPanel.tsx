import { useEffect, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { Check, ChevronDown, ChevronUp, Copy, Sparkles, X } from "lucide-react";
import { ChoiceSelect } from "@/components/ChoiceSelect";
import { BELOW_SOURCES, fetchBelowText, belowSourceInfo } from "@/lib/belowContent";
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
}: {
  verseKey: string;
  source: BelowSource;
  size: ReadingSize;
  enabled?: boolean;
}) {
  const info = belowSourceInfo(source);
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
  return (
    <p
      lang={info?.rtl ? "ar" : undefined}
      dir={info?.rtl ? "rtl" : "ltr"}
      className={cn(
        "select-text whitespace-pre-line text-foreground",
        info?.rtl ? cn("font-arabic", AR_TEXT_SIZE[size]) : TEXT_SIZE[size],
        source === "phonetic" && "italic",
      )}
    >
      {data}
    </p>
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
}) {
  const info = belowSourceInfo(source);
  const [height, setHeight] = useState(180);
  const [collapsed, setCollapsed] = useState(false);
  const drag = useRef<{ y: number; h: number } | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const qc = useQueryClient();
  const [copied, setCopied] = useState(false);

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
    onHeight(shown);
    return () => onHeight(0);
  }, [shown, onHeight]);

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
        <Link
          to="/etude/$surah/$ayah"
          params={{ surah: verseKey.split(":")[0], ayah: verseKey.split(":")[1] }}
          onPointerDown={(e) => e.stopPropagation()}
          aria-label="Tadabbur de cette āyah"
          className="mt-1 flex h-8 shrink-0 items-center gap-1 rounded-full bg-primary/10 px-2.5 text-xs font-semibold text-primary"
        >
          <Sparkles className="size-3.5" /> Tadabbur
        </Link>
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
