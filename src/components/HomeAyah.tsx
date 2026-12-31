import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Check, ChevronRight, MoreHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { HOME_BTN, HOME_BTN_SOFT, HOME_BTN_TEXT, HOME_CARD } from "@/lib/homeStyle";
import { useLocalState } from "@/lib/storage";
import { SourceInfo } from "@/components/SourceInfo";
import { SURAH_NAMES } from "@/data/surah-names";
import type { AyahDuJour, AyahPoint } from "@/data/ayah-du-jour";

/** Titre selon l'heure : le soir, la même āyah que l'après-midi s'appelle « du soir ». */
function titleFor(h: number): string {
  if (h < 4) return "Āyah du jour";
  if (h < 12) return "Āyah du matin";
  if (h < 17) return "Āyah de l'après-midi";
  return "Āyah du soir";
}

function slotIndex(now: Date): number {
  const day = Math.floor(
    (Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(2026, 0, 1)) / 86_400_000,
  );
  return day * 2 + (now.getHours() >= 12 ? 1 : 0);
}

/** Āyāt courtes seulement : l'accueil doit se lire en quelques secondes. */
const MAX_AR = 330;
const MAX_FR = 330;
const MAX_POINT = 200;
function isShort(a: AyahDuJour): boolean {
  return (
    a.ar.length <= MAX_AR &&
    a.fr.length <= MAX_FR &&
    a.amal.length > 0 &&
    a.tawjihat.length > 0 &&
    a.amal[0].fr.length <= MAX_POINT &&
    a.tawjihat[0].fr.length <= MAX_POINT
  );
}

type Step = "understand" | "act" | "tips";

const STEP_LABEL: Record<Step, string> = { understand: "Comprendre", act: "Agir", tips: "Conseils" };
const STEP_AR: Record<Step, string> = { understand: "الوقفات التدبرية", act: "العمل بالآيات", tips: "التوجيهات" };

function pointOf(a: AyahDuJour, s: Step): AyahPoint | undefined {
  return s === "understand" ? a.tadabbur[0] : s === "act" ? a.amal[0] : a.tawjihat[0];
}

/**
 * Āyah du matin / de l'après-midi, version accueil v2 : une carte compacte
 * (arabe, traduction, Comprendre · Agir · Voir plus). Comprendre / Agir ouvrent
 * UNE feuille en trois étapes (Comprendre → Agir → Conseils) à la place des
 * anciens blocs superposés ; « Voir plus » mène à l'étude complète de l'āyah.
 * Sources : « القرآن تدبر وعمل » (517) ; traductions des points = brouillon.
 */
