/**
 * Mushaf de Médine — pagination 604 pages.
 * Source : api.quran.com (v4), audio verset par verset.
 * Aucune dépendance supplémentaire, chargement à la demande (une page à la fois).
 */

const API = "https://api.quran.com/api/v4";

export interface PageVerse {
  key: string; // "32:1"
  surah: number;
  ayah: number;
  arabic: string;
  juz: number;
  hizb: number;
  /** Quart de hizb (1-240) — pour l'indication "¼ الحزب" en pied de page. */
  rub?: number;
}

export interface Chapter {
  id: number;
  nameArabic: string;
  nameFrench: string;
  /** translittération (ex. "Al-Baqarah") — pour la recherche par référence */
  nameSimple: string;
  versesCount: number;
  pages: [number, number];
  bismillahPre: boolean;
  /** Lieu de la révélation : sourate mecquoise ou médinoise. */
  revelationPlace?: "makkah" | "madinah";
}

export const TOTAL_PAGES = 604;

export const clampPage = (p: number) => Math.min(TOTAL_PAGES, Math.max(1, Math.round(p) || 1));

/** URLs exposées pour le « pack hors ligne » (src/lib/offline.ts) — une seule
 * définition, partagée avec les appels réels. */
export const chaptersUrl = () => `${API}/chapters?language=fr`;
export const pageLayoutUrl = (page: number) =>
  `${API}/verses/by_page/${clampPage(page)}?words=true&word_fields=text_uthmani,line_number,v2_page,code_v2&fields=text_uthmani&per_page=50`;

/** Polices officielles par page du Mushaf de Médine (KFGQPC « QCF ») : chaque
 * mot est UN glyphe imprimé — mêmes formes, mêmes justifications que le papier.
 * v2 = noir ; v4 = Tajwīd en couleurs (mêmes glyphes, même géométrie). */
export type QcfVariant = "v2" | "v4";
export const qcfFontUrl = (page: number, variant: QcfVariant) =>
  variant === "v2"
    ? `https://verses.quran.com/fonts/quran/hafs/v2/woff2/p${clampPage(page)}.woff2`
    : `https://verses.quran.com/fonts/quran/hafs/v4/colrv1/woff2/p${clampPage(page)}.woff2`;
export const qcfFamily = (page: number, variant: QcfVariant) =>
  `QCF_${variant}_p${clampPage(page)}`;

const qcfLoaded = new Map<string, Promise<string>>();
/** Charge (une seule fois) la police de la page ; renvoie le nom de famille. */
export function loadQcfFont(page: number, variant: QcfVariant): Promise<string> {
  const family = qcfFamily(page, variant);
  let p = qcfLoaded.get(family);
  if (!p) {
    const face = new FontFace(family, `url(${qcfFontUrl(page, variant)}) format("woff2")`);
    p = face.load().then(() => {
      document.fonts.add(face);
      return family;
    });
    p.catch(() => qcfLoaded.delete(family));
    qcfLoaded.set(family, p);
  }
  return p;
}
export const fullQuranTextUrl = () => `${API}/quran/verses/uthmani`;

export async function fetchChapters(): Promise<Chapter[]> {
  const res = await fetch(chaptersUrl());
  if (!res.ok) throw new Error("Liste des sourates indisponible");
  const json = await res.json();
  return (json.chapters as any[]).map((c) => ({
    id: c.id,
    nameArabic: c.name_arabic,
    nameFrench: c.translated_name?.name ?? c.name_simple,
    nameSimple: c.name_simple ?? "",
    versesCount: c.verses_count,
    pages: c.pages as [number, number],
    bismillahPre: !!c.bismillah_pre,
    revelationPlace:
      c.revelation_place === "madinah"
        ? "madinah"
        : c.revelation_place === "makkah"
          ? "makkah"
          : undefined,
  }));
}

export async function fetchPage(page: number): Promise<PageVerse[]> {
  const res = await fetch(
    `${API}/verses/by_page/${clampPage(page)}?fields=text_uthmani&per_page=50`,
  );
  if (!res.ok) throw new Error("Page indisponible");
  const json = await res.json();
  return (json.verses as any[]).map((v) => {
    const [s, a] = String(v.verse_key).split(":").map(Number);
    return {
      key: v.verse_key as string,
      surah: s,
      ayah: a,
      arabic: (v.text_uthmani as string).trim(),
      juz: v.juz_number as number,
      hizb: v.hizb_number as number,
    };
  });
}

