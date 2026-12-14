import { useMemo, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  MessagesSquare,
  Ban,
  MessageSquareQuote,
  Smile,
  ShieldAlert,
  EyeOff,
  Hourglass,
  // @@ICONIMPORT
  ArrowLeft,
  BedDouble,
  Brush,
  CupSoda,
  Shirt,
  Footprints,
  Handshake,
  Star,
  BookOpen,
  Droplets,
  HandHeart,
  Heart,
  HeartPulse,
  Home,
  Landmark,
  Luggage,
  MessageCircle,
  Moon,
  Plane,
  Repeat2,
  Search,
  Sparkles,
  Sunrise,
  UtensilsCrossed,
  Wind,
  Users,
  type LucideIcon,
} from "lucide-react";
import { HUB_COLORS, HubCardBody, HubGrid, hubCardClass } from "@/components/HubCard";
import type { Dhikr } from "@/data/adhkar";
import { DhikrViewer } from "@/components/DhikrViewer";
import { LIVRE_SOURCE_NOTE, LIVRE_TITLE } from "@/data/adhkar-livre";
import { LIVRE_CHAPTERS, LIVRE_THEMES } from "@/data/adhkar-livre-2";
import { livreAll } from "@/data/livre-book";
import { useSmartBack } from "@/lib/nav";
import { SearchElsewhere } from "@/components/SearchElsewhere";
import { VoiceSearchButton } from "@/components/VoiceSearchButton";
import {
  ADHKAR_GROUPS,
  GROUPED_THEMES,
  RUQYA_TYPES,
  findDhikr,
  groupById,
  naturalList,
  normalizeText,
  searchAdhkar,
} from "@/lib/adhkarIndex";

export const Route = createFileRoute("/adhkar-adab")({
  head: () => ({
    meta: [
      { title: "Adhkār et ādāb — invocations et rappels du quotidien" },
      {
        name: "description",
        content:
          "Les adhkār du livre « Al-Adhkâr wa-l-Âdâb », classés par thème : arabe, phonétique, français et source.",
      },
    ],
  }),
  validateSearch: (
    search: Record<string, unknown>,
  ): { c?: string; t?: string; i?: number; g?: string; d?: string; q?: string } => ({
    q: typeof search["q"] === "string" ? (search["q"] as string) : undefined,
    g: typeof search["g"] === "string" ? (search["g"] as string) : undefined,
    d: typeof search["d"] === "string" ? (search["d"] as string) : undefined,
    c: typeof search["c"] === "string" ? (search["c"] as string) : undefined,
    t: typeof search["t"] === "string" ? (search["t"] as string) : undefined,
    i: search["i"] !== undefined ? Number(search["i"]) : undefined,
  }),
  component: AdhkarAdabPage,
});

/** Chapitre du livre = numéro dans l'id (« livre-06b » → « 06 »). */
const chapterOf = (d: Dhikr) => d.id.slice(6, 8);

const THEME_ICONS: Record<string, LucideIcon> = {
  merites: Sparkles,
  purification: Droplets,
  priere: Landmark,
  maladie: HeartPulse,
  janaza: Heart,
  epreuve: HandHeart,
  voyage: Plane,
  hajj: Luggage,
  maison: Home,
  repas: UtensilsCrossed,
  mariage: Users,
  sommeil: BedDouble,
  reves: Moon,
  matinsoir: Sunrise,
  haqqallah: Star,
  ibadat: Footprints,
  haqqkhalq: Handshake,
  nadafa: Brush,
  libas: Shirt,
  tamam: CupSoda,
  societe: MessagesSquare,
  interdits: Ban,
  kalam: MessageSquareQuote,
  akhlaq: Smile,
  sifat: ShieldAlert,
  mara: EyeOff,
  liqa: Hourglass,
  // @@ICON
  dhikr: Repeat2,
  generaux: BookOpen,
  relations: MessageCircle,
  nature: Wind,
  assemblee: Users,
};

