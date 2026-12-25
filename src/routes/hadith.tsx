import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { HadithText } from "@/components/HadithText";
import { loadHadithBook, type HadithEntry } from "@/lib/hadith-books";
import { NAWAWI_40 } from "@/data/nawawi-40";
import { HADITHS_AUTRES } from "@/data/hadiths-autres";
import { SearchElsewhere } from "@/components/SearchElsewhere";
import { VoiceSearchButton } from "@/components/VoiceSearchButton";
import { ListenButton } from "@/components/ListenButton";
import { SourceInfo } from "@/components/SourceInfo";
import { withoutQuran } from "@/lib/readAloud";
import { normalizeText } from "@/lib/normalize";

export const Route = createFileRoute("/hadith")({
  validateSearch: (s: Record<string, unknown>): { q?: string } => ({
    q: typeof s.q === "string" && s.q.trim() ? s.q : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Hadiths — Al-Bukhārī et Muslim" },
      {
        name: "description",
        content: "Hadiths authentiques d'Al-Bukhārī et de Muslim, avec texte arabe et traduction française, à chercher par numéro.",
      },
    ],
  }),
  component: HadithPage,
});

const PAGE = 40;

type BookId = "bukhari" | "muslim" | "nawawi" | "autres";

/** Les 4 onglets tiennent sur une seule ligne (écran de 390 px). */
const BOOKS: { id: BookId; label: string }[] = [
  { id: "bukhari", label: "Al-Bukhārī" },
  { id: "muslim", label: "Muslim" },
  { id: "nawawi", label: "Nawawī" },
  { id: "autres", label: "Autres" },
];

