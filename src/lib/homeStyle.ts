/**
 * Style commun des cartes de l'accueil v2 (hors « À faire maintenant », en or) :
 * fond vert pastel très clair, boutons un peu plus soutenus pour se distinguer.
 * Basé sur `--primary` : suit le thème clair/sombre.
 */
export const HOME_CARD =
  "rounded-[28px] border border-primary/15 bg-[color-mix(in_srgb,var(--primary)_8%,var(--card))]";

/** Bouton principal (plein) : vert pastel un cran plus foncé que la carte. */
export const HOME_BTN =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-primary/25 bg-[color-mix(in_srgb,var(--primary)_24%,var(--card))] px-4 text-[15px] font-semibold text-foreground transition duration-150 active:scale-[0.98]";

/** Bouton secondaire (discret) : même vert, plus léger. */
export const HOME_BTN_SOFT =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[color-mix(in_srgb,var(--primary)_12%,var(--card))] px-4 text-[15px] font-semibold text-primary transition duration-150 active:scale-[0.98]";

/** Bouton texte (« Voir plus »). */
export const HOME_BTN_TEXT =
  "inline-flex h-12 items-center justify-center rounded-full px-3 text-[15px] font-semibold text-primary transition active:opacity-70";
