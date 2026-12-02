import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { HadithCard } from "@/components/HadithCard";
import { HADITH_COURT } from "@/data/hadith-court";

export const Route = createFileRoute("/hadith")({
  head: () => ({
    meta: [
      { title: "Hadiths — Al-Bukhārī" },
      {
        name: "description",
        content:
          "Hadiths courts d'Al-Bukhārī, avec leur leçon à retenir et une action à appliquer à partir d'aujourd'hui.",
      },
    ],
  }),
  component: HadithPage,
});

function HadithPage() {
  return (
    <AppShell title="Hadiths" subtitle="الأحاديث">
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Des hadiths courts d'Al-Bukhārī, avec ce qu'il faut en retenir et une action pour aujourd'hui.
        </p>
        {HADITH_COURT.map((h) => (
          <section key={h.n} className="rounded-2xl border border-border/60 bg-card px-4 py-4">
            <HadithCard h={h} />
          </section>
        ))}
      </div>
    </AppShell>
  );
}
