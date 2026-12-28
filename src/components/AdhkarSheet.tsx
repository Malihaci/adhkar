import { useMemo, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  CloudRain,
  DoorOpen,
  Hash,
  HandHeart,
  HeartCrack,
  Headphones,
  HeartPulse,
  Landmark,
  PenLine,
  Luggage,
  Moon,
  Repeat2,
  Search,
  Settings2,
  ShieldPlus,
  Sparkles,
  Star,
  Shirt,
  Sunrise,
  Swords,
  UtensilsCrossed,
  Users,
  X,
} from "lucide-react";
import { HUB_COLORS, HubCardBody, hubCardClass } from "@/components/HubCard";
import { useLocalState } from "@/lib/storage";
import { searchAdhkar } from "@/lib/adhkarIndex";
import { DUA_THEMES } from "@/data/duas-coran";
import { PROCHES } from "@/data/duas-proches";
import { RUQYA_TYPES } from "@/data/adhkar-ruqya";
import { CORAN_THEME_ICONS, PROCHES_ICONS } from "@/data/dua-icons";
import { SearchElsewhere } from "@/components/SearchElsewhere";
import { LangToggle, useAdhkarLang } from "@/components/LangToggle";
import { VoiceSearchButton } from "@/components/VoiceSearchButton";

/**
 * Menu Adhkār : recherche (FR/AR), Matin/Soir en deux lignes fines, Favoris
 * (tuiles entières que l'on épingle), puis les tuiles classées. Un tap sur une
 * tuile ouvre directement la lecture des adhkār, sans liste intermédiaire.
 */

type TileTo = "/mes-duas" | "/reveil" | "/duas-proches" | "/duas-prophete" | "/istighfar" | "/khatma" | "/adhkar-adab" | "/duas-coran" | "/compteur" | "/defis";
interface Tile {
  id: string;
  label: string;
  arabic: string;
  color: string;
  icon: ReactNode;
  to: TileTo;
  g?: string;
  /** Paramètres de recherche de la route (ex. catégorie de duʿāʾ). */
  search?: Record<string, string | number>;
  /** Section(s) de la liste « Tous les adhkār » (petites cartes) à ouvrir. */
  s?: string;
}

