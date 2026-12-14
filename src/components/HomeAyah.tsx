import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AyahDuJour, AyahPoint } from "@/data/ayah-du-jour";

/** Moitié de journée : avant midi = āyah du matin, après = āyah de l'après-midi. */
function slotIndex(now: Date): { idx: number; afternoon: boolean } {
  const day = Math.floor(
    (Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(2026, 0, 1)) /
      86_400_000,
  );
  const afternoon = now.getHours() >= 12;
  return { idx: day * 2 + (afternoon ? 1 : 0), afternoon };
}

/** Un point (méditation, action, conseil) : français d'abord, arabe de la source sur demande. */
function Point({ p }: { p: AyahPoint }) {
  const [ar, setAr] = useState(false);
  return (
    <div>
      <p className="text-[13px] leading-snug text-foreground">{p.fr}</p>
      {p.questionFr && (
        <p className="mt-1 text-[13px] italic leading-snug text-muted-foreground">{p.questionFr}</p>
      )}
      <button
        type="button"
        onClick={() => setAr((v) => !v)}
        className="mt-1 text-[11px] font-medium text-blue-600 underline-offset-2 hover:underline dark:text-blue-400"
      >
        {ar ? "Masquer la source en arabe" : "Source en arabe"}
      </button>
      {ar && (
        <p
          lang="ar"
          dir="rtl"
          className="mt-1 font-arabic text-[1rem] leading-[2.1] text-foreground"
        >
          {p.ar}
          {p.questionAr && <span className="mt-1 block text-muted-foreground">{p.questionAr}</span>}
        </p>
      )}
    </div>
  );
}

function Section({
  title,
  ar,
  points,
  tone,
}: {
  title: string;
  ar: string;
  points: AyahPoint[];
  tone?: "primary";
}) {
  if (points.length === 0) return null;
  return (
    <div
      className={cn(
        "rounded-xl px-3 py-2.5",
        tone === "primary" ? "border border-primary/20 bg-primary/5" : "bg-background/70",
      )}
    >
      <p
        className={cn(
          "text-[11px] font-semibold uppercase tracking-[0.12em]",
          tone === "primary" ? "text-primary" : "text-muted-foreground",
        )}
      >
        {title}{" "}
        <span lang="ar" className="font-arabic normal-case tracking-normal">
          · {ar}
        </span>
      </p>
      <div className="mt-1.5 space-y-2.5">
        {points.map((p) => (
          <Point key={p.ar.slice(0, 40)} p={p} />
        ))}
      </div>
    </div>
  );
}

/**
 * Āyah du matin / de l'après-midi : une āyah qui a, dans « القرآن تدبر وعمل »,
 * une méditation, une action et un conseil. Une le matin, une autre
 * l'après-midi ; les āyāt se suivent de jour en jour. Données chargées à la
 * demande (fichier volumineux), mais présentes dans l'application (hors ligne).
 */
export function HomeAyah({ now }: { now: Date }) {
  const [list, setList] = useState<AyahDuJour[] | null>(null);
  const [open, setOpen] = useState(true);
  const [more, setMore] = useState(false);
  useEffect(() => {
    let alive = true;
    import("@/data/ayah-du-jour").then((m) => alive && setList(m.AYAT_DU_JOUR));
    return () => {
      alive = false;
    };
  }, []);
  const { idx, afternoon } = slotIndex(now);
  useEffect(() => setMore(false), [idx]);
  if (!list || list.length === 0) return null;
  const a = list[idx % list.length];
  const [surah, ayah] = a.key.split(":");
  const title = afternoon ? "Āyah de l'après-midi" : "Āyah du matin";
  const tadabbur = more ? a.tadabbur : a.tadabbur.slice(0, 1);

  return (
    <section
      aria-label={title}
      className="rounded-2xl border border-border/60 bg-muted/40 px-4 py-3"
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground"
      >
        <span>{title}</span>
        <ChevronDown className={cn("size-4 shrink-0 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div className="mt-2 space-y-3">
          <p
            lang="ar"
            dir="rtl"
            className="py-2 text-center font-arabic text-[1.25rem] leading-[2.3] text-foreground"
          >
            {a.ar}
          </p>
          <div>
            <p className="text-[13px] leading-snug text-foreground">{a.fr}</p>
            <p className="mt-1.5 text-[11px] text-muted-foreground">
              Coran {a.key} (al-Baqara) · traduction de Muhammad Hamidullah
            </p>
          </div>

          <Section title="Méditation" ar="تدبر" points={tadabbur} />
          {a.tadabbur.length > 1 && (
            <button
              type="button"
              onClick={() => setMore((m) => !m)}
              className="-mt-1 text-[12px] font-medium text-primary"
            >
              {more ? "Moins de méditations" : `Autres méditations (${a.tadabbur.length - 1})`}
            </button>
          )}
          <Section title="Agir" ar="العمل بالآيات" points={a.amal} tone="primary" />
          <Section title="Conseils" ar="التوجيهات" points={a.tawjihat} />

          <p className="text-[11px] leading-snug text-muted-foreground">
            Source : « القرآن تدبر وعمل » (مركز المنهاج), page {a.page} ; auteur cité entre
            crochets. Traductions françaises : brouillon de l'application, à relire.
          </p>
          <div className="flex flex-wrap gap-2 border-t border-border/60 pt-2">
            <Link
              to="/etude/$surah/$ayah"
              params={{ surah, ayah }}
              className="rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-[12px] font-medium text-primary"
            >
              Étudier cette āyah
            </Link>
            <Link
              to="/quran/page/$page"
              params={{ page: String(a.page) }}
              className="rounded-full border border-border bg-background/60 px-3 py-1.5 text-[12px] font-medium text-foreground"
            >
              Page {a.page} du Mushaf
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
