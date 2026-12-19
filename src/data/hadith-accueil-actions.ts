/**
 * Geste concret (une phrase) associé à chaque hadith de `hadith-accueil.ts`,
 * par identifiant. Il ne répète pas le hadith : il propose quoi en faire
 * aujourd'hui. Rédigé pour l'application : brouillon à relire, non attribué à
 * un savant. Seuls les hadiths courts ont un geste ; les autres ne sont pas
 * proposés sur l'accueil.
 */
export const ACTIONS_ACCUEIL: Record<string, string> = {
  "bukhari-6114": "Quand la colère monte, marquer une pause avant de répondre.",
  "bukhari-6412": "Choisir une chose utile à faire de son temps libre aujourd'hui.",
  "bukhari-6465": "Choisir une petite habitude (une page de Coran, quelques adhkār) et la tenir chaque jour.",
  "bukhari-6406": "Dire ces deux formules quelques fois aujourd'hui, même en marchant.",
  "bukhari-6407": "Faire un dhikr à voix basse pendant un trajet ou une attente.",
  "bukhari-10": "Avant de parler, se demander si cela peut blesser quelqu'un.",
  "bukhari-2446": "Rendre aujourd'hui un petit service à un frère ou à une sœur.",
  "bukhari-6021": "Encourager quelqu'un à faire le bien : un mot suffit.",
  "bukhari-6125": "Expliquer une chose avec douceur plutôt que de la compliquer.",
  "bukhari-6013": "Être doux et patient avec un proche, un enfant ou un inconnu.",
  "bukhari-1417": "Donner une petite somme ou un peu de nourriture, même modeste.",
  "bukhari-6133": "Se rappeler une erreur passée et décider de ne pas la répéter.",
  "bukhari-2447": "Rendre un droit dû, ou demander pardon à quelqu'un qu'on a lésé.",
  "bukhari-6487": "Faire une bonne action qui demande un effort (se lever pour prier, se retenir d'une parole).",
  "bukhari-3484": "Avant d'agir, se demander : « Aurais-je honte que cela se sache ? »",
  "muslim-6592": "Donner, pardonner ou s'humilier devant Allah : choisir au moins l'un des trois aujourd'hui.",
  "muslim-267": "Reconnaître un tort sans chercher à se justifier.",
  "muslim-7417": "Ne pas trop s'attacher à ce monde : ajouter une prière ou une bonne action de plus.",
  "muslim-6601": "Choisir la douceur dans une demande ou une discussion.",
  "muslim-6586": "Prendre des nouvelles d'un proche qui traverse une épreuve.",
  "muslim-4223": "Commencer une œuvre qui continue : partager un savoir utile ou prier pour ses parents.",
  "autres-2540": "Au prochain appel à la prière, ou sous la pluie, faire une invocation pour soi et pour ses proches.",
  "muslim-6690": "Sourire en saluant la prochaine personne rencontrée.",
};
