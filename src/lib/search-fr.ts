/**
 * Recherche dans la traduction française de Muhammad Hamidullah (QuranEnc,
 * `french_hameedullah` — même traduction que partout dans l'application).
 * Texte complet stocké dans public/data/hamidullah.json (généré par
 * scripts/build-hamidullah.py), chargé une fois puis gardé en cache : la
 * recherche fonctionne hors ligne après le premier chargement.
 *
 * Le texte affiché n'est jamais modifié : la normalisation (accents, casse,
 * ponctuation) ne sert qu'à la comparaison.
 */
import type { Chapter, LocalSearchResult } from "@/lib/mushaf";

/** La requête contient-elle au moins une lettre arabe ? Sinon : français. */
export const isArabicQuery = (q: string) => /[؀-ۿݐ-ݿ]/.test(q);

export interface FrVerse {
  key: string;
  text: string;
}

let cache: Promise<FrVerse[]> | null = null;
export function loadHamidullahAll(): Promise<FrVerse[]> {
  if (!cache) {
    cache = fetch("/data/hamidullah.json")
      .then((r) => {
        if (!r.ok) throw new Error("hamidullah");
        return r.json() as Promise<{ verses: [string, string][] }>;
      })
      .then((j) => j.verses.map(([key, text]) => ({ key, text })))
      .catch((e) => {
        cache = null; // nouvel essai à la prochaine recherche
        throw e;
      });
  }
  return cache;
}

/** Texte replié (minuscules, sans accents ni ponctuation) + position d'origine de chaque caractère. */
function foldFr(text: string): { s: string; map: number[] } {
  let s = "";
  const map: number[] = [];
  for (let i = 0; i < text.length; i++) {
    let f = text[i].normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    if (f === "œ") f = "oe";
    else if (f === "æ") f = "ae";
    else if (!/^[a-z0-9]+$/.test(f)) f = " ";
    if (f === " " && (s === "" || s.endsWith(" "))) continue;
    s += f;
    for (let k = 0; k < f.length; k++) map.push(i);
  }
  return { s, map };
}

export interface FoldedFr {
  v: FrVerse;
  s: string;
  map: number[];
}

export const foldFrVerses = (verses: FrVerse[]): FoldedFr[] =>
  verses.map((v) => {
    const f = foldFr(v.text);
    // espaces de bord : un mot cherché doit commencer un mot du texte
    return { v, s: " " + f.s + " ", map: [-1, ...f.map, -1] };
  });

/** Mots de la requête, repliés ; « oh » / « ô » → « o » (vocatif de la traduction). */
function queryWords(q: string): string[] {
  return foldFr(q)
    .s.trim()
    .split(" ")
    .filter(Boolean)
    .map((w) => (w === "oh" ? "o" : w));
}

/**
 * Phrase exacte d'abord (mots qui se suivent, chacun au début d'un mot du texte) ;
 * s'il n'y en a aucune, versets contenant tous les mots, dans n'importe quel ordre.
 */
export function searchFr(
  rawQuery: string,
  folded: FoldedFr[],
  surah?: number,
): LocalSearchResult[] {
  const words = queryWords(rawQuery);
  if (words.join("").length < 2) return [];
  const pool = surah ? folded.filter((f) => f.v.key.startsWith(surah + ":")) : folded;

  const hit = (f: FoldedFr, needle: string): [number, number][] => {
    const out: [number, number][] = [];
    let from = 0;
    for (;;) {
      const at = f.s.indexOf(" " + needle, from);
      if (at < 0) break;
      const start = f.map[at + 1];
      // jusqu'à la fin du mot du texte (« hommes » trouvé par « homme »)
      let endIdx = at + 1 + needle.length;
      while (endIdx < f.s.length && f.s[endIdx] !== " ") endIdx++;
      out.push([start, f.map[endIdx - 1] + 1]);
      from = at + 1 + needle.length;
    }
    return out;
  };
  const toResult = (f: FoldedFr, ranges: [number, number][]): LocalSearchResult => {
    const [s, a] = f.v.key.split(":").map(Number);
    ranges.sort((x, y) => x[0] - y[0]);
    return { key: f.v.key, surah: s, ayah: a, text: f.v.text, ranges };
  };

  const phrase = words.join(" ");
  const exact: LocalSearchResult[] = [];
  for (const f of pool) {
    const r = hit(f, phrase);
    if (r.length) exact.push(toResult(f, r));
  }
  if (exact.length || words.length === 1) return exact;

  const loose: LocalSearchResult[] = [];
  for (const f of pool) {
    const ranges: [number, number][] = [];
    let ok = true;
    for (const w of words) {
      const r = hit(f, w);
      if (!r.length) {
        ok = false;
        break;
      }
      ranges.push(...r);
    }
    if (ok) loose.push(toResult(f, ranges));
  }
  return loose;
}

const latin = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]/g, "");
const arabicLetters = (s: string) =>
  s
    .replace(/[ً-ٰٟـ]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/^ال/, "");

/**
 * « sourate Fatir ô hommes… » / « سورة فاطر يا أيها الناس » : retire le nom de
 * sourate en tête et renvoie la sourate visée. Sans nom reconnu : requête inchangée.
 */
