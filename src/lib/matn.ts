/**
 * Corps d'un hadith (matn) sans la chaîne de transmission, pour l'accueil.
 * On ne retire que l'introduction (« Selon X (qu'Allah l'agrée) : … a dit : »)
 * et les notes finales (« [Boukhari] », « Un hadith bon rapporté par… ») ;
 * le texte du hadith lui-même n'est jamais modifié.
 */

const HARAKAT = "[\\u064B-\\u0652\\u0670\\u0640]*";

/** Motif arabe tolérant aux voyelles et aux espaces multiples. */
function loose(s: string): string {
  return s
    .split("")
    .map((c) => (c === " " ? "\\s+" : c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + HARAKAT))
    .join("");
}

/** « صلى الله عليه وسلم » dans ses graphies ("و سلم", "وسلم"). */
const SALAWAT = loose("صلى الله عليه") + "\\s*(?:" + loose("و") + "\\s*)?" + loose("سلم");
const QUOTE = "[\"“”«»]?";

/** Texte arabe d'un hadith : de la première parole rapportée à la fin du matn. */
export function matnAr(ar: string): string {
  let t = ar.replace(/\s+/g, " ").trim();
  // 1. Nom du rapporteur : tout jusqu'à « رضي الله عنه/ها/هما ».
  const rada = new RegExp(
    "^.*?" + loose("رضي") + "\\s+[^\\s]+\\s+" + loose("عن") + "[^\\s،:]*(?:\\s+" + loose("أيضا") + ")?[،,]?\\s*",
  );
  t = t.replace(rada, "");
  // 2. Formules d'introduction (plusieurs passes : elles s'enchaînent).
  const intro = [
    new RegExp("^" + loose("حفظت من رسول الله") + "\\s*" + SALAWAT + "\\s*"),
    new RegExp("^" + loose("خادم رسول الله") + "\\s*" + SALAWAT + "\\s*"),
    new RegExp("^" + loose("حدثنا رسول الله") + "\\s*" + SALAWAT + "\\s*(?:-[^-]{1,40}-)?\\s*"),
    new RegExp("^" + loose("عن") + "\\s+(?:" + loose("النبي") + "|" + loose("رسول الله") + ")\\s*" + SALAWAT + "\\s*"),
    new RegExp("^" + loose("فيما يرويه عن ربه تبارك وتعالى") + "[،,]?\\s*"),
    new RegExp("^" + loose("أنه") + "\\s+"),
    new RegExp("^" + loose("أن") + "\\s+(?:" + loose("رسول الله") + "|" + loose("النبي") + ")\\s*" + SALAWAT + "\\s*"),
    new RegExp("^" + loose("سمعت") + "ُ?\\s*" + loose("رسول الله") + "\\s*" + SALAWAT + "\\s*" + loose("يقول") + "\\s*:?\\s*"),
    new RegExp("^(?:" + loose("رسول الله") + "|" + loose("النبي") + ")\\s*" + SALAWAT + "\\s*(?:" + loose("قال") + "\\s*:?\\s*)?"),
    new RegExp("^(?:" + loose("قالت") + "|" + loose("قال") + ")\\s*:?\\s*"),
  ];
  for (let i = 0; i < 4; i++) for (const re of intro) t = t.replace(re, "");
  // 3. Notes finales : « حديث حسن رواه … ».
  t = t.replace(new RegExp("\\s*\\.?\\s*(?:" + loose("حديث") + "|" + loose("رواه") + ")\\s.*$"), "");
  // Crochet resté seul à la fin (« [ رواه … ] » coupé).
  t = t.replace(/\s*(?:<br\s*\/?>)?\s*\[\s*$/, "");
  // 4. Deux-points ou espaces restés en tête, puis guillemets autour de tout le texte.
  t = t.replace(/^[:\s،]+/, "");
  t = t.replace(new RegExp("^" + QUOTE), "").replace(new RegExp(QUOTE + "(\\.?)$"), "$1");
  return t.trim();
}

/** Texte français d'un hadith : sans « Selon X : … a dit : » ni notes finales. */
export function matnFr(fr: string): string {
  let t = fr.trim();
  // Notes finales entre crochets, puis tout ce qui suit la dernière guillemet fermante.
  t = t.replace(/(?:\s*\[[^\]]+\])+\s*\.?$/, "");
  const last = t.lastIndexOf("»");
  if (last > 0 && last < t.length - 1 && /^\s*(\[|Un (bon )?hadith|Rapporté|Ce hadith)/.test(t.slice(last + 1))) {
    t = t.slice(0, last + 1);
  }
  // Rapporteur : jusqu'au premier « : ».
  t = t.replace(/^(?:Selon|Il est|Toujours|D’après|D'après|Rapporté par)[^:]{0,220}?:\s*/, "");
  t = t.replace(/^J’ai retenu du Messager d’Allah \(ﷺ\)\s*:\s*/, "");
  // « J'ai entendu le Messager d'Allah dire : », « Le Prophète a dit : ».
  for (let i = 0; i < 2; i++) t = t.replace(/^[^«:.]{0,140}?(?:dit|dire|répondu|raconté)\s*:\s*/i, "");
  const m = /^«\s*([^«»]+?)\s*»$/.exec(t);
  return (m ? m[1] : t).trim();
}