/* ------------------------------------------ Layout réel du Mushaf (15 lignes) */

export interface LayoutWord {
  key: string; // verse_key
  surah: number;
  ayah: number;
  text: string;
  /** marqueur de fin de verset ﴿n﴾ */
  end: boolean;
  /** premier mot du verset */
  first: boolean;
  /** position du mot dans le verset (1…n, le marqueur de fin compte pour n+1) —
   * même numérotation que les segments audio mot à mot. */
  pos: number;
  /** Glyphe imprimé du mot dans la police QCF de la page (mise en page V2). */
  code?: string;
  /**
   * Texte du même mot avec balises `<rule class=X>...</rule>` — fourni
   * directement par api.quran.com (Hafs 'an 'Asim, alignement mot à mot
   * garanti par l'API elle-même). Purement une couche visuelle : jamais
   * utilisé pour la composition des lignes ni la sélection/navigation.
   */
  tajweed?: string;
}

export interface MushafLine {
  n: number;
  words: LayoutWord[];
}

export interface PageLayout {
  verses: PageVerse[];
  lines: MushafLine[];
}

/**
 * Page du Mushaf avec les coupures de lignes officielles (KFGQPC / Mushaf de
 * Médine) : chaque mot porte son `line_number` fourni par api.quran.com,
 * on ne recalcule jamais les retours à la ligne.
 */
export async function fetchPageLayout(page: number): Promise<PageLayout> {
  // Pagination V2 (Mushaf de Médine récent) : un verset coupé en fin de page V1
  // peut ouvrir la page V2 suivante. Les mots d'une page V2 se trouvent donc
  // dans les pages V1 voisines : on garde ceux dont `v2_page` est cette page.
  const target = clampPage(page);
  const neighbours = [target - 1, target, target + 1].filter((p) => p >= 1 && p <= TOTAL_PAGES);
  const jsons = await Promise.all(
    neighbours.map(async (p) => {
      const res = await fetch(pageLayoutUrl(p));
      if (!res.ok) throw new Error("Page indisponible");
      return (await res.json()) as { verses: any[] };
    }),
  );
  const verses: PageVerse[] = [];
  const byLine = new Map<number, LayoutWord[]>();
  for (const json of jsons) {
    for (const v of json.verses as any[]) {
      const words = ((v.words as any[]) ?? []).filter((w) => Number(w.v2_page) === target);
      if (!words.length) continue;
      const [s, a] = String(v.verse_key).split(":").map(Number);
      verses.push({
        key: v.verse_key,
        surah: s,
        ayah: a,
        arabic: (v.text_uthmani ?? "").trim(),
        juz: v.juz_number,
        hizb: v.hizb_number ?? 0,
        rub: v.rub_el_hizb_number,
      });
      for (const w of words) {
        const line = Number(w.line_number) || 0;
        if (!line) continue;
        const arr = byLine.get(line) ?? [];
        arr.push({
          key: v.verse_key,
          surah: s,
          ayah: a,
          text: w.text_uthmani ?? "",
          code: typeof w.code_v2 === "string" ? w.code_v2 : undefined,
          end: w.char_type_name === "end",
          first: Number(w.position) === 1,
          pos: Number(w.position) || 0,
        });
        byLine.set(line, arr);
      }
    }
  }
  const lines = [...byLine.entries()]
    .sort((x, y) => x[0] - y[0])
    .map(([n, words]) => ({ n, words }));
  return { verses, lines };
}

/**
 * Tajwīd (Ḥafṣ ʿan ʿĀṣim) — couche VISUELLE uniquement, appliquée sur les
 * mots déjà composés par le fitting existant (aucun impact sur
 * line_number/ordre/texte). Les règles elles-mêmes proviennent
 * exclusivement de `word.tajweed` (api.quran.com, aligné mot à mot) —
 * jamais déterminées ici. Seule la couleur associée à chaque catégorie de
 * règle est un choix d'affichage (convention usuelle des Mushaf Tajwīd
 * imprimés), pas une décision religieuse.
 */
export interface TajweedSegment {
  text: string;
  rule: string | null;
}

const TAJWEED_TOKEN_RE = /<rule class=([a-z0-9_-]+)>|<\/rule>|[^<]+/gi;

