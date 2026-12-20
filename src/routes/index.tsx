import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { morningAdhkar, eveningAdhkar } from "@/data/adhkar";
import { useDailyProgress } from "@/lib/storage";
import { HomeHero } from "@/components/HomeHero";
import { HomeInspiration } from "@/components/HomeInspiration";
import { HomeFasting } from "@/components/HomeFasting";
import { HomeIftar } from "@/components/HomeIftar";
import { InstallBanner } from "@/components/InstallBanner";
import { HomeAfterPrayer } from "@/components/HomeAfterPrayer";
import { HomeHubs } from "@/components/HomeHubs";
import { HomeNow } from "@/components/HomeNow";
import { useDayPeriod } from "@/lib/dayPeriod";
import { HomeAyah } from "@/components/HomeAyah";
import { DhikrChallengeCard } from "@/components/DhikrChallengeCard";
import { KahfChallengeCard } from "@/components/KahfChallengeCard";
import { OnboardingModal } from "@/components/OnboardingModal";
import { usePreferences } from "@/lib/preferences";
import { usePrayerTimings } from "@/lib/prayerTimes";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Accueil — NurMaLiHa" },
      {
        name: "description",
        content: "Adhkâr, Coran, horaires de prière et lecture du jour.",
      },
      { property: "og:title", content: "NurMaLiHa — Accueil" },
      {
        property: "og:description",
        content: "Adhkâr, Coran, horaires de prière et lecture du jour.",
      },
    ],
  }),
  component: Index,
});

function computeProgress(
  list: { id: string; repetitions: number }[],
  counts: Record<string, number>,
) {
  const total = list.reduce((n, d) => n + d.repetitions, 0);
  const done = list.reduce((n, d) => n + Math.min(counts[d.id] ?? 0, d.repetitions), 0);
  return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
}

function Index() {
  const { progress } = useDailyProgress();
  const morning = computeProgress(morningAdhkar, progress.counts);
  const evening = computeProgress(eveningAdhkar, progress.counts);
  const { prefs, hydrated } = usePreferences();
  const { timings } = usePrayerTimings();
  const period = useDayPeriod(timings);

  return (
    <AppShell title="Accueil" homeHeader>
      {hydrated && !prefs.onboarded && <OnboardingModal />}
      <div className="space-y-3">
        <p lang="ar" dir="rtl" className="-mb-2 -mt-1 text-center font-arabic text-[0.85rem] leading-[2] text-muted-foreground">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>
        <HomeHero />
        <InstallBanner />
        <HomeFasting now={period.now} />
        <HomeIftar />
        {/* Accueil v2 : une action prioritaire + « Continuer ». Les défis
            (Kahf du vendredi, dhikr) restent dessous quand ils existent. */}
        <HomeAfterPrayer now={period.now} timings={timings} />
        <HomeHubs morningPct={morning.pct} eveningPct={evening.pct} />
        <HomeNow counts={progress.counts} moment={period.adhkar} />
        <div className="space-y-2 empty:hidden">
          <KahfChallengeCard />
          <DhikrChallengeCard />
        </div>

        {/* Āyah du moment, puis « Inspiration » (hadith ou dhikr). */}
        <HomeAyah now={period.now} />
        <HomeInspiration now={period.now} />

      </div>

    </AppShell>
  );
}
