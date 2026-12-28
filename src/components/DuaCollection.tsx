import { useState, type ReactNode } from "react";
import {
  ArrowLeft,
  BookOpen,
  CloudRain,
  Compass,
  HandHeart,
  Landmark,
  LayoutGrid,
  Moon,
  Repeat2,
  ScrollText,
  Search,
  ShieldPlus,
  Sparkles,
  Star,
  Sun,
  Users,
} from "lucide-react";
import { DhikrViewer } from "@/components/DhikrViewer";
import { HUB_COLORS, HubCardBody, HubGrid, hubCardClass } from "@/components/HubCard";
import { LangToggle, useAdhkarLang } from "@/components/LangToggle";
import { WeakBadge } from "@/components/WeakBadge";
import { quranRefLabel } from "@/data/surah-names";
import type { Dhikr } from "@/data/adhkar";
import { useSmartBack } from "@/lib/nav";
import { normalizeText } from "@/lib/normalize";
import { useFavorites } from "@/lib/storage";

/** Icône et nom arabe de chaque carte de thème. */
const THEME_CARDS: Record<string, { ar: string; icon: ReactNode }> = {
  pardon: { ar: "التوبة والاستغفار", icon: <Repeat2 /> },
  refuge: { ar: "الاستعاذة", icon: <ShieldPlus /> },
  guidee: { ar: "الهداية والقلب", icon: <Compass /> },
  bien: { ar: "الدنيا والآخرة", icon: <Sun /> },
  priere: { ar: "في الصلاة", icon: <Landmark /> },
  matinsoir: { ar: "الصباح والمساء والنوم", icon: <Moon /> },
  epreuve: { ar: "الكرب والمرض", icon: <CloudRain /> },
  louange: { ar: "الحمد والصلاة على النبي ﷺ", icon: <HandHeart /> },
  occasions: { ar: "أحوال الحياة", icon: <Users /> },
  coran: { ar: "من القرآن", icon: <BookOpen /> },
  apres: { ar: "بعد التلاوة", icon: <Sparkles /> },
  mushaf: { ar: "دعاء ختم القرآن", icon: <BookOpen /> },
  nawawi: { ar: "دعوات النووي", icon: <ScrollText /> },
  hadith: { ar: "من السنة", icon: <ScrollText /> },
};

interface Props {
  title: string;
  titleAr: string;
  list: Dhikr[];
  path: "/duas-prophete" | "/istighfar" | "/khatma";
  /** Carte choisie : un thème (lecture directe) ou « all » (la liste). Absente : les cartes. */
  theme?: string;
  /** Position ouverte en lecture, dans le thème choisi ou dans tout le recueil. */
  index?: number;
  /** Invocation ouverte par un lien partagé. */
  dhikrId?: string;
  onNavigate: (search: { t?: string; i?: number }) => void;
  /** Thèmes : une carte chacun, et un titre dans la liste. */
  sections: Record<string, string>;
  /** Sources, affichées en bas de page. */
  note: string;
  /** Contenu libre sous les cartes. */
  extra?: ReactNode;
}

/** Recueil de duʿāʾ : cartes par thème (lecture directe), ou « Tout » (liste avec recherche). */
export function DuaCollection({ title, titleAr, list, path, theme, index, dhikrId, onNavigate, sections, note, extra }: Props) {
  const [lang, setLang] = useAdhkarLang();
  const ar = lang === "ar";
  const [query, setQuery] = useState("");
  const goBack = useSmartBack("/");
  const { isFavorite, toggle } = useFavorites();

  const picked = theme && theme !== "all" && sections[theme] ? theme : null;
  const shared = dhikrId ? list.findIndex((d) => d.id === dhikrId) : -1;
  const reading = shared >= 0 || (index !== undefined && Number.isFinite(index));
  if (picked || reading) {
    const inTheme = picked ? list.filter((d) => d.theme === picked) : list;
    return (
      <DhikrViewer
        key={picked ?? "all"}
        list={inTheme}
        accent="gold"
        label={picked ? sections[picked]! : title}
        backTo={path}
        initialIndex={shared >= 0 ? shared : reading ? index : 0}
        persist={false}
      />
    );
  }

  const q = normalizeText(query);
  const showList = !!q || theme === "all";
  const shown = list
    .map((d, i) => ({ d, i }))
    .filter(({ d }) => !q || normalizeText(`${d.title} ${d.arabic} ${d.translation} ${d.phonetic} ${d.reference}`).includes(q));
  const cards = [
    { key: "all", label: "Tout", ar: "الكل", icon: <LayoutGrid />, count: list.length },
    ...Object.entries(sections).map(([key, label]) => ({
      key,
      label,
      ar: THEME_CARDS[key]?.ar ?? label,
      icon: THEME_CARDS[key]?.icon ?? <Sparkles />,
      count: list.filter((d) => d.theme === key).length,
    })),
  ];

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

      {!showList && (
        <HubGrid>
          {cards.map((c, n) => (
            <button
              key={c.key}
              type="button"
              onClick={() => onNavigate({ t: c.key })}
              className={`${hubCardClass} h-full min-h-[6.25rem] justify-center`}
            >
              <HubCardBody label={c.label} arabic={c.ar} color={HUB_COLORS[n % HUB_COLORS.length]!} icon={c.icon} note={c.count} lang={lang} />
            </button>
          ))}
        </HubGrid>
      )}

      {showList && (
      <ul className="space-y-2">
        {shown.map(({ d, i }, n) => (
          <li key={d.id}>
            {d.theme && d.theme !== shown[n - 1]?.d.theme && (
              <h2 className="mb-2 mt-4 font-display text-base font-semibold">{sections[d.theme]}</h2>
            )}
            <div className="relative">
              <button
                type="button"
                onClick={() => onNavigate({ t: "all", i })}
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
      )}
      {!showList && extra}
      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{note}</p>
    </div>
  );
}
