"""Génère src/data/sourate-guide.ts (pilote : sourate 33, Al-Aḥzāb).

Télécharge les tafsīrs depuis le dépôt spa5k/tafsir_api (raw GitHub) :
  - ar-tafsir-ibn-kathir (Ibn Kathīr, arabe)
  - ar-tafseer-al-saddi (Saʿdī, arabe)
  - tafsir-ibn-al-qayyim (Ibn al-Qayyim, arabe ; partiel)

Chaque extrait arabe est repris mot pour mot entre deux bornes ; le script
s'arrête si une borne est introuvable. Les traductions françaises sont
rédigées pour l'application : brouillon à relire.
Usage : python3 -I scripts/build-sourate-guide.py
"""
import json
import re
import urllib.request

BASE = "https://raw.githubusercontent.com/spa5k/tafsir_api/main/tafsir"

# Livre fourni par l'utilisateur (autorisation donnée) : pages du PDF, texte lu sur les images.
BOOK = "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. "


def fetch(edition, surah):
    url = f"{BASE}/{edition}/{surah}.json"
    with urllib.request.urlopen(url, timeout=120) as r:
        return json.loads(r.read().decode("utf-8"))


def text_of(entries, ayah):
    """Texte du bloc de commentaire qui couvre le verset `ayah`."""
    for e in entries:
        if e["ayah"] == ayah:
            return e["text"]
    raise KeyError(ayah)


DIAC = re.compile("[\u0640\u064B-\u065F\u0670]")


def loose(text):
    """Texte sans harakāt ni tatwīl, et position d'origine de chaque caractère."""
    out, pos = [], []
    for i, ch in enumerate(text):
        if DIAC.match(ch):
            continue
        out.append(ch)
        pos.append(i)
    return "".join(out), pos


def extract(text, start, end):
    """Extrait du texte source, de la borne de début à la borne de fin incluses.
    La recherche ignore les harakāt ; le résultat est repris tel quel de la source."""
    plain, pos = loose(text)
    a = loose(start)[0]
    b = loose(end)[0]
    i = plain.find(a)
    assert i >= 0, f"borne de début introuvable : {start[:40]}"
    j = plain.find(b, i + len(a))
    assert j >= 0, f"borne de fin introuvable : {end[:40]}"
    return text[pos[i] : pos[j + len(b) - 1] + 1]


def extract_one(text, anchor):
    """Extrait le passage exact correspondant à `anchor` (sans harakāt dans la recherche)."""
    plain, pos = loose(text)
    a = loose(anchor)[0]
    i = plain.find(a)
    assert i >= 0, f"passage introuvable : {anchor[:40]}"
    return text[pos[i] : pos[i + len(a) - 1] + 1]


IK = fetch("ar-tafsir-ibn-kathir", 33)
SA = fetch("ar-tafseer-al-saddi", 33)
IQ = fetch("tafsir-ibn-al-qayyim", 33)

KATHIR = "Tafsir Ibn Kathīr (ar)"
SAADI = "Tafsir As-Saʿdī (ar)"
QAYYIM = "Tafsir Ibn al-Qayyim (ar)"

# Texte du bloc couvrant chaque verset (plages partagées par les blocs).
ik_intro = text_of(IK, 1)
ik_khandaq = text_of(IK, 9)
ik_takhyir = text_of(IK, 28)
ik_hijab = text_of(IK, 53)
ik_zaynab = text_of(IK, 37)
ik_salawat = text_of(IK, 56)
sa = {v: text_of(SA, v) for v in (1, 21, 36, 53, 56, 72)}
iq_36 = text_of(IQ, 36)

