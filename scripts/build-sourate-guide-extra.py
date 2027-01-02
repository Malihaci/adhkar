"""Génère src/data/sourate-guide-extra.ts : sourates 87 (Al-Aʿlā) et 88 (Al-Ghāshiya).

Extraits arabes d'Ibn Kathīr et de Saʿdī (spa5k/tafsir_api), repris mot pour mot ;
le script s'arrête si une borne est introuvable. Thème, axes et « فوائد ولطائف »
viennent du livre « أول مرة أتدبر القرآن » (عادل محمد خليل), pages 290-293, lus
sur les pages du PDF fourni : arabe à relire contre le livre. Traductions françaises :
brouillon à relire.
Usage : python3 -I scripts/build-sourate-guide-extra.py
"""
import json
import re
import urllib.request

BASE = "https://raw.githubusercontent.com/spa5k/tafsir_api/main/tafsir"
BOOK = "أول مرة أتدبر القرآن (عادل محمد خليل) ، ص. "
KATHIR = "Tafsir Ibn Kathīr (ar)"
SAADI = "Tafsir As-Saʿdī (ar)"

DIAC = re.compile("[ـً-ٰٟ]")


def loose(text):
    out, pos = [], []
    for i, ch in enumerate(text):
        if DIAC.match(ch):
            continue
        out.append(ch)
        pos.append(i)
    return "".join(out), pos


def extract(text, start, end):
    plain, pos = loose(text)
    a, b = loose(start)[0], loose(end)[0]
    i = plain.find(a)
    assert i >= 0, f"borne de début introuvable : {start[:40]}"
    j = plain.find(b, i + len(a))
    assert j >= 0, f"borne de fin introuvable : {end[:40]}"
    return text[pos[i] : pos[j + len(b) - 1] + 1]


def fetch(edition, surah):
    with urllib.request.urlopen(f"{BASE}/{edition}/{surah}.json", timeout=120) as r:
        return json.loads(r.read().decode("utf-8"))


def text_of(entries, ayah):
    for e in entries:
        if e["ayah"] == ayah:
            return e["text"]
    raise KeyError(ayah)


IK87 = text_of(fetch("ar-tafsir-ibn-kathir", 87), 1)
IK88 = text_of(fetch("ar-tafsir-ibn-kathir", 88), 1)
SA87_14 = text_of(fetch("ar-tafseer-al-saddi", 87), 14)

