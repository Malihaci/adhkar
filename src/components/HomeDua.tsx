import { useEffect, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Repeat } from "lucide-react";
import { cn } from "@/lib/utils";
import { dhikrListFor, slotOf, type DuaMoment } from "@/data/dua-du-moment";
import { onAppReturn, pickNextEachTime } from "@/lib/rotation";
import { ListenButton } from "@/components/ListenButton";
import { SourceInfo } from "@/components/SourceInfo";
import { fmtSource } from "@/lib/sourceFmt";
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
  const d = item.id.startsWith("app-") ? ALL_ADHKAR.find((x) => "app-" + x.id === item.id) : undefined;
  if (d?.verseKeys?.length) {
    return [...d.verseKeys.map((k) => ({ text: k, lang: "ar" as const, audioSrc: verseAudioUrl("ghamdi", k), audioOnly: true })), fr];
  }
  if (d) return [{ text: item.arabic, lang: "ar", audioSrc: `/audio/adhkar/${d.id}.mp3` }, fr];
  const verse = /^Coran (\d{1,3}):(\d{1,3})(?![\d\s]*[-–])/.exec(item.source);
  if (verse) {
    return [{ text: item.arabic, lang: "ar", audioSrc: verseAudioUrl("ghamdi", `${verse[1]}:${verse[2]}`), audioOnly: true }, fr];
  }
  // Doua tirée du Coran sans āyah unique identifiable : pas de voix de synthèse sur l'arabe.
  if (/Coran/i.test(item.source)) return [{ text: item.arabic, lang: "ar", audioOnly: true }, fr];
  return [{ text: item.arabic, lang: "ar" }, fr];
}

const TITLES: Record<string, string> = {
  morning: "Dhikr du matin",
  reveil: "Au réveil",
  evening: "Dhikr du soir",
  coucher: "Avant de dormir",
  apres_priere: "Après la prière",
};

/** Dhikr du moment : adhkār du matin le matin, du soir le soir (voir
 * `dhikrListFor`), un nouveau à chaque affichage de l'accueil, sans répéter
 * tant que tous ceux du moment n'ont pas été vus. Le bloc se replie avec la
 * flèche du titre ; précédent / suivant sont en bas. */
export function HomeDua({ now, embedded = false }: { now: Date; embedded?: boolean }) {
  const [open, setOpen] = useState(false);
  const [offset, setOffset] = useState(0);
  const [startId, setStartId] = useState<string | null>(null);
  const list = dhikrListFor(now);
  const n = list.length;
  // Choix fait une fois au montage (lecture du stockage local, côté client).
  // Nouveau choix à chaque affichage de l'accueil et à chaque retour dans l'application.
  useEffect(() => {
    const next = () => {
      const t = new Date();
      const ids = dhikrListFor(t).map((d) => d.id);
      setOffset(0);
      // Une mémoire des déjà vus par moment (matin, soir…), pour ne pas répéter.
      setStartId(ids[pickNextEachTime("dhikr-" + slotOf(t), ids)] ?? null);
    };
    next();
    return onAppReturn(next);
  }, []);
  if (n === 0 || startId === null) return null;
  const start = Math.max(0, list.findIndex((d) => d.id === startId));
  const item = list[(((start + offset) % n) + n) % n];
  // Le moment (« à faire le soir »…) est déjà dans le titre : on ne garde que le nombre de répétitions.
  const repeat = item.actions?.find((x) => /^À répéter/.test(x));
  return (
    <section
      aria-label="Dhikr du moment"
      className={embedded ? undefined : "rounded-[28px] border border-primary/15 bg-[color-mix(in_srgb,var(--primary)_8%,var(--card))] px-5 py-4"}
    >
      {!embedded && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-2 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground"
        >
          <span>{TITLES[item.category ?? ""] ?? "Dhikr du moment"}</span>
          <ChevronDown className={cn("size-4 shrink-0 transition-transform", open && "rotate-180")} />
        </button>
      )}

      {(open || embedded) && (
        <div className={embedded ? undefined : "mt-2"}>
          <p lang="ar" dir="rtl" className="py-2 text-center font-arabic text-[1.2rem] leading-[2.2] text-foreground">
            {item.arabic}
          </p>
          <p className="text-[13px] leading-snug text-foreground">
            {item.french}{" "}
            <SourceInfo
              title="Source et contexte"
              notes={
                <>
                  <p>{fmtSource(item.source)}</p>
                  {item.narrator && <p>Rapporté par {item.narrator}.</p>}
                  {item.note && <p>{item.note}</p>}
                </>
              }
            />
          </p>
          {repeat && (
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[12px] font-medium text-primary">
              <Repeat className="size-3.5" aria-hidden />
              {repeat}
            </p>
          )}
        </div>
      )}

      {(open || embedded) && (
      <div className="mt-3 flex items-center justify-end gap-1 border-t border-border/60 pt-1.5">
        <ListenButton key={item.id} segments={() => duaSegments(item)} className="mr-1" />
        <button
          type="button"
          aria-label="Précédent"
          onClick={() => setOffset((o) => o - 1)}
          className="grid size-11 place-items-center rounded-full border border-primary/25 bg-[color-mix(in_srgb,var(--primary)_24%,var(--card))] text-foreground active:scale-95"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          aria-label="Suivant"
          onClick={() => setOffset((o) => o + 1)}
          className="grid size-11 place-items-center rounded-full border border-primary/25 bg-[color-mix(in_srgb,var(--primary)_24%,var(--card))] text-foreground active:scale-95"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
      )}
    </section>
  );
}
