"""Génère src/data/nawawi-40.ts : les 40 hadiths d'an-Nawawī (numéros 1 à 40).

Textes arabe et français : éditions ara-nawawi et fra-nawawi du dépôt fawazahmed0/hadith-api
(traducteur français non identifié). Les numéros 41 et 42 des éditions ne sont pas repris.
Explications et actions : rédaction de l'application, brouillon à relire ; elles ne sont
pas attribuées à un savant. Degrés : indiqués quand le texte source les donne.
Usage : python3 -I scripts/build-nawawi.py <ara-nawawi.min.json> <fra-nawawi.min.json>
"""
import json
import sys

ara = json.load(open(sys.argv[1], encoding="utf-8"))["hadiths"]
fra = json.load(open(sys.argv[2], encoding="utf-8"))["hadiths"]
fr_by_n = {h["hadithnumber"]: h["text"].strip() for h in fra}
ar_by_n = {h["hadithnumber"]: h["text"].strip() for h in ara}

# n, source, degré (ou None), explication, action
NOTES = [
 (1, "Al-Bukhārī et Muslim", None, "La valeur d'un acte dépend de l'intention : une même action change de sens selon ce qu'on vise par elle.", "Avant une action importante, renouveler son intention pour Allah."),
 (2, "Muslim (hadith de Jibrīl)", None, "Le hadith de Jibrīl réunit l'islam, la foi et l'ihsān : l'islam, ce sont les actes apparents.", "Réviser les actes de l'islam et penser à la présence d'Allah dans sa prière."),
 (3, "Al-Bukhārī et Muslim", None, "L'islam repose sur cinq piliers : l'attestation de foi, la prière, la zakat, le pèlerinage et le jeûne.", "Vérifier que chacun est assuré, et le pèlerinage si on en a les moyens."),
 (4, "Al-Bukhārī et Muslim", None, "La création de l'être humain se fait par étapes, et son sort est écrit.", "Accepter ce qui est décrété en faisant ce qu'on doit faire, en se confiant à Allah."),
 (5, "Al-Bukhārī et Muslim", None, "Toute innovation dans la religion qui n'en fait pas partie est rejetée.", "Ne pratiquer en religion que ce qui est établi, et vérifier une pratique avant de la suivre."),
 (6, "Al-Bukhārī et Muslim", None, "Le licite et l'illicite sont clairs ; le doute doit être évité pour protéger sa religion et son honneur.", "Éviter le douteux dans la nourriture, l'argent et les divertissements."),
 (7, "Muslim", None, "La religion repose sur la sincérité (nașīḥa) envers Allah, Son Livre, Son Messager, les dirigeants et les musulmans.", "Donner aujourd'hui un conseil sincère et utile à quelqu'un."),
 (8, "Al-Bukhārī et Muslim", None, "Le hadith fixe la règle extérieure : celui qui atteste, prie et donne la zakat est protégé ; son cœur est jugé par Allah.", "Juger les gens sur leurs actes visibles avec justice, et laisser le secret des cœurs à Allah."),
 (9, "Al-Bukhārī et Muslim", None, "Éviter ce qui est interdit, et faire ce qu'on peut des ordres ; l'excès de questions et les désaccords ont perdu les peuples précédents.", "Limiter les questions inutiles et s'en tenir à ce que l'on peut accomplir."),
 (10, "Muslim", None, "Allah est bon et n'accepte que ce qui est bon ; les croyants ont reçu l'ordre de manger licite et de faire le bien.", "Vérifier la licéité de ce que l'on mange, gagne et donne."),
 (11, "At-Tirmidhī et An-Nasā'ī", "ḥasan ṣaḥīḥ", "Quitter ce qui met dans le doute pour ce qui rassure.", "Face au doute, choisir l'option la plus claire et la plus sûre."),
 (12, "At-Tirmidhī", "ḥasan", "Délaisser ce qui ne nous regarde pas fait partie de la perfection de l'islam.", "Limiter ses paroles et ses curiosités à ce qui est utile."),
 (13, "Al-Bukhārī et Muslim", None, "La foi complète passe par le fait d'aimer pour son frère ce qu'on aime pour soi.", "Souhaiter à un proche ce qu'on se souhaite, et le lui montrer concrètement."),
 (14, "Al-Bukhārī et Muslim", None, "Le sang du musulman est sacré ; il n'est permis de le verser que dans les trois cas prévus.", "Protéger la vie et l'honneur des autres, et ne jamais porter atteinte sans droit."),
 (15, "Al-Bukhārī et Muslim", None, "La foi au Dernier Jour se traduit par une parole juste, la bonté envers le voisin et l'hôte.", "Dire une parole bonne ou se taire, et être généreux envers son voisin ou son invité."),
 (16, "Al-Bukhārī", None, "Quand on demande un conseil, la colère est ce qu'il faut éviter.", "Quand la colère monte, se taire et changer de position."),
 (17, "Muslim", None, "Allah a prescrit la bienfaisance en toute chose, jusque dans l'abattage des animaux.", "Bien faire chaque chose, et épargner la souffrance aux animaux."),
 (18, "At-Tirmidhī", "ḥasan", "Craindre Allah partout, réparer une faute par une bonne action, et bien se comporter avec les gens.", "Après une faute, faire vite une bonne action et soigner sa conduite avec les autres."),
 (19, "At-Tirmidhī", None, "Préserver ses droits envers Allah, c'est être préservé ; on demande l'aide à Allah seul.", "Apprendre à demander l'aide d'Allah seul et à respecter Ses droits."),
 (20, "Al-Bukhārī", None, "La pudeur retient de mal faire ; qui la perd finit par faire ce qu'il veut.", "Protéger sa pudeur dans le regard, les paroles et les actes."),
 (21, "Muslim", None, "La foi se résume à dire « Je crois en Allah » puis à être droit.", "Choisir une bonne pratique régulière et tenir bon."),
 (22, "Muslim", None, "Les obligations, le licite et l'illicite suffisent comme base pour entrer au Paradis.", "S'assurer d'accomplir les obligations et de respecter les interdits."),
 (23, "Muslim", None, "La pureté est la moitié de la foi ; le Coran est un argument pour toi ou contre toi.", "Soigner ses ablutions et sa propreté, et répéter « Alhamdoulillah » et « SubhanAllah »."),
 (24, "Muslim", None, "Allah s'est interdit l'injustice et l'a interdite entre les serviteurs.", "Ne faire de tort à personne, et demander la guidance à Allah."),
 (25, "Muslim", None, "Chaque dhikr et chaque bien fait est une aumône, même pour ceux qui n'ont pas de richesse.", "Faire un dhikr et un acte de bien aujourd'hui comme une aumône."),
 (26, "Al-Bukhārī et Muslim", None, "Chaque articulation doit une aumône chaque jour : justice entre deux personnes, aide, bonne parole, pas vers la prière, retirer un obstacle.", "Choisir une de ces aumônes et la faire aujourd'hui."),
 (27, "Muslim", None, "La droiture est le bon comportement ; le péché est ce qui gêne la conscience et qu'on n'aimerait pas voir révélé.", "Se demander avant d'agir : serais-je gêné que les gens le sachent ?"),
 (28, "Abū Dāwūd et At-Tirmidhī", "ḥasan ṣaḥīḥ", "Craindre Allah, écouter et obéir au chef légitime, et tenir à la Sunna, surtout quand les divisions se multiplient.", "Rester attaché à la Sunna et éviter de se diviser."),
 (29, "At-Tirmidhī", None, "Le chemin vers le Paradis : adorer Allah sans rien Lui associer, prier, donner la zakat, jeûner et faire le pèlerinage.", "Vérifier ses bases : adorer Allah seul, prier, donner la zakat, jeûner, et faire le pèlerinage si possible."),
 (30, "Ad-Dāraqutnī", "ḥasan", "Allah a fixé des obligations, des limites et des interdits, et s'est tu sur d'autres choses par miséricorde.", "Ne pas négliger les obligations, ne pas franchir les limites, et ne pas chercher à creuser ce qui n'est pas dit."),
 (31, "Ibn Mājah", "ḥasan", "Se détacher du monde mène à l'amour d'Allah ; se détacher de ce que possèdent les gens mène à leur amour.", "Réduire l'attachement aux biens et être généreux envers les autres."),
 (32, "Ibn Mājah et Ad-Dāraqutnī", "ḥasan", "Il n'y a ni préjudice ni riposte qui en soit un.", "Éviter de causer du tort, et ne pas répondre à un tort par un autre."),
 (33, "Al-Bayhaqī", "ḥasan", "La preuve incombe au demandeur et le serment à celui qui nie : on ne s'approprie pas les biens d'autrui par simple réclamation.", "Demander des preuves avant de juger une réclamation."),
 (34, "Muslim", None, "Changer le mal selon ses moyens : par la main, la parole, puis le cœur, qui est le degré le plus faible de la foi.", "Agir contre un mal selon ses moyens, sans jamais s'en désintéresser."),
 (35, "Al-Bukhārī et Muslim", None, "Ne pas envier, ne pas se détester, ne pas se tourner le dos : le musulman est le frère du musulman.", "Ne pas mentir ni mépriser quelqu'un aujourd'hui."),
 (36, "Muslim", None, "Soulager une peine d'un croyant, faciliter la tâche d'un nécessiteux, couvrir une faute : Allah récompense en retour.", "Soulager une peine concrète d'un proche aujourd'hui."),
 (37, "Al-Bukhārī et Muslim (hadith qudsī)", None, "Allah inscrit les bonnes actions et les multiplie : une bonne intention est comptée, et une action accomplie est multipliée.", "Ne pas laisser passer une bonne intention : la mettre en œuvre si possible."),
 (38, "Al-Bukhārī (hadith qudsī)", None, "Quiconque s'attaque à un allié d'Allah, Allah le lui fait payer ; le serviteur se rapproche d'Allah par les obligations, puis par les surérogatoires.", "Accomplir d'abord les obligations, puis les actes surérogatoires."),
 (39, "Ibn Mājah et Al-Bayhaqī", "ḥasan", "Allah pardonne à cette communauté l'erreur, l'oubli et ce qu'on lui a fait faire sous la contrainte.", "Ne pas se torturer pour une erreur involontaire ; se repentir et continuer."),
 (40, "Al-Bukhārī", None, "Vivre dans ce monde comme un étranger ou un voyageur : profiter de la santé et de la vie avant la maladie et la mort.", "Penser chaque jour à l'au-delà et profiter de sa santé pour les actes utiles."),
]

entries = []
for n, source, grade, lesson, action in NOTES:
    assert ar_by_n[n] and fr_by_n[n], f"texte manquant pour {n}"
    entries.append({"n": n, "ar": ar_by_n[n], "fr": fr_by_n[n], "source": source, "grade": grade, "lesson": lesson, "action": action})
assert len(entries) == 40

ts = (
    "/**\n"
    " * Les 40 hadiths d'an-Nawawī (1 à 40). Textes : fawazahmed0/hadith-api (ara-nawawi,\n"
    " * fra-nawawi ; traducteur français non identifié). Explications et actions : brouillon\n"
    " * à relire, non attribuées à un savant. Généré par scripts/build-nawawi.py.\n"
    " */\n"
    "export interface NawawiHadith {\n"
    "  n: number;\n  ar: string;\n  fr: string;\n  source: string;\n  grade: string | null;\n  lesson: string;\n  action: string;\n}\n\n"
    "export const NAWAWI_40: NawawiHadith[] = "
    + json.dumps(entries, ensure_ascii=False, indent=2)
    + ";\n"
)
open("src/data/nawawi-40.ts", "w", encoding="utf-8").write(ts)
print("ok: 40 hadiths")
