import { useState, type ReactNode } from "react";
import { Info } from "lucide-react";

interface SourceInfoProps {
  /** Titre de la source (ouvrage, recueil de hadith, projet éditorial…). */
  sourceTitle?: string;
  sourceAuthor?: string;
  editorialSource?: string;
  sourceReference?: string;
  /** Portée honnête (ex. "Concerne les ayat 2:75–2:79"). */
  scope?: string | null;
  /** Statut d'authenticité pour un hadith (ex. "Authentique — Sahih al-Bukhari"). */
  authenticity?: string;
  /** Précise si le texte affiché est une citation, une traduction ou une synthèse. */
  nature?: string;
  /** Petits messages (« traduction automatique, non officielle », « brouillon à relire »…) : ils vivent ici, pas sous le texte. */
  notes?: ReactNode;
  /** Lien d'action dans la fenêtre (ex. « Voir la source en arabe »). La fenêtre se ferme au clic. */
  action?: { label: string; onClick: () => void };
  /** Lien vers l'ouvrage officiel (site de l'auteur ou de l'éditeur), ouvert dans un nouvel onglet. */
  link?: { label: string; href: string };
  /** Plusieurs liens « pour lire ou écouter plus ». */
  links?: { label: string; href: string }[];
  /** Fenêtre titrée autrement que « Provenance ». */
  title?: string;
  /** Texte cliquable (ex. « Al-Baqara 2:238 ») à la place de l'icône ⓘ. */
  label?: string;
}

/**
 * Petit ⓘ discret donnant accès à la provenance complète d'un contenu,
 * sans polluer la lecture principale. Le jargon interne (needs_review,
 * droits de réutilisation…) vit ici, jamais dans le corps du texte.
 */
export function SourceInfo({
  sourceTitle,
  sourceAuthor,
  editorialSource,
  sourceReference,
  scope,
  authenticity,
  nature,
  notes,
  action,
  link,
  links,
  title,
  label,
}: SourceInfoProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {label ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`${label} : voir la provenance`}
          className="inline-flex min-h-11 items-center rounded-full px-1 text-[13px] font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition active:opacity-70"
        >
          {label}
        </button>
      ) : (
        <button
          onClick={() => setOpen(true)}
          aria-label="Voir la provenance"
          className="inline-grid size-5 shrink-0 translate-y-[3px] place-items-center rounded-full align-baseline text-muted-foreground/70 transition hover:text-primary"
        >
          <Info className="size-3.5" />
        </button>
      )}
      {open && (
        <div role="dialog" className="fixed inset-0 z-[60]" onClick={() => setOpen(false)}>
          <div
            className="absolute inset-x-0 bottom-0 rounded-t-3xl border-t border-border bg-card p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-[var(--shadow-elevated)]"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mb-3 text-sm font-bold text-foreground">{title ?? "Provenance"}</p>
            {notes && <div className="mb-3 space-y-1.5 text-sm leading-snug text-foreground/90">{notes}</div>}
            {action && (
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  action.onClick();
                }}
                className="mb-3 text-sm font-medium text-blue-600 underline underline-offset-2 dark:text-blue-400"
              >
                {action.label}
              </button>
            )}
            <dl className="space-y-2 text-sm">
              {sourceAuthor && <Row label="Auteur / mufassir" value={sourceAuthor} />}
              {sourceTitle && <Row label="Source" value={sourceTitle} />}
              {editorialSource && editorialSource !== sourceTitle && (
                <Row label="Compilation éditoriale" value={editorialSource} />
              )}
              {sourceReference && <Row label="Référence" value={sourceReference} />}
              {scope && <Row label="Portée" value={scope} />}
              {authenticity && <Row label="Authenticité" value={authenticity} />}
              {nature && <Row label="Nature du texte" value={nature} />}
            </dl>
            {[...(link ? [link] : []), ...(links ?? [])].map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="mt-3 mr-4 inline-flex min-h-11 items-center text-sm font-medium text-blue-600 underline underline-offset-2 dark:text-blue-400"
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={() => setOpen(false)}
              className="mt-4 w-full rounded-full bg-muted py-2.5 text-sm font-semibold text-foreground"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </dt>
      <dd className="text-foreground/90">{value}</dd>
    </div>
  );
}
