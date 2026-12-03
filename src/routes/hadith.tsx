import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { loadBukhari, type BukhariHadith } from "@/lib/bukhari";

export const Route = createFileRoute("/hadith")({
  head: () => ({
    meta: [
      { title: "Hadiths d'Al-Bukhārī" },
      {
        name: "description",
        content: "Liste des hadiths d'Al-Bukhārī, avec texte arabe et traduction française, à chercher par numéro.",
      },
    ],
  }),
  component: HadithPage,
});

const PAGE = 40;

function HadithPage() {
  const [list, setList] = useState<BukhariHadith[] | null>(null);
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(PAGE);
  useEffect(() => {
    let alive = true;
    loadBukhari().then((l) => alive && setList(l));
    return () => {
      alive = false;
    };
  }, []);

  const filtered = useMemo(() => {
    if (!list) return [];
    const n = Number(q);
    if (q.trim() === "" || !Number.isFinite(n)) return list;
    return list.filter((h) => h.n === n);
  }, [list, q]);

  return (
    <AppShell title="Hadiths d'Al-Bukhārī" subtitle="صحيح البخاري">
      <div className="space-y-4">
        <label className="block">
          <span className="text-xs font-semibold text-muted-foreground">Chercher par numéro</span>
          <input
            inputMode="numeric"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setShown(PAGE);
            }}
            placeholder="Ex. 1"
            className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm"
          />
        </label>

        {list === null && <p className="text-sm text-muted-foreground">Chargement…</p>}

        {filtered.slice(0, shown).map((h) => (
          <article key={h.n} className="rounded-2xl border border-border/60 bg-card px-4 py-4 space-y-3">
            <p className="text-xs font-semibold text-foreground">Al-Bukhārī {h.n}</p>
            <p lang="ar" dir="rtl" className="font-arabic text-[1.15rem] leading-[2.2] text-foreground">
              {h.ar}
            </p>
            <p className="text-[13px] leading-snug text-foreground">{h.fr}</p>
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

        <p className="pt-2 text-[10px] leading-snug text-muted-foreground/70">
          Textes arabe et français : Fawza Ahmed (Hadith API). Traducteur français non identifié.
        </p>
      </div>
    </AppShell>
  );
}
