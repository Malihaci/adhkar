export interface SurahMeta {
  number: number;
  name: string;
  frenchName: string;
  numberOfAyahs: number;
}

export interface AyahText {
  n: number;
  arabic: string;
  french: string;
  juz: number;
  page: number;
  hizbQuarter: number;
}

export const CDN = "https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir";
/** jsDelivr refuse certains fichiers (« Package size exceeded ») : repli sur GitHub. */
export const CDN_FALLBACK = "https://raw.githubusercontent.com/spa5k/tafsir_api/main/tafsir";

export async function fetchSurahList(): Promise<SurahMeta[]> {
  const res = await fetch("https://api.alquran.cloud/v1/surah");
  if (!res.ok) throw new Error("Liste des sourates indisponible");
  const json = await res.json();
  return (json.data as any[]).map((s) => ({
    number: s.number,
    name: s.name.replace(/^سُورَةُ\s*/, ""),
    frenchName: s.englishName,
    numberOfAyahs: s.numberOfAyahs,
  }));
}

export async function fetchSurahText(surah: number): Promise<AyahText[]> {
  const res = await fetch(
    `https://api.alquran.cloud/v1/surah/${surah}/editions/quran-uthmani,fr.hamidullah`,
  );
  if (!res.ok) throw new Error("Sourate indisponible");
  const json = await res.json();
  const [ar, fr] = json.data as any[];
  return (ar.ayahs as any[]).map((a, i) => ({
    n: a.numberInSurah,
    arabic: a.text,
    french: fr?.ayahs?.[i]?.text ?? "",
    juz: a.juz,
    page: a.page,
    hizbQuarter: a.hizbQuarter,
  }));
}

export type TafsirSlug =
  | "ar-tafsir-as-saadi"
  | "ar-tafsir-ibn-kathir"
  | "ar-tafsir-muyassar"
  | "ar-tafsir-al-mukhtasar"
  | "french-mokhtasar"
  | "ar-tafseer-al-qurtubi"
  | "ar-tafsir-al-tabari"
  | "ar-tafsir-al-baghawi"
  | "en-asbab-al-nuzul-by-al-wahidi"
  | "tadabbur-wa-amal"
  | "abu-bakr-jabir-al-jazairi";

/**
 * Association explicite (jamais un "sinon") entre un slug et la clé du
 * cache local `public/tafsir/2/*.json` : un nouveau slug sans entrée ici
 * doit systématiquement passer par le CDN, jamais retomber par accident
 * sur une clé locale d'une autre provenance (bug réel constaté avec
 * "ar-tafsir-muyassar" qui remontait la clé `tadabbur`, à la provenance
 * non confirmée — voir src/lib/etude-content.ts).
 */
const LOCAL_CACHE_KEY: Partial<Record<TafsirSlug, string>> = {
  "ar-tafsir-as-saadi": "saadi",
  "ar-tafsir-ibn-kathir": "ibnKathir",
  "tadabbur-wa-amal": "tadabbur",
};

export async function fetchTafsir(slug: TafsirSlug, surah: number, ayah: number): Promise<string> {
  // Contenu local enrichi (Al-Baqara, Juz' 1) prioritaire, uniquement pour
  // les slugs explicitement mappés ci-dessus.
  const localKey = LOCAL_CACHE_KEY[slug];
  if (surah === 2 && ayah <= 141 && localKey) {
    try {
      const local = await fetch(`/tafsir/2/${ayah}.json`);
      if (local.ok) {
        const d = await local.json();
        if (d?.[localKey]) return d[localKey] as string;
      }
    } catch {
      /* on retombe sur le CDN */
    }
  }
  for (const base of [CDN, CDN_FALLBACK]) {
    try {
      const res = await fetch(`${base}/${slug}/${surah}/${ayah}.json`);
      if (!res.ok) continue;
      const data = await res.json();
      if (typeof data?.text === "string") return data.text;
    } catch {
      /* essaie la source suivante */
    }
  }
  return "";
}

/**
 * As-Sa'di regroupe souvent plusieurs versets dans un même texte, avec des
 * repères internes `{n}`. Renvoie UNIQUEMENT le passage du verset demandé
 * quand son repère existe ; sinon le texte entier et la plage couverte.
 */
