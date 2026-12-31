import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { morningAdhkar, eveningAdhkar } from "@/data/adhkar";
import { useDailyProgress } from "@/lib/storage";
import { HomeHero } from "@/components/HomeHero";
import { HomeHadith } from "@/components/HomeHadith";
import { HomeDua } from "@/components/HomeDua";
import { HomeFasting } from "@/components/HomeFasting";
import { HomeIftar } from "@/components/HomeIftar";
import { InstallBanner } from "@/components/InstallBanner";
import { HomeAfterPrayer } from "@/components/HomeAfterPrayer";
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
      <HomeHero />
      <div className="relative -mt-12 space-y-3">
        <InstallBanner />
        <HomeFasting now={period.now} />
        <HomeIftar />
        {/* Action du moment, lecture du jour (Wird), marque-page. Les défis
            (Kahf du vendredi, dhikr) restent dessous quand ils existent. */}
        <HomeAfterPrayer now={period.now} timings={timings} />
        <HomeNow counts={progress.counts} moment={period.adhkar} />
        <div className="space-y-2 empty:hidden">
          <KahfChallengeCard />
          <DhikrChallengeCard />
        </div>

        <HomeAyah now={period.now} />
        <HomeHadith now={period.now} />
        <HomeDua now={period.now} />
      </div>

    </AppShell>
  );
}
