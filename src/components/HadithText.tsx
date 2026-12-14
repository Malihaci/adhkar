import type { ReactNode } from "react";

/**
 * Met en valeur le corps du hadith (matn), en gras et en vert ; la chaîne de
 * transmission (حدثنا، عن، أخبرنا…) reste en texte normal.
 *  1. Paroles entre guillemets : `"…"` en arabe, `« … »` en français.
 *  2. Sans guillemets (récit) : en arabe, le corps commence après le dernier
 *     maillon de la chaîne (حدثنا / أخبرنا / عن / سمعت…) placé avant la première
 *     mention du Prophète ﷺ, et après le « قال / قالت » qui le suit ; en
 *     français, après « Rapporté par … : ».
 * Un guillemet ouvrant sans fermant met en valeur jusqu'à la fin du texte.
 * `whole` : le texte ne contient que le corps (pas de chaîne de transmission).
 * Le texte n'est jamais modifié : seul le style change.
 */
const MATN = "font-bold text-emerald-700 dark:text-emerald-400";

const strong = (key: number | string, t: string) => (
  <strong key={key} className={MATN}>
    {t}
  </strong>
);

/** Mot arabe comparé sans tenir compte des voyelles ni du tatwīl. */
const DIAC = "[\\u0610-\\u061A\\u064B-\\u065F\\u0670\\u06D6-\\u06ED\\u0640\\u200F\\u200E]*";
const loose = (w: string) =>
  [...w]
    .map((c) => (c === "ا" ? "[اأإآٱ]" : c === "ى" ? "[ىي]" : c === "ي" ? "[يى]" : c))
    .join(DIAC) + DIAC;
const wordRe = (words: string[]) =>
  new RegExp(`(?:^|[\\s،,.:"(])(?:${words.map(loose).join("|")})(?=[\\s،,.:"]|$)`, "gu");

const CHAIN = wordRe([
  "حدثنا",
  "حدثني",
  "اخبرنا",
  "اخبرني",
  "انبانا",
  "عن",
  "سمعت",
  "سمع",
  "ان رسول",
]);
const QALA = wordRe(["قال", "قالت", "يقول", "انه", "انها", "ان"]);
const PROPHET = new RegExp(`${loose("النبي")}|${loose("رسول")}${DIAC}\\s*${loose("الله")}`, "u");

/** Début du corps d'un hadith arabe sans guillemets, ou -1. */
function arabicMatnStart(text: string): number {
  const p = text.search(PROPHET);
  if (p <= 0) return -1;
  let last = -1;
  let lastEnd = -1;
  CHAIN.lastIndex = 0;
  for (let m = CHAIN.exec(text); m && m.index < p; m = CHAIN.exec(text)) {
    last = m.index;
    lastEnd = m.index + m[0].length;
  }
  if (last < 0) return -1;
  // Le « قال » qui suit le dernier maillon (« عن أنس قال كان النبي… »).
  QALA.lastIndex = lastEnd;
  const q = QALA.exec(text);
  if (q && q.index <= p) {
    let s = q.index + q[0].length;
    while (s < text.length && /[\s،,:]/.test(text[s])) s++;
    return s;
  }
  return -1;
}

function splitArabic(text: string): ReactNode[] {
  if (!text.includes('"')) {
    const s = arabicMatnStart(text);
    return s > 0 ? [text.slice(0, s), strong("m", text.slice(s))] : [text];
  }
  const parts = text.split('"');
  return parts.map((p, i) =>
    i % 2 === 1 ? strong(i, `"${p}${i < parts.length - 1 ? '"' : ""}`) : p,
  );
}

function splitFrench(text: string): ReactNode[] {
  if (!text.includes("«")) {
    const m = text.match(/^(?:Rapporté|Il est rapporté|D[’']après|Selon)[^:]{0,160}:\s*/u);
    return m ? [m[0], strong("m", text.slice(m[0].length))] : [text];
  }
  const out: ReactNode[] = [];
  let depth = 0;
  let buf = "";
  let k = 0;
  const flush = (bold: boolean) => {
    if (!buf) return;
    out.push(bold ? strong(k++, buf) : buf);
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

export function HadithText({
  text,
  lang,
  whole,
}: {
  text: string;
  lang: "ar" | "fr";
  whole?: boolean;
}) {
  if (whole) {
    const hasQuote = lang === "ar" ? text.includes('"') : text.includes("«");
    if (!hasQuote) return strong("w", text);
  }
  return <>{lang === "ar" ? splitArabic(text) : splitFrench(text)}</>;
}
