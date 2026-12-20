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
  ArrowDownToLine, ArrowDownUp, BookOpenCheck, CheckCheck, ChevronsDown, ChevronsUp, CircleHelp, CloudMoon, CloudRain, Compass, DoorOpen,
  Droplet, Ghost, Hand, HeartCrack, LogIn, LogOut, Megaphone, RotateCcw, ShieldCheck, Sun, Sunset, Swords, Store, MoonStar, Toilet, Wallet,
  ArrowLeft, BedDouble, Brush, CupSoda, Shirt, Footprints, Handshake, Star, BookOpen, Droplets, HandHeart, Heart, HeartPulse, Home, Landmark, Luggage, MessageCircle,
  Moon, Plane, Repeat2, Search, Sparkles, Sunrise, UtensilsCrossed, Wind, Users, type LucideIcon,
} from "lucide-react";
import { LangToggle, useAdhkarLang } from "@/components/LangToggle";
import { HUB_COLORS, HubCardBody, HubGrid, hubCardClass } from "@/components/HubCard";
import { cn } from "@/lib/utils";
import type { Dhikr } from "@/data/adhkar";
import { DhikrViewer } from "@/components/DhikrViewer";
import { LIVRE_SOURCE_NOTE, LIVRE_TITLE } from "@/data/adhkar-livre";
import { LIVRE_CHAPTERS } from "@/data/adhkar-livre-2";
import { livreAll } from "@/data/livre-book";
import { ENTRY_SECTION, LISTE, LISTE_CHAPTERS_USED, SECTIONS, SECTION_GROUPS, THEME_SECTION, chapterKey, type ListeIcon } from "@/data/adhkar-liste";
import { useLocalState } from "@/lib/storage";
import { useSmartBack } from "@/lib/nav";
import { SearchElsewhere } from "@/components/SearchElsewhere";
import { VoiceSearchButton } from "@/components/VoiceSearchButton";
import { RUQYA_TYPES, findDhikr, groupById, naturalList, normalizeText, searchAdhkar } from "@/lib/adhkarIndex";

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
  validateSearch: (search: Record<string, unknown>): { c?: string; t?: string; i?: number; g?: string; d?: string; q?: string; e?: string; s?: string } => ({
    q: typeof search["q"] === "string" ? (search["q"] as string) : undefined,
    e: typeof search["e"] === "string" ? (search["e"] as string) : undefined,
    s: typeof search["s"] === "string" ? (search["s"] as string) : undefined,
    g: typeof search["g"] === "string" ? (search["g"] as string) : undefined,
    d: typeof search["d"] === "string" ? (search["d"] as string) : undefined,
    c: typeof search["c"] === "string" ? (search["c"] as string) : undefined,
    t: typeof search["t"] === "string" ? (search["t"] as string) : undefined,
    i: search["i"] !== undefined ? Number(search["i"]) : undefined,
  }),
  component: AdhkarAdabPage,
});

/** Chapitre du livre = numéro dans l'id (« livre-06b » → « 06 »). */
const chapterOf = (d: Dhikr) => chapterKey(d.id);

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


/** Icône de chaque tuile de la liste « Tous les adhkār ». */
const LISTE_ICONS: Record<ListeIcon, LucideIcon> = {
  reveil: Sunrise, habit: Shirt, "habit-neuf": Sparkles, voeu: HandHeart, toilettes: Toilet, "sortie-toilettes": LogOut,
  ablution: Droplets, "ablution-fin": Droplet, "maison-sortie": DoorOpen, "maison-entree": Home, marche: Footprints,
  "mosquee-entree": LogIn, "mosquee-sortie": LogOut, adhan: Megaphone, ouverture: BookOpen, rukou: ChevronsDown,
  relever: ChevronsUp, sujud: ArrowDownToLine, assis: ArrowDownUp, "sujud-coran": BookOpenCheck, tashahhud: Hand,
  salawat: Heart, "salam-avant": ShieldCheck, "salam-apres": CheckCheck, istikhara: Compass, matin: Sun, soir: Sunset,
  dormir: BedDouble, frayeur: Ghost, reve: CloudMoon, qunut: Moon, witr: Star, angoisse: CloudRain, affliction: HeartCrack,
  iftar: UtensilsCrossed, souk: Store, afflige: HandHeart, hilal: MoonStar, qadr: Sparkles, ennemi: Swords, groupe: Users, doute: CircleHelp, dette: Wallet, satan: ShieldAlert, peche: RotateCcw, defaut: BookOpen,
  malade: HeartPulse, pluie: CloudRain, "pluie-stop": Sun, pret: Wallet, coeur: Heart, arafa: Star, fajr: Sunrise, joie: Sparkles,
};