/**
 * Découpe le texte balisé en segments {text, rule}. Gère les balises
 * imbriquées (ex. `<rule class=madda_normal><rule class=custom-...>ٰ</rule></rule>`,
 * observées en pratique sur certains mots) via une pile : le texte à
 * l'intérieur prend la couleur de la règle la plus EXTÉRIEURE — jamais une
 * catégorie inventée pour la sous-balise interne. Jamais de reflow : la
 * concaténation des `text` reconstitue exactement le mot d'origine.
 */
export function parseTajweedSegments(tagged: string): TajweedSegment[] {
  const segments: TajweedSegment[] = [];
  const stack: string[] = [];
  TAJWEED_TOKEN_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = TAJWEED_TOKEN_RE.exec(tagged))) {
    const token = m[0];
    if (token === "</rule>") {
      stack.pop();
    } else if (token.startsWith("<rule")) {
      stack.push(m[1]);
    } else {
      segments.push({ text: token, rule: stack[0] ?? null });
    }
  }
  return segments;
}

/** Couleur par catégorie de règle — convention usuelle des Mushaf Tajwīd
 * imprimés, pas une invention de règle (voir commentaire ci-dessus). */
export const TAJWEED_COLORS: Record<string, string> = {
  ham_wasl: "#9CA3AF",
  laam_shamsiyah: "#9CA3AF",
  slnt: "#9CA3AF",
  madda_normal: "#F59E0B",
  madda_permissible: "#F59E0B",
  madda_necessary: "#DC2626",
  madda_obligatory_monfasel: "#DC2626",
  madda_obligatory_mottasel: "#DC2626",
  ghunnah: "#0D9488",
  idgham_ghunnah: "#16A34A",
  idgham_wo_ghunnah: "#0891B2",
  ikhafa: "#EA580C",
  qalaqah: "#7C3AED",
};

/** Libellés discrets pour la légende (Options du Mushaf). */
export const TAJWEED_LEGEND: { rule: string; label: string }[] = [
  { rule: "ghunnah", label: "Ghunnah (nasalisation)" },
  { rule: "idgham_ghunnah", label: "Idghām avec ghunnah" },
  { rule: "idgham_wo_ghunnah", label: "Idghām sans ghunnah" },
  { rule: "ikhafa", label: "Ikhfā'" },
  { rule: "qalaqah", label: "Qalqalah" },
  { rule: "madda_necessary", label: "Madd obligatoire (4-6 temps)" },
  { rule: "madda_permissible", label: "Madd permis (2-4-6 temps)" },
  { rule: "ham_wasl", label: "Hamzat al-waṣl / lettre non prononcée" },
];

/** Versets d'une sourate (clés uniquement) pour la lecture continue. */
export async function fetchSurahVerseKeys(surah: number): Promise<string[]> {
  const res = await fetch(`${API}/verses/by_chapter/${surah}?fields=text_uthmani&per_page=300`);
  if (!res.ok) throw new Error("Sourate indisponible");
  const json = await res.json();
  return (json.verses as any[]).map((v) => v.verse_key as string);
}

/** Versets d'un juz' (clés uniquement), pagination incluse. */
export async function fetchJuzVerseKeys(juz: number): Promise<string[]> {
  const keys: string[] = [];
  let page = 1;
  for (;;) {
    const res = await fetch(`${API}/verses/by_juz/${juz}?per_page=300&page=${page}`);
    if (!res.ok) throw new Error("Juz' indisponible");
    const json = await res.json();
    keys.push(...(json.verses as any[]).map((v) => v.verse_key as string));
    const next = json.pagination?.next_page;
    if (!next) break;
    page = next;
  }
  return keys;
}

/** Versets d'un hizb (clés uniquement), pagination incluse. */
export async function fetchHizbVerseKeys(hizb: number): Promise<string[]> {
  const keys: string[] = [];
  let page = 1;
  for (;;) {
    const res = await fetch(`${API}/verses/by_hizb/${hizb}?per_page=300&page=${page}`);
    if (!res.ok) throw new Error("Hizb indisponible");
    const json = await res.json();
    keys.push(...(json.verses as any[]).map((v) => v.verse_key as string));
    const next = json.pagination?.next_page;
    if (!next) break;
    page = next;
  }
  return keys;
}

/**
 * Clés de versets depuis une ayah donnée jusqu'à 114:6,
 * calculées localement à partir du nombre de versets de chaque sourate
 * (aucun préchargement audio).
 */
