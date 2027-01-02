import { FICHES_ENFANTS } from "@/data/foyer-enfants";
import { FICHES_EPOUSE, type Fiche } from "@/data/foyer-epouse";
import { FICHES_EPOUX } from "@/data/foyer-epoux";

/** Sans accents, sans harakāt, sans ʿ ʾ : « Aḥmad » se trouve avec « ahmad ». */
function normalise(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\p{M}ʿʾـ]/gu, "")
    .replace(/ى/g, "ي")
    .replace(/œ/g, "oe")
    .replace(/[’]/g, "'")
    .toLowerCase();
}

function passages(f: Fiche): string[] {
  return [
    f.titre,
    f.chapitre,
    f.pourquoi ?? "",
    ...f.preuves.flatMap((p) => [
      `${p.fr} (${p.type === "coran" ? `Coran ${p.key}` : p.ref})`,
      p.ar ?? "",
    ]),
    ...(f.paroles ?? []).map((p) => p.texte),
    ...(f.resume ?? []),
    ...[...(f.sections ?? []).flatMap((s) => s.points), ...(f.faire ?? []), ...(f.eviter ?? []), ...(f.savants ?? []), ...(f.conditions ?? []), ...(f.complements ?? []).flatMap((c) => c.points)].map((p) =>
      [p.t, p.detail, p.trad, p.ar, p.ref].filter(Boolean).join(" · "),
    ),
    ...(f.notes ?? []),
  ].filter(Boolean);
}

const INDEX = (
  [
    ["epouse", "L'épouse", FICHES_EPOUSE],
    ["epoux", "Le mari", FICHES_EPOUX],
    ["enfants", "Les enfants", FICHES_ENFANTS],
  ] as const
).flatMap(([cle, nom, fiches]) =>
  fiches.map((f) => {
    const textes = passages(f).map((texte) => ({ texte, norm: normalise(texte) }));
    return { cle, nom, id: f.id, titre: f.titre, textes, tout: textes.map((t) => t.norm).join(" ") };
  }),
);

/** Fiches contenant tous les mots tapés, avec le passage qui en contient le plus. */
export function chercherFoyer(requete: string) {
  const mots = normalise(requete).split(/\s+/).filter(Boolean);
  if (!mots.length) return [];
  return INDEX.filter((e) => mots.every((m) => e.tout.includes(m))).map((e) => {
    const score = (norm: string) => mots.filter((m) => norm.includes(m)).length;
    const meilleur = e.textes.reduce((a, b) => (score(b.norm) > score(a.norm) ? b : a));
    return { cle: e.cle, nom: e.nom, id: e.id, titre: e.titre, extrait: meilleur.texte };
  });
}