guide = {
    "surah": 33,
    "name": "Al-Aḥzāb",
    "meaning": "Les coalisés",
    "nuzul": [
        {
            "title": "Sourate médinoise",
            "ayat": "Sourate",
            "ar": extract_one(ik_intro, "مَدَنِيَّةٌ"),
            "fr": "Ibn Kathīr indique que la sourate est médinoise.",
            "source": KATHIR,
        },
        {
            "title": "La bataille du Fossé (al-Khandaq)",
            "ayat": "9-10",
            "ar": extract(ik_khandaq, "وَذَلِكَ عَامَ الْخَنْدَقِ", "الْمَشْهُورِ."),
            "fr": "La sourate rappelle la bataille du Fossé : Allah a repoussé les coalisés. Ibn Kathīr la situe au mois de Shawwāl de la 5ᵉ année de l'Hégire, selon l'avis le plus connu.",
            "source": KATHIR,
        },
        {
            "title": "Le verset du choix offert aux épouses",
            "ayat": "28-29",
            "ar": extract(ik_takhyir, "لَمَّا نَزَلَ الْخِيَارُ", "أَبَوَيْكِ"),
            "fr": "Lorsque le verset du choix fut révélé, le Prophète ﷺ dit à Aïcha : « Je veux te proposer une chose ; ne décide pas avant de consulter tes deux parents. »",
            "source": KATHIR + " — récit rapporté d'après Aïcha",
        },
        {
            "title": "Le verset du voile (hijāb)",
            "ayat": "53",
            "ar": extract_one(ik_hijab, "وأنزلت آية الحجاب"),
            "fr": "Le verset du voile a été révélé. Ibn Kathīr cite ce récit d'après Al-Bukhārī.",
            "source": KATHIR + " — rapporté par Al-Bukhārī",
        },
        {
            "title": "Le mariage de Zayd avec Zaynab",
            "ayat": "37",
            "ar": extract(ik_zaynab, "وَكَانَ رَسُولُ اللَّهِ ﷺ قَدْ زَوّجه بِابْنَةِ عَمَّتِهِ", "الْأَسَدِيَّةِ"),
            "fr": "Le Prophète ﷺ avait marié Zayd à Zaynab bint Jaḥsh al-Asadiyya, la fille de sa tante paternelle.",
            "source": KATHIR,
        },
        {
            "title": "Comment prier sur le Prophète ﷺ",
            "ayat": "56",
            "ar": extract(ik_salawat, "قِيلَ: يَا رَسُولَ اللَّهِ، أَمَّا السَّلَامُ", "فَكَيْفَ الصَّلَاةُ؟"),
            "fr": "Des Compagnons demandèrent : « Ô Messager d'Allah, nous connaissons la façon de te saluer ; mais comment prier sur toi ? »",
            "source": KATHIR + " — hadith de Kaʿb ibn ʿUjra",
        },
    ],
    "axes": [
        {
            "title": "La crainte d'Allah et la reconnaissance",
            "ayat": "1",
            "ar": extract(sa[1], "اشكر نعمة ربك عليك", "باستعمال تقواه"),
            "fr": "Saʿdī explique que le Prophète ﷺ est invité à remercier son Seigneur et à le craindre, en obéissant à Ses ordres et en s'écartant de Ses interdits.",
            "source": SAADI,
        },
        {
            "title": "Le Prophète ﷺ, modèle à suivre",
            "ayat": "21",
            "ar": extract(sa[21], "حيث حضر الهيجاء", "في هذا الأمر وغيره"),
            "fr": "Saʿdī relève que le Prophète ﷺ a été présent au cœur du combat : les croyants doivent suivre son exemple dans cette affaire comme dans les autres.",
            "source": SAADI,
        },
        {
            "title": "Soumission à Allah et à Son Messager",
            "ayat": "36",
            "ar": extract(sa[36], "أي: لا ينبغي ولا يليق، ممن اتصف بالإيمان", "إلا الإسراع في مرضاة اللّه ورسوله"),
            "fr": "Saʿdī : il ne convient pas à un croyant ou à une croyante, quand Allah et Son Messager ont décidé, de choisir autrement.",
            "source": SAADI,
        },
        {
            "title": "Ce que la suite du Messager apporte",
            "ayat": "36",
            "ar": extract(iq_36, "والمَقْصُودُ أنَّ بِحَسَبِ مُتابَعَةِ الرَّسُولِ", "والنُّصْرَةُ"),
            "fr": "Ibn al-Qayyim : selon la mesure dans laquelle on suit le Messager, on obtient la force, la suffisance et le secours.",
            "source": QAYYIM,
        },
        {
            "title": "Adab avec le Prophète ﷺ et sa maison",
            "ayat": "53",
            "ar": extract(sa[53], "يأمر تعالى عباده المؤمنين، بالتأدب مع رسول اللّه", "في دخول بيوته"),
            "fr": "Saʿdī : Allah ordonne aux croyants de se conduire avec adab envers le Prophète ﷺ, y compris lorsqu'ils entrent dans ses maisons.",
            "source": SAADI,
        },
        {
            "title": "L'honneur du Prophète ﷺ",
            "ayat": "56",
            "ar": extract(sa[56], "وهذا فيه تنبيه على كمال رسول اللّه", "ورفع ذكره"),
            "fr": "Saʿdī : ce verset rappelle la perfection du Prophète ﷺ, son rang auprès d'Allah et des créatures, et l'élévation de sa renommée.",
            "source": SAADI,
        },
        {
            "title": "L'amanah, la responsabilité confiée",
            "ayat": "72",
            "ar": extract(sa[72], "يعظم تعالى شأن الأمانة", "في حال السر والخفية"),
            "fr": "Saʿdī : l'amanah est la responsabilité qu'Allah a confiée aux êtres responsables : accomplir les ordres et éviter les interdits, en secret comme en public.",
            "source": SAADI,
        },
    ],
    "theme": "الاستسلام لأمر الله وشرعه",
    "themeFr": "Le thème central : la soumission à l'ordre d'Allah et à Sa législation.",
    "bookAxes": [
        {"ar": "تعظيم مكانة النبي ﷺ عند الله وعلو منزلته", "fr": "La place élevée du Prophète ﷺ auprès d'Allah : on ne l'appelle pas sans respect, Allah et Ses anges prient sur lui, il est le modèle à suivre ; ne pas lui nuire, et menace contre ceux qui le blessent.", "ayat": "1, 21, 28, 45, 50, 53, 56, 57, 69", "source": BOOK + "150"},
        {"ar": "الأمر الإلهي بالتقوى", "fr": "L'ordre de craindre Allah, adressé au Prophète ﷺ, aux épouses des croyants et à l'ensemble des croyants.", "ayat": "1, 55, 70", "source": BOOK + "150"},
        {"ar": "الاستسلام التام لأوامر الله تعالى", "fr": "La soumission totale aux ordres d'Allah : lors de la coalition, lors du choix offert aux épouses du Prophète ﷺ entre Allah, Son Messager et la parure de la vie d'ici-bas ; refus de tout autre choix une fois la décision divine connue ; ce qu'Allah a prescrit à Son Prophète ﷺ ; la révélation du voile.", "ayat": "22, 28, 29, 36, 38, 59", "source": BOOK + "150"},
        {"ar": "إبطال العادات القديمة والالتزام بمنهج الله سبحانه", "fr": "Abolir les coutumes anciennes et s'engager dans la voie d'Allah : l'abolition de l'adoption, l'interdiction de l'étalage de la parure comme à l'époque préislamique, et les règles pour entrer dans les maisons du Prophète ﷺ.", "ayat": "4, 5, 33, 53", "source": BOOK + "150-151"},
        {"ar": "المساواة بين الرجل والمرأة في التكاليف الشرعية", "fr": "L'égalité entre l'homme et la femme dans les obligations religieuses.", "ayat": "35", "source": BOOK + "151"},
        {"ar": "شهادة الله تعالى للمؤمنين", "fr": "Allah témoigne en faveur des croyants qui ont tenu leur engagement.", "ayat": "23", "source": BOOK + "151"},
        {"ar": "وعيد الكافرين بالعذاب الشديد", "fr": "La menace d'un châtiment sévère pour les mécréants.", "ayat": "64, 68", "source": BOOK + "151"},
        {"ar": "بيان ثقل المسؤولية الشرعية، ورفض السماوات والأرض والجبال حملها، وإقدام الإنسان على حملها", "fr": "Le poids de la responsabilité religieuse : les cieux, la terre et les montagnes ont refusé de la porter, et l'être humain s'en est chargé.", "ayat": "72", "source": BOOK + "151"},
        {"ar": "بيان حكمة الله سبحانه من الرسالة", "fr": "La sagesse d'Allah dans la mission prophétique, à travers la responsabilité confiée à l'être humain.", "ayat": "73", "source": BOOK + "151"},
    ],
    "lessons": [
        {"ar": "الذنب الوحيد الذي ذكره الله في القرآن، ولم يقترفه أحد قط هو «نكاح أمهات المؤمنين»، وذلك لأنهن أزواج النبي ﷺ في الجنة، فحرم الله نكاحهن بعده، صونا لمقامه.", "fr": "ʿĀdil Muḥammad Khalīl rapporte que le seul péché cité dans le Coran, et que personne n'a jamais commis, est d'épouser les mères des croyants : ce sont les épouses du Prophète ﷺ dans le Paradis, et Allah a interdit leur mariage après lui pour préserver son rang.", "ayat": "53", "source": BOOK + "151"},
        {"ar": "من أهم عوامل تثبيت القلب عند الشدائد (حسن الظن بالله).", "fr": "L'un des principaux appuis pour tenir ferme dans l'épreuve : le bon sentiment envers Allah.", "ayat": "22", "source": BOOK + "151"},
        {"ar": "قال الفضيل بن عياض (رحمه الله): إذا كان الأنبياء عليهم السلام سَيُسألون عن صدقهم يوم القيامة، فكيف بنا؟ (اللهم استرنا ولا تفضحنا).", "fr": "Al-Fuḍayl ibn ʿIyāḍ : si les prophètes seront interrogés sur leur sincérité le Jour de la résurrection, qu'en sera-t-il de nous ? Qu'Allah nous couvre et ne nous démasque pas.", "ayat": "", "source": BOOK + "152"},
        {"ar": "قال القرطبي (رحمه الله): في الآية دليل على جواز ترك إنفاذ الوعيد، والدليل هو بقاء المنافقين مع النبي ﷺ حتى مات. والمعروف من أهل الفضل إتمام وعْدهم، وتأخير وعيدهم.", "fr": "Al-Qurṭubī : le verset montre qu'il est permis de ne pas exécuter une menace aussitôt ; la preuve est que les hypocrites sont restés avec le Prophète ﷺ jusqu'à sa mort. Chez les gens de vertu, on tient sa promesse et on diffère sa menace.", "ayat": "60", "source": BOOK + "152"},
        {"ar": "قال تعالى عن زيد: كان يقال (زيد بن محمد)، فلما حرّم الله التبنّي قالوا: زيد بن حارثة، فلما علِم الله وخشته بنزع هذا الشرف منه، عوّضه وشرّفه بخصيصة لم يَخُص بها أحد من أصحاب النبي ﷺ، وهي أنه سماه باسمه في القرآن.", "fr": "Zayd : on l'appelait « Zayd ibn Muḥammad ». Quand Allah a interdit l'adoption, il est devenu « Zayd ibn Ḥāritha ». Allah l'a dédommagé de ce titre par un honneur que nul autre Compagnon n'a reçu : son nom est cité dans le Coran. (Ibn al-Qayyim, At-Tafsīr al-Qayyim.)", "ayat": "37", "source": BOOK + "152 ; Ibn al-Qayyim"},
    ],
}

