import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { BookOpen, X } from "lucide-react";
import { BelowText } from "@/components/BelowPanel";
import { SourceInfo } from "@/components/SourceInfo";
import type { BelowSource } from "@/lib/preferences";
import type { Dhikr } from "@/data/adhkar";
import { cn } from "@/lib/utils";

const DIGITS = "٠١٢٣٤٥٦٧٨٩";
const arDigits = (n: string) => n.replace(/\d/g, (d) => DIGITS[Number(d)]);

/** Recueils connus → nom arabe (reconnus dans la référence ou le champ `collection`). */
const COLLECTIONS_AR: [RegExp, string][] = [
  [/bukh/i, "صحيح البخاري"],
  [/muslim/i, "صحيح مسلم"],
  [/tirmi/i, "جامع الترمذي"],
  [/d[aâā]w[uû]d/i, "سنن أبي داود"],
  [/ma[jḏd]ja|m[aā]jah|m[aā]ja/i, "سنن ابن ماجه"],
  [/nas[aâā]/i, "سنن النسائي"],
  [/darimi|dārimī/i, "سنن الدارمي"],
];

/** Source en arabe : uniquement ce qui est établi par les données (recueil + numéro). */
export function arabicSource(d: Dhikr): string | null {
  const hay = `${d.collection ?? ""} ${d.reference ?? ""}`;
  const names = COLLECTIONS_AR.filter(([re]) => re.test(hay)).map(([, n]) => n);
  if (d.category === "dua_coran" || d.verseKeys?.length) return null;
  const num = (d.hadithNumber ?? d.reference.match(/\b(\d{1,5})[a-z]?\b/)?.[1] ?? "").toString();
  if (d.id.startsWith("livre-")) {
    const base = "من كتاب «الأذكار والآداب» لعبد المحسن القاسم";
    return names.length ? `رواه ${names.join(" و")}${num && names.length === 1 ? ` (${arDigits(num)})` : ""} — ${base}` : base;
  }
  if (!names.length) return null;
  return `${names.join(" · ")}${num && names.length === 1 ? ` ${arDigits(num)}` : ""}`;
}

const AR_TAFSIRS: { id: BelowSource; label: string }[] = [
  { id: "saadi", label: "السعدي" },
  { id: "ibn-kathir", label: "ابن كثير" },
  { id: "muyassar", label: "الميسر" },
];

/**
 * Panneau « À propos » affiché juste sous le texte (arabe ou français),
 * à la place d'une feuille en bas d'écran. En arabe : source en arabe et, pour
 * les duʿāʾ du Coran, tafsīr (as-Saʿdī, Ibn Kathīr, al-Muyassar).
 */
export function DhikrInfoPanel({ dhikr, lang, onClose }: { dhikr: Dhikr; lang: "ar" | "fr"; onClose: () => void }) {
  const [tafsir, setTafsir] = useState<BelowSource>("saadi");
  const verseKey = dhikr.verseKeys?.[0];
  const isAr = lang === "ar";
  const src = isAr ? arabicSource(dhikr) : null;
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      dir={isAr ? "rtl" : "ltr"}
      lang={isAr ? "ar" : "fr"}
      className="relative mt-2 space-y-3 rounded-2xl border border-border bg-muted/40 p-4 text-sm leading-relaxed text-foreground"
    >
      <button
        onClick={onClose}
        aria-label={isAr ? "إغلاق" : "Fermer"}
        className={cn("absolute top-2 grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-muted", isAr ? "left-2" : "right-2")}
      >
        <X className="size-4" />
      </button>
      <p className={cn("text-xs font-bold text-primary", isAr ? "font-arabic pl-8 text-base" : "pr-8 uppercase tracking-wide")}>
        {isAr ? "حول هذا الذكر" : "À propos de ce dhikr"}
      </p>

      {isAr ? (
        <>
          {src && <p className="font-arabic text-base leading-loose">{src}</p>}
          {verseKey && (
            <div className="space-y-2">
              <div className="flex flex-wrap gap-1.5">
                {AR_TAFSIRS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTafsir(t.id)}
                    aria-pressed={tafsir === t.id}
                    className={cn(
                      "rounded-full border px-3 py-1 font-arabic text-sm",
                      tafsir === t.id ? "border-primary bg-primary/10 font-bold text-primary" : "border-border",
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <BelowText verseKey={verseKey} source={tafsir} size="normal" clamp={700} />
            </div>
          )}
          {!src && !verseKey && (
            <p className="font-arabic text-base text-muted-foreground">لا توجد معلومات إضافية بالعربية لهذا الذكر.</p>
          )}
        </>
      ) : (
        <>
          {/* Le récit du livre est déjà dans le texte : on ne le répète pas. */}
          {!dhikr.bookFr && dhikr.explanation && <p>{dhikr.explanation}</p>}
          {(dhikr.translationStatus === "draft" || dhikr.bookFr) && (
            <p className="text-xs italic text-muted-foreground">Traduction française : brouillon, à relire.</p>
          )}
          {dhikr.merits && <p>{dhikr.merits}</p>}
          {verseKey && (() => {
            const [sura, ayah] = verseKey.split(":");
            return (
              <Link
                to="/etude/$surah/$ayah"
                params={{ surah: sura, ayah }}
                className="flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/8 px-3 py-2.5 text-sm font-semibold text-primary"
              >
                <BookOpen className="size-4" /> Étudier l'āyah {sura}:{ayah} dans le Mushaf
              </Link>
            );
          })()}
          <div className="flex items-center gap-1 border-t border-border pt-3 text-xs text-muted-foreground">
            <span>{dhikr.reference}</span>
            {dhikr.collection && (
              <SourceInfo
                sourceTitle={dhikr.collection}
                sourceReference={dhikr.hadithNumber}
                sourceAuthor={dhikr.narrator}
                authenticity={
                  dhikr.authenticityGrade
                    ? `${dhikr.authenticityGrade}${dhikr.authenticityGrader ? " — " + dhikr.authenticityGrader : ""}`
                    : undefined
                }
                nature={dhikr.evidenceSummaryFr}
              />
            )}
          </div>
        </>
      )}
    </div>
  );
}
