import type { ReactNode } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { QuranRefLink } from "@/components/QuranRefLink";
import { SourceInfo } from "@/components/SourceInfo";
import { FICHES_EPOUSE, LIVRES, type Fiche, type Point, type Preuve } from "@/data/foyer-epouse";
import { useFoyerActions } from "@/lib/foyer-actions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/foyer/epouse/$fiche")({
  head: () => ({ meta: [{ title: "L'épouse — Foyer & comportement" }] }),
  component: FichePage,
});

function FichePage() {
  const { fiche } = Route.useParams();
  const { isDone, toggle } = useFoyerActions();
  const index = FICHES_EPOUSE.findIndex((f) => f.id === fiche);
  const f = FICHES_EPOUSE[index];
  if (!f) {
    return (
      <AppShell title="Thème introuvable" back>
        <Link to="/foyer/epouse" className="text-primary underline">
          Voir les thèmes
        </Link>
      </AppShell>
    );
  }
  const prev = FICHES_EPOUSE[index - 1];
  const next = FICHES_EPOUSE[index + 1];

  return (
    <AppShell title={f.titre} subtitle={`L'épouse · ${index + 1} sur ${FICHES_EPOUSE.length}`} back>
      <div key={f.id} className="space-y-3">
        {f.pourquoi && <p className="px-1 font-display text-lg leading-snug">{f.pourquoi}</p>}

        {f.paroles && (
          <Bloc titre={f.chapitre} livre={LIVRES[f.sources[0].livre].fr} action={<Sources fiche={f} />}>
            {f.paroles.map((p) => (
              <blockquote key={p.texte} className="mb-3 last:mb-0">
                <p className="font-display text-lg leading-snug">« {p.texte} »</p>
                <p className="mt-1 text-xs text-muted-foreground">p. {p.page}</p>
              </blockquote>
            ))}
          </Bloc>
        )}

        {f.preuves.length > 0 && (
          <Bloc
            titre={f.paroles ? "Preuves" : f.chapitre}
            livre={f.paroles ? undefined : LIVRES[f.sources[0].livre].fr}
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

        {f.faire && <Liste titre="À faire" points={f.faire} />}
        {f.eviter && <Liste titre="À éviter" points={f.eviter} eviter />}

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
          {prev ? <Pas id={prev.id}>‹ Précédent</Pas> : <span className="flex-1" />}
          {next ? <Pas id={next.id} primary>Suivant ›</Pas> : <span className="flex-1" />}
        </nav>
      </div>
    </AppShell>
  );
}

/** ⓘ : provenance de la fiche, à côté du titre de la première carte. */
function Sources({ fiche }: { fiche: Fiche }) {
  return (
    <span className="flex shrink-0 flex-wrap justify-end gap-2">
      {fiche.sources.map((s) => {
        const livre = LIVRES[s.livre];
        return (
          <SourceInfo
            key={s.livre}
            label={fiche.sources.length > 1 ? `ⓘ ${livre.court}` : "ⓘ Source"}
            sourceTitle={livre.titre}
            sourceAuthor={livre.auteur}
            sourceReference={s.pages}
            link={livre.lien}
            notes={[
              "Traductions françaises : brouillon à relire.",
              "« À faire » et « À éviter » : la page indique le passage du livre, la référence indique le hadith ou le verset. Le français est une reformulation, pas une citation mot à mot.",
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
      <div className="mb-2 flex items-center justify-between gap-2">
        <h2 className="min-w-0 font-display text-xl font-semibold leading-tight text-primary">{titre}</h2>
        {action}
      </div>
      {livre && <p className="-mt-1 mb-3 text-xs text-muted-foreground">Livre : {livre}</p>}
      {children}
    </section>
  );
}

function Liste({ titre, points, eviter }: { titre: string; points: Point[]; eviter?: boolean }) {
  return (
    <section className="surface-card rounded-3xl px-4 py-3">
      <h2 className={cn("mb-2 font-display text-xl font-semibold", eviter ? "text-destructive" : "text-primary")}>
        {titre}
      </h2>
      <ul className="space-y-3">
        {points.map((p) => (
          <li key={p.t} className="leading-relaxed">
            <p className="text-sm font-semibold">{p.t}</p>
            <p className="text-sm text-foreground/80">{p.detail}</p>
            {(p.ref || p.page) && (
              <p className="text-xs text-muted-foreground">{[p.ref, p.page].filter(Boolean).join(" · ")}</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function PreuveTexte({ preuve }: { preuve: Preuve }) {
  if (preuve.type === "coran") {
    return (
      <>
        <p className="text-sm leading-relaxed">{preuve.fr}</p>
        <QuranRefLink verseKey={preuve.key} className="inline-flex min-h-9 items-center text-xs font-semibold text-primary">
          Coran {preuve.key}
        </QuranRefLink>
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
      <p className="mt-1 text-sm leading-relaxed">« {preuve.fr} »</p>
      <p className="mt-1 text-xs text-muted-foreground">
        {preuve.ref}
        {preuve.grade ? ` · ${preuve.grade}` : ""}
      </p>
    </>
  );
}

function Pas({ id, children, primary }: { id: string; children: ReactNode; primary?: boolean }) {
  return (
    <Link
      to="/foyer/epouse/$fiche"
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
