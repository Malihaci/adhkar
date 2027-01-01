import { useEffect, useState } from "react";
import { DhikrChallengeCard } from "@/components/DhikrChallengeCard";
import { KahfChallengeCard } from "@/components/KahfChallengeCard";
import { isFriday } from "@/lib/dhikrCounter";
import { useKahfChallenge } from "@/lib/kahfChallenge";

/** Une seule carte pour les défis (Al-Kahf, dhikr) ; masquée quand il n'y en a aucun. */
export function HomeChallenges() {
  const { active } = useKahfChallenge();
  const [friday, setFriday] = useState(false);
  useEffect(() => setFriday(isFriday()), []);
  return (
    <section className="surface-card hidden overflow-hidden rounded-[24px] has-[a]:block">
      <p className="px-4 pt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b0603f] dark:text-[#e59a7c]">
        {active || friday ? "Vendredi" : "Mon défi"}
      </p>
      <div className="divide-y divide-border/70 [&>a]:rounded-none [&>a]:border-0 [&>a]:bg-transparent [&>a]:shadow-none">
        <KahfChallengeCard />
        <DhikrChallengeCard />
      </div>
    </section>
  );
}
