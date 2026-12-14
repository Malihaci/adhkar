import { useEffect, useRef, useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ChevronDown, X } from "lucide-react";
import { ChoiceSelect } from "@/components/ChoiceSelect";
import { KaabaIcon, MadinaMosqueIcon } from "@/components/PlaceIcons";
import { RUB_BOUNDS } from "@/data/rub-bounds";
import { clampPage } from "@/lib/mushaf";
import { cn } from "@/lib/utils";

export type NavTab = "page" | "surah" | "juz" | "hizb";

/** Choix d'un verset : sourate + numéro d'āyah (listes déroulantes). */
export function VersePick({
  label,
  value,
  chapters,
  onChange,
  last,
}: {
  label: string;
  value: string;
  chapters: { id: number; nameSimple: string; versesCount: number }[];
  onChange: (key: string) => void;
  last?: boolean;
}) {
  const [sRaw, aRaw] = value.split(":");
  const surah = Number(sRaw) || 1;
  const ayah = Number(aRaw) || 1;
  const ch = chapters.find((c) => c.id === surah);
  const n = ch?.versesCount ?? 1;
  const cls = "h-11 min-w-0 rounded-xl border border-border bg-card px-3 text-sm font-medium";
  return (
    <div className="rounded-2xl border border-border bg-background p-3">
      <p className="mb-1.5 text-xs font-semibold text-muted-foreground">{label}</p>
      <div className="flex gap-2">
        <select
          aria-label={label + " — sourate"}
          value={surah}
          onChange={(e) => {
            const id = Number(e.target.value);
            const c = chapters.find((x) => x.id === id);
            onChange(`${id}:${last ? (c?.versesCount ?? 1) : 1}`);
          }}
          className={cn(cls, "flex-1")}
        >
          {chapters.map((c) => (
            <option key={c.id} value={c.id}>
              {c.id} - {c.nameSimple}
            </option>
          ))}
        </select>
        <select
          aria-label={label + " — āyah"}
          value={Math.min(ayah, n)}
          onChange={(e) => onChange(`${surah}:${e.target.value}`)}
          className={cn(cls, "w-24")}
        >
          {Array.from({ length: n }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              {i + 1}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

type RubBoundRow = (typeof RUB_BOUNDS)[number];

/** Premiers mots d'une āyah (3 mots), alignés à droite, jamais coupés. */
function ArLine({ text, className }: { text: string; className?: string }) {
  return (
    <span
      lang="ar"
      dir="rtl"
      className={cn("min-w-0 flex-1 py-0.5 text-right font-arabic leading-[1.9]", className)}
    >
      {text.split(" ").slice(0, 3).join(" ")} …
    </span>
  );
}

/** Une extrémité (début ou fin) : étiquette, āyah et page, puis les premiers mots. */
function Edge({
  kind,
  ayah,
  page,
  text,
  onClick,
}: {
  kind: "start" | "end";
  ayah: string;
  page: number;
  text: string;
  onClick: () => void;
}) {
  const start = kind === "start";
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 rounded-lg border-l-4 bg-muted/40 py-1 pl-3 pr-2 text-left transition hover:bg-muted active:scale-[0.99]",
        start ? "border-primary" : "border-gold",
      )}
    >
      <span className="w-[6.2rem] shrink-0 leading-tight">
        <span
          className={cn(
            "block text-[10px] font-bold uppercase tracking-wider",
            start ? "text-primary" : "text-gold",
          )}
        >
          {start ? "Début" : "Fin"}
        </span>
        <span className="mt-0.5 block text-sm font-bold tabular-nums text-foreground">{ayah}</span>
        <span className="block text-xs tabular-nums text-muted-foreground">page {page}</span>
      </span>
      <ArLine text={text} className="text-xl font-bold" />
    </button>
  );
}

/** Ligne dépliable : titre + références ; Début et Fin visibles quand c'est replié
 * (dépliés, ce sont les quarts / hizb en dessous qui les donnent). */
function BoundRow({
  title,
  sub,
  start,
  end,
  current,
  isOpen,
  onToggle,
  go,
  children,
}: {
  title: string;
  sub: string;
  start: RubBoundRow;
  end: RubBoundRow;
  current?: boolean;
  isOpen: boolean;
  onToggle: () => void;
  go: (page: number, mark?: string) => void;
  children?: ReactNode;
}) {
  // Le juz / hizb en cours est amené au centre dès l'ouverture de la liste.
  const rowRef = useRef<HTMLLIElement>(null);
  useEffect(() => {
    if (current) rowRef.current?.scrollIntoView({ block: "center" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <li
      ref={current ? rowRef : undefined}
      className="rounded-2xl border border-border bg-background"
    >
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-label={isOpen ? `Replier ${title}` : `Déplier ${title}`}
        className="flex w-full items-center gap-2 px-3 py-2.5 text-left"
      >
        <ChevronDown
          className={cn(
            "size-5 shrink-0 text-muted-foreground transition",
            !isOpen && "-rotate-90",
          )}
        />
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2 text-base font-bold">
            {title}
            {current && (
              <span className="rounded-full bg-primary/10 px-2 py-px text-[10px] font-semibold text-primary">
                ici
              </span>
            )}
          </span>
          <span className="block text-xs tabular-nums text-muted-foreground">{sub}</span>
        </span>
      </button>
      {!isOpen && (
        <div className="space-y-1.5 px-3 pb-3">
          <Edge
            kind="start"
            ayah={start[0]}
            page={start[1]}
            text={start[2]}
            onClick={() => go(start[1], start[0])}
          />
          <Edge
            kind="end"
            ayah={end[3]}
            page={end[4]}
            text={end[5]}
            onClick={() => go(end[4], end[3])}
          />
        </div>
      )}
      {isOpen && children && <div className="px-3 pb-3">{children}</div>}
    </li>
  );
}

/** Un hizb : ses quatre quarts, chacun avec début et fin. */
function HizbNode({
  h,
  withJuz,
  current,
  rub,
  open,
  toggle,
  go,
}: {
  h: number;
  withJuz?: boolean;
  current?: number;
  rub?: number;
  open: Set<string>;
  toggle: (k: string) => void;
  go: (page: number, mark?: string) => void;
}) {
  const first = RUB_BOUNDS[(h - 1) * 4];
  const last = RUB_BOUNDS[h * 4 - 1];
  return (
    <BoundRow
      title={`Hizb ${h}`}
      sub={`${withJuz ? `Juz ${Math.ceil(h / 2)} · ` : ""}${first[0]} p. ${first[1]} → ${last[3]} p. ${last[4]}`}
      start={first}
      end={last}
      current={h === current}
      isOpen={open.has(`h${h}`)}
      onToggle={() => toggle(`h${h}`)}
      go={go}
    >
      <ul className="space-y-1.5">
        {[1, 2, 3, 4].map((k) => {
          const r = (h - 1) * 4 + k;
          const b = RUB_BOUNDS[r - 1];
          return (
            <li
              key={k}
              className={cn(
                "rounded-xl border px-2 py-1.5",
                r === rub ? "border-primary/50 bg-primary/5" : "border-border",
              )}
            >
              <p className="mb-1 flex items-baseline gap-2 px-1 text-xs">
                <span className="text-sm font-bold">{k}/4</span>
                {r === rub && (
                  <span className="rounded-full bg-primary/10 px-2 py-px text-[10px] font-semibold text-primary">
                    ici
                  </span>
                )}
                <span className="tabular-nums text-muted-foreground">
                  {b[0]} p. {b[1]} → {b[3]} p. {b[4]}
                </span>
              </p>
              <div className="space-y-1">
                <Edge
                  kind="start"
                  ayah={b[0]}
                  page={b[1]}
                  text={b[2]}
                  onClick={() => go(b[1], b[0])}
                />
                <Edge
                  kind="end"
                  ayah={b[3]}
                  page={b[4]}
                  text={b[5]}
                  onClick={() => go(b[4], b[3])}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </BoundRow>
  );
}

/** Recherche rapide par numéro (hizb 1–60 ou juz 1–30). */
function NumSearch({
  max,
  label,
  value,
  onChange,
}: {
  max: number;
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <input
      inputMode="numeric"
      value={value}
      onChange={(e) => onChange(e.target.value.replace(/D/g, "").slice(0, 2))}
      placeholder={`${label} n° (1–${max})`}
      aria-label={`Chercher un ${label.toLowerCase()} par son numéro`}
      className="mb-3 h-11 w-full rounded-full border border-border bg-background px-4 text-sm"
    />
  );
}

export function GoToPanel({
  initialTab,
  juz,
  hizb,
  rub,
  surahId,
  page,
  chapters,
  reciterId,
  onClose,
  onGo,
}: {
  initialTab: NavTab;
  juz?: number;
  hizb?: number;
  rub?: number;
  surahId?: number;
  page: number;
  chapters: {
    id: number;
    nameArabic: string;
    nameFrench: string;
    pages: [number, number];
    versesCount: number;
    revelationPlace?: "makkah" | "madinah";
  }[];
  reciterId: string;
  onClose: () => void;
  /** Remplace la navigation par défaut (Mushaf) — ex. mode āyah par āyah. */
  onGo?: (page: number, mark?: string) => void;
}) {
  const navigate = useNavigate();
  const [tab, setTab] = useState<NavTab>(initialTab);
  const [value, setValue] = useState(String(page));
  const [num, setNum] = useState("");
  const changeTab = (t: NavTab) => {
    setTab(t);
    setNum("");
  };
  // Nœuds dépliés (juz « j3 », hizb « h5 ») : on ouvre d'emblée ceux de la page en cours.
  const [open, setOpen] = useState<Set<string>>(
    () => new Set([juz ? `j${juz}` : "", hizb ? `h${hizb}` : ""].filter(Boolean)),
  );
  const toggle = (k: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (!next.delete(k)) next.add(k);
      return next;
    });

  const go = (p: number, mark?: string) => {
    if (onGo) {
      onGo(clampPage(p), mark);
      onClose();
      return;
    }
    navigate({
      to: "/quran/page/$page",
      params: { page: String(clampPage(p)) },
      search: { r: reciterId, mark },
    });
    onClose();
  };

  const tabs: { key: NavTab; label: string }[] = [
    { key: "page", label: "Page" },
    { key: "surah", label: "Sourate" },
    { key: "juz", label: "Juz" },
    { key: "hizb", label: "Hizb" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end" onClick={onClose}>
      <div
        className="max-h-[80dvh] w-full overflow-y-auto rounded-t-3xl border-t border-border bg-card p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">Aller à…</h2>
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="grid size-9 place-items-center rounded-full border border-border"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="mb-3 grid grid-cols-4 gap-1 rounded-full bg-muted p-1">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => changeTab(t.key)}
              className={cn(
                "rounded-full py-1.5 text-sm font-semibold transition",
                tab === t.key ? "bg-background shadow-sm" : "text-muted-foreground",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "page" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              go(Number(value));
            }}
            className="space-y-4 pb-2"
          >
            <div className="flex gap-2">
              <input
                inputMode="numeric"
                autoFocus
                value={value}
                onChange={(e) => setValue(e.target.value.replace(/\D/g, "").slice(0, 3))}
                placeholder="Numéro de page (1–604)"
                className="h-11 min-w-0 flex-1 rounded-full border border-border bg-background px-4 text-center text-lg font-bold tabular-nums"
              />
              <button className="rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground">
                Ouvrir
              </button>
            </div>
            <input
              type="range"
              min={1}
              max={604}
              value={clampPage(Number(value) || 1)}
              onChange={(e) => setValue(e.target.value)}
              aria-label="Choisir la page"
              className="w-full accent-[var(--gold)]"
            />
            <div className="flex justify-between text-xs tabular-nums text-muted-foreground">
              <span>1</span>
              <span>604</span>
            </div>
          </form>
        )}

        {tab === "surah" && (
          <SurahList chapters={chapters} currentId={surahId} onPick={(c) => go(c.pages[0])} />
        )}

        {tab === "hizb" && (
          <>
            <NumSearch max={60} label="Hizb" value={num} onChange={setNum} />
            <ul className="space-y-2 pb-4">
              {Array.from({ length: 60 }, (_, i) => i + 1)
                .filter((h) => !num || h === Number(num))
                .map((h) => (
                  <HizbNode
                    key={h}
                    h={h}
                    withJuz
                    current={hizb}
                    rub={rub}
                    open={num ? new Set([...open, `h${h}`]) : open}
                    toggle={toggle}
                    go={go}
                  />
                ))}
            </ul>
          </>
        )}

        {tab === "juz" && (
          <>
            <NumSearch max={30} label="Juz" value={num} onChange={setNum} />
            <ul className="space-y-2 pb-4">
              {Array.from({ length: 30 }, (_, i) => i + 1)
                .filter((j) => !num || j === Number(num))
                .map((j) => {
                  const searched = !!num;
                  const first = RUB_BOUNDS[(j - 1) * 8];
                  const last = RUB_BOUNDS[j * 8 - 1];
                  return (
                    <BoundRow
                      key={j}
                      title={`Juz ${j}`}
                      sub={`${first[0]} p. ${first[1]} → ${last[3]} p. ${last[4]}`}
                      start={first}
                      end={last}
                      current={j === juz}
                      isOpen={searched || open.has(`j${j}`)}
                      onToggle={() => toggle(`j${j}`)}
                      go={go}
                    >
                      <ul className="space-y-2">
                        {[1, 2].map((k) => (
                          <HizbNode
                            key={k}
                            h={(j - 1) * 2 + k}
                            current={hizb}
                            rub={rub}
                            open={searched ? new Set([...open, `h${(j - 1) * 2 + k}`]) : open}
                            toggle={toggle}
                            go={go}
                          />
                        ))}
                      </ul>
                    </BoundRow>
                  );
                })}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

type SurahListChapter = {
  id: number;
  nameArabic: string;
  nameFrench: string;
  pages: [number, number];
  versesCount: number;
  revelationPlace?: "makkah" | "madinah";
};

/** Liste des sourates avec recherche — la même dans le Coran (Aller à…) et dans Tadabbur. */
export function SurahList<C extends SurahListChapter>({
  chapters,
  currentId,
  onPick,
}: {
  chapters: C[];
  currentId?: number;
  onPick: (c: C) => void;
}) {
  const [q, setQ] = useState("");
  // La sourate en cours est amenée au centre dès l'ouverture (sans cela, la
  // liste reste en haut et il faut la chercher).
  const currentRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    currentRef.current?.scrollIntoView({ block: "center" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const list = chapters.filter((c) =>
    q
      ? c.nameFrench.toLowerCase().includes(q.toLowerCase()) ||
        c.nameArabic.includes(q) ||
        String(c.id) === q
      : true,
  );
  return (
    <>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Chercher une sourate"
        className="mb-2 h-11 w-full rounded-full border border-border bg-background px-4 text-sm"
      />
      <ul className="space-y-1 pb-4">
        {list.map((c) => (
          <li key={c.id}>
            <button
              ref={c.id === currentId ? currentRef : undefined}
              onClick={() => onPick(c)}
              className={cn(
                "flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition hover:bg-muted",
                c.id === currentId && "bg-gold/10",
              )}
            >
              <span className="flex min-w-0 flex-col">
                <span className="truncate">
                  <span className="text-muted-foreground">{c.id}. </span>
                  {c.nameFrench}
                </span>
                {c.revelationPlace && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                    {c.revelationPlace === "makkah" ? (
                      <KaabaIcon className="size-3.5 text-foreground" />
                    ) : (
                      <MadinaMosqueIcon className="size-3.5 text-[#3f7a54] dark:text-[#6fe0b0]" />
                    )}
                    {c.revelationPlace === "makkah" ? "Mecquoise" : "Médinoise"} · {c.versesCount}{" "}
                    āyāt
                  </span>
                )}
              </span>
              <span lang="ar" className="font-arabic text-gold">
                {c.nameArabic}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

/** Panneau « Sourate » (bas d'écran) : même liste que « Aller à… › Sourate » du Coran. */
export function SurahPickerSheet<C extends SurahListChapter>({
  chapters,
  currentId,
  onPick,
  onClose,
}: {
  chapters: C[];
  currentId?: number;
  onPick: (c: C) => void;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end" onClick={onClose}>
      <div
        className="max-h-[80dvh] w-full overflow-y-auto rounded-t-3xl border-t border-border bg-card p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">Sourate</h2>
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="grid size-9 place-items-center rounded-full border border-border"
          >
            <X className="size-4" />
          </button>
        </div>
        <SurahList chapters={chapters} currentId={currentId} onPick={onPick} />
      </div>
    </div>
  );
}