g87 = {
    "surah": 87,
    "name": "Al-Aʿlā",
    "meaning": "Le Très-Haut",
    "theme": "تذكير المؤمنين بالدار الآخرة",
    "themeFr": "Le thème central : rappeler aux croyants la vie future.",
    "nuzul": [
        {
            "title": "Sourate mecquoise",
            "ayat": "1",
            "ar": extract(IK87, "وَهِيَ مَكِّيَّةٌ", "فِي سُوَرٍ مِثْلِهَا"),
            "fr": "Ibn Kathīr établit que la sourate est mecquoise par le hadith d'al-Barāʾ (Bukhārī) : Muṣʿab ibn ʿUmayr et Ibn Umm Maktūm, arrivés à Médine avant le Prophète ﷺ, enseignaient le Coran aux habitants en récitant « Sabbiḥ ism rabbika al-aʿlā ». La sourate était donc déjà connue avant l'arrivée du Prophète ﷺ à Médine.",
            "source": KATHIR + " — hadith rapporté par Al-Bukhārī",
        },
    ],
    "bookAxes": [
        {"ar": "الخلق والتسوية", "fr": "La création et son harmonie.", "ayat": "2", "source": BOOK + "290"},
        {"ar": "التقدير والهداية", "fr": "L'ordonnancement de toute chose et la guidance.", "ayat": "3", "source": BOOK + "290"},
        {"ar": "البداية والنهاية (نموذج)", "fr": "Le commencement et la fin, illustrés par l'exemple du pâturage qui verdit puis se dessèche.", "ayat": "4, 5", "source": BOOK + "290"},
        {"ar": "بشرى حفظ القرآن للنبي ﷺ", "fr": "La bonne nouvelle : le Prophète ﷺ ne l'oubliera pas, la mémorisation du Coran lui est garantie.", "ayat": "6", "source": BOOK + "290"},
        {"ar": "الأمر بتذكير الناس", "fr": "L'ordre de rappeler, lorsque le rappel est utile.", "ayat": "9", "source": BOOK + "290"},
        {"ar": "طريق الفلاح", "fr": "Le chemin de la réussite : se purifier et invoquer le nom de son Seigneur en priant.", "ayat": "14, 15", "source": BOOK + "290"},
    ],
    "axes": [
        {
            "title": "La purification, chemin de la réussite",
            "ayat": "14",
            "ar": extract(SA87_14, "أي: قد فاز وربح", "ومساوئ الأخلاق."),
            "fr": "Saʿdī : celui qui se purifie a réussi et gagné ; il s'est purifié de l'associationnisme, de l'injustice et des mauvais caractères.",
            "source": SAADI,
        },
    ],
    "lessons": [
        {"ar": "لا ينبغي للعبد أن يغتر بعمله، ويعجب بنفسه؛ لأن الله تعالى هو الذي ييسّر له هذا العمل بفضله ورحمته.", "fr": "Le serviteur ne doit pas se laisser tromper par ses œuvres ni s'en enorgueillir : c'est Allah qui les facilite, par Sa grâce et Sa miséricorde.", "ayat": "8", "source": BOOK + "291"},
        {"ar": "يجب على العبد أن يحسن اختيار أهدافه، (فقد ذكر الله أن الآخرة خير وأبقى) ولو كانت الدنيا فيها خير، فكيفك أنها زائلة غير باقية، فلا تتعلق بها.", "fr": "Bien choisir ses objectifs : Allah a dit que l'au-delà est meilleur et plus durable. Même si la vie d'ici-bas a du bien, elle passe ; on ne s'y attache pas.", "ayat": "17", "source": BOOK + "291"},
        {"ar": "قال تعالى: ﴿فَذَكِّرْ إِن نَّفَعَتِ الذِّكْرَىٰ﴾. دلت الآية على الالتزام بالأدب في نشر العلم، وألا يوضع عند غير أهله.", "fr": "Le verset « Rappelle, car le rappel profite » impose la bienséance dans la diffusion du savoir : on ne le confie pas à qui n'en est pas digne.", "ayat": "9", "source": BOOK + "291"},
        {"ar": "المقصود بالهداية هنا: هداية كل مخلوق، إلى ما يُصلحه في مَعاشه.", "fr": "La guidance visée ici est celle de chaque créature vers ce qui améliore sa vie.", "ayat": "3", "source": BOOK + "291"},
        {"ar": "﴿وَالَّذِي أَخْرَجَ الْمَرْعَىٰ فَجَعَلَهُ غُثَاءً أَحْوَىٰ﴾ تشير الآية الكريمة، إلى قضية البعث والنشور، حيث أن المَرعى يصبح هشيماً ياباساً، ثم يخرجه الله مرة أخرى، ويعود مرعى (أخضر).", "fr": "Le verset du pâturage devenu sec puis reverdi évoque la résurrection : l'herbe se dessèche, puis Allah la fait sortir à nouveau, verte.", "ayat": "5", "source": BOOK + "291"},
        {"ar": "﴿سَنُقْرِئُكَ فَلَا تَنسَىٰ * إِلَّا مَا شَاءَ اللَّهُ﴾: إشارة إلى النَّسْخ، والنَّسْخ على نوعين: نَسخ تلاوة: أي تُحذَف الآيات من المصحف وقد يبقى العمل بالحكم وقد ينسخ أيضاً. ونَسخ حكم: أي تبقى الآيات كما هي في المصحف، لكن لا يُعمَل بمقتضاها.", "fr": "Le verset « Tu ne l'oublieras pas, sauf ce qu'Allah voudra » évoque l'abrogation, qui est de deux sortes : l'abrogation de la récitation, où le verset est retiré du Mushaf (le jugement pouvant rester en vigueur ou être abrogé aussi) ; et l'abrogation du jugement, où le verset reste dans le Mushaf mais n'est plus appliqué.", "ayat": "6-7", "source": BOOK + "291"},
    ],
}