const OCCASIONS: Tile[] = [
  { id: "reveil", label: "Réveil", arabic: "الاستيقاظ", color: HUB_COLORS[0], icon: <Sunrise />, to: "/reveil" },
  { id: "dormir", label: "Avant de dormir", arabic: "النوم", color: HUB_COLORS[7], icon: <Moon />, to: "/adhkar-adab", s: "sommeil" },
  { id: "priere", label: "Prière", arabic: "الصلاة", color: HUB_COLORS[5], icon: <Sparkles />, to: "/adhkar-adab", s: "priere" },
  { id: "maison", label: "Maison", arabic: "البيت", color: HUB_COLORS[3], icon: <DoorOpen />, to: "/adhkar-adab", s: "maison" },
  { id: "habillement", label: "Habillement", arabic: "اللباس", color: HUB_COLORS[5], icon: <Shirt />, to: "/adhkar-adab", s: "habillement" },
  { id: "voyage", label: "Voyage", arabic: "السفر", color: HUB_COLORS[1], icon: <Luggage />, to: "/adhkar-adab", s: "voyage" },
  { id: "repas", label: "Repas", arabic: "الطعام", color: HUB_COLORS[6], icon: <UtensilsCrossed />, to: "/adhkar-adab", s: "repas" },
  { id: "sante", label: "Maladie", arabic: "المرض", color: HUB_COLORS[4], icon: <HeartPulse />, to: "/adhkar-adab", s: "sante" },
  { id: "epreuves", label: "Angoisse, épreuves", arabic: "الكرب والبلاء", color: HUB_COLORS[0], icon: <CloudRain />, to: "/adhkar-adab", s: "epreuves" },
  { id: "deuil", label: "Deuil et défunt", arabic: "الجنازة", color: HUB_COLORS[7], icon: <HeartCrack />, to: "/adhkar-adab", s: "deuil" },
  { id: "social", label: "Vie sociale", arabic: "المعاشرة", color: HUB_COLORS[2], icon: <Users />, to: "/adhkar-adab", s: "social" },
];
const INVOCATIONS: Tile[] = [
  { id: "coran", label: "Duʿāʾ du Coran", arabic: "أدعية القرآن", color: HUB_COLORS[2], icon: <BookOpen />, to: "/duas-coran" },
  { id: "prophete", label: "Duʿāʾ du Prophète ﷺ", arabic: "أدعية النبي ﷺ", color: HUB_COLORS[3], icon: <Sparkles />, to: "/duas-prophete" },
  { id: "istighfar", label: "Demander pardon", arabic: "الاستغفار", color: HUB_COLORS[6], icon: <Repeat2 />, to: "/istighfar" },
  { id: "apres-coran", label: "Après la lecture du Coran", arabic: "بعد تلاوة القرآن", color: HUB_COLORS[7], icon: <BookOpen />, to: "/khatma" },
  { id: "proches", label: "Duʿāʾ pour les proches", arabic: "أدعية الأحبة", color: HUB_COLORS[4], icon: <HandHeart />, to: "/duas-proches" },
  { id: "mes-duas", label: "Mes duʿāʾ", arabic: "أدعيتي", color: HUB_COLORS[5], icon: <PenLine />, to: "/mes-duas" },
  { id: "ruqya", label: "Ruqya", arabic: "الرقية الشرعية", color: HUB_COLORS[1], icon: <ShieldPlus />, to: "/adhkar-adab", g: "ruqya" },
  { id: "tasbih", label: "Tasbīḥ, istighfār", arabic: "التسبيح", color: HUB_COLORS[0], icon: <Repeat2 />, to: "/adhkar-adab", g: "tasbih" },
];
/** Raccourcis de la section « Adhkār » : les 3 plus utiles, le reste est dans « Tous les adhkār ». */
const ADHKAR_TILES: Tile[] = [
  OCCASIONS.find((t) => t.id === "maison")!,
  { id: "mosquee", label: "Mosquée", arabic: "المسجد", color: HUB_COLORS[2], icon: <Landmark />, to: "/adhkar-adab", s: "mosquee" },
  { id: "malade", label: "Malade", arabic: "المرض", color: HUB_COLORS[4], icon: <HeartPulse />, to: "/adhkar-adab", s: "sante" },
];
/** Réserve des raccourcis « Adhkār » : on affiche toujours 3 cartes, les favoris cèdent leur place aux suivants. */
const ADHKAR_POOL: Tile[] = [
  ...ADHKAR_TILES,
  ...["priere", "reveil", "dormir", "voyage", "repas", "habillement", "sante", "epreuves", "deuil", "social"]
    .map((id) => OCCASIONS.find((t) => t.id === id))
    .filter((t): t is Tile => !!t),
];
const OUTILS: Tile[] = [
  { id: "compteur", label: "Compteur", arabic: "العداد", color: HUB_COLORS[3], icon: <Hash />, to: "/compteur" },
  { id: "defis", label: "Mes défis", arabic: "التحديات", color: HUB_COLORS[4], icon: <Swords />, to: "/defis" },
];
/** Cartes de duʿāʾ (Coran, proches, Ruqya) que l'on peut mettre en favori depuis leurs pages. */
const DYNAMIC_TILES: Tile[] = [
  { id: "coran:all", label: "Duʿāʾ du Coran : toutes", arabic: "أدعية القرآن", color: HUB_COLORS[0], icon: <BookOpen />, to: "/duas-coran", search: { t: "all", i: 0 } },
  ...DUA_THEMES.map((th, n): Tile => {
    const Icon = CORAN_THEME_ICONS[th.key] ?? BookOpen;
    return { id: `coran:${th.key}`, label: th.label, arabic: th.ar, color: HUB_COLORS[(n + 1) % HUB_COLORS.length], icon: <Icon />, to: "/duas-coran", search: { t: th.key, i: 0 } };
  }),
  ...PROCHES.map((p, n): Tile => {
    const Icon = PROCHES_ICONS[p.id] ?? HandHeart;
    return { id: `proches:${p.id}`, label: p.label, arabic: p.ar, color: HUB_COLORS[n % HUB_COLORS.length], icon: <Icon />, to: "/duas-proches", search: { c: p.id } };
  }),
  ...RUQYA_TYPES.map((rt, n): Tile => ({
    id: `ruqya:${rt.id}`, label: rt.label, arabic: rt.ar, color: HUB_COLORS[(n + 1) % HUB_COLORS.length], icon: <ShieldPlus />, to: "/adhkar-adab", search: { g: rt.id },
  })),
];
const ALL_TILES = [...OCCASIONS, ...ADHKAR_TILES, ...INVOCATIONS, ...OUTILS, ...DYNAMIC_TILES];

