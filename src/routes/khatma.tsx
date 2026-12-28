import { createFileRoute } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { SourceInfo } from "@/components/SourceInfo";
import {
  afterReadingDua,
  anasKhatmaPractice,
  khatmaCaution,
  khatmaInvitation,
  nawawiKhatmDuas,
} from "@/data/khatma";

export const Route = createFileRoute("/khatma")({
  head: () => ({
    meta: [
      { title: "Après la lecture du Coran — بعد تلاوة القرآن" },
      {
        name: "description",
        content:
          "L'invocation après la lecture du Coran, et ce que les sources établissent sur la fin de lecture complète.",
      },
    ],
  }),
  component: KhatmaPage,
});

function KhatmaPage() {
  return (
    <AppShell title="Après la lecture du Coran" subtitle="بعد تلاوة القرآن">
      <div className="space-y-4">
        <div className="surface-card space-y-3 p-5">
          <h2 className="font-display text-base font-semibold text-foreground">Après chaque lecture</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{afterReadingDua.context}</p>
          <p lang="ar" dir="rtl" className="font-arabic text-right text-2xl leading-[2.2] text-primary">
            {afterReadingDua.arabic}
          </p>
          <p className="text-sm italic leading-relaxed text-muted-foreground">{afterReadingDua.phonetic}</p>
          <p className="text-sm leading-relaxed text-foreground">{afterReadingDua.translationFr}</p>
          <p className="border-t border-border/60 pt-2 text-xs text-muted-foreground">
            {afterReadingDua.reference} · {afterReadingDua.grade}
          </p>
        </div>

        <h2 className="px-1 pt-2 font-display text-base font-semibold text-foreground">
          À la fin du Coran entier (khatm)
        </h2>
        <div className="surface-card space-y-3 p-5">
          <p className="text-sm leading-relaxed text-foreground">{khatmaCaution}</p>
        </div>

        <div className="surface-card space-y-3 p-5">
          <div className="flex items-center gap-2">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/12 text-primary">
              <BookOpen className="size-4" />
            </span>
            <h2 className="font-display text-base font-semibold text-foreground">
              Une pratique rapportée d'Anas ibn Malik (رضي الله عنه)
            </h2>
          </div>
          <p
            lang="ar"
            dir="rtl"
            className="font-arabic text-right text-lg leading-[2] text-foreground"
          >
            {anasKhatmaPractice.textAr}
          </p>
          <p className="text-sm leading-relaxed text-foreground">
            {anasKhatmaPractice.translationFr}
          </p>
          <div className="flex items-center gap-1 border-t border-border/60 pt-2 text-xs text-muted-foreground">
            <span>
              Pratique rapportée d'Anas ibn Malik (رضي الله عنه) — Sunan al-Darimi{" "}
              {anasKhatmaPractice.hadithNumber}
            </span>
            <SourceInfo
              sourceTitle={anasKhatmaPractice.collection}
              sourceReference={anasKhatmaPractice.hadithNumber}
              sourceAuthor={anasKhatmaPractice.narrator}
              nature={anasKhatmaPractice.authenticityNote}
            />
          </div>
        </div>

        <div className="surface-card space-y-2 p-5">
          <p className="text-sm leading-relaxed text-foreground">{khatmaInvitation}</p>
        </div>

        <h2 className="px-1 pt-2 font-display text-base font-semibold text-foreground">
          Les invocations proposées par an-Nawawī
        </h2>
        <p className="px-1 text-sm leading-relaxed text-muted-foreground">
          Dans at-Tibyān, an-Nawawī (m. 676 H) recommande d'invoquer après le khatm et propose ces invocations. Ce n'est pas
          une formule transmise du Prophète ﷺ : chacun peut invoquer avec ses propres mots. Traductions en brouillon.
        </p>
        {nawawiKhatmDuas.map((d) => (
          <div key={d.title} className="surface-card space-y-2 p-5">
            <h3 className="font-display text-sm font-semibold text-foreground">{d.title}</h3>
            <p lang="ar" dir="rtl" className="font-arabic text-right text-xl leading-[2.2] text-primary">
              {d.arabic}
            </p>
            <p className="text-sm leading-relaxed text-foreground">{d.translationFr}</p>
          </div>
        ))}
        <p className="px-1 text-xs leading-relaxed text-muted-foreground">
          Source : an-Nawawī, at-Tibyān fī ādāb ḥamalat al-Qurʾān, p. 160-162. Quant à la longue invocation attribuée à Ibn
          Taymiyya, imprimée dans certains Mushaf, Ibn Bāz dit ne pas connaître la véracité de cette attribution et ne l'avoir
          trouvée dans aucun de ses livres (Majmūʿ Fatāwā, 11/358).
        </p>
      </div>
    </AppShell>
  );
}
