import { useEffect, useState, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { SourceInfo } from "@/components/SourceInfo";
import type { AyahDuJour, AyahPoint } from "@/data/ayah-du-jour";

/** Moitié de journée : avant midi = āyah du matin, après = āyah de l'après-midi. */
/** Titre selon l'heure : le soir, la même āyah que l'après-midi s'appelle « du soir ». */
function titleFor(h: number): string {
  if (h < 4) return "Āyah du jour";
  if (h < 12) return "Āyah du matin";
  if (h < 17) return "Āyah de l'après-midi";
  return "Āyah du soir";
}

function slotIndex(now: Date): { idx: number; afternoon: boolean } {
  const day = Math.floor(
    (Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(2026, 0, 1)) / 86_400_000,
  );
  const afternoon = now.getHours() >= 12;
  return { idx: day * 2 + (afternoon ? 1 : 0), afternoon };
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

function Section({ title, ar, p, tone, info }: { title: string; ar: string; p: AyahPoint; tone?: "primary"; info?: ReactNode }) {
  return (
    <div className={cn("rounded-xl px-3 py-2.5", tone === "primary" ? "border border-primary/20 bg-primary/5" : "bg-background/70")}>
      <p className={cn("text-[11px] font-semibold uppercase tracking-[0.12em]", tone === "primary" ? "text-primary" : "text-muted-foreground")}>
        {title} <span lang="ar" className="font-arabic normal-case tracking-normal">· {ar}</span>
      </p>
      <p className="mt-1.5 text-[13px] leading-snug text-foreground">
        {p.fr} {info}
      </p>
    </div>
  );
}

/**
 * Āyah du matin / de l'après-midi : une āyah courte qui a, dans « القرآن تدبر وعمل »,
 * une action et un conseil (arabe, français, Agir, Conseils). Une le matin, une autre
 * l'après-midi ; les āyāt se suivent de jour en jour. Données chargées à la
 * demande (fichier volumineux), mais présentes dans l'application (hors ligne).
 */
export function HomeAyah({ now }: { now: Date }) {
  const [list, setList] = useState<AyahDuJour[] | null>(null);
  const [open, setOpen] = useState(true);
  useEffect(() => {
    let alive = true;
    import("@/data/ayah-du-jour").then((m) => alive && setList(m.AYAT_DU_JOUR.filter(isShort)));
    return () => {
      alive = false;
    };
  }, []);
  const { idx } = slotIndex(now);
  const navigate = useNavigate();
  if (!list || list.length === 0) return null;
  const a = list[idx % list.length];
  const [surah, ayah] = a.key.split(":");
  const title = titleFor(now.getHours());
  const sourceInfo = (
    <SourceInfo
      title="Source du texte"
      notes={
        <p>
          « القرآن تدبر وعمل » (مركز المنهاج), page {a.page}. Traduction française : brouillon de l'application, à relire.
        </p>
      }
    />
  );

  return (
    <section aria-label={title} className="rounded-2xl border border-border/60 bg-muted/40 px-4 py-3">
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
          <p lang="ar" dir="rtl" className="py-2 text-center font-arabic text-[1.25rem] leading-[2.3] text-foreground">
            {a.ar}
          </p>
          <p className="text-[13px] leading-snug text-foreground">
            {a.fr}{" "}
            <SourceInfo
              title="À propos de cette āyah"
              notes={<p>Coran {a.key} (al-Baqara) · traduction de Muhammad Hamidullah.</p>}
              action={{
                label: `Voir la page ${a.page} du Mushaf`,
                onClick: () => navigate({ to: "/quran/page/$page", params: { page: String(a.page) } }),
              }}
            />
          </p>
          <Section title="Agir" ar="العمل بالآيات" p={a.amal[0]} tone="primary" info={sourceInfo} />
          <Section title="Conseils" ar="التوجيهات" p={a.tawjihat[0]} info={sourceInfo} />
          <div className="flex flex-wrap gap-2 border-t border-border/60 pt-2">
            <Link
              to="/etude/$surah/$ayah"
              params={{ surah, ayah }}
              className="rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-[12px] font-medium text-primary"
            >
              Étudier cette āyah
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
