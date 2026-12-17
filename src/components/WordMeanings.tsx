import { AutoTranslate } from "@/components/AutoTranslate";
import { SourceInfo } from "@/components/SourceInfo";

/**
 * « Sens des mots » (معاني الكلمات) de « القرآن تدبر وعمل » : le mot et son sens
 * en arabe, tels quels, puis une traduction française automatique (non
 * officielle) du sens. Utilisé dans « Méditer cette page » et dans Tadabbur.
 */
const WORDS_INFO = (
  <SourceInfo
    title="À propos de ce texte"
    notes={<p>Traduction automatique, non officielle.</p>}
    sourceTitle="القرآن تدبر وعمل — معاني الكلمات"
    editorialSource="مركز المنهاج"
    nature="Sens des mots en arabe, tels quels ; la traduction française est automatique et non relue."
  />
);

export function WordMeanings({
  items,
  cachePrefix,
  showFr = true,
}: {
  items: { word: string; meaning: string }[];
  /** Afficher la traduction française automatique (sinon arabe seul). */
  showFr?: boolean;
  /** Clé de cache des traductions (ex. « ta517-mots:p266 »). */
  cachePrefix: string;
}) {
  if (!items.length) return null;
  return (
    <div className="space-y-2">
      <ul className="space-y-2">
        {items.map((m, i) => (
          <li key={m.word} className="rounded-2xl border border-border bg-background p-3">
            <p lang="ar" dir="rtl" className="font-arabic text-lg font-bold leading-[2] text-gold">
              {m.word}
            </p>
            <p lang="ar" dir="rtl" className="font-arabic text-base leading-[2] text-foreground/90">
              {m.meaning}
            </p>
            {showFr && (
              <div className="mt-1 border-t border-border/40 pt-1.5">
                <AutoTranslate
                  cacheKey={`${cachePrefix}:${m.word}`}
                  text={`${m.word} : ${m.meaning}`}
                  info={i === items.length - 1 ? WORDS_INFO : undefined}
                  className="text-sm leading-relaxed text-muted-foreground"
                />
              </div>
            )}
          </li>
        ))}
      </ul>
      {!showFr && (
        <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
          Sens des mots — texte arabe de la source
          {WORDS_INFO}
        </p>
      )}
    </div>
  );
}