export function keysToEndOfQuran(fromKey: string, chapters: Chapter[]): string[] {
  const [s0, a0] = fromKey.split(":").map(Number);
  const out: string[] = [];
  for (const c of chapters) {
    if (c.id < s0) continue;
    const start = c.id === s0 ? a0 : 1;
    for (let a = start; a <= c.versesCount; a++) out.push(`${c.id}:${a}`);
  }
  return out;
}

/** Vrai si `key` est un verseKey syntaxiquement valide au regard de `chapters`. */
export function isValidVerseKey(key: string, chapters: Chapter[]): boolean {
  const m = /^(\d{1,3}):(\d{1,3})$/.exec(key.trim());
  if (!m) return false;
  const [, s, a] = m;
  const c = chapters.find((ch) => ch.id === Number(s));
  return !!c && Number(a) >= 1 && Number(a) <= c.versesCount;
}

/**
 * Clés de versets de `startKey` à `endKey` inclus (intervalle personnalisé),
 * calculées localement — peut traverser plusieurs sourates. Retourne `[]`
 * si l'intervalle est invalide ou inversé (jamais d'ordre implicite corrigé
 * silencieusement : à l'appelant de refuser/expliquer).
 */
export function keysBetween(startKey: string, endKey: string, chapters: Chapter[]): string[] {
  if (!isValidVerseKey(startKey, chapters) || !isValidVerseKey(endKey, chapters)) return [];
  const [s0, a0] = startKey.split(":").map(Number);
  const [s1, a1] = endKey.split(":").map(Number);
  if (s0 > s1 || (s0 === s1 && a0 > a1)) return []; // intervalle inversé refusé
  const out: string[] = [];
  for (const c of chapters) {
    if (c.id < s0 || c.id > s1) continue;
    const start = c.id === s0 ? a0 : 1;
    const end = c.id === s1 ? a1 : c.versesCount;
    for (let a = start; a <= end; a++) out.push(`${c.id}:${a}`);
  }
  return out;
}

/* ---------------------------------------------------------------- Récitateurs */

export interface Reciter {
  id: string;
  name: string;
  /** quran.com : id de récitation ; everyayah : dossier */
  source: "quran" | "everyayah";
  ref: string;
}

/**
 * IDs vérifiés auprès des sources réelles :
 * - quran.com /resources/recitations (ids 6, 7, 9)
 * - everyayah.com (dossier existant pour Yasser Ad-Dussary, Sa‘d al-Ghâmidî,
 *   ‘Alî Jâbir — vérifié en direct par requêtes HEAD sur plusieurs ayat de
 *   sourates différentes avant intégration, aucun fichier ayah-par-ayah
 *   fabriqué)
 */
export const RECITERS: Reciter[] = [
  { id: "minshawi", name: "Muhammad Siddîq al-Minshâwî", source: "quran", ref: "9" },
  { id: "husary", name: "Mahmûd Khalîl al-Husarî", source: "quran", ref: "6" },
  {
    id: "dosari",
    name: "Yâsser al-Dossarî",
    source: "everyayah",
    ref: "Yasser_Ad-Dussary_128kbps",
  },
  {
    id: "ghamdi",
    name: "Sa‘d al-Ghâmidî",
    source: "everyayah",
    ref: "Ghamadi_40kbps",
  },
  {
    id: "jaber",
    name: "‘Alî Jâbir — علي جابر",
    source: "everyayah",
    ref: "Ali_Jaber_64kbps",
  },
];

export const defaultReciter = RECITERS[0].id;

export function getReciter(id: string | undefined): Reciter {
  return RECITERS.find((r) => r.id === id) ?? RECITERS[0];
}

const pad = (n: number, l: number) => String(n).padStart(l, "0");

const QURAN_CDN_BASE: Record<string, string> = {
  "9": "https://verses.quran.com/Minshawi/Murattal/mp3",
  "6": "https://mirrors.quranicaudio.com/everyayah/Husary_64kbps",
  "7": "https://verses.quran.com/Alafasy/mp3",
};

/** URL du mp3 d'un verset pour le récitateur choisi. */
export function verseAudioUrl(reciterId: string, verseKey: string): string {
  const r = getReciter(reciterId);
  const [s, a] = verseKey.split(":").map(Number);
  const file = `${pad(s, 3)}${pad(a, 3)}.mp3`;
  if (r.source === "everyayah") {
    return `https://everyayah.com/data/${r.ref}/${file}`;
  }
  return `${QURAN_CDN_BASE[r.ref]}/${file}`;
}