export function splitSurahPrefix(
  raw: string,
  chapters: Chapter[],
): { surah?: number; text: string; explicit?: boolean } {
  // Mots de liaison sans valeur pour la recherche (« verset indigent sourate fatir »).
  let toks = raw
    .trim()
    .split(/\s+/)
    .filter(
      (w) => w && !/^(verset|versets|ayah|aya|ayat|āyah|āyāt|آية|الآية|اية|الاية)$/iu.test(w),
    );
  // « … sourate Fatir » en fin de phrase : ramené en tête.
  const k = toks.findIndex((w) => /^(sourate|surah|sura|surat|سورة|سوره)$/iu.test(w));
  if (k > 0) toks = [...toks.slice(k), ...toks.slice(0, k)];
  const q = toks.join(" ");
  if (!chapters.length) return { text: q };
  // Mot « sourate » facultatif : « Fatir ô hommes » marche aussi.
  const m = q.match(/^(?:sourate|surah|sura|surat|سورة|سوره)\s+(.+)$/iu);
  const explicit = !!m;
  const tokens = (m ? m[1] : q).split(/\s+/);
  for (let n = Math.min(3, tokens.length - 1); n >= 1; n--) {
    const name = tokens.slice(0, n).join(" ");
    let c: Chapter | undefined;
    if (explicit && /^\d{1,3}$/.test(name)) c = chapters.find((ch) => ch.id === Number(name));
    else if (isArabicQuery(name)) {
      const ar = arabicLetters(name.replace(/\s+/g, ""));
      c = chapters.find((ch) => arabicLetters(ch.nameArabic.replace(/\s+/g, "")) === ar);
    } else {
      const lat = latin(name).replace(ARTICLE_LAT, "");
      c = chapters.find((ch) => {
        const simple = latin(ch.nameSimple).replace(ARTICLE_LAT, "");
        if (!lat) return false;
        // « baqara » = « Al-Baqarah » (h final omis)
        if (
          simple === lat ||
          (lat.length >= 4 && simple.startsWith(lat) && simple.length - lat.length <= 1)
        )
          return true;
        // nom français (« la vache ») seulement après « sourate » : trop proche des mots du texte
        return explicit && latin(ch.nameFrench) === latin(name);
      });
    }
    if (c) return { surah: c.id, text: tokens.slice(n).join(" "), explicit };
  }
  return { text: q };
}

const ARTICLE_LAT = /^(adh|ash|les|al|an|ar|as|at|ad|az|le|la|l)(?=[a-z]{3})/;

/**
 * Sourates dont le nom commence par la requête (« fatir », « sourate Fatir »,
 * « la vache », « فاطر », « سورة البقرة », « sourate 35 »). Au plus 5.
 */
export function findSurahsByName(raw: string, chapters: Chapter[]): Chapter[] {
  const q = raw
    .trim()
    .replace(/^(?:sourate|surah|sura|surat|سورة|سوره)\s*/iu, "")
    .trim();
  if (!q || !chapters.length) return [];
  const prefixed = q !== raw.trim();
  if (/^\d{1,3}$/.test(q)) {
    const c = prefixed ? chapters.find((ch) => ch.id === Number(q)) : undefined;
    return c ? [c] : [];
  }
  if (isArabicQuery(q)) {
    const a = arabicLetters(q.replace(/\s+/g, ""));
    if (a.length < 2) return [];
    return chapters
      .filter((c) => arabicLetters(c.nameArabic.replace(/\s+/g, "")).startsWith(a))
      .slice(0, 5);
  }
  const l = latin(q).replace(ARTICLE_LAT, "");
  if (l.length < 3) return [];
  return chapters
    .filter((c) => {
      const simple = latin(c.nameSimple).replace(ARTICLE_LAT, "");
      const fr = latin(c.nameFrench).replace(ARTICLE_LAT, "");
      return simple.startsWith(l) || fr.startsWith(l);
    })
    .slice(0, 5);
}

/**
 * Texte copié/partagé pour une āyah : arabe ﴿…﴾, traduction de Hamidullah « … »,
 * puis sourate (nom, numéro) et numéro de l'āyah. Traduction lue dans le fichier
 * local (hors ligne) ; si elle manque, arabe + référence seulement.
 */
export async function ayahCopyText(
  key: string,
  arabic: string | undefined,
  chapters: Chapter[],
): Promise<string> {
  const [s, a] = key.split(":").map(Number);
  const meta = chapters.find((c) => c.id === s);
  const ref = meta
    ? `Sourate ${meta.nameSimple} (${meta.nameArabic}) — sourate ${s}, āyah ${a}`
    : `Sourate ${s}, āyah ${a}`;
  const fr = await loadHamidullahAll()
    .then((list) => list.find((v) => v.key === key)?.text)
    .catch(() => undefined);
  return [arabic ? `﴿${arabic}﴾` : null, fr ? `« ${fr} »` : null, ref].filter(Boolean).join("\n\n");
}

/** Copie un texte préparé de façon asynchrone sans perdre l'autorisation du geste. */
export async function copyAsync(build: () => Promise<string>): Promise<boolean> {
  try {
    if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/plain": build().then((t) => new Blob([t], { type: "text/plain" })),
        }),
      ]);
      return true;
    }
  } catch {
    /* repli ci-dessous */
  }
  try {
    await navigator.clipboard.writeText(await build());
    return true;
  } catch {
    return false;
  }
}