g88 = {
    "surah": 88,
    "name": "Al-Ghāshiya",
    "meaning": "L'Enveloppante",
    "theme": "التذكير بجزاء الأبرار وجزاء الكفار",
    "themeFr": "Le thème central : rappeler la rétribution des justes et celle des mécréants.",
    "nuzul": [
        {
            "title": "Sourate mecquoise et récitation du Prophète ﷺ",
            "ayat": "1",
            "ar": extract(IK88, "وَهِيَ مَكِّيَّةٌ", "وَيَوْمِ الْجُمُعَةِ"),
            "fr": "Ibn Kathīr indique que la sourate est mecquoise. Il rapporte que le Prophète ﷺ récitait « Sabbiḥ » et « Al-Ghāshiya » à la prière de l'Aïd et à celle du vendredi, d'après le hadith de Nuʿmān ibn Bashīr.",
            "source": KATHIR + " — hadith de Nuʿmān ibn Bashīr",
        },
    ],
    "bookAxes": [
        {"ar": "بيان جزاء الكافرين", "fr": "La rétribution des mécréants.", "ayat": "2-7", "source": BOOK + "292"},
        {"ar": "بيان جزاء المؤمنين", "fr": "La rétribution des croyants.", "ayat": "8-16", "source": BOOK + "292"},
        {"ar": "لفت النظر للأدلة الكونية", "fr": "Attirer l'attention vers les signes de la création.", "ayat": "17-20", "source": BOOK + "292"},
        {"ar": "التذكير بيوم الحساب العظيم", "fr": "Le rappel du grand jour du compte.", "ayat": "21-26", "source": BOOK + "292"},
    ],
    "axes": [
        {
            "title": "Le nom « Al-Ghāshiya »",
            "ayat": "1",
            "ar": extract(IK88, "الْغَاشِيَةُ: مِنْ أَسْمَاءِ يَوْمِ الْقِيَامَةِ", "تَغْشَى النَّاسَ وتَعُمّهم"),
            "fr": "Ibn Kathīr : « Al-Ghāshiya » est un des noms du Jour de la résurrection, rapporté d'Ibn ʿAbbās, Qatāda et Ibn Zayd, parce qu'elle couvre les gens et les englobe tous.",
            "source": KATHIR,
        },
    ],
    "lessons": [
        {"ar": "لا يستطيع أحد مهما كان أن يتحكم في قلوب ومشاعر واعتقادات الآخرين.", "fr": "Personne, quel qu'il soit, ne peut contrôler les cœurs, les sentiments et les convictions d'autrui.", "ayat": "22", "source": BOOK + "293"},
        {"ar": "قال تعالى في سورة الأعلى: ﴿فَذَكِّرْ إِن نَّفَعَتِ الذِّكْرَىٰ﴾، وقال تعالى في سورة الغاشية ﴿فَذَكِّرْ إِنَّمَا أَنتَ مُذَكِّرٌ﴾، ولذلك فإن النبي ﷺ كان يقرأهما (الأعلى – الغاشية) كل جمعة. (رواه مسلم).", "fr": "Les deux sourates se complètent : « Rappelle, car le rappel profite » (87) et « Rappelle : tu n'es qu'un rappeleur » (88). Le Prophète ﷺ les récitait chaque vendredi, selon ʿĀdil Muḥammad Khalīl, qui cite Muslim.", "ayat": "", "source": BOOK + "293"},
        {"ar": "نقاء الجو من العبارات الخادشة، والمهاترات الفارغة، من أنواع النعيم.", "fr": "Un environnement pur, sans propos grossiers ni disputes vaines, fait partie des plaisirs du Paradis.", "ayat": "11", "source": BOOK + "293"},
        {"ar": "الفرق بين (أتى) و(جاء) في القرآن الكريم: (أتى) تستخدم في الشيء الذي فيه يُسر وسهولة، (جاء) تستخدم في الشيء الذي فيه مشقّة وصعوبة. ﴿فَإِذَا جَاءَتِ الطَّامَّةُ الْكُبْرَىٰ﴾ (النازعات 34)، ﴿فَإِذَا جَاءَتِ الصَّاخَّةُ﴾ (عبس 33)؛ عبرت الآيات السابقة عن يوم القيامة بـ(جاءت)، وحضوره. ﴿هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ﴾: عبَّرت الآية عن الكلام حول يوم القيامة، والكلام يسير، ولم تُعبَّر عن الحضور أو الوقوع، ولذلك عبَّرت بـ(أتاك).", "fr": "ʿĀdil Muḥammad Khalīl distingue « atā » et « jāʾa » : « atā » pour ce qui est aisé, « jāʾa » pour ce qui est pénible. Les versets sur le Jour dernier emploient « jāʾat » parce que l'événement est présent et survient ; « hal atāka ḥadīthu al-ghāshiya » emploie « atāka » parce que c'est un récit facile.", "ayat": "1", "source": BOOK + "293"},
    ],
}


def ts_entry(g):
    body = json.dumps(g, ensure_ascii=False, indent=2)
    return f"  {g['surah']}: {body},\n"


out = (
    "/**\n"
    " * Guide des sourates 87 et 88 : contexte, thème, axes et leçons.\n"
    " * Thème, axes et « فوائد ولطائف » : livre « أول مرة أتدبر القرآن » (عادل محمد خليل).\n"
    " * Extraits des tafsīrs : Ibn Kathīr, Saʿdī (spa5k/tafsir_api), repris mot pour mot.\n"
    " * Traductions françaises : brouillon à relire.\n"
    " * Généré par scripts/build-sourate-guide-extra.py.\n"
    " */\n"
    "import type { SourateGuide } from \"@/data/sourate-guide\";\n\n"
    "export const SOURATE_GUIDES_EXTRA: Record<number, SourateGuide> = {\n"
    + ts_entry(g87)
    + ts_entry(g88)
    + "};\n"
)
open("src/data/sourate-guide-extra.ts", "w", encoding="utf-8").write(out)
print("ok: 87 nuzul", len(g87["nuzul"]), "bookAxes", len(g87["bookAxes"]), "lessons", len(g87["lessons"]),
      "| 88 nuzul", len(g88["nuzul"]), "bookAxes", len(g88["bookAxes"]), "lessons", len(g88["lessons"]))
