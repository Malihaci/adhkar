import { AutoTranslate } from "@/components/AutoTranslate";
import { SourceInfo } from "@/components/SourceInfo";

/**
 * « هداية الآيات » d'Aysar at-Tafāsīr (Abū Bakr Jābir al-Jazāʾirī) : texte
 * arabe tel quel ; en français, traduction automatique non officielle.
 * `show` : « fr » (traduction seule), « ar » (arabe seul) ou « both ».
 */
const AYSAR_INFO = (
  <SourceInfo
    title="À propos de ce texte"
    notes={<p>Traduction automatique, non officielle.</p>}
    sourceTitle="أيسر التفاسير لكلام العلي الكبير — هداية الآيات"
    sourceAuthor="Abū Bakr Jābir al-Jazāʾirī"
    editorialSource="QUL (Tarteel), ressource 507"
    nature="Texte arabe tel quel ; la traduction française est automatique et non relue."
  />
);

export function AysarHidayat({
  items,
  cachePrefix,
  show = "both",
  range,
}: {
  items: string[];
  /** Clé de cache des traductions (ex. « aysar:15:80 »). */
  cachePrefix: string;
  show?: "fr" | "ar" | "both";
  /** Āyāt couvertes, ex. « 15:80–84 » (le texte d'Aysar porte sur un groupe). */
  range?: string;
}) {
  if (!items.length) return null;
  return (
    <div className="space-y-2">
      {range && <p className="text-[11px] font-semibold text-primary">Āyāt {range}</p>}
      <ol className="space-y-2">
        {items.map((h, i) => (
          <li key={i} className="rounded-2xl border border-border bg-background p-3">
            {show !== "fr" && (
              <p lang="ar" dir="rtl" className="font-naskh text-right text-[1.1rem] leading-[2.1] text-foreground">
                {h}
              </p>
            )}
            {show !== "ar" && (
              <div className={show === "both" ? "mt-1 border-t border-border/40 pt-1.5" : ""}>
                <AutoTranslate
                  cacheKey={`${cachePrefix}:${i}`}
                  text={h}
                  sourceShown={show === "both"}
                  info={i === items.length - 1 ? AYSAR_INFO : undefined}
                  className={
                    show === "both"
                      ? "text-sm leading-relaxed text-muted-foreground"
                      : "text-[0.98rem] leading-[1.85] text-foreground"
                  }
                />
              </div>
            )}
          </li>
        ))}
      </ol>
      {show === "ar" && (
        <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
          Aysar at-Tafāsīr
          {AYSAR_INFO}
        </p>
      )}
    </div>
  );
}
