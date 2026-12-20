import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Heart, UserRound } from "lucide-react";
import { PROCHES_ICONS } from "@/data/dua-icons";
import { FavStar } from "@/components/FavStar";
import { DhikrViewer } from "@/components/DhikrViewer";
import { LangToggle, useAdhkarLang } from "@/components/LangToggle";
import { HUB_COLORS, HubCardBody, HubGrid, hubCardClass } from "@/components/HubCard";
import { PROCHES, prochesList } from "@/data/duas-proches";
import { useSmartBack } from "@/lib/nav";
import { useLocalState } from "@/lib/storage";

export const Route = createFileRoute("/duas-proches")({
  head: () => ({
    meta: [
      { title: "Duʿāʾ pour les proches" },
      { name: "description", content: "Invocations authentiques pour ses parents, ses enfants, son conjoint, ses frères et sœurs, les malades et les défunts." },
    ],
  }),
  validateSearch: (search: Record<string, unknown>): { c?: string; i?: number } => ({
    c: typeof search["c"] === "string" ? (search["c"] as string) : undefined,
    i: search["i"] !== undefined ? Number(search["i"]) : undefined,
  }),
  component: DuasProchesPage,
});

const ICONS = PROCHES_ICONS;

function DuasProchesPage() {
  const [lang, setLang] = useAdhkarLang();
  const ar = lang === "ar";
  const { c, i } = Route.useSearch();
  const goBack = useSmartBack("/");
  const [name, setName] = useLocalState<string>("adhkar:proche-nom", "");
  const [draft, setDraft] = useState<string | null>(null);
  const value = draft ?? name;

  const cat = PROCHES.find((x) => x.id === c);
  if (cat) {
    return (
      <DhikrViewer
        list={prochesList(cat)}
        accent="gold"
        label={name.trim() ? `${cat.label} · pour ${name.trim()}` : cat.label}
        banner={name.trim() ? `Invoque en pensant à ${name.trim()}` : undefined}
        backTo="/duas-coran"
        initialIndex={Number.isFinite(i) ? i : undefined}
        persist={false}
      />
    );
  }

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
            <h1 lang="ar" dir="rtl" className="font-arabic text-2xl font-semibold leading-[2]">أدعية الأحبة</h1>
          ) : (
            <h1 className="font-display text-xl font-semibold">Duʿāʾ pour les proches</h1>
          )}
        </div>
        <LangToggle lang={lang} onChange={setLang} />
      </header>

      <section className="surface-card mb-5 rounded-2xl px-4 py-4">
        <h2 className="flex items-center gap-2 font-display text-base font-semibold">
          <UserRound className="size-4" /> Pour qui invoques-tu aujourd'hui ?
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">Écris un prénom (facultatif) : il est rappelé en haut de chaque invocation.</p>
        <input
          value={value}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => {
            if (draft !== null) setName(draft.trim());
            setDraft(null);
          }}
          placeholder="Prénom"
          className="mt-3 h-11 w-full rounded-xl border border-border bg-card px-3 text-sm outline-none focus:border-primary"
        />
      </section>

      <HubGrid>
        {PROCHES.map((p, n) => {
          const Icon = ICONS[p.id] ?? Heart;
          return (
            <div key={p.id} className="relative">
            <Link to="/duas-proches" search={{ c: p.id }} className={hubCardClass + " h-full min-h-[6.5rem] justify-center"}>
              <HubCardBody
                label={p.label}
                arabic={p.ar}
                color={HUB_COLORS[n % HUB_COLORS.length]}
                icon={<Icon />}
                note={prochesList(p).length}
                lang={lang}
              />
            </Link>
            <FavStar id={`proches:${p.id}`} label={p.label} />
            </div>
          );
        })}
      </HubGrid>
      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
        Chaque invocation vient du Coran ou d'un hadith avec sa source ; rien n'est inventé. Tu peux aussi invoquer librement, avec tes propres mots et pour ceux que tu aimes.
      </p>
    </div>
  );
}
