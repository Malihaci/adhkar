import { useState } from "react";
import { cn } from "@/lib/utils";
import { HOME_CARD } from "@/lib/homeStyle";
import { HomeHadith } from "@/components/HomeHadith";
import { HomeDua } from "@/components/HomeDua";

type Tab = "hadith" | "dhikr";

/**
 * Accueil v2 : « Inspiration » = UNE carte avec un sélecteur Hadith / Dhikr à la
 * place de deux cartes séparées. Les deux contenus restent montés (masqués) :
 * leur rotation « un nouveau à chaque affichage » continue de fonctionner.
 */
export function HomeInspiration({ now }: { now: Date }) {
  const [tab, setTab] = useState<Tab>("hadith");
  return (
    <section aria-label="Inspiration" className={cn(HOME_CARD, "px-5 pb-4 pt-5")}>
      <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Inspiration</p>
      <div role="tablist" aria-label="Inspiration" className="mt-3 grid grid-cols-2 gap-1 rounded-full bg-[color-mix(in_srgb,var(--primary)_10%,var(--card))] p-1">
        {(["hadith", "dhikr"] as Tab[]).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={cn(
              "h-11 rounded-full text-[15px] font-semibold transition",
              tab === t
                ? "border border-primary/25 bg-[color-mix(in_srgb,var(--primary)_24%,var(--card))] text-foreground"
                : "text-muted-foreground",
            )}
          >
            {t === "hadith" ? "Hadith" : "Dhikr"}
          </button>
        ))}
      </div>
      <div className="mt-3">
        <div hidden={tab !== "hadith"}>
          <HomeHadith now={now} embedded />
        </div>
        <div hidden={tab !== "dhikr"}>
          <HomeDua now={now} embedded />
        </div>
      </div>
    </section>
  );
}
