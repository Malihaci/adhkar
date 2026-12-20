import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BookOpen, Hash, HandHeart, Heart, Moon, Repeat2, ShieldPlus, Sparkles, Sunrise, Swords, Wrench, X } from "lucide-react";

/**
 * Accueil : Matin/Soir en un geste, puis 4 grandes cartes (Favoris, Adhkār,
 * Duʿāʾ, Outils). Duʿāʾ et Outils ouvrent une courte feuille ; ces entrées ne
 * figurent plus dans la feuille Adhkār (un seul emplacement).
 */

const CARD =
  "surface-card flex min-h-[5.5rem] flex-col items-start justify-between gap-2 rounded-[20px] p-3.5 text-left transition duration-150 active:scale-[0.98]";

function MomentButton({
  to,
  label,
  arabic,
  pct,
  icon,
}: {
  to: "/matin" | "/soir";
  label: string;
  arabic: string;
  pct: number;
  icon: ReactNode;
}) {
  return (
    <Link
      to={to}
      aria-label={`${label} : ${pct} % fait`}
      className="surface-card relative flex min-h-[4.5rem] flex-1 items-center gap-3 overflow-hidden rounded-[20px] px-3.5 py-3 transition duration-150 active:scale-[0.98]"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary/10 text-primary [&_svg]:size-[22px]">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-[17px] font-semibold leading-tight text-foreground">{label}</span>
        <span lang="ar" dir="rtl" className="block text-left font-arabic text-[0.95rem] leading-[1.9] text-primary">
          {arabic}
        </span>
      </span>
      <span className="ml-auto text-[13px] font-semibold text-muted-foreground">{pct} %</span>
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-muted">
        <span className="block h-full bg-gold" style={{ width: `${pct}%` }} />
      </span>
    </Link>
  );
}

function CardBody({ icon, label, arabic }: { icon: ReactNode; label: string; arabic: string }) {
  return (
    <>
      <span className="grid size-10 place-items-center rounded-full bg-primary/10 text-primary [&_svg]:size-5">{icon}</span>
      <span className="block">
        <span className="block text-[16px] font-semibold leading-tight text-foreground">{label}</span>
        <span lang="ar" dir="rtl" className="block text-left font-arabic text-[0.9rem] leading-[1.9] text-muted-foreground">
          {arabic}
        </span>
      </span>
    </>
  );
}

type Row = { label: string; arabic: string; icon: ReactNode } & (
  | { to: "/duas-coran" | "/duas-proches" | "/compteur" | "/defis" }
  | { to: "/adhkar-adab"; g: string }
);

const DUAS: Row[] = [
  { label: "Duʿāʾ du Coran", arabic: "أدعية القرآن", icon: <BookOpen />, to: "/duas-coran" },
  { label: "Duʿāʾ pour les proches", arabic: "أدعية الأحبة", icon: <HandHeart />, to: "/duas-proches" },
  { label: "Ruqya", arabic: "الرقية الشرعية", icon: <ShieldPlus />, to: "/adhkar-adab", g: "ruqya" },
  { label: "Tasbīḥ, istighfār", arabic: "التسبيح", icon: <Repeat2 />, to: "/adhkar-adab", g: "tasbih" },
];
const OUTILS: Row[] = [
  { label: "Compteur", arabic: "العداد", icon: <Hash />, to: "/compteur" },
  { label: "Mes défis", arabic: "التحديات", icon: <Swords />, to: "/defis" },
];

function ListSheet({ title, rows, onClose }: { title: string; rows: Row[]; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[35] flex items-end bg-black/30" onClick={onClose}>
      <div
        role="dialog"
        aria-label={title}
        className="w-full rounded-t-3xl border-t border-border bg-card p-5 pb-28"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="grid size-11 place-items-center rounded-full border border-border"
          >
            <X className="size-4" />
          </button>
        </div>
        <ul className="space-y-2">
          {rows.map((r) => {
            const body = (
              <>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary [&_svg]:size-5">
                  {r.icon}
                </span>
                <span className="min-w-0 flex-1 text-[16px] font-semibold text-foreground">{r.label}</span>
                <span lang="ar" dir="rtl" className="shrink-0 font-arabic text-[1rem] leading-[1.9] text-primary">
                  {r.arabic}
                </span>
              </>
            );
            const cls = "surface-card flex min-h-[3.5rem] items-center gap-3 rounded-2xl px-3.5 py-2";
            return (
              <li key={r.label}>
                {"g" in r ? (
                  <Link to="/adhkar-adab" search={{ g: r.g }} onClick={onClose} className={cls}>
                    {body}
                  </Link>
                ) : (
                  <Link to={r.to} onClick={onClose} className={cls}>
                    {body}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export function HomeHubs({ morningPct, eveningPct }: { morningPct: number; eveningPct: number }) {
  const [open, setOpen] = useState<"duas" | "outils" | null>(null);
  return (
    <section aria-label="Raccourcis" className="space-y-2">
      <div className="flex gap-2">
        <MomentButton to="/matin" label="Matin" arabic="أذكار الصباح" pct={morningPct} icon={<Sunrise />} />
        <MomentButton to="/soir" label="Soir" arabic="أذكار المساء" pct={eveningPct} icon={<Moon />} />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Link to="/favoris" className={CARD}>
          <CardBody icon={<Heart />} label="Favoris" arabic="المفضلة" />
        </Link>
        <Link to="/adhkar-adab" className={CARD}>
          <CardBody icon={<Sparkles />} label="Adhkār" arabic="الأذكار" />
        </Link>
        <button type="button" onClick={() => setOpen("duas")} className={CARD}>
          <CardBody icon={<HandHeart />} label="Duʿāʾ" arabic="الأدعية" />
        </button>
        <button type="button" onClick={() => setOpen("outils")} className={CARD}>
          <CardBody icon={<Wrench />} label="Outils" arabic="أدوات" />
        </button>
      </div>
      {open === "duas" && <ListSheet title="Duʿāʾ" rows={DUAS} onClose={() => setOpen(null)} />}
      {open === "outils" && <ListSheet title="Outils" rows={OUTILS} onClose={() => setOpen(null)} />}
    </section>
  );
}