export function sliceSaadiForAyah(
  text: string,
  ayah: number,
): { text: string; isolated: boolean; range: [number, number] | null } {
  const marks = [...text.matchAll(/\{(\d+)\}/g)].map((m) => ({
    n: Number(m[1]),
    at: m.index ?? 0,
    len: m[0].length,
  }));
  if (!marks.length) return { text: text.trim(), isolated: false, range: null };
  const range: [number, number] = [
    Math.min(...marks.map((m) => m.n)),
    Math.max(...marks.map((m) => m.n)),
  ];
  const i = marks.findIndex((m) => m.n === ayah);
  if (i < 0) return { text: text.trim(), isolated: false, range };
  const from = marks[i].at + marks[i].len;
  const to = i + 1 < marks.length ? marks[i + 1].at : text.length;
  const part = text.slice(from, to).trim();
  return part
    ? { text: part, isolated: marks.length > 1, range }
    : { text: text.trim(), isolated: false, range };
}

/** Un paragraphe d'As-Saʿdī rattaché à une āyah ({26}) ou à un groupe d'āyāt ({28 ـ 29}). */
export interface SaadiBlock {
  from: number;
  to: number;
  text: string;
}

/**
 * Découpe le commentaire d'As-Saʿdī en blocs : un par repère {n} ou {n ـ m}
 * placé en début de paragraphe. Un éventuel préambule sans repère devient le
 * bloc 0 (« Introduction »). Texte inchangé, jamais reformulé.
 */
export function splitSaadiBlocks(text: string): SaadiBlock[] {
  const re = /(?:^|\n)[ \t]*\{(\d+)(?:\s*[ـ\-–]\s*(\d+))?\}/g;
  const marks = [...text.matchAll(re)].map((m) => ({
    from: Number(m[1]),
    to: Number(m[2] ?? m[1]),
    at: m.index ?? 0,
    len: m[0].length,
  }));
  if (!marks.length) return [];
  const blocks: SaadiBlock[] = [];
  const intro = text.slice(0, marks[0].at).trim();
  if (intro) blocks.push({ from: 0, to: 0, text: intro });
  marks.forEach((m, i) => {
    const end = i + 1 < marks.length ? marks[i + 1].at : text.length;
    const body = text.slice(m.at + m.len, end).trim();
    if (body) blocks.push({ from: m.from, to: m.to, text: body });
  });
  return blocks;
}

/** Plage de versets partageant EXACTEMENT le même texte de commentaire (Ibn Kathīr). */
export async function tafsirGroupRange(
  slug: TafsirSlug,
  surah: number,
  ayah: number,
  versesCount: number,
  text: string,
): Promise<[number, number]> {
  let a = ayah;
  let b = ayah;
  for (let k = 0; k < 14 && a > 1; k++) {
    if ((await fetchTafsir(slug, surah, a - 1)) !== text) break;
    a -= 1;
  }
  for (let k = 0; k < 14 && b < versesCount; k++) {
    if ((await fetchTafsir(slug, surah, b + 1)) !== text) break;
    b += 1;
  }
  return [a, b];
}

export interface MokhtasarPassage {
  surah: number;
  from: number;
  to: number;
  lessons: string[];
}

let lessonsPromise: Promise<MokhtasarPassage[]> | null = null;

/** « Quelques enseignements déduits de ces versets » (Mukhtasar français), par passage. */
export function fetchMokhtasarLessons(): Promise<MokhtasarPassage[]> {
  lessonsPromise ??= fetch("/tafsir/mokhtasar-lessons.json")
    .then((r) => (r.ok ? (r.json() as Promise<MokhtasarPassage[]>) : []))
    .catch(() => {
      lessonsPromise = null;
      return [] as MokhtasarPassage[];
    });
  return lessonsPromise;
}

/**
 * « هداية الآيات » d'Aysar at-Tafāsīr (Abū Bakr al-Jazāʾirī, QUL 507) : la
 * liste qui suit l'en-tête « من هداية الآيات », texte arabe tel quel (seuls
 * les numéros « ١- » de début de point sont retirés pour l'affichage en liste).
 * Le texte d'Aysar couvre un GROUPE d'āyāt : le même pour chaque āyah du groupe.
 */
export function extractHidayat(text: string): string[] {
  // En-tête : « هداية الآيات », « هداية الآية الكريمة »… en début de ligne.
  const m = text.match(/(^|\n)\s*هداية الآي(?:ات|ة)[^\n]*\n/);
  if (!m || m.index == null) return [];
  return text
    .slice(m.index + m[0].length)
    .split(/\n+/)
    .map((l) => l.trim())
    .filter((l) => l && !/^من هداية/.test(l))
    .map((l) => l.replace(/^[٠-٩0-9]+\s*[-–.)]\s*/, "").trim())
    .filter(Boolean);
}

/** Hidāyāt d'Aysar pour une āyah (groupe d'āyāt inclus). */
export async function fetchAysarHidayat(surah: number, ayah: number): Promise<string[]> {
  return extractHidayat(await fetchTafsir("abu-bakr-jabir-al-jazairi", surah, ayah));
}