/** Une tuile de la liste : icône, titre, étoile de favori. */
interface Tile {
  key: string;
  title: string;
  ar: string;
  Icon: LucideIcon;
  sec: string;
  to: "/adhkar-adab" | "/matin" | "/soir" | "/reveil" | "/coucher" | "/sortie";
  search?: { e?: string; c?: string };
}

function AdhkarAdabPage() {
  const { c, t, i, g, d, e, s: sectionParam, q: initialQuery } = Route.useSearch();
  const [starred, setStarred] = useLocalState<string[]>("adhkar:liste-favs", []);
  const [onlyFavs, setOnlyFavs] = useState(false);
  const [lang, setLang] = useAdhkarLang();
  const ar = lang === "ar";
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

  const tiles = useMemo<Tile[]>(() => {
    const ordered: Tile[] = LISTE.map((x) => ({
      key: `e:${x.id}`,
      sec: ENTRY_SECTION[x.id] ?? "savoir",
      title: x.title,
      ar: x.ar,
      Icon: LISTE_ICONS[x.icon],
      to: x.to ?? "/adhkar-adab",
      search: x.to ? undefined : { e: x.id },
    }));
    // Chapitres du livre pas encore dans la liste : ils restent accessibles à la suite.
    const rest: Tile[] = Object.keys(LIVRE_CHAPTERS)
      .filter((k) => !LISTE_CHAPTERS_USED.has(k) && livreAll.some((x) => chapterOf(x) === k))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((k) => {
        const theme = livreAll.find((x) => chapterOf(x) === k)?.theme ?? "";
        return {
          key: `c:${k}`,
          sec: THEME_SECTION[theme] ?? "savoir",
          title: LIVRE_CHAPTERS[k].title,
          ar: LIVRE_CHAPTERS[k].ar,
          Icon: THEME_ICONS[theme] ?? BookOpen,
          to: "/adhkar-adab" as const,
          search: { c: k },
        };
      });
    return [...ordered, ...rest];
  }, []);

  const wanted = sectionParam ? sectionParam.split(",").flatMap((x) => SECTION_GROUPS[x] ?? [x]) : null;
  const sections = wanted ? SECTIONS.filter((x) => wanted.includes(x.id)) : SECTIONS;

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
            <p lang="ar" dir="rtl" className="font-arabic text-sm leading-[2] text-muted-foreground">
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
                <span lang="ar" dir="rtl" className="block font-arabic text-xl leading-[2] text-primary">
                  {rt.ar}
                </span>
                <span className="mt-1 flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium text-foreground">{rt.label}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">{rt.list.length} textes</span>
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
        initialIndex={Math.max(0, nat.list.findIndex((x) => x.id === picked.id))}
        persist={false}
      />
    );
  }

  // Tuile de la liste « Tous les adhkār » : on lit les textes de la situation.
  const entry = e ? LISTE.find((x) => x.id === e) : undefined;
  if (entry?.list?.length) {
    return (
      <DhikrViewer
        list={entry.list}
        accent="gold"
        label={entry.title}
        backTo="/adhkar-adab"
        initialIndex={startAt}
        persist={false}
      />
    );
  }

  // Chapitre : la liste est celle du THÈME entier, positionnée sur le chapitre —
  // on passe au chapitre suivant en balayant, sans revenir à la liste.
  const chapterFirst = c ? livreAll.find((x) => chapterOf(x) === c) : undefined;
  if (chapterFirst) {
    const nat = naturalList(chapterFirst);
    const base = Math.max(0, nat.list.findIndex((x) => x.id === chapterFirst.id));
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

      {showNote && <p className="mb-3 text-xs leading-relaxed text-muted-foreground">{LIVRE_SOURCE_NOTE}</p>}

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
        <>
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className={ar ? "font-arabic text-xl font-semibold leading-[2]" : "font-display text-lg font-semibold"} lang={ar ? "ar" : undefined} dir={ar ? "rtl" : undefined}>
              {ar ? "كل الأذكار" : "Tous les adhkār"}
            </h2>
            <LangToggle lang={lang} onChange={setLang} />
            <button
              type="button"
              onClick={() => setOnlyFavs((v) => !v)}
              aria-pressed={onlyFavs}
              className={
                onlyFavs
                  ? "flex items-center gap-1 rounded-full bg-gold/15 px-3 py-1 text-xs font-medium text-gold"
                  : "flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
              }
            >
              <Star className={onlyFavs ? "size-3.5 fill-gold text-gold" : "size-3.5"} />
              Favoris
            </button>
          </div>
          {wanted && (
            <Link to="/adhkar-adab" className="mb-3 inline-block rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
              ← Voir tous les adhkār
            </Link>
          )}
          {(() => {
            const inScope = tiles.filter((tile) => sections.some((x) => x.id === tile.sec));
            const favs = inScope.filter((tile) => starred.includes(tile.key));
            /** Une ligne par adhkār : icône, titre dans la langue choisie, étoile. */
            const renderTile = (tile: (typeof tiles)[number], n: number) => {
              const fav = starred.includes(tile.key);
              const Icon = tile.Icon;
              const color = HUB_COLORS[n % HUB_COLORS.length];
              return (
                <li key={tile.key} className="surface-card flex min-h-[3.75rem] items-center rounded-2xl">
                  <Link
                    to={tile.to as "/adhkar-adab"}
                    search={tile.search}
                    className={cn("flex min-w-0 flex-1 items-center gap-3 py-2 pl-3", ar && "flex-row-reverse")}
                  >
                    <span
                      style={{ "--c": color } as React.CSSProperties}
                      className="grid size-10 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--c)_16%,transparent)] text-[var(--c)] [&_svg]:size-5"
                    >
                      <Icon />
                    </span>
                    {ar ? (
                      <span lang="ar" dir="rtl" className="min-w-0 flex-1 font-arabic text-[1.0625rem] font-bold leading-[1.9] text-foreground">
                        {tile.ar}
                      </span>
                    ) : (
                      <span className="min-w-0 flex-1 text-[0.9375rem] font-bold leading-snug text-foreground">{tile.title}</span>
                    )}
                  </Link>
                  <button
                    type="button"
                    aria-label={fav ? "Retirer des favoris" : "Ajouter aux favoris"}
                    aria-pressed={fav}
                    onClick={() => setStarred(fav ? starred.filter((x) => x !== tile.key) : [...starred, tile.key])}
                    className="grid size-12 shrink-0 place-items-center"
                  >
                    <Star className={fav ? "size-5 fill-gold text-gold" : "size-5 text-muted-foreground/60"} />
                  </button>
                </li>
              );
            };
            const heading = (fr: string, arabic: string) => (
              <h3 className="mb-2 flex items-baseline justify-between px-0.5">
                {ar ? (
                  <span lang="ar" dir="rtl" className="font-arabic text-lg font-semibold leading-[2] text-primary">{arabic}</span>
                ) : (
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{fr}</span>
                )}
              </h3>
            );
            return (
              <>
                {favs.length > 0 && (
                  <section className="mb-5">
                    {heading("Favoris", "المفضلة")}
                    <ul className="space-y-2">{favs.map(renderTile)}</ul>
                  </section>
                )}
                {!onlyFavs &&
                  sections.map((sec) => {
                    // Une carte déjà dans Favoris n'est pas répétée dans sa section.
                    const list = inScope.filter((tile) => tile.sec === sec.id && !starred.includes(tile.key));
                    if (list.length === 0) return null;
                    return (
                      <section key={sec.id} className="mb-5">
                        {heading(sec.label, sec.ar)}
                        <ul className="space-y-2">{list.map(renderTile)}</ul>
                      </section>
                    );
                  })}
              </>
            );
          })()}
          {onlyFavs && starred.length === 0 && (
            <p className="mt-6 text-center text-sm text-muted-foreground">
              Appuie sur l'étoile d'une tuile pour la retrouver ici.
            </p>
          )}
        </>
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
                    <span className="block font-medium text-foreground">{LIVRE_CHAPTERS[k]?.title ?? list[0].title}</span>
                    {list.length > 1 && <span className="text-xs text-muted-foreground">{list.length} textes</span>}
                  </span>
                  <span lang="ar" dir="rtl" className="shrink-0 font-arabic text-2xl leading-[1.9] text-primary">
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
