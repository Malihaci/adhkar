/**
 * « Al-Adhkâr wa-l-Âdâb » (الأذكار والآداب), Dr ʿAbd al-Muḥsin al-Qāsim —
 * série Mutūn Ṭālib al-ʿIlm. Les hadiths sont repris avec la référence
 * donnée par le livre (aucun numéro ajouté de mémoire). Les traductions
 * françaises et les phonétiques sont rédigées pour l'app : elles restent
 * « à relire » tant qu'elles n'ont pas été validées. Numérotation = celle
 * du livre.
 */
import type { Dhikr } from "@/data/adhkar";

export const LIVRE_TITLE = "Adhkār et ādāb";
export const LIVRE_SOURCE_NOTE =
  "D'après « Al-Adhkâr wa-l-Âdâb » du Dr ʿAbd al-Muḥsin al-Qāsim. Traductions et phonétiques à relire.";

export const LIVRE_SECTIONS: { theme: string; label: string }[] = [
  { theme: "merites", label: "Les mérites" },
  { theme: "purification", label: "La purification" },
];

export const livreAdhkar: Dhikr[] = [
  {
    id: "livre-01a",
    category: "livre",
    theme: "merites",
    title: "Mérite de la quête du savoir (1/3)",
    titleAr: "فَضْلُ طَلَبِ الْعِلْمِ",
    arabic:
      "مَنْ سَلَكَ طَرِيقاً يَلْتَمِسُ فِيهِ عِلْماً؛ سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقاً إِلَى الْجَنَّةِ",
    phonetic:
      "Man salaka tarîqan yaltamisu fîhi 'ilman, sahhala-llâhu lahu bihi tarîqan ilâ-l-jannah",
    translation:
      "Quiconque emprunte un chemin en y cherchant un savoir, Allah lui facilite par là un chemin vers le Paradis.",
    repetitions: 1,
    explanation: "Hadith du chapitre 1 du livre : le Prophète ﷺ a dit.",
    merits: "",
    reference: "Source : Rapporté par Muslim",
    context: "Rappel à lire et à méditer",
    propheticEvidenceType: "A",
    validationStatus: "needs_review",
  },
  {
    id: "livre-01b",
    category: "livre",
    theme: "merites",
    title: "Mérite de la quête du savoir (2/3)",
    titleAr: "فَضْلُ طَلَبِ الْعِلْمِ",
    arabic: "مَنْ يُرِدِ اللَّهُ بِهِ خَيْراً؛ يُفَقِّهْهُ فِي الدِّينِ",
    phonetic: "Man yuridi-llâhu bihi khayran yufaqqihhu fi-d-dîn",
    translation: "Celui pour qui Allah veut le bien, Il lui donne la compréhension de la religion.",
    repetitions: 1,
    explanation: "Hadith du chapitre 1 du livre : le Prophète ﷺ a dit.",
    merits: "",
    reference: "Source : Muttafaq ʿalayh (al-Bukhari et Muslim)",
    context: "Rappel à lire et à méditer",
    propheticEvidenceType: "A",
    validationStatus: "needs_review",
  },
  {
    id: "livre-01c",
    category: "livre",
    theme: "merites",
    title: "Mérite de la quête du savoir (3/3)",
    titleAr: "فَضْلُ طَلَبِ الْعِلْمِ",
    arabic:
      "إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: إِلَّا مِنْ صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ",
    phonetic:
      "Idhâ mâta-l-insânu inqata'a 'anhu 'amaluhu illâ min thalâthah : illâ min sadaqatin jâriyah, aw 'ilmin yuntafa'u bih, aw waladin sâlihin yad'û lah",
    translation:
      "Quand l'homme meurt, ses œuvres s'interrompent, sauf trois : une aumône continue, un savoir dont on tire profit, ou un enfant pieux qui invoque pour lui.",
    repetitions: 1,
    explanation: "Hadith du chapitre 1 du livre : le Prophète ﷺ a dit.",
    merits: "",
    reference: "Source : Rapporté par Muslim",
    context: "Rappel à lire et à méditer",
    propheticEvidenceType: "A",
    validationStatus: "needs_review",
  },
  {
    id: "livre-02a",
    category: "livre",
    theme: "merites",
    title: "Mérite d'apprendre le Coran (1/3)",
    titleAr: "فَضْلُ تَعَلُّمِ الْقُرْآنِ",
    arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
    phonetic: "Khayrukum man ta'allama-l-qur'âna wa 'allamah",
    translation: "Le meilleur d'entre vous est celui qui apprend le Coran et l'enseigne.",
    repetitions: 1,
    explanation: "Hadith du chapitre 2 du livre : le Prophète ﷺ a dit.",
    merits: "",
    reference: "Source : Rapporté par al-Bukhari",
    context: "Rappel à lire et à méditer",
    propheticEvidenceType: "A",
    validationStatus: "needs_review",
  },
  {
    id: "livre-02b",
    category: "livre",
    theme: "merites",
    title: "Mérite d'apprendre le Coran (2/3)",
    titleAr: "فَضْلُ تَعَلُّمِ الْقُرْآنِ",
    arabic:
      "مَثَلُ الَّذِي يَقْرَأُ الْقُرْآنَ وَهُوَ حَافِظٌ لَهُ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ، وَمَثَلُ الَّذِي يَقْرَأُ وَهُوَ يَتَعَاهَدُهُ وَهُوَ عَلَيْهِ شَدِيدٌ؛ فَلَهُ أَجْرَانِ",
    phonetic:
      "Mathalu-lladhî yaqra'u-l-qur'âna wa huwa hâfizun lahu ma'a-s-safarati-l-kirâmi-l-bararah, wa mathalu-lladhî yaqra'u wa huwa yata'âhaduhu wa huwa 'alayhi shadîdun falahu ajrân",
    translation:
      "Celui qui récite le Coran en le sachant par cœur sera avec les nobles et vertueux scribes (les anges). Et celui qui le récite en le répétant régulièrement, alors que cela lui est difficile, aura deux récompenses. (Dans le livre : as-safara = les anges ; al-kirâm = les honorés auprès d'Allah ; al-barara = les obéissants.)",
    repetitions: 1,
    explanation: "Hadith du chapitre 2 du livre : le Prophète ﷺ a dit.",
    merits: "",
    reference: "Source : Rapporté par al-Bukhari",
    context: "Rappel à lire et à méditer",
    propheticEvidenceType: "A",
    validationStatus: "needs_review",
  },
  {
    id: "livre-02c",
    category: "livre",
    theme: "merites",
    title: "Mérite d'apprendre le Coran (3/3)",
    titleAr: "فَضْلُ تَعَلُّمِ الْقُرْآنِ",
    arabic: "اقْرَؤُوا الْقُرْآنَ؛ فَإِنَّهُ يَأْتِي يَوْمَ الْقِيَامَةِ شَفِيعاً لِأَصْحَابِهِ",
    phonetic: "Iqra'û-l-qur'âna fa-innahu ya'tî yawma-l-qiyâmati shafî'an li-ashâbih",
    translation:
      "Récitez le Coran, car il viendra au Jour de la Résurrection intercéder en faveur de ses compagnons.",
    repetitions: 1,
    explanation: "Hadith du chapitre 2 du livre : le Prophète ﷺ a dit.",
    merits: "",
    reference: "Source : Rapporté par Muslim",
    context: "Rappel à lire et à méditer",
    propheticEvidenceType: "A",
    validationStatus: "needs_review",
  },
  {
    id: "livre-03",
    category: "livre",
    theme: "merites",
    title: "Mérite des assemblées de rappel",
    titleAr: "فَضْلُ مَجَالِسِ الذِّكْرِ",
    arabic:
      "وَمَا اجْتَمَعَ قَوْمٌ فِي بَيْتٍ مِنْ بُيُوتِ اللَّهِ، يَتْلُونَ كِتَابَ اللَّهِ، وَيَتَدَارَسُونَهُ بَيْنَهُمْ؛ إِلَّا نَزَلَتْ عَلَيْهِمُ السَّكِينَةُ، وَغَشِيَتْهُمُ الرَّحْمَةُ، وَحَفَّتْهُمُ الْمَلَائِكَةُ، وَذَكَرَهُمُ اللَّهُ فِيمَنْ عِنْدَهُ",
    phonetic:
      "Wa mâ ajtama'a qawmun fî baytin min buyûti-llâh, yatlûna kitâba-llâh wa yatadârasûnahu baynahum, illâ nazalat 'alayhimu-s-sakînah, wa ghashiyat-humu-r-rahmah, wa haffat-humu-l-malâ'ikah, wa dhakarahumu-llâhu fîman 'indah",
    translation:
      "Jamais des gens ne se réunissent dans une maison d'Allah pour réciter le Livre d'Allah et l'étudier entre eux, sans que la sérénité (as-sakîna : le calme et la quiétude) descende sur eux, que la miséricorde les couvre, que les anges les entourent et qu'Allah les mentionne auprès de ceux qui sont auprès de Lui.",
    repetitions: 1,
    explanation: "Hadith du chapitre 3 du livre : le Prophète ﷺ a dit.",
    merits: "",
    reference: "Source : Rapporté par Muslim",
    context: "Rappel à lire et à méditer",
    propheticEvidenceType: "A",
    validationStatus: "needs_review",
  },
  {
    id: "livre-04",
    category: "livre",
    theme: "purification",
    title: "En entrant aux toilettes",
    titleAr: "دُخُولُ الْخَلَاءِ",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
    phonetic: "Allâhumma innî a'ûdhu bika mina-l-khubuthi wa-l-khabâ'ith",
    translation: "Ô Allah, je cherche refuge auprès de Toi contre les démons mâles et femelles.",
    repetitions: 1,
    explanation:
      "Le Prophète ﷺ disait cette invocation lorsqu'il entrait aux toilettes. Dans le livre : al-khubuth = les démons mâles ; al-khabâ'ith = les démons femelles.",
    merits: "",
    reference:
      "Source : Muttafaq ʿalayh (al-Bukhari et Muslim) — Al-Adhkâr wa-l-Âdâb (ʿAbd al-Muḥsin al-Qāsim), chapitre 4",
    context: "Avant d'entrer aux toilettes",
    propheticEvidenceType: "A",
    collection: "Al-Bukhari et Muslim",
    validationStatus: "needs_review",
  },
  {
    id: "livre-05",
    category: "livre",
    theme: "purification",
    title: "En sortant des toilettes",
    titleAr: "الْخُرُوجُ مِنَ الْخَلَاءِ",
    arabic: "غُفْرَانَكَ",
    phonetic: "Ghufrânaka",
    translation: "(Ô Allah,) je te demande Ton pardon.",
    repetitions: 1,
    explanation:
      "Le Prophète ﷺ disait « Ghufrânaka » en sortant des toilettes. Dans le livre : c'est-à-dire « Allâhumma ighfir lî » (Ô Allah, pardonne-moi).",
    merits: "",
    reference:
      "Source : rapporté par Ahmad — Al-Adhkâr wa-l-Âdâb (ʿAbd al-Muḥsin al-Qāsim), chapitre 5",
    context: "En sortant des toilettes",
    propheticEvidenceType: "A",
    collection: "Ahmad",
    validationStatus: "needs_review",
  },
  {
    id: "livre-06",
    category: "livre",
    theme: "purification",
    title: "Après les ablutions",
    titleAr: "إِذَا فَرَغَ مِنَ الْوُضُوءِ",
    arabic:
      "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَنَّ مُحَمَّداً عَبْدُ اللَّهِ وَرَسُولُهُ",
    phonetic: "Ash-hadu an lâ ilâha illa-llâh, wa anna Muhammadan 'abdu-llâhi wa rasûluh",
    translation:
      "Je témoigne qu'il n'y a de divinité digne d'adoration qu'Allah, et que Muhammad est Son serviteur et Son messager.",
    repetitions: 1,
    explanation:
      "Le Prophète ﷺ a dit : « Il n'est personne parmi vous qui fasse ses ablutions, en les parachevant, puis dise : ‹ Je témoigne… ›, sans que lui soient ouvertes les huit portes du Paradis : il entrera par celle qu'il veut. »",
    merits: "",
    reference:
      "Source : rapporté par Muslim — Al-Adhkâr wa-l-Âdâb (ʿAbd al-Muḥsin al-Qāsim), chapitre 6",
    context: "Une fois les ablutions terminées",
    propheticEvidenceType: "B",
    collection: "Muslim",
    validationStatus: "needs_review",
  },
  {
    id: "livre-06b",
    category: "livre",
    theme: "purification",
    title: "Après les ablutions : devenir des repentants",
    titleAr: "بَعْدَ الْوُضُوءِ",
    arabic: "اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ",
    phonetic: "Allâhumma-j'alnî mina-t-tawwâbîn, wa-j'alnî mina-l-mutatahhirîn",
    translation:
      "Ô Allah, fais de moi l'un de ceux qui se repentent et l'un de ceux qui se purifient.",
    repetitions: 1,
    explanation: "Invocation rapportée après les ablutions, à la suite de la chahāda.",
    merits: "",
    reference: "Source : at-Tirmidhi (à vérifier : numéro et degré)",
    context: "Une fois les ablutions terminées",
    propheticEvidenceType: "B",
    collection: "At-Tirmidhi",
    validationStatus: "needs_review",
  },
  {
    id: "livre-06c",
    category: "livre",
    theme: "purification",
    title: "Après les ablutions : Subhānaka Allāhumma",
    titleAr: "بَعْدَ الْوُضُوءِ",
    arabic:
      "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ",
    phonetic:
      "Subhânaka-llâhumma wa bihamdik, ash-hadu an lâ ilâha illâ anta, astaghfiruka wa atûbu ilayk",
    translation:
      "Gloire et louange à Toi, ô Allah. Je témoigne qu'il n'y a de divinité digne d'adoration que Toi ; je Te demande pardon et je me repens à Toi.",
    repetitions: 1,
    explanation: "Invocation rapportée après les ablutions.",
    merits: "",
    reference: "Source : an-Nasâ'î, ʿAmal al-yawm wa-l-layla (à vérifier : degré)",
    context: "Une fois les ablutions terminées",
    propheticEvidenceType: "B",
    collection: "An-Nasa'i",
    validationStatus: "needs_review",
  },
];
