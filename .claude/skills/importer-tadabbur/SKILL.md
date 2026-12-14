---
name: importer-tadabbur
description: Importe des tadabbur (méditations) d'une source autorisée dans les contenus d'étude d'une sourate (src/data/al-fatiha-content.ts, al-baqara-content.ts…). À utiliser quand l'utilisateur demande d'ajouter des tadabbur, des citations de savants ou du contenu d'un site pour une sourate ou des āyāt précises.
---

# Importer des tadabbur dans une sourate

## Avant de commencer

1. **Autorisation.** Ne reprendre que ce que l'utilisateur a explicitement autorisé (site, sourate, quantité). Si le site porte un © sans licence, ne jamais importer la page entière : seulement un choix, avec auteur et site cités. En cas de doute, demander.
2. **Périmètre.** Savoir quelles sourates/āyāt sont visées. Si l'utilisateur dit « tout », proposer un tri (voir plus bas) avant d'importer.
3. Lire `src/lib/etude-content.ts` (modèle `EtudeContent`) et le fichier de la sourate visée pour voir ce qui existe déjà et ne pas dupliquer.

## Récupérer le texte

- `curl -sL -A "Mozilla/5.0" <url> -o <scratchpad>/page.html` (le scratchpad de la session, pas le projet).
- Convertir en texte avec un petit script Node écrit via l'outil Write (pas de heredoc Bash : `\n` y devient un vrai retour ligne). Retirer `<script>`, `<style>`, balises, `&#x200b;` et `&nbsp;`.
- Repérer les sections par āyah (titres du type `… (5)`), puis lister les entrées avec leur numéro et leur auteur.
- Le sous-agent `web-fetch` ne peut citer que 125 caractères sur un site non approuvé : il ne sert pas à copier des textes.

## Trier

Garder en priorité :

1. Les citations de savants identifiés (Ibn al-Qayyim, Ibn Taymiyya, Ibn Kathīr, as-Saʿdī, Ibn al-Jawzī…).
2. Les auteurs nommés à la signature stable (ex. Bilāl al-Fāris, ʿAqīl ash-Shammarī).
3. Une à deux entrées par āyah, courtes, qui apportent une idée précise.

Écarter : entrées anonymes ou signées de comptes, répétitions, polémiques visant des groupes, textes tronqués, entrées dont la citation d'un savant n'est pas clairement rapportée.

## Écrire les entrées

- Arabe : texte tel que publié, avec ponctuation nettoyée uniquement. Ne jamais reformuler ni compléter.
- Auteur (`sourceAuthor`) : celui que le site indique. Si c'est une citation relayée : `ابن القيم (نقلاً عن <relayeur>)`, et `بتصرف` si le site le dit.
- `sourceTitle` et `editorialSource` : la source et le site. `sourceReference` : sourate, āyah, numéro d'entrée.
- Français (`translationFr`) : traduction fidèle, proche du texte, sans ajout. `translationStatus: "draft"`, `sourceStatus: "needs_review"`.
- Utiliser un petit constructeur (comme `hasad(...)` dans `al-fatiha-content.ts`) avec des identifiants uniques `<site>-<sourate>-<āyah>-<n>`.
- Portée : `scopeType: "verse"` avec `verseKey` (ex. `"2:255"`).
- Ajouter le tableau à la fin de la liste exportée de la sourate (`...HASAD_…`).

## Vérifier

- `npx tsc --noEmit -p .` doit passer.
- Identifiants uniques par āyah, pas d'entrée déjà présente.
- Vérifier que `getEtudeContent("<s>:<a>", "tadabbur")` renverra les entrées : dans `src/routes/etude.$surah.$ayah.tsx`, les entrées locales passent avant celles de la source 517.

## Rapport à l'utilisateur

Dire : combien d'entrées par āyah et par auteur, ce qui a été écarté et pourquoi, que les traductions sont des brouillons à relire, que les citations relayées sont signalées comme telles, que ce n'est pas vérifié à l'écran. Ne commiter et ne pousser que sur « Go » (`git add src`, jamais `git add .`).
