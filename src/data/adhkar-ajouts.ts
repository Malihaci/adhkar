/**
 * Adhkār ajoutés pour compléter la liste « Tous les adhkār » (19/12/2026).
 *
 * Règle : aucun texte de mémoire. Le texte arabe de chaque entrée a été relu
 * mot pour mot sur la base de hadiths en ligne (fawazahmed0/hadith-api :
 * Sunan Abī Dāwūd, Jāmiʿ at-Tirmidhī, Sunan Ibn Mājah, Ṣaḥīḥ al-Bukhārī,
 * Ṣaḥīḥ Muslim) et le degré vient de cette même base (al-Albānī, at-Tirmidhī…).
 * Seuls des hadiths ṣaḥīḥ ou ḥasan sont retenus.
 * Traductions françaises et phonétiques : rédigées pour l'app, marquées
 * « brouillon » (`translationStatus: "draft"`) — à relire par l'utilisateur.
 */
import type { Dhikr } from "@/data/adhkar";

interface Ajout {
  slug: string;
  /** Titre de la tuile (fr / ar) — partagé par les textes de la même tuile. */
  title: string;
  ar: string;
  arabic: string;
  phonetic: string;
  fr: string;
  expl: string;
  collection: string;
  hadithNumber: string;
  narrator: string;
  grade: string;
  grader: string;
  /** A : le Prophète ﷺ le disait/faisait ; B : enseigné par lui ; C : pratique des Compagnons. */
  type: "A" | "B" | "C";
  context: string;
  verified: string;
}

const mk = (a: Ajout): Dhikr => ({
  id: `ajout-${a.slug}`,
  category: "livre",
  theme: "ajouts",
  title: a.title,
  titleAr: a.ar,
  arabic: a.arabic,
  phonetic: a.phonetic,
  translation: a.fr,
  repetitions: 1,
  explanation: a.expl,
  merits: "",
  reference: `Source : ${a.collection} ${a.hadithNumber} — ${a.grade} (${a.grader})`,
  context: a.context,
  propheticEvidenceType: a.type,
  primarySource: a.collection,
  collection: a.collection,
  hadithNumber: a.hadithNumber,
  narrator: a.narrator,
  authenticityGrade: a.grade,
  authenticityGrader: a.grader,
  evidenceSummaryFr: a.verified,
  validationStatus: "needs_review",
  translationStatus: "draft",
});