/* ------------------------------------------- Synchronisation mot à mot (audio) */
/** [position du mot, début ms, fin ms] dans le fichier mp3 du verset. */
export type WordSegment = [pos: number, startMs: number, endMs: number];

const segmentsCache = new Map<string, Promise<WordSegment[] | null>>();

/**
 * Segments mot à mot fournis par api.quran.com pour les récitations quran.com
 * (Minshāwī, Husarī) — les MÊMES fichiers que ceux lus par l'application, donc
 * alignement exact. Pour les récitateurs everyayah, l'API n'en fournit pas :
 * `null` (l'appelant estime alors le mot courant). Mis en cache par verset.
 */
export function fetchVerseSegments(
  reciterId: string,
  verseKey: string,
): Promise<WordSegment[] | null> {
  const r = getReciter(reciterId);
  if (r.source !== "quran") return Promise.resolve(null);
  const cacheKey = `${r.ref}:${verseKey}`;
  let p = segmentsCache.get(cacheKey);
  if (!p) {
    p = fetch(`${API}/verses/by_key/${verseKey}?audio=${r.ref}&words=false`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        const raw = json?.verse?.audio?.segments as number[][] | undefined;
        if (!raw?.length) return null;
        return raw.filter((s) => s.length >= 4).map((s) => [s[1], s[2], s[3]] as WordSegment);
      })
      .catch(() => null);
    segmentsCache.set(cacheKey, p);
    void p.then((v) => {
      if (!v) segmentsCache.delete(cacheKey); // échec réseau : on pourra réessayer
    });
  }
  return p;
}

/* ------------------------------------------------------------- Basmala audio */
/**
 * Vérifié empiriquement (données d'alignement mot-à-mot d'api.quran.com +
 * analyse de forme d'onde, pas seulement une durée) : les fichiers par-ayah
 * utilisés ici (Minshawi/Husary/Dossari/Ghamdi) ne contiennent PAS de
 * Basmala pour l'ayah 1 des sourates normales — la parole y démarre presque
 * immédiatement (~0,2–0,4 s), comme pour n'importe quelle autre ayah. C'est
 * la cause réelle du bug signalé : rien n'était injecté, et la source ne la
 * fournissait pas non plus.
 *
 * Solution retenue : réutiliser le fichier 1:1 (Al-Fatiha) du MÊME
 * récitateur comme pont audio — 1:1 EST la Basmala (texte identique, aucune
 * sourate ni ayah propre), donc aucun nouvel asset n'est nécessaire et la
 * voix reste cohérente avec le récitateur choisi.
 */
export const BASMALA_BRIDGE_KEY = "basmala";

export function basmalaAudioUrl(reciterId: string): string {
  return verseAudioUrl(reciterId, "1:1");
}

/**
 * Insère le pont Basmala immédiatement avant chaque ayah 1 rencontrée dans
 * la séquence, sauf sourate 1 (Al-Fatiha — 1:1 est déjà la Basmala, jamais
 * de doublon) et sourate 9 (At-Tawbah — n'en comporte jamais). S'applique
 * uniformément que l'ayah 1 soit le premier élément (début de sourate) ou
 * rencontrée plus loin dans la séquence (transition automatique entre
 * sourates) ; ne déclenche jamais rien pour une ayah ≠ 1 (lecture commencée
 * au milieu d'une sourate).
 */
export function withBasmalaBridges(keys: string[]): string[] {
  const out: string[] = [];
  for (const key of keys) {
    const [surah, ayah] = key.split(":").map(Number);
    if (ayah === 1 && surah !== 1 && surah !== 9) out.push(BASMALA_BRIDGE_KEY);
    out.push(key);
  }
  return out;
}

/* ------------------------------------------------------ Recherche (V1 arabe) */
/**
 * Recherche plein texte fournie par api.quran.com (tolérante aux harakat :
 * une requête sans voyelles retrouve les mots du texte Uthmani vocalisé).
 * V1 volontairement simple — texte arabe uniquement. Prévu pour être étendu
 * plus tard (traduction, phonétique, thématique) sans changer cette forme.
 */
export interface SearchWord {
  text: string;
  /** mot correspondant à la requête, fourni par l'API (mise en évidence) */
  highlight: boolean;
}

export interface SearchResult {
  key: string; // "2:255"
  surah: number;
  ayah: number;
  /** texte complet du verset (affichage résultat uniquement, jamais le Mushaf) */
  text: string;
  words: SearchWord[];
}