export function AdhkarSheet({
  morningPct,
  eveningPct,
  onClose,
}: {
  morningPct: number;
  eveningPct: number;
  onClose: () => void;
}) {
  const [favs, setFavs] = useLocalState<string[]>("adhkar:fav-tiles", []);
  const [lang, setLang] = useAdhkarLang();
  const ar = lang === "ar";
  const [query, setQuery] = useState("");
  const found = useMemo(() => (query.trim() ? searchAdhkar(query, 30) : []), [query]);
  const favTiles = favs.map((id) => ALL_TILES.find((t) => t.id === id)).filter((t): t is Tile => !!t);

  const toggle = (id: string) => setFavs(favs.includes(id) ? favs.filter((x) => x !== id) : [...favs, id]);
  /** Une carte déjà dans Favoris n'est pas répétée plus bas. */
  const notFav = (t: Tile) => !favs.includes(t.id);
  const renderTile = (t: Tile) => (
    <TileCard key={t.id} lang={lang} tile={t} fav={favs.includes(t.id)} onToggle={() => toggle(t.id)} onClose={onClose} />
  );

  return (
    <div className="fixed inset-0 z-[35] flex items-end" onClick={onClose}>
      <div
        className="max-h-[92dvh] w-full overflow-y-auto overscroll-contain rounded-t-3xl border-t border-border bg-card p-5 pb-28"
        onClick={(e) => e.stopPropagation()}
      >
        <div dir={ar ? "rtl" : "ltr"} className="mb-3 flex items-center justify-between gap-3">
          <h2 lang={ar ? "ar" : undefined} className={ar ? "font-arabic text-2xl font-bold leading-[2]" : "font-display text-xl font-bold"}>{ar ? "الأذكار" : "Adhkār"}</h2>
          <div className="flex shrink-0 items-center gap-1">
            <LangToggle lang={lang} onChange={setLang} />
            <Link
              to="/parametres"
              search={{ section: "adhkar" }}
              onClick={onClose}
              aria-label="Paramètres Adhkār"
              className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition hover:text-foreground"
            >
              <Settings2 className="size-4" />
            </Link>
            <button
              onClick={onClose}
              aria-label="Fermer"
              className="grid size-9 shrink-0 place-items-center rounded-full border border-border"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        <div className="mb-3 flex items-center gap-2">
          <label className="relative block min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              dir={/[\u0600-\u06FF]/.test(query) ? "rtl" : "ltr"}
              placeholder="Rechercher en français ou en arabe"
              className="h-11 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-sm outline-none focus:border-primary"
            />
          </label>
          <VoiceSearchButton onText={setQuery} />
        </div>

        {query.trim() ? (
          <ul className="space-y-2">
            {found.map((x) => (
              <li key={x.id}>
                <Link
                  to="/adhkar-adab"
                  search={{ d: x.id }}
                  onClick={onClose}
                  className="surface-card block rounded-2xl px-4 py-3 transition hover:border-primary/40"
                >
                  <span className="block text-sm font-medium text-foreground">{x.title}</span>
                  <span lang="ar" dir="rtl" className="mt-1 line-clamp-2 block font-arabic text-lg leading-[1.9] text-primary">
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
              <SearchElsewhere query={query} current="adhkar" onNavigate={onClose} />
            </li>
          </ul>
        ) : (
          <div dir={ar ? "rtl" : "ltr"}>
            <div className="mb-4 space-y-1.5">
              <MomentRow
                lang={lang}
                to="/matin"
                listen="morning"
                onClose={onClose}
                label="Matin"
                arabic="أذكار الصباح"
                color={HUB_COLORS[0]}
                icon={<Sunrise />}
                pct={morningPct}
              />
              <MomentRow
                lang={lang}
                to="/soir"
                listen="evening"
                onClose={onClose}
                label="Soir"
                arabic="أذكار المساء"
                color={HUB_COLORS[7]}
                icon={<Moon />}
                pct={eveningPct}
              />
            </div>

            {favTiles.length > 0 && (
              <Section title={ar ? "المفضلة" : "Favoris"} ar={ar} tiles={favTiles} render={renderTile} />
            )}
            <Section
              title={ar ? "الأذكار" : "Adhkār"}
              ar={ar}
              tiles={ADHKAR_POOL.filter(notFav).slice(0, 3)}
              render={renderTile}
              action={
                <Link
                  to="/adhkar-adab"
                  onClick={onClose}
                  className="inline-flex h-9 items-center rounded-full border border-primary/25 bg-primary/10 px-3 text-xs font-bold text-primary transition active:scale-95"
                >
                  {ar ? (
                    <span lang="ar" className="font-arabic text-[0.95rem] leading-[2]">كل الأذكار ‹</span>
                  ) : (
                    "Tous les adhkār ›"
                  )}
                </Link>
              }
            />
            <Section title={ar ? "الأدعية" : "Duʿāʾ"} ar={ar} tiles={INVOCATIONS.filter(notFav)} render={renderTile} />
            <Section title={ar ? "أدوات" : "Outils"} ar={ar} tiles={OUTILS.filter(notFav)} render={renderTile} />
          </div>
        )}
      </div>
    </div>
  );
}

function Section({
  title,
  ar,
  tiles,
  render,
  action,
}: {
  title: string;
  ar?: boolean;
  tiles: Tile[];
  render: (t: Tile) => ReactNode;
  action?: ReactNode;
}) {
  if (tiles.length === 0) return null;
  return (
    <section className="mb-3 rounded-[22px] border border-border bg-background/60 p-3 shadow-sm">
      <div className="mb-2 flex items-center justify-between gap-2 px-0.5">
        <h3
          lang={ar ? "ar" : undefined}
          className={ar ? "font-arabic text-[23px] font-bold leading-[2] text-foreground" : "font-display text-[20px] font-bold leading-tight text-foreground"}
        >
          {title}
        </h3>
        {action}
      </div>
      <Grid>{tiles.map(render)}</Grid>
    </section>
  );
}

function Grid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-3 gap-2">{children}</div>;
}

/** Tuile : un tap ouvre directement la lecture ; l'étoile (à part) l'épingle en favori. */
function TileCard({
  tile,
  lang,
  fav,
  onToggle,
  onClose,
}: {
  tile: Tile;
  lang: "ar" | "fr";
  fav: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  const body = <HubCardBody label={tile.label} arabic={tile.arabic} color={tile.color} icon={tile.icon} lang={lang} />;
  return (
    <div className="relative">
      {tile.search ? (
        <Link to={tile.to as "/duas-coran"} search={tile.search as never} onClick={onClose} className={`${hubCardClass} h-full min-h-[6.25rem] justify-center`}>
          {body}
        </Link>
      ) : tile.s ? (
        <Link to="/adhkar-adab" search={{ s: tile.s }} onClick={onClose} className={`${hubCardClass} h-full min-h-[6.25rem] justify-center`}>
          {body}
        </Link>
      ) : tile.g ? (
        <Link to="/adhkar-adab" search={{ g: tile.g }} onClick={onClose} className={`${hubCardClass} h-full min-h-[6.25rem] justify-center`}>
          {body}
        </Link>
      ) : (
        <Link to={tile.to as "/reveil"} onClick={onClose} className={`${hubCardClass} h-full min-h-[6.25rem] justify-center`}>
          {body}
        </Link>
      )}
      <button
        type="button"
        onClick={onToggle}
        aria-label={fav ? `Retirer ${tile.label} des favoris` : `Ajouter ${tile.label} aux favoris`}
        aria-pressed={fav}
        className="absolute end-0.5 top-0.5 grid size-8 place-items-center rounded-full"
      >
        <Star className={fav ? "size-3.5 fill-gold text-gold" : "size-3.5 text-muted-foreground/60"} />
      </button>
    </div>
  );
}

/** Matin / Soir : une ligne fine, livre (lire) et casque (écouter) en icônes, avancement en filet. */
function MomentRow({
  lang,
  to,
  listen,
  onClose,
  label,
  arabic,
  color,
  icon,
  pct,
}: {
  lang: "ar" | "fr";
  to: "/matin" | "/soir";
  listen: "morning" | "evening";
  onClose: () => void;
  label: string;
  arabic: string;
  color: string;
  icon: ReactNode;
  pct: number;
}) {
  return (
    <div className="surface-card overflow-hidden rounded-2xl" style={{ ["--c" as string]: color }}>
      <div className="flex items-center gap-2.5 py-2 pr-3">
        {/* Toute la ligne (icône, nom, livre) ouvre la lecture ; le casque reste à part. */}
        <Link
          to={to}
          onClick={onClose}
          aria-label={`Lire les adhkār du ${label.toLowerCase()}`}
          className="flex min-w-0 flex-1 items-center gap-2.5 py-0.5 pl-3 transition active:opacity-70"
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-[color-mix(in_srgb,var(--c)_16%,transparent)] text-[var(--c)] [&_svg]:size-[17px]">
            {icon}
          </span>
          <span className="min-w-0 flex-1">
            {lang === "ar" ? (
              <span lang="ar" dir="rtl" className="block text-right font-arabic text-[1.4rem] font-bold leading-[2] text-[var(--c)]">
                {arabic} <span dir="ltr" className="text-[11px] font-medium text-muted-foreground">{pct}%</span>
              </span>
            ) : (
              <span className="block font-display text-[1.35rem] font-bold leading-tight text-foreground">
                {label} <span className="text-[11px] font-medium text-muted-foreground">{pct}%</span>
              </span>
            )}
          </span>
          <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
            <BookOpen className="size-4" />
          </span>
        </Link>
        <Link
          to="/ecoute"
          search={{ m: listen }}
          onClick={onClose}
          aria-label={`Écouter les adhkār du ${label.toLowerCase()}`}
          className="grid size-9 place-items-center rounded-full border border-border bg-background text-foreground transition active:scale-95"
        >
          <Headphones className="size-4" />
        </Link>
      </div>
      <div className="h-[3px] bg-muted">
        <div className="h-full bg-[var(--c)]" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