export const ajoutsAdhkar: Dhikr[] = [
  mk({
    slug: "habiller",
    title: "En s'habillant",
    ar: "عِنْدَ لُبْسِ الثَّوْبِ",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا الثَّوْبَ وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
    phonetic: "Al-hamdu li-llâhi-lladhî kasânî hâdha-th-thawba wa razaqanîhi min ghayri hawlin minnî wa lâ quwwah",
    fr: "Louange à Allah qui m'a vêtu de ce vêtement et me l'a procuré sans force ni puissance de ma part.",
    expl:
      "Le Prophète ﷺ a dit : « Celui qui met un vêtement et dit cela, ses péchés passés et futurs lui seront pardonnés. » (Mention d'Abū Dāwūd : même promesse pour le repas.)",
    collection: "Sunan Abī Dāwūd",
    hadithNumber: "4023",
    narrator: "Muʿādh ibn Anas",
    grade: "Ḥasan",
    grader: "al-Albānī",
    type: "B",
    context: "En mettant un vêtement",
    verified: "Texte arabe relu sur Abū Dāwūd 4023 ; degré ḥasan selon al-Albānī.",
  }),
  mk({
    slug: "habits-neufs-voeu",
    title: "À celui qui porte un habit neuf",
    ar: "لِمَنْ لَبِسَ ثَوْباً جَدِيداً",
    arabic: "تُبْلِي وَيُخْلِفُ اللَّهُ تَعَالَى",
    phonetic: "Tublî wa yukhlifu-llâhu ta'âlâ",
    fr: "Que tu l'uses, et qu'Allah t'en donne un autre en remplacement.",
    expl:
      "Abū Naḍra rapporte : quand l'un des Compagnons du Prophète ﷺ mettait un vêtement neuf, on lui disait cela. C'est une parole des Compagnons, rapportée dans le hadith d'Abū Saʿīd al-Khudrī sur le vêtement neuf — pas une parole du Prophète ﷺ.",
    collection: "Sunan Abī Dāwūd",
    hadithNumber: "4020",
    narrator: "Abū Naḍra, d'après Abū Saʿīd al-Khudrī",
    grade: "Ṣaḥīḥ",
    grader: "al-Albānī",
    type: "C",
    context: "On le dit à quelqu'un qui étrenne un vêtement",
    verified: "Texte arabe relu sur Abū Dāwūd 4020 (parole d'Abū Naḍra sur les Compagnons) ; ṣaḥīḥ selon al-Albānī.",
  }),
  mk({
    slug: "ablution-debut",
    title: "Au début de l'ablution",
    ar: "عِنْدَ بَدْءِ الْوُضُوءِ",
    arabic: "بِسْمِ اللَّهِ",
    phonetic: "Bismi-llâh",
    fr: "Au nom d'Allah.",
    expl:
      "Le Prophète ﷺ a dit : « Pas de prière pour qui n'a pas d'ablution, et pas d'ablution pour qui n'a pas mentionné le nom d'Allah dessus. » Mentionner le nom d'Allah se fait en disant « Bismi-llâh » (explication courante, à relire).",
    collection: "Sunan Abī Dāwūd",
    hadithNumber: "101",
    narrator: "Abū Hurayra",
    grade: "Ṣaḥīḥ",
    grader: "al-Albānī",
    type: "A",
    context: "Avant de commencer l'ablution",
    verified: "Texte arabe relu sur Abū Dāwūd 101 (« wa lâ wuḍūʾa li-man lam yadhkuri smi-llâhi ʿalayh »).",
  }),
  mk({
    slug: "aller-mosquee",
    title: "En allant à la prière : demander la lumière",
    ar: "عِنْدَ الْخُرُوجِ إِلَى الصَّلَاةِ",
    arabic:
      "اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا وَفِي لِسَانِي نُورًا وَاجْعَلْ فِي سَمْعِي نُورًا وَاجْعَلْ فِي بَصَرِي نُورًا وَاجْعَلْ مِنْ خَلْفِي نُورًا وَمِنْ أَمَامِي نُورًا وَاجْعَلْ مِنْ فَوْقِي نُورًا وَمِنْ تَحْتِي نُورًا اللَّهُمَّ أَعْطِنِي نُورًا",
    phonetic:
      "Allâhumma-j'al fî qalbî nûrâ, wa fî lisânî nûrâ, waj'al fî sam'î nûrâ, waj'al fî basarî nûrâ, waj'al min khalfî nûrâ, wa min amâmî nûrâ, waj'al min fawqî nûrâ, wa min tahtî nûrâ. Allâhumma a'tinî nûrâ",
    fr: "Ô Allah, mets de la lumière dans mon cœur, sur ma langue, dans mon ouïe et dans ma vue ; derrière moi et devant moi ; au-dessus de moi et au-dessous de moi. Ô Allah, accorde-moi une lumière.",
    expl:
      "Rapport d'Ibn ʿAbbās : le muezzin appela, et le Prophète ﷺ sortit pour la prière en disant cela. D'autres versions rapportent la même demande de lumière dans sa prière de nuit.",
    collection: "Ṣaḥīḥ Muslim",
    hadithNumber: "763",
    narrator: "Ibn ʿAbbās",
    grade: "Ṣaḥīḥ",
    grader: "Muslim",
    type: "A",
    context: "En sortant pour la prière (texte du rapport « il sortit pour la prière en disant »)",
    verified:
      "Texte arabe relu sur Muslim (rapport d'Ibn ʿAbbās, « fa-kharaja ilâ ṣ-ṣalâ wa huwa yaqûl »). Numéro 763 = numérotation courante du recueil, à confirmer sur sunnah.com (non accessible depuis le conteneur).",
  }),
  mk({
    slug: "entre-sujud",
    title: "Entre les deux prosternations : Rabbi-ghfir lî",
    ar: "بَيْنَ السَّجْدَتَيْنِ",
    arabic: "رَبِّ اغْفِرْ لِي رَبِّ اغْفِرْ لِي",
    phonetic: "Rabbi-ghfir lî, Rabbi-ghfir lî",
    fr: "Seigneur, pardonne-moi. Seigneur, pardonne-moi.",
    expl: "Hudhayfa a vu le Prophète ﷺ prier la nuit : assis entre les deux prosternations, il disait cela.",
    collection: "Sunan Abī Dāwūd",
    hadithNumber: "874",
    narrator: "Ḥudhayfa",
    grade: "Ṣaḥīḥ",
    grader: "al-Albānī",
    type: "A",
    context: "Assis entre les deux sujūd",
    verified: "Texte arabe relu sur Abū Dāwūd 874 ; ṣaḥīḥ selon al-Albānī.",
  }),
  mk({
    slug: "entre-sujud-long",
    title: "Entre les deux prosternations : version complète",
    ar: "بَيْنَ السَّجْدَتَيْنِ",
    arabic: "رَبِّ اغْفِرْ لِي وَارْحَمْنِي وَاجْبُرْنِي وَارْزُقْنِي وَارْفَعْنِي",
    phonetic: "Rabbi-ghfir lî warhamnî wajburnî warzuqnî warfa'nî",
    fr: "Seigneur, pardonne-moi, fais-moi miséricorde, répare ma situation, accorde-moi ma subsistance et élève-moi.",
    expl: "Ibn ʿAbbās : dans la prière de nuit, le Messager d'Allah ﷺ disait cela entre les deux prosternations.",
    collection: "Sunan Ibn Mājah",
    hadithNumber: "898",
    narrator: "Ibn ʿAbbās",
    grade: "Ṣaḥīḥ",
    grader: "al-Albānī",
    type: "A",
    context: "Assis entre les deux sujūd, dans la prière de nuit",
    verified: "Texte arabe relu sur Ibn Mājah 898 ; ṣaḥīḥ selon al-Albānī (Zubayr ʿAlī Zaʾī le juge ḍaʿīf).",
  }),
  mk({
    slug: "sujud-tilawa",
    title: "Prosternation de récitation (sujūd at-tilāwa)",
    ar: "سُجُودُ التِّلَاوَةِ",
    arabic: "سَجَدَ وَجْهِيَ لِلَّذِي خَلَقَهُ وَشَقَّ سَمْعَهُ وَبَصَرَهُ بِحَوْلِهِ وَقُوَّتِهِ",
    phonetic: "Sajada wajhiya li-lladhî khalaqahu wa shaqqa sam'ahu wa basarahu bi-hawlihi wa quwwatih",
    fr: "Mon visage s'est prosterné devant Celui qui l'a créé, qui en a ouvert l'ouïe et la vue par Sa force et Sa puissance.",
    expl: "ʿÂʾisha : dans la prosternation de récitation du Coran, la nuit, le Messager d'Allah ﷺ disait cela.",
    collection: "Jāmiʿ at-Tirmidhī",
    hadithNumber: "580",
    narrator: "ʿÂʾisha",
    grade: "Ḥasan ṣaḥīḥ (at-Tirmidhī) ; ṣaḥīḥ (al-Albānī)",
    grader: "at-Tirmidhī, al-Albānī",
    type: "A",
    context: "Pendant une prosternation de récitation du Coran",
    verified: "Texte arabe relu sur at-Tirmidhī 580 (aussi Abū Dāwūd 1414).",
  }),
  mk({
    slug: "frayeur-sommeil",
    title: "Angoisse et frayeur pendant le sommeil",
    ar: "إِذَا فَزِعَ فِي النَّوْمِ",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ غَضَبِهِ وَعِقَابِهِ وَشَرِّ عِبَادِهِ وَمِنْ هَمَزَاتِ الشَّيَاطِينِ وَأَنْ يَحْضُرُونِ",
    phonetic: "A'ûdhu bi-kalimâti-llâhi-t-tâmmati min ghadabihi wa 'iqâbihi wa sharri 'ibâdihi wa min hamazâti-sh-shayâtîni wa an yahdurûn",
    fr: "Je cherche refuge auprès des paroles parfaites d'Allah contre Sa colère, Son châtiment, le mal de Ses serviteurs, les incitations des diables et leur présence auprès de moi.",
    expl:
      "Le Prophète ﷺ a dit : « Si l'un de vous prend peur pendant son sommeil, qu'il dise cela : cela ne lui nuira pas. » ʿAbdullāh ibn ʿAmr l'enseignait à ses enfants en âge de comprendre.",
    collection: "Jāmiʿ at-Tirmidhī",
    hadithNumber: "3528",
    narrator: "ʿAmr ibn Shuʿayb, d'après son père, d'après son grand-père",
    grade: "Ḥasan (ġarīb)",
    grader: "at-Tirmidhī, al-Albānī",
    type: "B",
    context: "Quand on se réveille effrayé ou angoissé",
    verified: "Texte arabe relu sur at-Tirmidhī 3528 ; ḥasan selon at-Tirmidhī et al-Albānī (Zubayr ʿAlī Zaʾī le juge ḍaʿīf).",
  }),
  mk({
    slug: "dettes",
    title: "Pour s'acquitter d'une dette",
    ar: "لِقَضَاءِ الدَّيْنِ",
    arabic: "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",
    phonetic: "Allâhumma-kfinî bi-halâlika 'an harâmik, wa aghninî bi-fadlika 'amman siwâk",
    fr: "Ô Allah, suffis-moi de ce que Tu as rendu licite, afin que je m'abstienne de ce que Tu as interdit, et enrichis-moi par Ta grâce pour que je n'aie besoin de personne d'autre que Toi.",
    expl:
      "ʿAlī a dit à un esclave en cours d'affranchissement, incapable de payer : « Veux-tu que je t'apprenne des paroles que le Messager d'Allah ﷺ m'a apprises ? Même si tu avais une dette comme la montagne de Ṣīr, Allah l'acquitterait pour toi. »",
    collection: "Jāmiʿ at-Tirmidhī",
    hadithNumber: "3563",
    narrator: "ʿAlī ibn Abī Ṭālib",
    grade: "Ḥasan (ġarīb)",
    grader: "at-Tirmidhī, al-Albānī",
    type: "B",
    context: "Quand on est endetté ou dans le besoin",
    verified: "Texte arabe relu sur at-Tirmidhī 3563 ; ḥasan selon at-Tirmidhī et al-Albānī.",
  }),
  mk({
    slug: "angoisse-tristesse",
    title: "Angoisse et tristesse",
    ar: "الْهَمُّ وَالْحَزَنُ",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ",
    phonetic: "Allâhumma innî a'ûdhu bika mina-l-hammi wa-l-hazan, wa-l-'ajzi wa-l-kasal, wa-l-jubni wa-l-bukhl, wa dala'i-d-dayni wa ghalabati-r-rijâl",
    fr: "Ô Allah, je cherche refuge auprès de Toi contre le souci et la tristesse, l'impuissance et la paresse, la lâcheté et l'avarice, le poids de la dette et la domination des hommes.",
    expl: "Anas : le Prophète ﷺ disait cela.",
    collection: "Ṣaḥīḥ al-Bukhārī",
    hadithNumber: "6369",
    narrator: "Anas ibn Mālik",
    grade: "Ṣaḥīḥ",
    grader: "al-Bukhārī",
    type: "A",
    context: "Quand on est accablé de soucis ou de tristesse",
    verified: "Texte arabe relu sur al-Bukhārī 6369.",
  }),
  mk({
    slug: "doutes-foi",
    title: "Quand Satan insinue des doutes sur la foi",
    ar: "عِنْدَ وَسْوَسَةِ الشَّيْطَانِ فِي الْإِيمَانِ",
    arabic: "فَلْيَسْتَعِذْ بِاللَّهِ، وَلْيَنْتَهِ",
    phonetic: "Fal-yasta'idh bi-llâh, wa-l-yantahi",
    fr: "Qu'il cherche refuge auprès d'Allah (« A'ûdhu bi-llâh ») et qu'il cesse (de penser à cela).",
    expl:
      "Le Prophète ﷺ a dit : « Le diable vient à l'un de vous et dit : « Qui a créé ceci ? Qui a créé cela ? » jusqu'à dire : « Qui a créé ton Seigneur ? » Quand il en arrive là, qu'il cherche refuge auprès d'Allah et qu'il cesse. »",
    collection: "Ṣaḥīḥ al-Bukhārī et Ṣaḥīḥ Muslim",
    hadithNumber: "al-Bukhārī 3276 · Muslim 134",
    narrator: "Abū Hurayra",
    grade: "Ṣaḥīḥ (muttafaq ʿalayh)",
    grader: "al-Bukhārī, Muslim",
    type: "B",
    context: "Quand une pensée troublante sur Allah ou la foi vient à l'esprit",
    verified:
      "Texte arabe relu sur al-Bukhārī 3276 et le rapport de Muslim (Abū Hurayra). Le numéro 134 de Muslim est la numérotation courante, à confirmer sur sunnah.com.",
  }),
];