export interface SearchResponse {
  results: SearchResult[];
  totalResults: number;
}

export async function searchQuranArabic(query: string, size = 20): Promise<SearchResponse> {
  const res = await fetch(`${API}/search?q=${encodeURIComponent(query)}&size=${size}`);
  if (!res.ok) throw new Error("Recherche indisponible");
  const json = await res.json();
  const s = json.search ?? {};
  const results: SearchResult[] = ((s.results as any[]) ?? []).map((r) => {
    const [surah, ayah] = String(r.verse_key).split(":").map(Number);
    return {
      key: r.verse_key as string,
      surah,
      ayah,
      text: (r.text as string) ?? "",
      words: ((r.words as any[]) ?? [])
        .filter((w) => w.char_type === "word")
        .map((w) => ({ text: w.text as string, highlight: !!w.highlight })),
    };
  });
  return { results, totalResults: Number(s.total_results) || results.length };
}

/** Page Mushaf (1-604) contenant un verset donné, pour ouvrir directement le Mushaf. */
export async function fetchVersePage(verseKey: string): Promise<number> {
  const res = await fetch(`${API}/verses/by_key/${verseKey}?fields=page_number`);
  if (!res.ok) throw new Error("Verset introuvable");
  const json = await res.json();
  return clampPage(Number(json.verse?.page_number) || 1);
}

export interface VerseDetail {
  key: string;
  surah: number;
  ayah: number;
  /** text_uthmani exact — jamais modifié, jamais utilisé pour de la recherche */
  arabic: string;
  page: number;
}

/** Ayah arabe (texte Uthmani officiel) + sa page Mushaf, pour l'écran d'étude. */
export async function fetchVerseDetail(verseKey: string): Promise<VerseDetail> {
  const res = await fetch(`${API}/verses/by_key/${verseKey}?fields=text_uthmani,page_number`);
  if (!res.ok) throw new Error("Verset introuvable");
  const json = await res.json();
  const [s, a] = verseKey.split(":").map(Number);
  return {
    key: verseKey,
    surah: s,
    ayah: a,
    arabic: (json.verse?.text_uthmani ?? "").trim(),
    page: clampPage(Number(json.verse?.page_number) || 1),
  };
}

/* ------------------------------------------------- Fallback recherche (fragments) */
/**
 * L'API /search d'api.quran.com fait un matching par mot entier (après
 * dévocalisation), pas par sous-chaîne : un fragment comme "كرسي" (présent
 * uniquement dans "كُرْسِيُّهُ") ne remonte aucun résultat alors que le mot
 * existe bien dans le Coran. Ce fallback ne s'active QUE si la recherche
 * principale ne renvoie rien : il compare une version normalisée (harakat et
 * tatweel retirés, variantes d'alif unifiées) du texte Uthmani complet à une
 * version normalisée de la requête. Le texte affiché reste toujours
 * `text_uthmani` original, jamais la version normalisée.
 */
const SEARCH_DIACRITICS =
  /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED\u0640]/g;
const ALIF_VARIANTS = /[\u0622\u0623\u0625\u0671]/g;

/** Normalisation réservée à la comparaison de recherche — jamais à l'affichage. */
export function normalizeArabicForSearch(text: string): string {
  return text
    .replace(SEARCH_DIACRITICS, "")
    .replace(ALIF_VARIANTS, "ا")
    .replace(/\s+/g, " ")
    .trim();
}

/** Sous 3 caractères normalisés, un fallback par sous-chaîne noierait les résultats. */
export const MIN_FALLBACK_QUERY_LENGTH = 3;

export interface FullVerseText {
  key: string;
  /** text_uthmani original — jamais modifié, utilisé tel quel à l'affichage */
  text: string;
}

/**
 * Texte complet du Coran en un seul appel (endpoint dédié d'api.quran.com,
 * même API que le reste du Mushaf) — pas de boucle sur les 604 pages.
 * À appeler seulement en cas de besoin (recherche principale vide) et à
 * mettre en cache côté appelant (staleTime: Infinity) : un seul
 * téléchargement par session, jamais un par recherche.
 */
export async function fetchFullQuranText(): Promise<FullVerseText[]> {
  const res = await fetch(fullQuranTextUrl());
  if (!res.ok) throw new Error("Texte complet indisponible");
  const json = await res.json();
  return ((json.verses as any[]) ?? []).map((v) => ({
    key: v.verse_key as string,
    text: (v.text_uthmani as string) ?? "",
  }));
}

