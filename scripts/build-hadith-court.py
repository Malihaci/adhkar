"""Génère src/data/hadith-court.ts : dix hadiths courts d'Al-Bukhārī.

Les textes arabe et français sont copiés depuis public/data/bukhari.json
(généré par scripts/build-bukhari.py). Les leçons et les actions sont
rédigées à la main et marquées « brouillon à relire ».
Usage : python3 -I scripts/build-hadith-court.py
"""
import json
import re

# n : numéro dans l'édition source ; lesson / action : texte rédigé, à relire.
PICKS = [
    (1, "Chaque acte vaut selon l'intention qui l'accompagne.",
     "Renouveler votre intention avant la première tâche de la journée.", "Avant de commencer une tâche, un travail ou une lecture."),
    (13, "La foi complète passe par le fait de vouloir pour son frère ce qu'on veut pour soi.",
     "Souhaiter aujourd'hui à quelqu'un un bien, et le lui dire.", "Quand vous rencontrez quelqu'un, ou quand vous pensez à lui."),
    (5027, "Apprendre le Coran et l'enseigner fait partie des meilleures œuvres.",
     "Lire une page de Coran aujourd'hui, ou réviser un verset avec un proche.", "Quand vous ouvrez le Coran, ou quand vous retrouvez un proche."),
    (6116, "Le conseil répété : ne pas se mettre en colère.",
     "Quand la colère monte : dire « Aʿūdhu bi-Llāh », respirer, puis vous asseoir.", "Dès que vous sentez la colère monter."),
    (6018, "La foi se voit dans la parole, l'hospitalité et le respect du voisin.",
     "Dire aujourd'hui une parole bonne, ou se taire.", "Avant de répondre à quelqu'un, et quand un invité frappe à votre porte."),
    (10, "Le vrai musulman ne fait de mal à personne, ni par sa parole ni par ses actes.",
     "Avant de parler d'une personne, vérifier que vos propos ne la blessent pas.", "Avant de parler de quelqu'un, dans les conversations comme sur les réseaux."),
    (5984, "Garder les liens de parenté fait partie des conditions pour entrer au Paradis.",
     "Appeler ou visiter un proche aujourd'hui.", "Quand une rupture de lien vous pèse, ou quand vous pensez à un proche."),
    (6406, "Deux paroles légères sur la langue, lourdes dans la balance.",
     "Dire 33 fois « Subḥāna Llāhi wa bi-ḥamdih » en marchant ou en attendant.", "En marchant, en attendant, ou dans un moment libre."),
    (6474, "Garder sa langue et sa pudeur ouvre la voie du Paradis.",
     "Réfléchir avant de parler et retenir aujourd'hui une parole inutile.", "Avant chaque parole, quand la discussion s'échauffe."),
    (6464, "L'acte régulier, même petit, est le plus aimé d'Allah.",
     "Fixer un petit acte quotidien (une page de Coran, un dhikr) et le tenir sept jours.", "Au début d'une habitude que vous voulez tenir."),
]

def matn(ar):
    """Paroles du Prophète ﷺ seules : on coupe la chaîne de transmission
    (isnād) avant la citation et la phrase de narration après le guillemet fermant."""
    i = ar.find('"')
    if i < 0:
        i = ar.rfind("قَالَ")
        s = ar[i + len("قَالَ"):] if i >= 0 else ar
    else:
        s = ar[i + 1:]
    s = s.lstrip(" \u200f\u200e\u00a0")
    body = s.split('"')[0]
    return re.sub(r"[\s\u200f\u200e.،]+$", "", body).strip()

d = {h[0]: h for h in json.load(open("public/data/bukhari.json", encoding="utf-8"))["hadiths"]}
rows = []
for n, lesson, action, quand in PICKS:
    _, ar, fr = d[n]
    rows.append({"n": n, "ar": matn(ar), "fr": fr, "lesson": lesson, "action": action, "quand": quand})

ts = (
    "/**\n"
    " * Dix hadiths courts d'Al-Bukhārī, pour l'accueil et la page Hadith.\n"
    " * Textes arabe et français : copiés de public/data/bukhari.json (traduction\n"
    " * française : Fawza Ahmed, Hadith API, traducteur non identifié).\n"
    " * Leçon et action : rédigées pour l'application, brouillon à relire.\n"
    " * Généré par scripts/build-hadith-court.py.\n"
    " */\n"
    "export interface HadithCourt {\n"
    "  n: number;\n  ar: string;\n  fr: string;\n  lesson: string;\n  quand: string;\n  action: string;\n}\n\n"
    "export const HADITH_COURT: HadithCourt[] = "
    + json.dumps(rows, ensure_ascii=False, indent=2)
    + " as HadithCourt[];\n"
)
open("src/data/hadith-court.ts", "w", encoding="utf-8").write(ts)
print("hadiths:", len(rows))