function AdhkarAdabPage() {
  const { c, t, i, g, d, q: initialQuery } = Route.useSearch();
  const goBack = useSmartBack("/");
  const [query, setQuery] = useState(initialQuery ?? "");
  const [showNote, setShowNote] = useState(false);

  const theme = t && t !== "all" ? t : null;

  const chapters = useMemo(() => {
    const by = new Map<string, Dhikr[]>();
    for (const d of livreAll) {
      if (theme && d.theme !== theme) continue;
      const k = chapterOf(d);
      by.set(k, [...(by.get(k) ?? []), d]);
    }
    return [...by.entries()];
  }, [theme]);

  const startAt = i !== undefined && Number.isFinite(i) ? i : 0;

  // Ruqya : choix entre les 3 types (complète, Coran, duʿāʾ).
  if (g === "ruqya" && i === undefined) {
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
          <div className="min-w-0">
            <h1 className="font-display text-xl font-semibold">Ruqya</h1>
            <p
              lang="ar"
              dir="rtl"
              className="font-arabic text-sm leading-[2] text-muted-foreground"
            >
              الرقية الشرعية
            </p>
          </div>
        </header>
        <ul className="space-y-3">
          {RUQYA_TYPES.map((rt) => (
            <li key={rt.id}>
              <Link
                to="/adhkar-adab"
                search={{ g: rt.id }}
                className="surface-card block rounded-2xl px-4 py-4 transition hover:border-primary/40"
              >
                <span
                  lang="ar"
                  dir="rtl"
                  className="block font-arabic text-xl leading-[2] text-primary"
                >
                  {rt.ar}
                </span>
                <span className="mt-1 flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium text-foreground">{rt.label}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {rt.list.length} textes
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  // Regroupement (Maison, Prière) : un seul parcours, on enchaîne sans sortir.
  const group = groupById(g);
  if (group) {
    return (
      <DhikrViewer
        list={group.list}
        accent="gold"
        label={group.label}
        backTo="/adhkar-adab"
        initialIndex={startAt}
        persist={false}
      />
    );
  }

  // Dhikr ouvert depuis la recherche : on continue dans sa liste naturelle.
  const picked = findDhikr(d);
  if (picked) {
    const nat = naturalList(picked);
    return (
      <DhikrViewer
        list={nat.list}
        accent="gold"
        label={nat.label}
        backTo="/adhkar-adab"
        initialIndex={Math.max(
          0,
          nat.list.findIndex((x) => x.id === picked.id),
        )}
        persist={false}
      />
    );
  }

  // Chapitre : la liste est celle du THÈME entier, positionnée sur le chapitre —
  // on passe au chapitre suivant en balayant, sans revenir à la liste.
  const chapterFirst = c ? livreAll.find((x) => chapterOf(x) === c) : undefined;
  if (chapterFirst) {
    const nat = naturalList(chapterFirst);
    const base = Math.max(
      0,
      nat.list.findIndex((x) => x.id === chapterFirst.id),
    );
    return (
      <DhikrViewer
        list={nat.list}
        accent="gold"
        label={nat.label}
        backTo="/adhkar-adab"
        initialIndex={base + startAt}
        persist={false}
      />
    );
  }

  const q = normalizeText(query.trim());
  const found = q ? searchAdhkar(query) : [];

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
        <div className="min-w-0">
          <h1 className="font-display text-xl font-semibold">
            {LIVRE_TITLE}
            <button
              type="button"
              aria-label="Source et remarque"
              onClick={() => setShowNote((v) => !v)}
              className="ml-1 align-super text-xs text-muted-foreground"
            >
              *
            </button>
          </h1>
          <p lang="ar" dir="rtl" className="font-arabic text-sm text-muted-foreground">
            الأذكار والآداب
          </p>
        </div>
      </header>

      {showNote && (
        <p className="mb-3 text-xs leading-relaxed text-muted-foreground">{LIVRE_SOURCE_NOTE}</p>
      )}

      <div className="mb-3 flex items-center gap-2">
        <label className="relative block min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            dir={/[\u0600-\u06FF]/.test(query) ? "rtl" : "ltr"}
            placeholder="Rechercher en français ou en arabe (دعاء، سفر، malade…)"
            className="h-11 w-full rounded-xl border border-border bg-card pl-9 pr-3 text-sm outline-none focus:border-primary"
          />
        </label>
        <VoiceSearchButton onText={setQuery} />
      </div>

      {t === undefined && !q && (
        <HubGrid>
          {ADHKAR_GROUPS.map((gr, n) => (
            <Link key={gr.id} to="/adhkar-adab" search={{ g: gr.id }} className={hubCardClass}>
              <HubCardBody
                label={gr.label}
                arabic={gr.ar}
                color={HUB_COLORS[(n + 2) % HUB_COLORS.length]}
                icon={gr.id === "maison" ? <Home /> : <Landmark />}
                note={gr.list.length}
              />
            </Link>
          ))}
          {LIVRE_THEMES.filter(
            (th) => !GROUPED_THEMES.has(th.theme) && livreAll.some((d) => d.theme === th.theme),
          ).map((th, n) => {
            const Icon = THEME_ICONS[th.theme] ?? BookOpen;
            const count = new Set(livreAll.filter((d) => d.theme === th.theme).map(chapterOf)).size;
            return (
              <Link
                key={th.theme}
                to="/adhkar-adab"
                search={{ t: th.theme }}
                className={hubCardClass}
              >
                <HubCardBody
                  label={th.label}
                  arabic={th.ar}
                  color={HUB_COLORS[n % HUB_COLORS.length]}
                  icon={<Icon />}
                  note={count}
                />
              </Link>
            );
          })}
        </HubGrid>
      )}

      {q ? (
        <ul className="space-y-2">
          {found.map((x) => (
            <li key={x.id}>
              <Link
                to="/adhkar-adab"
                search={{ d: x.id }}
                className="surface-card block rounded-2xl px-4 py-3 transition hover:border-primary/40"
              >
                <span className="block text-sm font-medium text-foreground">{x.title}</span>
                <span
                  lang="ar"
                  dir="rtl"
                  className="mt-1 line-clamp-2 block font-arabic text-lg leading-[1.9] text-primary"
                >
                  {x.arabic}
                </span>
                <span className="line-clamp-2 text-xs text-muted-foreground">{x.translation}</span>
              </Link>
            </li>
          ))}
          {found.length === 0 && (
            <li className="rounded-2xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
              Aucun résultat.
            </li>
          )}
          <li>
            <SearchElsewhere query={query} current="adhkar" />
          </li>
        </ul>
      ) : (
        t !== undefined && (
          <ul className="space-y-2">
            {chapters.map(([k, list]) => (
              <li key={k}>
                <Link
                  to="/adhkar-adab"
                  search={{ c: k }}
                  className="surface-card flex items-center justify-between gap-3 rounded-2xl px-4 py-3 transition hover:border-primary/40"
                >
                  <span className="min-w-0">
                    <span className="block font-medium text-foreground">
                      {LIVRE_CHAPTERS[k]?.title ?? list[0].title}
                    </span>
                    {list.length > 1 && (
                      <span className="text-xs text-muted-foreground">{list.length} textes</span>
                    )}
                  </span>
                  <span
                    lang="ar"
                    dir="rtl"
                    className="shrink-0 font-arabic text-2xl leading-[1.9] text-primary"
                  >
                    {LIVRE_CHAPTERS[k]?.ar ?? list[0].titleAr}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )
      )}
    </div>
  );
}