/** Recherche locale par sous-chaîne sur texte déjà en cache (aucun réseau). */
export function searchQuranFallback(
  rawQuery: string,
  verses: FullVerseText[],
  limit = 20,
): SearchResponse {
  const q = normalizeArabicForSearch(rawQuery);
  if (q.length < MIN_FALLBACK_QUERY_LENGTH) return { results: [], totalResults: 0 };

  const results: SearchResult[] = [];
  let totalResults = 0;
  for (const v of verses) {
    if (!normalizeArabicForSearch(v.text).includes(q)) continue;
    totalResults++;
    if (results.length >= limit) continue;
    const [surah, ayah] = v.key.split(":").map(Number);
    const words: SearchWord[] = v.text
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => ({ text: w, highlight: normalizeArabicForSearch(w).includes(q) }));
    results.push({ key: v.key, surah, ayah, text: v.text, words });
  }
  return { results, totalResults };
}

/* --------------------------------------------------- Référence directe */
/**
 * Détection locale et instantanée (aucun réseau) d'une saisie qui vise en
 * réalité une ayah ou une page précise, plutôt qu'une recherche plein
 * texte. Volontairement conservatrice : au moindre doute, on retombe sur
 * "text" et la recherche existante s'en charge normalement.
 */
export type QuranQueryMatch =
  | { kind: "ayah"; surah: number; ayah: number }
  | { kind: "page"; page: number }
  | { kind: "page-suggestion"; page: number }
  | { kind: "invalid-page" }
  | { kind: "invalid-ayah"; surah: number; surahName: string; versesCount: number }
  | { kind: "text" };

const normalizeLatin = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]/g, "");

function findChapterByName(name: string, chapters: Chapter[]): Chapter | undefined {
  const arQuery = normalizeArabicForSearch(name);
  const latQuery = normalizeLatin(name);
  return chapters.find((c) => {
    if (arQuery && normalizeArabicForSearch(c.nameArabic) === arQuery) return true;
    if (!latQuery) return false;
    const simple = normalizeLatin(c.nameSimple);
    const french = normalizeLatin(c.nameFrench);
    return (
      (!!simple && (simple.startsWith(latQuery) || latQuery.startsWith(simple))) ||
      (!!french && (french.startsWith(latQuery) || latQuery.startsWith(french)))
    );
  });
}

function ayahMatch(surahNum: number, ayahNum: number, chapters: Chapter[]): QuranQueryMatch {
  const chapter = chapters.find((c) => c.id === surahNum);
  if (!chapter) return { kind: "text" };
  if (ayahNum < 1 || ayahNum > chapter.versesCount) {
    return {
      kind: "invalid-ayah",
      surah: chapter.id,
      surahName: chapter.nameFrench,
      versesCount: chapter.versesCount,
    };
  }
  return { kind: "ayah", surah: chapter.id, ayah: ayahNum };
}

function pageMatch(page: number): QuranQueryMatch {
  if (!Number.isFinite(page) || page < 1 || page > TOTAL_PAGES) return { kind: "invalid-page" };
  return { kind: "page", page };
}

export function parseQuranQuery(raw: string, chapters: Chapter[] | undefined): QuranQueryMatch {
  const q = raw.trim();
  if (!q) return { kind: "text" };

  // "2:255" (ou variantes de séparateur deux-points)
  const colon = q.match(/^(\d{1,3})\s*[:٫]\s*(\d{1,3})$/);
  if (colon && chapters) return ayahMatch(Number(colon[1]), Number(colon[2]), chapters);

  // "2 255" — deux nombres séparés par un espace, valides comme sourate/ayah
  const twoNums = q.match(/^(\d{1,3})\s+(\d{1,3})$/);
  if (twoNums && chapters) {
    const m = ayahMatch(Number(twoNums[1]), Number(twoNums[2]), chapters);
    if (m.kind !== "text") return m;
  }

  // "Al-Baqara 255" / "البقرة 255" — nom de sourate + numéro d'ayah
  const nameNum = q.match(/^(.+?)\s+(\d{1,3})$/u);
  if (nameNum && chapters) {
    const chapter = findChapterByName(nameNum[1].trim(), chapters);
    if (chapter) return ayahMatch(chapter.id, Number(nameNum[2]), chapters);
  }

  // "page 42" / "p 42" / "p. 42"
  const page = q.match(/^(?:page|p)\.?\s*(\d{1,3})$/i);
  if (page) return pageMatch(Number(page[1]));

  // nombre seul : proposer d'aller à cette page, sans jamais l'interpréter
  // comme une ayah sans numéro de sourate.
  if (/^\d{1,3}$/.test(q)) return { kind: "page-suggestion", page: Number(q) };

  return { kind: "text" };
}