export function HomeAyah({ now }: { now: Date }) {
  const [list, setList] = useState<AyahDuJour[] | null>(null);
  const [step, setStep] = useState<Step | null>(null);
  // « … » après la traduction : affiche Comprendre · Agir · Voir plus.
  const [actionsFor, setActionsFor] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    import("@/data/ayah-du-jour").then((m) => alive && setList(m.AYAT_DU_JOUR.filter(isShort)));
    return () => {
      alive = false;
    };
  }, []);
  const navigate = useNavigate();
  const [done, setDone] = useLocalState<Record<string, boolean>>("adhkar:ayah-done", {});

  useEffect(() => {
    if (!step) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setStep(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  if (!list || list.length === 0) return null;
  const a = list[slotIndex(now) % list.length];
  const [surah, ayah] = a.key.split(":");
  const title = titleFor(now.getHours());
  const surahName = SURAH_NAMES[Number(surah) - 1] ?? "";
  const steps = (["understand", "act", "tips"] as Step[]).filter((s) => !!pointOf(a, s));
  const hasUnderstand = steps.includes("understand");
  const isDone = !!done[a.key];

  const pointInfo = (
    <SourceInfo
      title="Source du texte"
      notes={
        <p>
          « القرآن تدبر وعمل » (مركز المنهاج), page {a.page}. Traduction française : brouillon de l'application, à relire.
        </p>
      }
    />
  );

  const current = step ?? steps[0];
  const idx = steps.indexOf(current);
  const nextStep = steps[idx + 1];
  const point = pointOf(a, current);

  return (
    <section aria-label={title} className={cn(HOME_CARD, "px-5 pb-4 pt-5")}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{title}</p>
      </div>
      <p lang="ar" dir="rtl" className="py-3 text-center font-arabic text-[1.35rem] leading-[2.3] text-foreground">
        {a.ar}
      </p>
      <p className="text-[15px] leading-snug text-foreground">
        {a.fr}{" "}
        <SourceInfo
          label={`${surahName} ${a.key}`}
          title="À propos de cette āyah"
          notes={<p>Coran {a.key} ({surahName}) · traduction de Muhammad Hamidullah.</p>}
          action={{
            label: `Voir la page ${a.page} du Mushaf`,
            onClick: () => navigate({ to: "/quran/page/$page", params: { page: String(a.page) } }),
          }}
        />{" "}
        <button
          type="button"
          aria-expanded={actionsFor === a.key}
          aria-label="Comprendre, agir, voir plus"
          onClick={() => setActionsFor(actionsFor === a.key ? null : a.key)}
          className="inline-grid size-9 place-items-center rounded-full align-middle text-primary active:bg-primary/10"
        >
          <MoreHorizontal className="size-5" />
        </button>
      </p>
      {actionsFor === a.key && (
        <div className="mt-4 grid grid-cols-[1fr_1fr_auto] items-center gap-2">
          {hasUnderstand ? (
            <button type="button" onClick={() => setStep("understand")} className={HOME_BTN_SOFT}>
              Comprendre
            </button>
          ) : (
            <span />
          )}
          <button type="button" onClick={() => setStep("act")} className={HOME_BTN}>
            Agir
          </button>
          <Link to="/etude/$surah/$ayah" params={{ surah, ayah }} className={HOME_BTN_TEXT}>
            Voir plus
          </Link>
        </div>
      )}

      {step && point && (
        <div className="fixed inset-0 z-[60] bg-black/40" onClick={() => setStep(null)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Āyah ${a.key}`}
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-0 bottom-0 mx-auto flex max-h-[88dvh] max-w-3xl flex-col rounded-t-[28px] border-t border-border bg-card shadow-[var(--shadow-elevated)]"
          >
            <div className="flex items-center justify-between px-5 pb-1 pt-4">
              <p className="text-[15px] font-semibold text-foreground">
                Āyah {a.key} <span className="font-normal text-muted-foreground">· {surahName}</span>
              </p>
              <button
                type="button"
                aria-label="Fermer"
                onClick={() => setStep(null)}
                className="grid size-11 place-items-center rounded-full text-muted-foreground active:scale-95"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="overflow-y-auto px-5 pb-3">
              <p lang="ar" dir="rtl" className="py-2 text-center font-arabic text-[1.25rem] leading-[2.3] text-foreground">
                {a.ar}
              </p>
              <div role="tablist" aria-label="Étapes" className={cn("mt-2 grid gap-1 rounded-full bg-muted p-1", steps.length === 3 ? "grid-cols-3" : steps.length === 2 ? "grid-cols-2" : "grid-cols-1")}>
                {steps.map((s) => (
                  <button
                    key={s}
                    type="button"
                    role="tab"
                    aria-selected={s === current}
                    onClick={() => setStep(s)}
                    className={cn(
                      "h-11 rounded-full text-[15px] font-semibold transition",
                      s === current
                        ? "border border-primary/25 bg-[color-mix(in_srgb,var(--primary)_24%,var(--card))] text-foreground"
                        : "text-muted-foreground",
                    )}
                  >
                    {STEP_LABEL[s]}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-primary">
                {STEP_LABEL[current]} <span lang="ar" className="font-arabic normal-case tracking-normal">· {STEP_AR[current]}</span>
              </p>
              <p className="mt-1.5 text-[16px] leading-relaxed text-foreground">
                {point.fr} {pointInfo}
              </p>
              {current === "act" && (
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isDone}
                  onClick={() => setDone({ ...done, [a.key]: !isDone })}
                  className={cn(
                    "mt-4 flex min-h-12 w-full items-center gap-3 rounded-2xl border px-3 py-2 text-left text-[15px] font-medium transition",
                    isDone ? "border-primary/30 bg-primary/10 text-foreground" : "border-border bg-background text-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-6 shrink-0 place-items-center rounded-md border-2",
                      isDone ? "border-primary bg-primary text-primary-foreground" : "border-primary/60",
                    )}
                  >
                    {isDone && <Check className="size-4" />}
                  </span>
                  Je l'ai mis en pratique
                </button>
              )}
            </div>
            <div className="border-t border-border/60 px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3">
              <button
                type="button"
                onClick={() => (nextStep ? setStep(nextStep) : setStep(null))}
                className={cn(HOME_BTN, "h-[52px] w-full text-[17px]")}
              >
                {nextStep ? `Suivant : ${STEP_LABEL[nextStep]}` : "Terminer"}
                {nextStep && <ChevronRight className="size-5" aria-hidden />}
              </button>
              <Link
                to="/etude/$surah/$ayah"
                params={{ surah, ayah }}
                className="mt-1 flex min-h-11 items-center justify-center text-[14px] font-medium text-primary"
              >
                Étudier toute l'āyah : tafsīrs, révélation, hadiths
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
