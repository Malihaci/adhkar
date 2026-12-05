import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { HadithText } from "@/components/HadithText";
import { loadHadithBook, type HadithEntry } from "@/lib/hadith-books";
import { NAWAWI_40 } from "@/data/nawawi-40";
import { HADITHS_AUTRES } from "@/data/hadiths-autres";

export const Route = createFileRoute("/hadith")({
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
  const [q, setQ] = useState("");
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

  const filtered = useMemo(() => {
    if (!list) return [];
    const n = Number(q);
    if (q.trim() === "" || !Number.isFinite(n)) return list;
    // Muslim : on cherche dans la numérotation de ʿAbd al-Bāqī (celle des livres),
    // qui regroupe parfois plusieurs versions sous un même numéro.
    if (book === "muslim") return list.filter((h) => h.ref !== undefined && Math.trunc(Number(h.ref)) === n);
    return list.filter((h) => h.n === n);
  }, [list, q, book]);

  const current = BOOKS.find((b) => b.id === book)!;

  return (
    // ⚙️ retirée de cet écran : les réglages restent dans Plus › Paramètres.
    <AppShell title="Hadiths" hideSettings>
      <div className="space-y-4">
        <div role="tablist" aria-label="Recueil" className="grid grid-cols-4 gap-1.5">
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

        <label className="block">
          <span className="text-xs font-semibold text-muted-foreground">
            Chercher par numéro{book === "muslim" ? " (numérotation de ʿAbd al-Bāqī)" : ""}
          </span>
          <input
            inputMode="numeric"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setShown(PAGE);
            }}
            placeholder={book === "muslim" ? "Ex. 1162" : "Ex. 1"}
            className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm"
          />
        </label>

        {list === null && <p className="text-sm text-muted-foreground">Chargement…</p>}

        {filtered.slice(0, shown).map((h) => (
          <article key={h.n} className="rounded-2xl border border-border/60 bg-card px-4 py-4 space-y-3">
            <p className="text-xs font-semibold text-foreground">
              {h.label ??
                (book === "muslim"
                  ? h.ref
                    ? `Muslim ${h.ref.split(".")[0]}`
                    : "Muslim · introduction"
                  : `${current.label} ${h.n}`)}
            </p>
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
                <p className="mt-1 text-[13px] leading-snug text-foreground">{h.action}</p>
              </div>
            )}
            {h.source && (
              <p className="text-[11px] text-muted-foreground">
                Source : {h.source}
                {h.grade ? ` · ${h.grade}` : ""}
                {h.lesson ? " · explication et action : brouillon à relire" : ""}
              </p>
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

        {list && filtered.length === 0 && <p className="text-sm text-muted-foreground">Aucun hadith à ce numéro.</p>}
        {book === "muslim" && q.trim() !== "" && filtered.length > 1 && (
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