/* ------------------------------------------------- Recherche locale (surlignage) */
/**
 * Recherche sur le texte Uthmani complet (téléchargé une fois), SANS limite à
 * 20 : tous les versets, dans l'ordre du Coran (donc groupés par sourate).
 * Comparaison « repliée » : voyelles, tatwīl, alif (toutes variantes, y compris
 * l'alif suscrit que l'orthographe uthmanienne omet : « إيمنكم » = « ايمانكم »),
 * ى/ي, ة/ه, hamza. Chaque mot de la requête doit être présent (ordre libre).
 * Le texte affiché reste le texte Uthmani d'origine ; seules les positions des
 * mots trouvés sont renvoyées pour le surlignage.
 */
const MARKS = /[ؐ-ًؚ-ٰٟۖ-ۭـ]/;
const FOLD_DROP = /[ؐ-ًؚ-ٰٟۖ-ۭـءآأإاٱ]/;
function foldChar(ch: string): string {
  if (FOLD_DROP.test(ch)) return "";
  if (ch === "ى") return "ي"; // ى → ي
  if (ch === "ة") return "ه"; // ة → ه
  if (ch === "ؤ") return "و"; // ؤ → و
  if (ch === "ئ") return "ي"; // ئ → ي
  return ch;
}

/** Texte replié + position (dans l'original) de chaque caractère conservé. */
export function foldWithMap(text: string): { s: string; map: number[] } {
  let s = "";
  const map: number[] = [];
  for (let i = 0; i < text.length; i++) {
    const f = foldChar(text[i]);
    if (!f) continue;
    // espaces : jamais en tête, jamais doublés (mot réduit à rien)
    if (f === " " && (s === "" || s.endsWith(" "))) continue;
    s += f;
    for (let k = 0; k < f.length; k++) map.push(i);
  }
  return { s, map };
}

export interface LocalSearchResult {
  key: string;
  surah: number;
  ayah: number;
  text: string;
  /** Intervalles [début, fin[ du texte d'origine à surligner. */
  ranges: [number, number][];
}

export interface FoldedVerse {
  v: FullVerseText;
  s: string;
  map: number[];
}

export function foldVerses(verses: FullVerseText[]): FoldedVerse[] {
  return verses.map((v) => ({ v, ...foldWithMap(v.text) }));
}

export function searchLocal(rawQuery: string, folded: FoldedVerse[]): LocalSearchResult[] {
  // Phrase exacte : les mots doivent se suivre, dans cet ordre.
  const phrase = foldWithMap(rawQuery.trim()).s.trim();
  if (phrase.replace(/ /g, "").length < 2) return [];
  const out: LocalSearchResult[] = [];
  for (const f of folded) {
    const ranges: [number, number][] = [];
    let from = 0;
    for (;;) {
      const at = f.s.indexOf(phrase, from);
      if (at < 0) break;
      const start = f.map[at];
      let end = f.map[at + phrase.length - 1] + 1;
      while (end < f.v.text.length && MARKS.test(f.v.text[end])) end++;
      ranges.push([start, end]);
      from = at + phrase.length;
    }
    if (ranges.length === 0) continue;
    const [surah, ayah] = f.v.key.split(":").map(Number);
    out.push({ key: f.v.key, surah, ayah, text: f.v.text, ranges });
  }
  return out;
}

/** Page du Mushaf de chaque āyah d'une sourate (ayah → page). */
export async function fetchSurahPages(surah: number): Promise<Record<number, number>> {
  const res = await fetch(`${API}/verses/by_chapter/${surah}?fields=page_number&per_page=300`);
  if (!res.ok) throw new Error("Pages indisponibles");
  const json = await res.json();
  const out: Record<number, number> = {};
  for (const v of (json.verses as any[]) ?? []) {
    const ayah = Number(String(v.verse_key).split(":")[1]);
    out[ayah] = clampPage(Number(v.page_number) || 1);
  }
  return out;
}
