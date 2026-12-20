import { useMemo, useState } from "react";
import { quranRefLabel } from "@/data/surah-names";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, Search, Star } from "lucide-react";
import { CORAN_THEME_ICONS } from "@/data/dua-icons";
import { useSmartBack } from "@/lib/nav";
import { useFavorites } from "@/lib/storage";
import { FavStar } from "@/components/FavStar";
import { LangToggle, useAdhkarLang } from "@/components/LangToggle";
import { HUB_COLORS, HubCardBody, HubGrid, hubCardClass } from "@/components/HubCard";
import { DhikrViewer } from "@/components/DhikrViewer";
import { DUA_THEMES, duasCoran } from "@/data/duas-coran";

export const Route = createFileRoute("/duas-coran")({
  head: () => ({
    meta: [
      { title: "Duʿāʾ du Coran — invocations des croyants et des prophètes" },
      {
        name: "description",
        content:
          "Les invocations rapportées dans le Coran, en arabe, phonétique et français, avec leur contexte.",
      },
    ],
  }),
  validateSearch: (search: Record<string, unknown>): { t?: string; i?: number } => ({
    t: typeof search["t"] === "string" ? (search["t"] as string) : undefined,
    i: search["i"] !== undefined ? Number(search["i"]) : undefined,
  }),
  component: DuasCoranPage,
});

const THEME_ICONS = CORAN_THEME_ICONS;

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

function DuasCoranPage() {
  const [lang, setLang] = useAdhkarLang();
  const ar = lang === "ar";
  const { t, i } = Route.useSearch();
  const [query, setQuery] = useState("");
  const goBack = useSmartBack("/");
  const { isFavorite, toggle: toggleFav } = useFavorites();

  const theme = t && t !== "all" ? t : null;
  const list = useMemo(
    () => (theme ? duasCoran.filter((d) => d.theme === theme) : duasCoran),
    [theme],
  );

  if (i !== undefined && Number.isFinite(i)) {
    return (
      <DhikrViewer
        list={list}
        accent="gold"
        label="Duʿāʾ du Coran"
        backTo="/duas-coran"
        initialIndex={i}
        persist={false}
      />
    );
  }

  const q = normalize(query.trim());
  const shown = list
    .map((d, index) => ({ d, index }))
    .filter(
      ({ d }) =>
        !q ||
        normalize(`${d.title} ${d.translation} ${d.phonetic} ${d.reference} ${d.context ?? ""}`).includes(q),
    );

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
            <h1 lang="ar" dir="rtl" className="font-arabic text-2xl font-semibold leading-[2]">أدعية القرآن</h1>
          ) : (
            <h1 className="font-display text-xl font-semibold">Duʿāʾ du Coran</h1>
          )}
        </div>
        <LangToggle lang={lang} onChange={setLang} />
      </header>

      <label className="relative mb-3 block">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher (Rabbanā, pardon, parents…)"
          className="h-11 w-full rounded-xl border border-border bg-card pl-9 pr-3 text-sm outline-none focus:border-primary"
        />
      </label>

      {t === undefined && !q && (
        <HubGrid>
          <div className="relative">
            <Link to="/duas-coran" search={{ t: "all", i: 0 }} className={hubCardClass + " h-full min-h-[6.5rem] justify-center"}>
              <HubCardBody label="Toutes" arabic="الكل" color={HUB_COLORS[0]} icon={<BookOpen />} note={duasCoran.length} lang={lang} />
            </Link>
            <FavStar id="coran:all" label="Toutes" />
          </div>
          {DUA_THEMES.map((th, n) => {
            const Icon = THEME_ICONS[th.key] ?? BookOpen;
            return (
              <div key={th.key} className="relative">
                <Link to="/duas-coran" search={{ t: th.key, i: 0 }} className={hubCardClass + " h-full min-h-[6.5rem] justify-center"}>
                  <HubCardBody
                    label={th.label}
                    arabic={th.ar}
                    color={HUB_COLORS[(n + 1) % HUB_COLORS.length]}
                    icon={<Icon />}
                    note={duasCoran.filter((d) => d.theme === th.key).length}
                    lang={lang}
                  />
                </Link>
                <FavStar id={`coran:${th.key}`} label={th.label} />
              </div>
            );
          })}
        </HubGrid>
      )}

      {(t !== undefined || q) && (
      <ul className="space-y-2">
        {shown.map(({ d, index }) => (
          <li key={d.id} className="relative">
            <Link
              to="/duas-coran"
              search={{ t: theme ?? "all", i: index }}
              className="surface-card block rounded-2xl py-3 pe-12 ps-4 transition hover:border-primary/40"
            >
              <p className="font-medium text-foreground">{d.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {d.context}
              </p>
              <p className="mt-1 text-[11px] font-semibold text-primary">
                {quranRefLabel(d.reference) ?? d.reference}
              </p>
            </Link>
            <button
              type="button"
              onClick={() => toggleFav("dhikr", d.id)}
              aria-label={isFavorite("dhikr", d.id) ? "Retirer des favoris" : "Ajouter aux favoris"}
              aria-pressed={isFavorite("dhikr", d.id)}
              className="absolute end-1 top-1 grid size-10 place-items-center rounded-full"
            >
              <Star className={isFavorite("dhikr", d.id) ? "size-5 fill-gold text-gold" : "size-5 text-muted-foreground/60"} />
            </button>
          </li>
        ))}
        {shown.length === 0 && (
          <li className="rounded-2xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
            Aucune invocation ne correspond.
          </li>
        )}
      </ul>
      )}
    </div>
  );
}
