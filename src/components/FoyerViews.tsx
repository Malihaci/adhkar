import { useRef, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Check, ChevronRight } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { QuranRefLink } from "@/components/QuranRefLink";
import { SourceInfo } from "@/components/SourceInfo";
import { PagesLivre, RefLinks, estPagine, type LivrePagine } from "@/components/RefLinks";
import { LIVRES, type Explication, type Fiche, type Point, type Preuve } from "@/data/foyer-epouse";
import { useFoyerActions } from "@/lib/foyer-actions";
import { cn } from "@/lib/utils";

const CHAPITRES = {
  epouse: { nom: "L'épouse", liste: "/foyer/epouse", fiche: "/foyer/epouse/$fiche" },
  epoux: { nom: "Le mari", liste: "/foyer/epoux", fiche: "/foyer/epoux/$fiche" },
  enfants: { nom: "Les enfants", liste: "/foyer/enfants", fiche: "/foyer/enfants/$fiche" },
} as const;
type Cle = keyof typeof CHAPITRES;

export function FoyerListe({ cle, fiches }: { cle: Cle; fiches: Fiche[] }) {
  const { isDone } = useFoyerActions();
  const c = CHAPITRES[cle];
  return (
    <AppShell title={c.nom} subtitle="Foyer & comportement" back>
      <ul className="space-y-2">
        {fiches.map((f, i) => (
          <li key={f.id}>
            <Link
              to={c.fiche}
              params={{ fiche: f.id }}
              className="surface-card flex items-center gap-3 rounded-2xl px-4 py-3 transition active:scale-[0.98]"
            >
              <span className="w-6 shrink-0 text-sm font-semibold text-muted-foreground">{i + 1}</span>
              <span className="min-w-0 flex-1 font-display text-lg leading-tight">{f.titre}</span>
              {isDone(f.id) && <Check aria-label="Action faite cette semaine" className="size-4 shrink-0 text-primary" />}
              <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-snug text-muted-foreground">
        Traductions françaises : brouillon à relire.
      </p>
    </AppShell>
  );
}

export function FoyerFiche({ cle, fiches, fiche }: { cle: Cle; fiches: Fiche[]; fiche: string }) {
  const c = CHAPITRES[cle];
  const { isDone, toggle } = useFoyerActions();
  const index = fiches.findIndex((f) => f.id === fiche);
  const f = fiches[index];
  const navigate = useNavigate();
  const depart = useRef<{ x: number; y: number } | null>(null);
  /** Fiche précédente (-1) ou suivante (+1), s'il y en a une. */
  const aller = (pas: -1 | 1) => {
    const cible = fiches[index + pas];
    if (cible) navigate({ to: c.fiche, params: { fiche: cible.id }, replace: true });
  };
  // Les liens, boutons, cases et fenêtres ouvertes (ⓘ) gardent leur propre action.
  const surTexte = (e: React.SyntheticEvent) => {
    const cible = e.target as HTMLElement;
    return e.currentTarget.contains(cible) && !cible.closest("a, button, input, label, [role=button], [role=dialog]");
  };
  if (!f) {
    return (
      <AppShell title="Thème introuvable" back>
        <Link to={c.liste} className="text-primary underline">
          Voir les thèmes
        </Link>
      </AppShell>
    );
  }
  const prev = fiches[index - 1];
  const next = fiches[index + 1];

  return (
    <AppShell title={f.titre} subtitle={`${c.nom} · ${index + 1} sur ${fiches.length}`} back>
      <div
        key={f.id}
        className="space-y-3"
        onTouchStart={(e) => {
          const t = e.touches[0];
          depart.current = e.touches.length === 1 && !(e.target as HTMLElement).closest("[role=dialog]") ? { x: t.clientX, y: t.clientY } : null;
        }}
        onTouchEnd={(e) => {
          if (!depart.current) return;
          const dx = e.changedTouches[0].clientX - depart.current.x;
          const dy = e.changedTouches[0].clientY - depart.current.y;
          depart.current = null;
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) aller(dx < 0 ? 1 : -1);
        }}
        onClick={(e) => {
          // Appui à gauche = précédent, à droite = suivant, sur le quart du bord, comme dans les adhkār.
          if (!surTexte(e) || window.getSelection()?.toString()) return;
          const x = e.clientX / window.innerWidth;
          if (x < 0.25) aller(-1);
          else if (x > 0.75) aller(1);
        }}
      >
        {f.pourquoi && <p className="px-1 font-display text-lg leading-snug">{f.pourquoi}</p>}

        {f.resume && (
          <Bloc titre="Résumé : à appliquer" action={<Sources fiche={f} />}>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
              {f.resume.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </Bloc>
        )}

        {f.sections && (
          <>
            {f.sections.map((s) => (
              <Liste key={s.titre} titre={s.titre} points={s.points} livre={pagine(f)} />
            ))}
          </>
        )}

        {f.paroles && (
          <Bloc titre={f.chapitre} livre={f.sources.map((s) => LIVRES[s.livre].fr).join(" · ")} action={<Sources fiche={f} />}>
            {f.paroles.map((p) => (
              <blockquote key={p.texte} className="mb-3 last:mb-0">
                <p className="font-display text-lg leading-snug">« {p.texte} »</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  <Page livre={pagine(f)} pages={`p. ${p.page}`} />
                </p>
              </blockquote>
            ))}
          </Bloc>
        )}

        {!f.sections && f.preuves.length > 0 && (
          <Bloc
            titre={f.paroles ? "Preuves" : f.chapitre}
            livre={f.paroles ? undefined : f.sources.map((s) => LIVRES[s.livre].fr).join(" · ")}
            action={f.paroles ? undefined : <Sources fiche={f} />}
          >
            <ul className="space-y-4">
              {f.preuves.map((p) => (
                <li key={p.type === "coran" ? p.key : p.ref}>
                  <PreuveTexte preuve={p} />
                </li>
              ))}
            </ul>
          </Bloc>
        )}

        {!f.paroles && f.preuves.length === 0 && (
          <Bloc titre={f.chapitre} livre={f.sources.map((s) => LIVRES[s.livre].fr).join(" · ")} action={<Sources fiche={f} />}>
            <p className="text-xs text-muted-foreground">Pages {f.sources[0].pages.replace("p. ", "")}</p>
          </Bloc>
        )}

        {f.complements?.map((c) => <Liste key={c.titre} titre={c.titre} points={c.points} livre={pagine(f)} />)}
        {f.conditions && <Liste titre="Les conditions du vêtement" points={f.conditions} livre={pagine(f)} />}
        {f.faire && <Liste titre="À faire" points={f.faire} livre={pagine(f)} />}
        {f.eviter && <Liste titre="À éviter" points={f.eviter} livre={pagine(f)} eviter />}
        {f.savants && <Liste titre="Ce que disent les savants" points={f.savants} livre={pagine(f)} />}

        {f.sections && f.preuves.length > 0 && (
          <Bloc titre="Preuves">
            <ul className="space-y-4">
              {f.preuves.map((p) => (
                <li key={p.type === "coran" ? p.key : p.ref}>
                  <PreuveTexte preuve={p} />
                </li>
              ))}
            </ul>
          </Bloc>
        )}

        {f.divergence && (
          <Bloc titre="Divergence entre savants">
            <p className="text-sm leading-relaxed">{f.divergence}</p>
          </Bloc>
        )}

        {f.notes && (
          <Bloc titre="Précisions">
            {f.notes.map((n) => (
              <p key={n} className="mb-2 text-sm leading-relaxed last:mb-0">
                {n}
              </p>
            ))}
          </Bloc>
        )}

        {f.sermons && (
          <Bloc titre="Pour aller plus loin">
            <p className="text-sm text-muted-foreground">
              Les sermons complets, en arabe, sur le site du cheikh ash-Shaʿʿāl.
            </p>
            <ul className="mt-2 space-y-2">
              {f.sermons.map((sermon) => (
                <li key={sermon.page} className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="text-sm font-medium">{sermon.titre}</span>
                  {[
                    { label: "Vidéo", href: sermon.video },
                    { label: "PDF", href: sermon.pdf },
                    { label: "Page", href: sermon.page },
                  ].map(
                    (lien) =>
                      lien.href && (
                        <a
                          key={lien.label}
                          href={lien.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${lien.label} : ${sermon.titre}`}
                          className="py-1 text-sm font-medium text-primary underline underline-offset-4"
                        >
                          {lien.label}
                        </a>
                      ),
                  )}
                </li>
              ))}
            </ul>
          </Bloc>
        )}
        {f.action && (
          <Bloc titre="Mon action cette semaine (proposition)">
            <label className="flex min-h-11 items-center gap-3 text-sm">
              <input
                type="checkbox"
                className="size-5 shrink-0 accent-primary"
                checked={isDone(f.id)}
                onChange={() => toggle(f.id)}
              />
              {f.action}
            </label>
          </Bloc>
        )}

        <nav className="flex gap-2 pt-1">
          {prev ? <Pas to={c.fiche} id={prev.id}>‹ Précédent</Pas> : <span className="flex-1" />}
          {next ? <Pas to={c.fiche} id={next.id} primary>Suivant ›</Pas> : <span className="flex-1" />}
        </nav>
      </div>
    </AppShell>
  );
}

/** ⓘ : provenance de la fiche, à côté du titre de la première carte. */
function Sources({ fiche }: { fiche: Fiche }) {
  return (
    <span className="flex flex-wrap gap-x-4 gap-y-1">
      {fiche.sources.map((s) => {
        const livre = LIVRES[s.livre];
        return (
          <SourceInfo
            key={s.livre}
            label={fiche.sources.length > 1 ? `ⓘ ${livre.court}` : "ⓘ Source"}
            sourceTitle={livre.titre}
            sourceAuthor={livre.auteur}
            sourceReference={s.pages}
            links={livre.liens}
            notes={[
              "Traductions françaises : brouillon à relire.",
              `« À faire » et « À éviter » : la page indique le passage chez ${livre.auteur}, la référence indique le hadith ou le verset. Le français est une reformulation, pas une citation mot à mot.`,
              `Chapitre : ${fiche.chapitre}.`,
              ...(fiche.provenance ?? []),
            ].map((n) => (
              <p key={n}>{n}</p>
            ))}
          />
        );
      })}
    </span>
  );
}

function Bloc({
  titre,
  livre,
  action,
  children,
}: {
  titre: string;
  livre?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="surface-card rounded-3xl px-4 py-3">
      <div className="mb-2">
        <h2 className="font-display text-xl font-semibold leading-tight text-primary">{titre}</h2>
        {action && <div className="mt-1">{action}</div>}
      </div>
      {livre && <p className="-mt-1 mb-3 text-xs text-muted-foreground">Livre : {livre}</p>}
      {children}
    </section>
  );
}

/** Le livre de la fiche dont on peut montrer les pages. */
function pagine(fiche: Fiche): LivrePagine | undefined {
  // « NS » n’est qu’un complément : ses pages sont toujours préfixées (« p. NS 90 »).
  const livres = fiche.sources.map((s) => s.livre).filter(estPagine).filter((l) => l !== "NS");
  return livres.length === 1 ? livres[0] : undefined;
}

/** « p. 12 », ou « p. TK 55 » quand la fiche a plusieurs livres. */
function Page({ livre, pages }: { livre?: LivrePagine; pages: string }) {
  const [, code, reste] = pages.match(/^p\. ([A-Z]{2}) (.+)$/) ?? [];
  const cible = code && estPagine(code) ? code : livre;
  const texte = code ? `p. ${reste}` : pages;
  if (!cible) return <>{texte}</>;
  return <PagesLivre livre={cible} pages={texte} nom={code ? LIVRES[cible].court : undefined} />;
}

function Liste({ titre, points, eviter, livre }: { titre: string; points: Point[]; eviter?: boolean; livre?: LivrePagine }) {
  return (
    <section className="surface-card rounded-3xl px-4 py-3">
      <h2 className={cn("mb-2 font-display text-xl font-semibold", eviter ? "text-destructive" : "text-primary")}>
        {titre}
      </h2>
      <ul className="space-y-3">
        {points.map((p) => (
          <li key={p.t} className="leading-relaxed">
            <p className="text-sm font-semibold">{p.t}</p>
            {p.ar && (
              <p lang="ar" dir="rtl" className="font-arabic text-xl leading-[2.2]">
                {p.ar}
              </p>
            )}
            {p.trad && <p className="mb-1 text-sm">{entreGuillemets(p.trad)}</p>}
            <p className="text-sm text-foreground/80">{p.detail}</p>
            {(p.ref || p.page) && (
              <p className="text-xs leading-6 text-muted-foreground">
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noreferrer" className="font-semibold text-primary underline underline-offset-4">
                    {p.ref}
                  </a>
                ) : (
                  p.ref && <RefLinks texte={p.ref} />
                )}
                {p.ref && p.page && " · "}
                {p.page && <Page livre={livre} pages={p.page} />}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Complète les « » d'une traduction : le récit qui cite déjà les paroles reste tel quel. */
function entreGuillemets(texte: string) {
  const marques = texte.match(/[«»]/g);
  if (!marques) return `« ${texte} »`;
  const debut = marques[0] === "»" ? "« " : "";
  const fin = marques[marques.length - 1] === "«" ? " »" : "";
  return debut + texte + fin;
}

function Explications({ liste }: { liste?: Explication[] }) {
  if (!liste) return null;
  return (
    <div className="mt-2 space-y-3 border-l-2 border-primary/30 pl-3">
      {liste.map((e) => (
        <div key={e.ref}>
          <p className="text-sm font-semibold text-primary">{e.qui}</p>
          {e.ar && (
            <p lang="ar" dir="rtl" className="font-arabic text-lg leading-[2.2]">
              {e.ar}
            </p>
          )}
          <p className="text-sm leading-relaxed">{e.fr}</p>
          <p className="text-xs leading-6 text-muted-foreground">
            {e.href ? (
              <a href={e.href} target="_blank" rel="noreferrer" className="font-semibold text-primary underline underline-offset-4">
                {e.ref}
              </a>
            ) : (
              <RefLinks texte={e.ref} />
            )}
            {e.grade ? ` · ${e.grade}` : ""}
          </p>
        </div>
      ))}
    </div>
  );
}

function PreuveTexte({ preuve }: { preuve: Preuve }) {
  if (preuve.type === "coran") {
    return (
      <>
        {preuve.ar && (
          <p lang="ar" dir="rtl" className="font-arabic text-xl leading-[2.2]">
            {preuve.ar}
          </p>
        )}
        <p className="mt-1 text-sm leading-relaxed">{preuve.fr}</p>
        <QuranRefLink verseKey={preuve.key} className="inline-flex min-h-9 items-center text-xs font-semibold text-primary">
          Coran {preuve.key}
        </QuranRefLink>
        <Explications liste={preuve.explications} />
      </>
    );
  }
  return (
    <>
      {preuve.ar && (
        <p lang="ar" dir="rtl" className="font-arabic text-xl leading-[2.2]">
          {preuve.ar}
        </p>
      )}
      <p className="mt-1 text-sm leading-relaxed">
        {entreGuillemets(preuve.fr)}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        <RefLinks texte={preuve.ref} />
        {preuve.grade ? ` · ${preuve.grade}` : ""}
      </p>
      <Explications liste={preuve.explications} />
    </>
  );
}

function Pas({ to, id, children, primary }: { to: (typeof CHAPITRES)[Cle]["fiche"]; id: string; children: ReactNode; primary?: boolean }) {
  return (
    <Link
      to={to}
      params={{ fiche: id }}
      replace
      className={cn(
        "flex min-h-11 flex-1 items-center justify-center rounded-full border text-sm font-semibold",
        primary ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card",
      )}
    >
      {children}
    </Link>
  );
}