function HadithPage() {
  const [book, setBook] = useState<BookId>("bukhari");
  const [list, setList] = useState<HadithEntry[] | null>(null);
  const { q: initialQ } = Route.useSearch();
  const [q, setQ] = useState(initialQ ?? "");
  const [shown, setShown] = useState(PAGE);

  useEffect(() => {
    let alive = true;
    if (book === "nawawi" || book === "autres") {
      setList(book === "nawawi" ? NAWAWI_40 : HADITHS_AUTRES);
      return;
    }
    setList(null);
    loadHadithBook(book).then((l) => alive && setList(l));
    return () => {
      alive = false;
    };
  }, [book]);

  const isNumber = /^\s*\d+\s*$/.test(q);
  // Texte cherchable (arabe + français, sans voyelles ni accents), calculé une
  // fois par recueil, seulement quand on cherche un mot.
  const wantText = q.trim().length >= 2 && !isNumber;
  const haystacks = useMemo(
    () => (list && wantText ? list.map((h) => normalizeText(`${h.ar} ${h.fr}`)) : null),
    [list, wantText],
  );

  const filtered = useMemo(() => {
    if (!list) return [];
    if (q.trim() === "") return list;
    if (isNumber) {
      const n = Number(q);
      // Muslim : on cherche dans la numérotation de ʿAbd al-Bāqī (celle des livres),
      // qui regroupe parfois plusieurs versions sous un même numéro.
      if (book === "muslim") return list.filter((h) => h.ref !== undefined && Math.trunc(Number(h.ref)) === n);
      return list.filter((h) => h.n === n);
    }
    if (!haystacks) return [];
    // Mot ou phrase, en arabe ou en français : chaque mot doit être présent.
    // « الصوم » trouve aussi « صوم », « بصوم »…
    const words = normalizeText(q)
      .split(" ")
      .filter(Boolean)
      .map((w) => (/^ال[\u0621-\u064A]{3,}$/.test(w) ? w.slice(2) : w));
    return list.filter((_, i) => words.every((w) => haystacks[i].includes(w)));
  }, [list, q, book, isNumber, haystacks]);

  const current = BOOKS.find((b) => b.id === book)!;

  return (
    // ⚙️ retirée de cet écran : les réglages restent dans Plus › Paramètres.
    <AppShell title="Hadiths" hideSettings>
      <div className="space-y-4">
        <div data-tour="hadith-recueil" role="tablist" aria-label="Recueil" className="grid grid-cols-4 gap-1.5">
          {BOOKS.map((b) => (
            <button
              key={b.id}
              type="button"
              role="tab"
              aria-selected={book === b.id}
              onClick={() => {
                setBook(b.id);
                setQ("");
                setShown(PAGE);
              }}
              className={
                "h-10 min-w-0 truncate rounded-xl px-1 text-[13px] font-semibold transition " +
                (book === b.id
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-background text-foreground")
              }
            >
              {b.label}
            </button>
          ))}
        </div>

        <p className="text-xs font-semibold text-muted-foreground">
          Chercher par numéro{book === "muslim" ? " (numérotation de ʿAbd al-Bāqī)" : ""} ou par mot, en arabe ou en français
        </p>
        <div className="-mt-3 flex items-center gap-2">
          <input
            value={q}
            dir={/[\u0600-\u06FF]/.test(q) ? "rtl" : "ltr"}
            aria-label="Chercher un hadith"
            data-tour="hadith-search"
            onChange={(e) => {
              setQ(e.target.value);
              setShown(PAGE);
            }}
            placeholder={book === "muslim" ? "Ex. 1162 · الصوم · jeûne" : "Ex. 1 · الصوم · jeûne"}
            className="h-11 min-w-0 flex-1 rounded-xl border border-border bg-background px-3 text-sm"
          />
          <VoiceSearchButton
            onText={(t) => {
              setQ(t);
              setShown(PAGE);
            }}
          />
        </div>

        {list === null && <p className="text-sm text-muted-foreground">Chargement…</p>}

        {filtered.slice(0, shown).map((h) => (
          <article key={h.n} className="rounded-2xl border border-border/60 bg-card px-4 py-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-foreground">
              {h.label ??
                (book === "muslim"
                  ? h.ref
                    ? `Muslim ${h.ref.split(".")[0]}`
                    : "Muslim · introduction"
                  : `${current.label} ${h.n}`)}
              {h.source && (
                <>
                  {" "}
                  <SourceInfo
                    title="Source du hadith"
                    notes={
                      <p>
                        {h.source}
                        {h.grade ? ` · ${h.grade}` : ""}
                      </p>
                    }
                  />
                </>
              )}
            </p>
              <ListenButton
                segments={() => [
                  { text: withoutQuran(h.ar), lang: "ar" },
                  { text: withoutQuran(h.fr), lang: "fr" },
                ]}
              />
            </div>
            <p lang="ar" dir="rtl" className="font-arabic text-[1.15rem] leading-[2.2] text-foreground">
              <HadithText text={h.ar} lang="ar" whole={book === "autres"} />
            </p>
            <p className="text-[13px] leading-snug text-foreground">
              <HadithText text={h.fr} lang="fr" whole={book === "autres"} />
            </p>
            {h.lesson && (
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Explication</p>
                <p className="mt-1 text-[13px] leading-snug text-foreground">{h.lesson}</p>
              </div>
            )}
            {h.action && (
              <div className="rounded-xl border border-primary/20 bg-primary/5 px-3 py-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">À mettre en pratique</p>
                <p className="mt-1 text-[13px] leading-snug text-foreground">
                  {h.action}
                  {h.lesson && (
                    <>
                      {" "}
                      <SourceInfo title="À propos de ce texte" notes={<p>Explication et action : brouillon à relire.</p>} />
                    </>
                  )}
                </p>
              </div>
            )}
          </article>
        ))}

        {list && filtered.length > shown && (
          <button
            type="button"
            onClick={() => setShown((s) => s + PAGE)}
            className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm font-semibold text-primary"
          >
            Voir plus ({filtered.length - shown} restants)
          </button>
        )}

        {list && filtered.length === 0 && (
          <p className="text-sm text-muted-foreground">
            {isNumber ? "Aucun hadith à ce numéro." : `Aucun hadith trouvé dans ${current.label}. Essayez un autre recueil.`}
          </p>
        )}
        {list && wantText && filtered.length > 0 && (
          <p className="text-xs text-muted-foreground">
            {filtered.length} hadith{filtered.length > 1 ? "s" : ""} dans {current.label}.
          </p>
        )}
        {wantText && <SearchElsewhere query={q} current="hadith" />}
        {book === "muslim" && isNumber && filtered.length > 1 && (
          <p className="text-xs text-muted-foreground">
            {filtered.length} versions rapportées sous ce numéro dans Ṣaḥīḥ Muslim.
          </p>
        )}

        <p className="pt-2 text-[10px] leading-snug text-muted-foreground/70">
          {book === "autres"
            ? "Onglet « Autres » : recueil et degré indiqués sous chaque hadith ; traduction française fournie par l'utilisateur."
            : "Textes arabe et français : Fawza Ahmed (Hadith API). Traducteur français non identifié."}
        </p>
      </div>
    </AppShell>
  );
}