for section in ("nuzul", "axes"):
    for item in guide[section]:
        assert item["ar"], item["title"]

ts = (
    "/**\n"
    " * Guide de la sourate : contexte de révélation (asbāb al-nuzūl), grands axes,\n"
    " * leçons à retenir. Extraits arabes repris mot pour mot de Tafsir Ibn Kathīr,\n"
    " * Tafsir As-Saʿdī et Tafsir Ibn al-Qayyim (spa5k/tafsir_api). Traductions et\n"
    " * formulations françaises : brouillon à relire.\n"
    " * Généré par scripts/build-sourate-guide.py (pilote : sourate 33).\n"
    " */\n"
    "export interface GuideExcerpt { title: string; ayat: string; ar: string; fr: string; source: string }\n"
    "export interface GuideLesson { ar: string; fr: string; ayat: string; source: string }\n"
    "export interface SourateGuide {\n"
    "  surah: number;\n  name: string;\n  meaning: string;\n"
    "  theme: string;\n  themeFr: string;\n  nuzul: GuideExcerpt[];\n  bookAxes: GuideLesson[];\n  axes: GuideExcerpt[];\n  lessons: GuideLesson[];\n"
    "}\n\n"
    "export const SOURATE_GUIDES: Record<number, SourateGuide> = {\n"
    "  33: "
    + json.dumps(guide, ensure_ascii=False, indent=2)
    + ",\n};\n"
)
open("src/data/sourate-guide.ts", "w", encoding="utf-8").write(ts)
print("ok: nuzul", len(guide["nuzul"]), "axes", len(guide["axes"]), "lessons", len(guide["lessons"]))
