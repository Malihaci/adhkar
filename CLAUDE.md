# NurMaLiHa (dépôt `adhkar`)

PWA Coran + Adhkār en français. TanStack Start / React 19 / Tailwind v4. Déployée sur Vercel (https://adhkar-gamma.vercel.app) depuis la branche `main`. L'auteur travaille avec Vercel uniquement.

## Façon de travailler

- Répondre en français, court et honnête : dire ce qui est fait, ce qui n'est pas vérifié sur téléphone, ce qui reste.
- L'utilisateur envoie de petites corrections une par une. Je corrige chacune, puis **commit + push sur `main` uniquement quand il dit « Go »**.
- Ne jamais commiter `maquettes/` (dates réelles du cycle), `scripts/corpus/` ni `scripts/fetch-tadabbur-517.mjs` sans demande explicite. Ajouter les fichiers par chemin (`git add src`), jamais `git add .`.
- Messages de commit en français, style `feat(zone): …`.
- Avant de publier : `git fetch origin main` puis fusionner `origin/main` (d'autres sessions peuvent y avoir poussé, ex. le quiz), vérifier, puis pousser.
- Une session par sujet ; les grosses fonctionnalités : résumer ce que j'ai compris avant de coder.
- Ne pas supprimer de fichier sans demander (ex. `PlusButton.tsx`, inutilisé).

## Contenu religieux (règle la plus importante)

- Sources authentiques uniquement : Coran, Bukhārī, Muslim ; autres recueils avec leur degré indiqué (ḥasan, etc.). Écarter les hadiths faibles.
- Toujours indiquer la source et l'auteur cité. Ne jamais inventer ni reformuler un texte attribué à un savant ; une citation relayée par quelqu'un d'autre est signalée comme telle.
- Les traductions françaises faites par moi sont marquées « brouillon » (`translationStatus: "draft"`) ; l'utilisateur doit les relire.
- Texte arabe avec harakāt complets ; ne jamais les couper (CSS : `leading` ≥ 2, pas de `line-clamp` sans padding).
- Contenu tiers (ex. site حصاد) : seulement ce que l'utilisateur autorise, avec auteur + site indiqués.
- Hors ligne : les contenus clés sont dans le code (`src/data/`), pas chargés à distance.

## Étude par āyah (décisions de l'utilisateur, 13/12/2026)

- **Volet d'une āyah** (ouvert depuis la lecture du Mushaf, « Méditer ») : ordre fixe de haut en bas : ‹ Āyah n › · fermer ×, puis **Tafsīr** (choix dans une liste, toujours présent pour chaque āyah), puis **onglets** (Méditation · Agir · Conseils · Révélation · Hadiths, français seulement), puis le contenu de l'onglet choisi.
- Un onglet sans contenu pour l'āyah est **masqué**, jamais affiché vide.
- Tafsīr proposés : Sa'dī, Ibn Kathīr, al-Qurṭubī, al-Baghawī, al-Ṭabarī, Muyassar, Mukhtaṣar, Hamidullah (traduction), et Aysar at-Tafāsīr. Les « هداية الآيات » d'Aysar (QUL 507, slug `abu-bakr-jabir-al-jazairi`) sont validées par l'utilisateur (13/12/2026) : Agir, « Comprendre — Tadabbur », « Méditer cette page ». Texte français affiché d'abord ; « Source en arabe » en lien bleu sous le texte pour le texte arabe.
- Navigation entre āyāt : glisser à gauche/droite ou petits boutons ‹ ›.
- Fiche de sourate (ampoule) : source « أول مرة أتدبر القرآن » (عادل محمد خليل) pour toutes les sourates ; ne pas la réécrire si elle existe déjà.
- Méditation / Agir / Conseils / Révélation / Hadiths : sources = « القرآن تدبر وعمل » (517, `tadabbur-wa-amal`) et les livres fournis par l'utilisateur (scans du 517, _Hidāyāt al-Qurʾān_, _Aysar at-Tafāsīr_, adhkār et duʿāʾ). Hadiths seulement s'ils se rapportent réellement à l'āyah, authentiques, avec recueil et numéro.
- Recherche sur Internet permise uniquement pour des sources authentiques, avec auteur et site cités.
- Ordre de travail : vérifier la couverture de chaque āyah (tafsīr, méditations) **avant** de coder ; coder en local ; dire « prêt » à l'utilisateur pour un test sur Vercel ; commit seulement sur « Go ».
- Limite technique connue : le CDN des tafsīr (`cdn.jsdelivr.net`) peut être bloqué depuis le conteneur ; dans ce cas, la couverture ne peut pas être vérifiée à distance.

## Commandes

- Vérification : `npx tsc --noEmit -p .` (rien d'autre n'est lancé d'habitude).
- Dev : `preview_start` avec la config de `.claude/launch.json` (jamais de serveur lancé via Bash).
- Rien n'est vérifié sur appareil tant que l'utilisateur ne l'a pas testé : le dire.

## Où est quoi

- `src/routes/` : pages (Coran `quran.page.$page.tsx`, étude d'une āyah `etude.$surah.$ayah.tsx`, compteur `compteur.$dhikrId.tsx`, `adhkar-adab.tsx`…).
- `src/data/` : contenus (`adhkar-livre-2.ts` = livre d'adhkār par chapitre ; `al-fatiha-content.ts` / `al-baqara-content.ts` = tadabbur/amal locaux relus ; `dua-du-moment.ts` = doua/hadith de l'accueil ; `salawat.ts` ; `rub-bounds.ts` = 240 quarts avec pages).
- `src/lib/etude-content.ts` : modèle des contenus d'étude ; `src/lib/tadabbur-amal.ts` : source « القرآن تدبر وعمل » (517) par page, rattachement par citation.
- `src/components/` : `BelowPanel.tsx` (volet tafsīr sous le Mushaf), `GoToPanel.tsx` (Aller à…), `HomeDua.tsx`.

## État actuel (à jour au 09/12/2026)

- Lecture à voix haute (voix du téléphone) **masquée** : `READ_ALOUD_ENABLED = false` dans `src/lib/readAloud.ts` (code gardé). Les vrais enregistrements (récitations, Afasy) restent.
- Adhkār : appui gauche/droite = précédent/suivant, milieu = +1 ; compteur vert = « 1 / 3 » seul.
- Mon cycle : icônes goutte / graine / fleur (`CycleIcon.tsx`) ; option « Voir dans le calendrier hégirien » (désactivée par défaut, clé `cycle:in-calendar`).
- Sujets en attente (décision de l'utilisateur) : tadabbur unifié à partir de « القرآن تدبر وعمل » par āyah ; récitateur Ahmed Rajab (Écoute de sourates seulement ?) ; explications des hadiths (`hadith-court.ts`, brouillon) à fonder sur des savants (Fatḥ al-Bārī, an-Nawawī…) ; kabyle plus tard ; installation PWA à tester sur téléphone.

## Pièges connus

- Heredoc Bash : `\n` devient un vrai retour ligne. Pour du code avec échappements, utiliser les outils Write/Edit.
- Les avertissements « LF will be replaced by CRLF » sont sans conséquence.
- Ne jamais mentionner Lovable (plus utilisé ; `AGENTS.md` supprimé).
