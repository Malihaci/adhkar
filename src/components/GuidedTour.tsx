import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { readJSON, writeJSON } from "@/lib/storage";
import { TOURS, TOUR_DONE_KEY, TOUR_EVENT, type TourId, type TourStep } from "@/lib/tour";

interface FlatStep extends TourStep {
  tourIndex: number;
  tourCount: number;
  tourTitle: string;
  tourTitleAr: string;
}
interface Box {
  top: number;
  left: number;
  width: number;
  height: number;
}

const PAD = 6;
const BUBBLE_H = 300; // hauteur estimée pour choisir au-dessus / en dessous

function flatten(ids: TourId[]): FlatStep[] {
  const tours = ids.map((id) => TOURS.find((t) => t.id === id)).filter((t): t is (typeof TOURS)[number] => !!t);
  return tours.flatMap((t, ti) =>
    t.steps.map((s) => ({ ...s, tourIndex: ti, tourCount: tours.length, tourTitle: t.title, tourTitleAr: t.titleAr })),
  );
}

function routeOf(step: TourStep): string | undefined {
  if (!step.route) return undefined;
  const last = readJSON<number>("quran-last-page", 1) || 1;
  return step.route.replace("{last}", String(last));
}

/** Zone visible du bouton visé, ou null (absent, replié, hors écran). */
function measure(target: string | undefined): Box | null {
  if (!target) return null;
  const el = document.querySelector(`[data-tour="${target}"]`);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  if (r.width < 2 || r.height < 2) return null;
  if (r.bottom <= 0 || r.top >= window.innerHeight || r.right <= 0 || r.left >= window.innerWidth) return null;
  return { top: r.top, left: r.left, width: r.width, height: r.height };
}

const sameBox = (a: Box | null, b: Box | null) =>
  a === b || (!!a && !!b && a.top === b.top && a.left === b.left && a.width === b.width && a.height === b.height);

/**
 * Visite guidée globale (montée dans BottomNav) : se lance seule à la première
 * ouverture sur l'accueil, puis à la demande (Plus › Visite guidée).
 */
export function GuidedTour() {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [steps, setSteps] = useState<FlatStep[] | null>(null);
  const [i, setI] = useState(0);
  const [box, setBox] = useState<Box | null>(null);

  const start = (ids: TourId[]) => {
    const flat = flatten(ids);
    if (!flat.length) return;
    writeJSON("nav:bar-folded", false); // la barre du bas doit être visible
    setI(0);
    setBox(null);
    setSteps(flat);
  };
  const stop = () => {
    writeJSON(TOUR_DONE_KEY, true);
    setSteps(null);
    setBox(null);
  };

  // Lancement à la demande.
  useEffect(() => {
    const onStart = (e: Event) => {
      const ids = (e as CustomEvent<{ ids?: TourId[] }>).detail?.ids;
      start(ids?.length ? ids : TOURS.map((t) => t.id));
    };
    window.addEventListener(TOUR_EVENT, onStart);
    return () => window.removeEventListener(TOUR_EVENT, onStart);
  }, []);

  // Première ouverture : sur l'accueil, une seule fois.
  useEffect(() => {
    if (pathname !== "/" || readJSON<boolean>(TOUR_DONE_KEY, false) || steps) return;
    const t = setTimeout(() => start(TOURS.map((x) => x.id)), 1500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const step = steps?.[i];

  // Touche retour du téléphone : ferme la visite (la page revient en arrière comme d'habitude).
  const running = !!steps;
  useEffect(() => {
    if (!running) return;
    const onPop = () => stop();
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  // Va sur la bonne page puis suit le bouton visé (il peut apparaître après le chargement).
  useEffect(() => {
    if (!step) return;
    const path = routeOf(step);
    if (path) {
      const here = window.location.pathname.replace(/(.)\/$/, "$1");
      const onRoute = step.route?.includes("{last}") ? here.startsWith("/quran/page/") : here === path;
      if (!onRoute) navigate({ to: path as never });
    }
    let current: Box | null = null;
    const tick = () => {
      const next = measure(step.target);
      if (!sameBox(current, next)) {
        current = next;
        setBox(next);
      }
    };
    setBox(null);
    tick();
    const timer = setInterval(tick, 200);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const place = useMemo(() => {
    if (!box) return { top: "50%", transform: "translateY(-50%)" } as const;
    const below = window.innerHeight - (box.top + box.height) >= BUBBLE_H;
    return below
      ? ({ top: box.top + box.height + PAD + 12 } as const)
      : ({ bottom: window.innerHeight - box.top + PAD + 12 } as const);
  }, [box]);

  if (!steps || !step) return null;
  const last = i === steps.length - 1;

  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label="Visite guidée">
      {/* Bloque les appuis sur l'appli ; un appui sur le fond sombre ferme la visite. */}
      <div className="absolute inset-0" onClick={stop} />
      {box ? (
        <div
          aria-hidden
          className="pointer-events-none absolute rounded-2xl ring-2 ring-[var(--gold)] shadow-[0_0_0_9999px_rgba(0,0,0,0.6)]"
          style={{ top: box.top - PAD, left: box.left - PAD, width: box.width + PAD * 2, height: box.height + PAD * 2 }}
        />
      ) : (
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-black/60" />
      )}
      <div
        className="absolute inset-x-3 mx-auto max-w-sm rounded-2xl border border-border bg-card p-4 shadow-xl"
        style={place}
      >
        <button
          type="button"
          onClick={stop}
          aria-label="Fermer la visite guidée"
          className="absolute end-2 top-2 grid size-9 place-items-center rounded-full text-muted-foreground active:scale-95"
        >
          <X className="size-5" />
        </button>
        <p className="pe-8 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          Parcours {step.tourIndex + 1}/{step.tourCount} · {step.tourTitle}
        </p>
        <p lang="ar" dir="rtl" className="font-arabic text-sm leading-[2] text-muted-foreground">
          {step.tourTitleAr}
        </p>
        <h2 className="mt-2 font-display text-lg font-semibold text-foreground">{step.title}</h2>
        <p className="mt-1 text-[15px] leading-snug text-foreground">{step.fr}</p>
        <p lang="ar" dir="rtl" className="mt-2 font-arabic text-lg leading-[2.1] text-primary">
          {step.ar}
        </p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={stop}
            className="h-10 rounded-full px-3 text-sm font-medium text-muted-foreground active:scale-95"
          >
            Passer
          </button>
          <span className="text-xs tabular-nums text-muted-foreground">
            {i + 1} / {steps.length}
          </span>
          <div className="flex gap-2">
            {i > 0 && (
              <button
                type="button"
                onClick={() => setI(i - 1)}
                className="h-10 rounded-full border border-border px-4 text-sm font-semibold active:scale-95"
              >
                Précédent
              </button>
            )}
            <button
              type="button"
              onClick={() => (last ? stop() : setI(i + 1))}
              className="h-10 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground active:scale-95"
            >
              {last ? "Terminer" : "Suivant"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
