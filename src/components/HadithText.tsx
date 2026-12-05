import type { ReactNode } from "react";

/**
 * Met en valeur le corps du hadith (les paroles rapportées) : dans les textes sources,
 * il est entre guillemets — `"…"` en arabe, `« … »` en français. Un guillemet ouvrant
 * sans fermant (cas fréquent dans la source) met en valeur jusqu'à la fin du texte.
 * `whole` : le texte ne contient que le corps (pas de chaîne de transmission).
 */
const MATN = "font-bold text-primary";

function splitArabic(text: string): ReactNode[] {
  const parts = text.split('"');
  return parts.map((p, i) =>
    i % 2 === 1 ? (
      <strong key={i} className={MATN}>{`"${p}${i < parts.length - 1 ? '"' : ""}`}</strong>
    ) : (
      p
    ),
  );
}

function splitFrench(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let depth = 0;
  let buf = "";
  let k = 0;
  const flush = (bold: boolean) => {
    if (!buf) return;
    out.push(bold ? <strong key={k++} className={MATN}>{buf}</strong> : buf);
    buf = "";
  };
  for (const ch of text) {
    if (ch === "«") {
      if (depth === 0) flush(false);
      depth++;
      buf += ch;
    } else if (ch === "»" && depth > 0) {
      buf += ch;
      depth--;
      if (depth === 0) flush(true);
    } else buf += ch;
  }
  flush(depth > 0);
  return out;
}

export function HadithText({ text, lang, whole }: { text: string; lang: "ar" | "fr"; whole?: boolean }) {
  const hasQuote = lang === "ar" ? text.includes('"') : text.includes("«");
  if (!hasQuote) return <>{whole ? <strong className={MATN}>{text}</strong> : text}</>;
  return <>{lang === "ar" ? splitArabic(text) : splitFrench(text)}</>;
}
