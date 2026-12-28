import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { DuaCollection } from "@/components/DuaCollection";
import { SourceInfo } from "@/components/SourceInfo";
import { khatmDuaList } from "@/data/khatm-duas";
import { anasKhatmaPractice, khatmaCaution, khatmaInvitation } from "@/data/khatma";

export const Route = createFileRoute("/khatma")({
  head: () => ({
    meta: [
      { title: "Après la lecture du Coran — بعد تلاوة القرآن" },
      { name: "description", content: "Les invocations après la lecture du Coran et à la fin du Coran entier." },
    ],
  }),
  validateSearch: (search: Record<string, unknown>): { t?: string; i?: number; d?: string } => ({
    d: typeof search["d"] === "string" ? search["d"] : undefined,
    t: typeof search["t"] === "string" ? search["t"] : undefined,
    i: search["i"] !== undefined ? Number(search["i"]) : undefined,
  }),
  component: KhatmaPage,
});

function KhatmaPage() {
  const { t, i, d } = Route.useSearch();
  const navigate = useNavigate();
  return (
    <DuaCollection
      title="Après la lecture du Coran"
      titleAr="بعد تلاوة القرآن"
      list={khatmDuaList}
      path="/khatma"
      theme={t}
      index={i}
      dhikrId={d}
      onNavigate={(search) => void navigate({ to: "/khatma", search })}
      sections={{ apres: "Après chaque lecture", mushaf: "Duʿāʾ Khatm du Mushaf", nawawi: "Invocations d'an-Nawawī" }}
      extra={<KhatmContext />}
      note="La page « Duʿāʾ Khatm al-Qurʾān » du Mushaf n'est pas, dans son ensemble, une invocation transmise du Prophète ﷺ. Les invocations d'an-Nawawī sont son propre choix. Traductions en brouillon."
    />
  );
}

function KhatmContext() {
  return (
    <div className="surface-card mt-4 space-y-3 p-5">
      <h2 className="font-display text-base font-semibold text-foreground">À la fin du Coran entier</h2>
      <p className="text-sm leading-relaxed text-foreground">{khatmaCaution}</p>
      <p lang="ar" dir="rtl" className="font-arabic text-right text-lg leading-[2] text-foreground">
        {anasKhatmaPractice.textAr}
      </p>
      <p className="text-sm leading-relaxed text-foreground">{anasKhatmaPractice.translationFr}</p>
      <div className="flex items-center gap-1 text-xs text-muted-foreground">
        <span>Sunan al-Darimi {anasKhatmaPractice.hadithNumber}</span>
        <SourceInfo
          sourceTitle={anasKhatmaPractice.collection}
          sourceReference={anasKhatmaPractice.hadithNumber}
          sourceAuthor={anasKhatmaPractice.narrator}
          nature={anasKhatmaPractice.authenticityNote}
        />
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">{khatmaInvitation}</p>
    </div>
  );
}
