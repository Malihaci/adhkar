import { useState } from "react";
import { ArrowLeft, Search, Star } from "lucide-react";
import { DhikrViewer } from "@/components/DhikrViewer";
import { LangToggle, useAdhkarLang } from "@/components/LangToggle";
import { WeakBadge } from "@/components/WeakBadge";
import { quranRefLabel } from "@/data/surah-names";
import type { Dhikr } from "@/data/adhkar";
import { useSmartBack } from "@/lib/nav";
import { normalizeText } from "@/lib/normalize";
import { useFavorites } from "@/lib/storage";

interface Props {
  title: string;
  titleAr: string;
  list: Dhikr[];
  path: "/duas-prophete" | "/istighfar";
  /** Position ouverte en lecture (sinon : la liste). */
  index?: number;
  onOpen: (i: number) => void;
  /** Titres intercalés dans la liste, par thème. */
  sections?: Record<string, string>;
  /** Sources, affichées sous la liste. */
  note: string;
}

/** Recueil de duʿāʾ : liste avec recherche, puis lecture une par une. */
export function DuaCollection({ title, titleAr, list, path, index, onOpen, sections, note }: Props) {
  const [lang, setLang] = useAdhkarLang();
  const ar = lang === "ar";
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState<string | null>(null);
  const goBack = useSmartBack("/");
  const { isFavorite, toggle } = useFavorites();

  if (index !== undefined && Number.isFinite(index)) {
    return <DhikrViewer list={list} accent="gold" label={title} backTo={path} initialIndex={index} persist={false} />;
  }

  const q = normalizeText(query);
  const shown = list
    .map((d, i) => ({ d, i }))
    .filter(({ d }) => q || !theme || d.theme === theme)
    .filter(({ d }) => !q || normalizeText(`${d.title} ${d.arabic} ${d.translation} ${d.phonetic} ${d.reference}`).includes(q));

  return (
    <div className="mx-auto min-h-[100dvh] max-w-2xl bg-background px-4 pb-28 pt-4">
      <header className="mb-4 flex items-center gap-3">
        <button
          type="button"
          onClick={goBack}
          aria-label="Retour"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-border"
        >
          <ArrowLeft className="size-5" />
        </button>
        <div className="min-w-0 flex-1">
          {ar ? (
            <h1 lang="ar" dir="rtl" className="font-arabic text-2xl font-semibold leading-[2]">{titleAr}</h1>
          ) : (
            <h1 className="font-display text-xl font-semibold">{title}</h1>
          )}
        </div>
        <LangToggle lang={lang} onChange={setLang} />
      </header>

      <label className="relative mb-3 block">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher en français ou en arabe"
          className="h-11 w-full rounded-xl border border-border bg-card pl-9 pr-3 text-sm outline-none focus:border-primary"
        />
      </label>

      {sections && !q && (
        <div className="mb-3 flex flex-wrap gap-2">
          {[[null, "Tout"] as const, ...Object.entries(sections)].map(([key, label]) => (
            <button
              key={key ?? "tout"}
              type="button"
              onClick={() => setTheme(key)}
              aria-pressed={theme === key}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${theme === key ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      <ul className="space-y-2">
        {shown.map(({ d, i }, n) => (
          <li key={d.id}>
            {sections && d.theme && d.theme !== shown[n - 1]?.d.theme && (
              <h2 className="mb-2 mt-4 font-display text-base font-semibold">{sections[d.theme]}</h2>
            )}
            <div className="relative">
              <button
                type="button"
                onClick={() => onOpen(i)}
                className="surface-card block w-full rounded-2xl py-3 pe-12 ps-4 text-left transition hover:border-primary/40"
              >
                <span className="block font-medium text-foreground">{d.title}</span>
                <WeakBadge dhikr={d} />
                <span lang="ar" dir="rtl" className="mt-1 block truncate pb-1 text-right font-arabic text-lg leading-[2] text-primary">
                  {d.arabic}
                </span>
                <span className="block text-[11px] font-semibold text-muted-foreground">
                  {quranRefLabel(d.reference) ?? d.reference}
                </span>
              </button>
              <button
                type="button"
                onClick={() => toggle("dhikr", d.id)}
                aria-label={isFavorite("dhikr", d.id) ? "Retirer des favoris" : "Ajouter aux favoris"}
                aria-pressed={isFavorite("dhikr", d.id)}
                className="absolute end-1 top-1 grid size-10 place-items-center rounded-full"
              >
                <Star className={isFavorite("dhikr", d.id) ? "size-5 fill-gold text-gold" : "size-5 text-muted-foreground/60"} />
              </button>
            </div>
          </li>
        ))}
        {shown.length === 0 && (
          <li className="rounded-2xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
            Aucune invocation ne correspond.
          </li>
        )}
      </ul>
      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{note}</p>
    </div>
  );
}
