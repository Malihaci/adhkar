import { useState, type ReactNode } from "react";
import { QuranRefLink } from "@/components/QuranRefLink";
import { LIVRES } from "@/data/foyer-epouse";

const LIEN = "font-semibold text-primary underline decoration-primary/30 underline-offset-4";

const RECUEILS: Record<string, string> = {
  Bukhārī: "bukhari",
  Muslim: "muslim",
  "Abū Dāwūd": "abudawud",
  Tirmidhī: "tirmidhi",
  Nasāʾī: "nasai",
  "Ibn Mājah": "ibnmajah",
  "Adab al-mufrad": "adab",
};

/** Verset, hadith numéroté d'un recueil, ou page de « Tuḥfat al-mawdūd ». */
const MOTIF =
  /Coran (\d+):(\d+)(?:-(\d+))?|(?:al-|at-|an-)?(Bukhārī|Muslim|Abū Dāwūd|Tirmidhī|Nasāʾī|Ibn Mājah|Adab al-mufrad) (\d+)|Tuḥfat al-mawdūd, p\. (\d+)/g;

/** Rend cliquables les références d'une chaîne ; le reste du texte reste tel quel. */
export function RefLinks({ texte }: { texte: string }) {
  const morceaux: ReactNode[] = [];
  let fin = 0;
  for (const m of texte.matchAll(MOTIF)) {
    const [tout, sourate, aya, ayaFin, recueil, numero, page] = m;
    morceaux.push(texte.slice(fin, m.index));
    fin = m.index + tout.length;
    if (sourate) {
      const cles = [];
      for (let a = Number(aya); a <= Number(ayaFin ?? aya); a++) cles.push(`${sourate}:${a}`);
      morceaux.push(
        <QuranRefLink key={m.index} verseKey={cles.join(",")} className={LIEN}>
          {tout}
        </QuranRefLink>,
      );
    } else {
      // Shamela : l'adresse d'une page de ce livre est son numéro imprimé moins deux.
      const href = page
        ? `https://shamela.ws/book/6266/${Number(page) - 2}`
        : `https://sunnah.com/${RECUEILS[recueil]}:${numero}`;
      morceaux.push(
        <a key={m.index} href={href} target="_blank" rel="noreferrer" className={LIEN}>
          {tout}
        </a>,
      );
    }
  }
  morceaux.push(texte.slice(fin));
  return <>{morceaux}</>;
}

/** Livres dont les pages citées sont dans `public/livres/`. */
const PAGINES = ["ME", "MM", "SZ", "TK", "HJ", "GH", "NS"] as const;
export type LivrePagine = (typeof PAGINES)[number];
export const estPagine = (l: string): l is LivrePagine => (PAGINES as readonly string[]).includes(l);

/** « p. 17-18 » : ouvre la vraie page du livre (image du PDF officiel). */
export function PagesLivre({ livre, pages, nom }: { livre: LivrePagine; pages: string; nom?: string }) {
  const [ouvert, setOuvert] = useState(false);
  const numeros: number[] = [];
  for (const [, a, b] of pages.matchAll(/(\d+)(?:-(\d+))?/g)) {
    for (let n = Number(a); n <= Number(b ?? a); n++) numeros.push(n);
  }
  const info = LIVRES[livre];
  return (
    <>
      <button type="button" onClick={() => setOuvert(true)} className={LIEN}>
        {nom ? `${nom}, ${pages}` : pages}
      </button>
      {ouvert && (
        <div role="dialog" aria-label={`${info.fr}, ${pages}`} className="fixed inset-0 z-[60] flex flex-col bg-background">
          <div className="flex items-center gap-3 border-b border-border px-4 py-2 pt-[calc(0.5rem+env(safe-area-inset-top))]">
            <p className="min-w-0 flex-1 text-sm font-semibold text-foreground">
              {info.fr}, {pages}
              <span className="block text-xs font-normal text-muted-foreground">{info.auteur}</span>
            </p>
            <button type="button" onClick={() => setOuvert(false)} className="min-h-11 rounded-full bg-muted px-4 text-sm font-semibold text-foreground">
              Fermer
            </button>
          </div>
          <div className="flex-1 overflow-auto p-2 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            {numeros.map((n) => (
              <img
                key={n}
                src={`/livres/${livre.toLowerCase()}/${n}.webp`}
                alt={`${info.fr}, page ${n}`}
                className="mx-auto mb-2 w-full max-w-2xl rounded-lg bg-white"
              />
            ))}
            {info.liens?.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={`block py-3 text-center text-sm ${LIEN}`}>
                Ouvrir le PDF complet
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
