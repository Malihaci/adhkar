import { useEffect, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { duaListFor, type DuaMoment } from "@/data/dua-du-moment";
import { onAppReturn, pickNextEachTime } from "@/lib/rotation";
import { ListenButton } from "@/components/ListenButton";
import { ALL_ADHKAR } from "@/data/adhkar-occasions";
import { verseAudioUrl } from "@/lib/mushaf";
import type { ReadSegment } from "@/lib/readAloud";

/**
 * Lecture de la doua : arabe par l'audio existant (récitation d'al-Ghāmidī pour
 * une āyah, fichier enregistré pour un dhikr), sinon voix du téléphone — jamais
 * pour le Coran ; puis le français par la voix du téléphone.
 */
function duaSegments(item: DuaMoment): ReadSegment[] {
  const fr: ReadSegment = { text: item.french, lang: "fr" };
  const d = item.id.startsWith("app-")
    ? ALL_ADHKAR.find((x) => "app-" + x.id === item.id)
    : undefined;
  if (d?.verseKeys?.length) {
    return [
      ...d.verseKeys.map((k) => ({
        text: k,
        lang: "ar" as const,
        audioSrc: verseAudioUrl("ghamdi", k),
        audioOnly: true,
      })),
      fr,
    ];
  }
  if (d) return [{ text: item.arabic, lang: "ar", audioSrc: `/audio/adhkar/${d.id}.mp3` }, fr];
  const verse = /^Coran (\d{1,3}):(\d{1,3})(?![\d\s]*[-–])/.exec(item.source);
  if (verse) {
    return [
      {
        text: item.arabic,
        lang: "ar",
        audioSrc: verseAudioUrl("ghamdi", `${verse[1]}:${verse[2]}`),
        audioOnly: true,
      },
      fr,
    ];
  }
  // Doua tirée du Coran sans āyah unique identifiable : pas de voix de synthèse sur l'arabe.
  if (/Coran/i.test(item.source)) return [{ text: item.arabic, lang: "ar", audioOnly: true }, fr];
  return [{ text: item.arabic, lang: "ar" }, fr];
}

/** Formules de dhikr (louange, remémoration) qui ne sont pas des douas. */
const DHIKR_IDS = new Set(["hawqala", "hasbunallah"]);

/** Un adhkār de l'application (matin, soir, réveil…) est un dhikr, sauf les invocations tirées du Coran. */
function isDhikr(d: DuaMoment): boolean {
  return DHIKR_IDS.has(d.id) || (!!d.category && d.category !== "dua_coran");
}

/** Doua / dhikr du moment : change à chaque affichage de l'accueil, en
 * montrant d'abord ce qui a sa place maintenant et pas encore vu (vendredi :
 * prière sur le Prophète ﷺ). Tout le bloc se replie et se déploie avec la
 * flèche du titre ; les flèches précédente et suivante sont en bas du bloc. */
export function HomeDua({ now }: { now: Date }) {
  const [open, setOpen] = useState(true);
  const [offset, setOffset] = useState(0);
  const [startId, setStartId] = useState<string | null>(null);
  const list = duaListFor(now).filter((d) => d.kind === "dua");
  const n = list.length;
  // Choix fait une fois au montage (lecture du stockage local, côté client).
  // Nouveau choix à chaque affichage de l'accueil et à chaque retour dans l'application.
  useEffect(() => {
    const next = () => {
      const ids = duaListFor(new Date())
        .filter((d) => d.kind === "dua")
        .map((d) => d.id);
      setOffset(0);
      setStartId(ids[pickNextEachTime("dua", ids)] ?? null);
    };
    next();
    return onAppReturn(next);
  }, []);
  if (n === 0 || startId === null) return null;
  const start = Math.max(
    0,
    list.findIndex((d) => d.id === startId),
  );
  const item = list[(((start + offset) % n) + n) % n];
  const dhikr = isDhikr(item);
  return (
    <section
      aria-label={dhikr ? "Dhikr du moment" : "Doua du moment"}
      className="rounded-2xl border border-border/60 bg-muted/40 px-4 py-3"
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground"
      >
        <span>{dhikr ? "Dhikr du moment" : "Doua du moment"}</span>
        <ChevronDown className={cn("size-4 shrink-0 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div className="mt-2">
          <p
            lang="ar"
            dir="rtl"
            className="py-2 text-center font-arabic text-[1.2rem] leading-[2.2] text-foreground"
          >
            {item.arabic}
          </p>
          <p className="text-[13px] leading-snug text-foreground">{item.french}</p>
          <p className="mt-2 text-[11px] text-muted-foreground">{item.source}</p>
          {item.narrator && (
            <p className="mt-1 text-xs text-muted-foreground">Rapporté par {item.narrator}</p>
          )}
          <p className="mt-2 text-xs leading-snug text-muted-foreground">
            <span className="font-semibold text-foreground">Quand la dire et contexte : </span>
            {item.note}
          </p>
          {item.actions && item.actions.length > 0 && (
            <div className="mt-3 rounded-xl border border-primary/20 bg-primary/5 px-3 py-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                À mettre en pratique
              </p>
              <ul className="mt-1.5 space-y-1 text-[13px] leading-snug text-foreground">
                {item.actions.map((a) => (
                  <li key={a} className="flex gap-2">
                    <span
                      aria-hidden
                      className="mt-[7px] size-1.5 shrink-0 rounded-full bg-primary"
                    />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="mt-3 flex items-center justify-end gap-1 border-t border-border/60 pt-1.5">
        <ListenButton key={item.id} segments={() => duaSegments(item)} className="mr-1" />
        <button
          type="button"
          aria-label="Précédent"
          onClick={() => setOffset((o) => o - 1)}
          className="grid size-9 place-items-center rounded-full border border-border bg-background/60 text-primary active:scale-95"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          aria-label="Suivant"
          onClick={() => setOffset((o) => o + 1)}
          className="grid size-9 place-items-center rounded-full border border-border bg-background/60 text-primary active:scale-95"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </section>
  );
}
