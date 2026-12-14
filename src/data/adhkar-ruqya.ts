/**
 * Ruqya šarʿiyya, en 3 types (fusion avec la ruqya fournie par l'utilisatrice,
 * décembre 2026) :
 *  1. « الرقية الشرعية من كتاب الله والأدعية النبوية » : parcours complet
 *     (ouverture + Coran + duʿāʾ) ;
 *  2. « الرقية بآيات القرآن الكريم » : les versets seuls ;
 *  3. « الرقية بالأدعية النبوية » : les duʿāʾ seules.
 *
 * `base` (ruqya-1 à 13) : textes vérifiés dans les recueils (inchangés).
 * Ajouts (ruqya-14 et +) : `validationStatus: "needs_review"` — à relire.
 * Formules tirées d'un hadith : texte du hadith. Versets hors juz 1 : texte
 * arabe de la ruqya fournie (pas encore comparé au Mushaf) ; traduction
 * brouillon (`translationStatus: "draft"`). Les formules sans hadith trouvé
 * sont marquées type E et le disent. Hadiths faibles écartés.
 */
import type { Dhikr } from "@/data/adhkar";

const base: Dhikr[] = [
  {
    id: "ruqya-1",
    category: "ruqya",
    title: "Al-Fâtiha, récitée comme ruqya",
    titleAr: "الْفَاتِحَةُ رُقْيَةً",
    arabic:
      "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ•ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَـٰلَمِينَ•ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ•مَـٰلِكِ يَوْمِ ٱلدِّينِ•إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ•ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ•صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ",
    phonetic:
      "Bismi-llâhi r-rahmâni r-rahîm • Al-hamdu li-llâhi rabbi l-'âlamîn • Ar-rahmâni r-rahîm • Mâliki yawmi d-dîn • Iyyâka na'budu wa iyyâka nasta'în • Ihdinâ s-sirâta l-mustaqîm • Sirâta lladhîna an'amta 'alayhim ghayri l-maghdûbi 'alayhim wa lâ d-dâllîn",
    translation:
      "Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux. Louange à Allah, Seigneur de l’Univers. Le Tout Miséricordieux, le Très Miséricordieux, Maître du Jour de la Rétribution. C’est Toi [Seul] que nous adorons, et c’est Toi [Seul] dont nous implorons secours. Guide-nous dans le droit chemin, Le chemin de ceux que Tu as comblés de faveurs, non pas de ceux qui ont encouru Ta colère, ni des égarés.",
    repetitions: 1,
    explanation:
      "Abû Sa'îd al-Khudrî rapporte que des Compagnons du Prophète ﷺ arrivèrent chez une tribu arabe qui ne les reçut pas. Le chef de cette tribu fut alors piqué. On leur dit : « Avez-vous un remède ou quelqu'un qui récite (une ruqya) ? » L'un des Compagnons se mit à réciter Umm al-Qur'ân (Al-Fâtiha), rassemblant sa salive et la crachant légèrement, et le chef guérit. Ils interrogèrent le Prophète ﷺ, qui sourit et dit : « Qu'est-ce qui t'a fait savoir que c'est une ruqya ? »",
    merits: "",
    reference: "Source : Sahih al-Bukhari 5736 ⓘ",
    context: "Contre une piqûre, une atteinte ou un mal — récitée sur la personne",
    propheticEvidenceType: "B",
    primarySource: "Sahih al-Bukhari",
    collection: "Sahih al-Bukhari",
    hadithNumber: "5736",
    narrator: "Abû Sa'îd al-Khudrî (رضي الله عنه)",
    authenticityGrade: "Sahih (recueil authentique par consensus)",
    authenticityGrader: "Al-Bukhari",
    evidenceSummaryFr:
      "Récitation d'un Compagnon, ensuite approuvée par le Prophète ﷺ (« Qu'est-ce qui t'a fait savoir que c'est une ruqya ? ») : type B (pratique confirmée).",
    verseKeys: ["1:1", "1:2", "1:3", "1:4", "1:5", "1:6", "1:7"],
    validationStatus: "verified_source",
  },
  {
    id: "ruqya-2",
    category: "ruqya",
    title: "Sourate Al-Ikhlâs, soufflée sur soi",
    titleAr: "سُورَةُ الْإِخْلَاصِ",
    arabic:
      "قُلْ هُوَ ٱللَّهُ أَحَدٌ•ٱللَّهُ ٱلصَّمَدُ•لَمْ يَلِدْ وَلَمْ يُولَدْ•وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ",
    phonetic:
      "Qul huwa-llâhu ahad • Allâhu s-samad • Lam yalid wa lam yûlad • Wa lam yakun lahû kufuwan ahad",
    translation:
      'Dis : "Il est Allah, Unique. Allah, Le Seul à être imploré pour ce que nous désirons. Il n’a jamais engendré, n’a pas été engendré non plus. Et nul n’est égal à Lui."',
    repetitions: 1,
    explanation:
      "Aisha (qu'Allah l'agrée) rapporte que lorsque le Prophète ﷺ tombait malade, il récitait sur lui-même les Mu'awwidhât (les sourates de protection) et soufflait légèrement. Quand sa douleur s'aggrava, elle récitait sur lui et passait sa main sur lui, espérant la bénédiction de ces sourates.",
    merits: "",
    reference: "Source : Sahih al-Bukhari 5016 ⓘ",
    context: "En cas de maladie — réciter sur soi-même et souffler",
    propheticEvidenceType: "A",
    primarySource: "Sahih al-Bukhari",
    collection: "Sahih al-Bukhari",
    hadithNumber: "5016",
    narrator: "Aisha (رضي الله عنها)",
    authenticityGrade: "Sahih (recueil authentique par consensus)",
    authenticityGrader: "Al-Bukhari",
    evidenceSummaryFr: "Pratique du Prophète ﷺ lui-même, rapportée par Aisha (type A).",
    verseKeys: ["112:1", "112:2", "112:3", "112:4"],
    validationStatus: "verified_source",
  },
  {
    id: "ruqya-3",
    category: "ruqya",
    title: "Sourate Al-Falaq, soufflée sur soi",
    titleAr: "سُورَةُ الْفَلَقِ",
    arabic:
      "قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ•مِن شَرِّ مَا خَلَقَ•وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ•وَمِن شَرِّ ٱلنَّفَّـٰثَـٰتِ فِى ٱلْعُقَدِ•وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
    phonetic:
      "Qul a'ûdhu bi-rabbi l-falaq • Min sharri mâ khalaq • Wa min sharri ghâsiqin idhâ waqab • Wa min sharri n-naffâthâti fî l-'uqad • Wa min sharri hâsidin idhâ hasad",
    translation:
      'Dis: "Je cherche protection auprès du Seigneur de l’aube naissante, contre le mal des êtres qu’Il a créés, contre le mal de l’obscurité quand elle s’approfondit, contre le mal de celles qui soufflent (les sorcières) sur les nœuds, et contre le mal de l’envieux quand il envie ."',
    repetitions: 1,
    explanation:
      "Même hadith : le Prophète ﷺ récitait sur lui-même les Mu'awwidhât et soufflait. Et, d'après un autre récit d'Aisha, chaque nuit il joignait ses mains, y soufflait après avoir récité Al-Ikhlâs, Al-Falaq et An-Nâs, puis passait ses mains sur son corps, trois fois (Bukhârî 5017).",
    merits: "",
    reference: "Source : Sahih al-Bukhari 5016 ⓘ",
    context: "En cas de maladie — avec Al-Ikhlâs et An-Nâs",
    propheticEvidenceType: "A",
    primarySource: "Sahih al-Bukhari",
    collection: "Sahih al-Bukhari",
    hadithNumber: "5016",
    narrator: "Aisha (رضي الله عنها)",
    authenticityGrade: "Sahih (recueil authentique par consensus)",
    authenticityGrader: "Al-Bukhari",
    evidenceSummaryFr: "Pratique du Prophète ﷺ lui-même, rapportée par Aisha (type A).",
    verseKeys: ["113:1", "113:2", "113:3", "113:4", "113:5"],
    validationStatus: "verified_source",
  },
  {
    id: "ruqya-4",
    category: "ruqya",
    title: "Sourate An-Nâs, soufflée sur soi",
    titleAr: "سُورَةُ النَّاسِ",
    arabic:
      "قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ•مَلِكِ ٱلنَّاسِ•إِلَـٰهِ ٱلنَّاسِ•مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ•ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ•مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ",
    phonetic:
      "Qul a'ûdhu bi-rabbi n-nâs • Maliki n-nâs • Ilâhi n-nâs • Min sharri l-waswâsi l-khannâs • Alladhî yuwaswisu fî sudûri n-nâs • Mina l-jinnati wa n-nâs",
    translation:
      'Dis : "Je cherche protection auprès du Seigneur des hommes. Le Souverain des hommes, Dieu des hommes, contre le mal du mauvais conseiller, furtif, qui insuffle des mauvaises pensées dans les poitrines des hommes, qu’il (le conseiller) soit un djinn, ou un être humain".',
    repetitions: 1,
    explanation:
      "Même hadith que les deux précédentes : le Prophète ﷺ récitait sur lui-même les Mu'awwidhât et soufflait (Bukhârî 5016).",
    merits: "",
    reference: "Source : Sahih al-Bukhari 5016 ⓘ",
    context: "En cas de maladie — avec Al-Ikhlâs et Al-Falaq",
    propheticEvidenceType: "A",
    primarySource: "Sahih al-Bukhari",
    collection: "Sahih al-Bukhari",
    hadithNumber: "5016",
    narrator: "Aisha (رضي الله عنها)",
    authenticityGrade: "Sahih (recueil authentique par consensus)",
    authenticityGrader: "Al-Bukhari",
    evidenceSummaryFr: "Pratique du Prophète ﷺ lui-même, rapportée par Aisha (type A).",
    verseKeys: ["114:1", "114:2", "114:3", "114:4", "114:5", "114:6"],
    validationStatus: "verified_source",
  },
  {
    id: "ruqya-5",
    category: "ruqya",
    title: "La ruqya de Jibrîl pour le Prophète ﷺ",
    titleAr: "رُقْيَةُ جِبْرِيلَ",
    arabic:
      "بِاسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِاسْمِ اللَّهِ أَرْقِيكَ",
    phonetic:
      "Bismi-llâhi arqîka, min kulli shay'in yu'dhîka, min sharri kulli nafsin aw 'aynin hâsid, Allâhu yashfîka, bismi-llâhi arqîka",
    translation:
      "Au nom d'Allah, je te fais une ruqya, contre tout ce qui te nuit, contre le mal de toute âme ou de l'œil d'un envieux. Qu'Allah te guérisse. Au nom d'Allah, je te fais une ruqya.",
    repetitions: 1,
    explanation:
      "Abû Sa'îd rapporte que Jibrîl (paix sur lui) vint au Prophète ﷺ et dit : « Ô Muhammad, tu souffres ? » Il répondit : « Oui. » Jibrîl dit alors cette invocation.",
    merits: "",
    reference: "Source : Sahih Muslim 2186 ⓘ",
    context: "Contre tout mal, le mauvais œil et l'envie",
    propheticEvidenceType: "B",
    primarySource: "Sahih Muslim",
    collection: "Sahih Muslim",
    hadithNumber: "2186",
    narrator: "Abû Sa'îd al-Khudrî (رضي الله عنه)",
    authenticityGrade: "Sahih (recueil authentique par consensus)",
    authenticityGrader: "Muslim",
    evidenceSummaryFr:
      "Invocation de Jibrîl pour le Prophète ﷺ, qui a confirmé qu'il souffrait : ruqya rapportée dans Sahih Muslim (type B).",
    validationStatus: "verified_source",
  },
  {
    id: "ruqya-6",
    category: "ruqya",
    title: "Adhhib al-ba's, Rabba n-nâs",
    titleAr: "أَذْهِبِ الْبَاسَ",
    arabic:
      "أَذْهِبِ الْبَاسَ رَبَّ النَّاسِ، وَاشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا",
    phonetic:
      "Adhhibi l-ba's, Rabba n-nâs, washfi Anta sh-Shâfî, lâ shifâ'a illâ shifâ'uk, shifâ'an lâ yughâdiru saqamâ",
    translation:
      "Écarte le mal, Seigneur des hommes, et guéris, Tu es Celui qui guérit. Il n'y a de guérison que Ta guérison, une guérison qui ne laisse aucune maladie.",
    repetitions: 1,
    explanation:
      "Aisha (qu'Allah l'agrée) rapporte que lorsque le Prophète ﷺ rendait visite à un malade, ou qu'on lui amenait un malade, il disait cette invocation. Dans une autre version (Muslim), quand l'un de nous se plaignait d'un mal, il passait sa main droite sur lui puis disait cette invocation.",
    merits: "",
    reference: "Source : Sahih al-Bukhari 5675 ⓘ",
    context: "En visitant un malade, ou sur soi en cas de mal",
    propheticEvidenceType: "A",
    primarySource: "Sahih al-Bukhari",
    collection: "Sahih al-Bukhari",
    hadithNumber: "5675",
    narrator: "Aisha (رضي الله عنها)",
    authenticityGrade: "Sahih (recueil authentique par consensus)",
    authenticityGrader: "Al-Bukhari",
    evidenceSummaryFr:
      "Invocation que le Prophète ﷺ disait lui-même (type A). Aussi rapportée par Muslim (2191).",
    validationStatus: "verified_source",
  },
  {
    id: "ruqya-7",
    category: "ruqya",
    title: "La main sur la douleur (sept fois)",
    titleAr: "وَضْعُ الْيَدِ عَلَى مَوْضِعِ الْأَلَمِ",
    arabic:
      "بِاسْمِ اللَّهِ (٣ مَرَّاتٍ) ثُمَّ: أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ (٧ مَرَّاتٍ)",
    phonetic:
      "Bismi-llâh (3 fois) puis : A'ûdhu bi-llâhi wa qudratihi min sharri mâ ajidu wa uhâdhir (7 fois)",
    translation:
      "Au nom d'Allah (trois fois), puis : Je cherche refuge auprès d'Allah et de Sa puissance contre le mal de ce que je ressens et de ce que je crains (sept fois).",
    repetitions: 7,
    explanation:
      "'Uthmân ibn Abî l-'Âs ath-Thaqafî se plaignit au Messager d'Allah ﷺ d'une douleur qu'il ressentait dans son corps depuis qu'il avait embrassé l'islam. Le Messager d'Allah ﷺ lui dit : « Pose ta main sur l'endroit de ton corps qui te fait mal et dis : Bismillâh, trois fois ; puis dis sept fois : A'ûdhu bi-llâhi wa qudratihi min sharri mâ ajidu wa uhâdhir. »",
    merits: "",
    reference: "Source : Sahih Muslim 2202 ⓘ",
    context: "Main posée sur l'endroit douloureux",
    propheticEvidenceType: "B",
    primarySource: "Sahih Muslim",
    collection: "Sahih Muslim",
    hadithNumber: "2202",
    narrator: "'Uthmân ibn Abî l-'Âs ath-Thaqafî (رضي الله عنه)",
    authenticityGrade: "Sahih (recueil authentique par consensus)",
    authenticityGrader: "Muslim",
    evidenceSummaryFr:
      "Enseignement direct du Prophète ﷺ à un Compagnon (type B) ; les nombres 3 et 7 sont explicites dans le hadith.",
    validationStatus: "verified_source",
  },
  {
    id: "ruqya-8",
    category: "ruqya",
    title: "A'ûdhu bi-kalimâti-llâhi t-tâmmât",
    titleAr: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    phonetic: "A'ûdhu bi-kalimâti-llâhi t-tâmmâti min sharri mâ khalaq",
    translation:
      "Je cherche refuge dans les paroles parfaites d'Allah contre le mal de ce qu'Il a créé.",
    repetitions: 1,
    explanation:
      "Khawla bint Hakîm as-Sulamiyya (qu'Allah l'agrée) a entendu le Messager d'Allah ﷺ dire : « Celui qui fait halte quelque part puis dit : A'ûdhu bi-kalimâti-llâhi t-tâmmâti min sharri mâ khalaq, rien ne lui nuira jusqu'à ce qu'il quitte cet endroit. »",
    merits: "",
    reference: "Source : Sahih Muslim 2708 ⓘ",
    context: "En faisant halte dans un lieu",
    propheticEvidenceType: "A",
    primarySource: "Sahih Muslim",
    collection: "Sahih Muslim",
    hadithNumber: "2708",
    narrator: "Khawla bint Hakîm (رضي الله عنها)",
    authenticityGrade: "Sahih (recueil authentique par consensus)",
    authenticityGrader: "Muslim",
    evidenceSummaryFr: "Parole directe du Prophète ﷺ (type A).",
    validationStatus: "verified_source",
  },
  {
    id: "ruqya-9",
    category: "ruqya",
    title: "Protection contre tout démon et le mauvais œil",
    titleAr: "التَّعْوِيذُ مِنَ الشَّيْطَانِ وَالْعَيْنِ",
    arabic:
      "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ",
    phonetic:
      "A'ûdhu bi-kalimâti-llâhi t-tâmmati min kulli shaytânin wa hâmmah, wa min kulli 'aynin lâmmah",
    translation:
      "Je cherche refuge dans les paroles parfaites d'Allah contre tout démon, tout animal nuisible, et contre tout mauvais œil.",
    repetitions: 1,
    explanation:
      "Ibn 'Abbâs (qu'Allah les agrée) rapporte que le Prophète ﷺ cherchait refuge pour Al-Hasan et Al-Husayn en disant cette invocation, et il ajoutait : « Votre père (Ibrâhîm) cherchait refuge par elle pour Ismâ'îl et Ishâq. »",
    merits: "",
    reference: "Source : Sahih al-Bukhari 3371 ⓘ",
    context: "Pour protéger les enfants — et soi-même",
    propheticEvidenceType: "A",
    primarySource: "Sahih al-Bukhari",
    collection: "Sahih al-Bukhari",
    hadithNumber: "3371",
    narrator: "'Abdullâh ibn 'Abbâs (رضي الله عنهما)",
    authenticityGrade: "Sahih (recueil authentique par consensus)",
    authenticityGrader: "Al-Bukhari",
    evidenceSummaryFr:
      "Pratique du Prophète ﷺ pour ses petits-fils, rapportée par Ibn 'Abbâs (type A).",
    validationStatus: "verified_source",
  },
  {
    id: "ruqya-10",
    category: "ruqya",
    title: "Âyat al-Kursî (2:255)",
    titleAr: "آيَةُ الْكُرْسِيِّ",
    arabic:
      "ٱللَّهُ لَآ إِلَـٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ ۚ لَا تَأْخُذُهُۥ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُۥ مَا فِى ٱلسَّمَـٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ۗ مَن ذَا ٱلَّذِى يَشْفَعُ عِندَهُۥٓ إِلَّا بِإِذْنِهِۦ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَىْءٍ مِّنْ عِلْمِهِۦٓ إِلَّا بِمَا شَآءَ ۚ وَسِعَ كُرْسِيُّهُ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضَ ۖ وَلَا يَـُٔودُهُۥ حِفْظُهُمَا ۚ وَهُوَ ٱلْعَلِىُّ ٱلْعَظِيمُ",
    phonetic: "Allâhu lâ ilâha illâ Huwa, al-Hayyu l-Qayyûm… (jusqu'à) wa Huwa l-'Aliyyu l-'Azîm",
    translation:
      "Allah! Point de divinité à part Lui, le Vivant, Celui qui subsiste par Lui-même (Al Qayyum). Ni somnolence ni sommeil ne Le saisissent. A Lui appartient tout ce qui est dans les cieux et sur la terre. Qui peut intercéder auprès de Lui sans Sa permission? Il connaît leur passé et leur futur. Et, de Sa science, ils n’embrassent que ce qu’Il veut. Son Trône « Kursîy » déborde les cieux et la terre, dont la garde ne Lui coûte aucune peine. Et Il est le Très-Haut, le Très-Grand .",
    repetitions: 1,
    explanation:
      "Abû Hurayra rapporte que le Prophète ﷺ le chargea de garder la zakât de Ramadan. Un voleur se présenta et lui dit : « Quand tu vas te coucher, récite Âyat al-Kursî jusqu'à la fin : un gardien d'Allah restera avec toi et aucun démon ne t'approchera jusqu'au matin. » Le Prophète ﷺ dit : « Il t'a dit vrai, alors qu'il est menteur : c'était un démon. »",
    merits: "",
    reference: "Source : Sahih al-Bukhari 2311 ⓘ",
    context: "Protection contre le démon — au coucher",
    propheticEvidenceType: "B",
    primarySource: "Sahih al-Bukhari",
    collection: "Sahih al-Bukhari",
    hadithNumber: "2311",
    narrator: "Abû Hurayra (رضي الله عنه)",
    authenticityGrade: "Sahih (recueil authentique par consensus)",
    authenticityGrader: "Al-Bukhari",
    evidenceSummaryFr:
      "Enseignement confirmé par le Prophète ﷺ (« Il t'a dit vrai ») : type B. Rapporté par Al-Bukhârî sous forme de ta'lîq (chaîne mentionnée par lui), sur la garde de la zakât.",
    verseKeys: ["2:255"],
    validationStatus: "verified_source",
  },
  {
    id: "ruqya-11",
    category: "ruqya",
    title: "Les deux derniers versets d'Al-Baqara",
    titleAr: "خَوَاتِيمُ سُورَةِ الْبَقَرَةِ",
    arabic:
      "ءَامَنَ ٱلرَّسُولُ بِمَآ أُنزِلَ إِلَيْهِ مِن رَّبِّهِۦ وَٱلْمُؤْمِنُونَ ۚ كُلٌّ ءَامَنَ بِٱللَّهِ وَمَلَـٰٓئِكَتِهِۦ وَكُتُبِهِۦ وَرُسُلِهِۦ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِۦ ۚ وَقَالُوا۟ سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ ٱلْمَصِيرُ•لَا يُكَلِّفُ ٱللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا ٱكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَآ إِن نَّسِينَآ أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَآ إِصْرًا كَمَا حَمَلْتَهُۥ عَلَى ٱلَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِۦ ۖ وَٱعْفُ عَنَّا وَٱغْفِرْ لَنَا وَٱرْحَمْنَآ ۚ أَنتَ مَوْلَىٰنَا فَٱنصُرْنَا عَلَى ٱلْقَوْمِ ٱلْكَـٰفِرِينَ",
    phonetic:
      "Âmana r-rasûlu bimâ unzila ilayhi min rabbih… (2:285-286, jusqu'à) fa-nsurnâ 'alâ l-qawmi l-kâfirîn",
    translation:
      'Le Messager a cru en ce qu’on a fait descendre vers lui venant de son Seigneur, et aussi les croyants: tous ont cru en Allah, en Ses Anges, à Ses Livres et en Ses Messagers (en disant): “Nous ne faisons aucune distinction entre Ses Messagers.” Et ils ont dit: “Nous avons entendu et obéi. Seigneur! Nous implorons Ton pardon. C’est vers Toi que sera le retour.” Allah n’impose à aucune âme une charge supérieure à sa capacité. Elle sera récompensée du bien qu’elle aura fait, punie du mal qu’elle aura fait." Seigneur ! Ne nous châtie pas s’il nous arrive d’oublier ou de commettre une erreur. Seigneur ! Ne nous charge pas d’un fardeau lourd comme Tu as chargé ceux qui vécurent avant nous. Seigneur ! Ne nous impose pas ce que nous ne pouvons supporter, efface nos fautes, pardonne-nous et fais nous miséricorde. Tu es Notre Maître, accorde-nous donc la victoire sur les peuples infidèles ."',
    repetitions: 1,
    explanation:
      "Abû Mas'ûd (qu'Allah l'agrée) rapporte que le Prophète ﷺ a dit : « Celui qui récite les deux versets de la fin de la sourate Al-Baqara pendant une nuit, ils lui suffisent. »",
    merits: "",
    reference: "Source : Sahih al-Bukhari 5009 ⓘ",
    context: "Chaque nuit",
    propheticEvidenceType: "A",
    primarySource: "Sahih al-Bukhari",
    collection: "Sahih al-Bukhari",
    hadithNumber: "5009",
    narrator: "Abû Mas'ûd al-Badrî (رضي الله عنه)",
    authenticityGrade: "Sahih (recueil authentique par consensus)",
    authenticityGrader: "Al-Bukhari",
    evidenceSummaryFr: "Parole directe du Prophète ﷺ (type A).",
    verseKeys: ["2:285", "2:286"],
    validationStatus: "verified_source",
  },
  {
    id: "ruqya-12",
    category: "ruqya",
    title: "Réciter la sourate Al-Baqara dans la maison",
    titleAr: "سُورَةُ الْبَقَرَةِ فِي الْبَيْتِ",
    arabic: "سُورَةُ الْبَقَرَةِ",
    phonetic: "Sûrat al-Baqara",
    translation: "La sourate Al-Baqara (sourate 2) récitée dans la maison.",
    repetitions: 1,
    explanation:
      "Abû Hurayra rapporte que le Messager d'Allah ﷺ a dit : « Ne faites pas de vos maisons des tombes. En vérité, le démon fuit la maison dans laquelle on récite la sourate Al-Baqara. »",
    merits: "",
    reference: "Source : Sahih Muslim 780 ⓘ",
    context: "Dans la maison",
    propheticEvidenceType: "A",
    primarySource: "Sahih Muslim",
    collection: "Sahih Muslim",
    hadithNumber: "780",
    narrator: "Abû Hurayra (رضي الله عنه)",
    authenticityGrade: "Sahih (recueil authentique par consensus)",
    authenticityGrader: "Muslim",
    evidenceSummaryFr: "Parole directe du Prophète ﷺ (type A).",
    validationStatus: "verified_source",
  },
  {
    id: "ruqya-13",
    category: "ruqya",
    title: "Bismi-llâhi lladhî lâ yadurru ma'a smihi shay'",
    titleAr: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ",
    arabic:
      "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    phonetic:
      "Bismi-llâhi lladhî lâ yadurru ma'a smihi shay'un fî l-ardi wa lâ fî s-samâ'i wa huwa s-Samî'u l-'Alîm",
    translation:
      "Au nom d'Allah, avec le nom de qui rien ne nuit, ni sur terre ni dans le ciel, et Il est l'Audient, l'Omniscient.",
    repetitions: 3,
    explanation:
      "'Uthmân ibn 'Affân (qu'Allah l'agrée) a entendu le Messager d'Allah ﷺ dire : « Il n'est pas de serviteur qui dise, chaque matin et chaque soir, trois fois : Bismi-llâhi lladhî lâ yadurru ma'a smihi shay'un fi l-ardi wa lâ fî s-samâ'i wa huwa s-Samî'u l-'Alîm, sans que rien ne lui nuise. »",
    merits: "",
    reference: "Source : Sunan at-Tirmidhi 3388 ⓘ",
    context: "Trois fois, le matin et le soir",
    propheticEvidenceType: "A",
    primarySource: "Sunan at-Tirmidhi",
    collection: "Sunan at-Tirmidhi",
    hadithNumber: "3388",
    narrator: "'Uthmân ibn 'Affân (رضي الله عنه)",
    authenticityGrade: "Hasan sahih gharîb (At-Tirmidhî) ; Hasan sahih (Al-Albânî)",
    authenticityGrader: "At-Tirmidhî",
    evidenceSummaryFr:
      "Parole directe du Prophète ﷺ (type A). Ce hadith est hors des deux Sahih : il est classé hasan sahih par At-Tirmidhî et Al-Albânî.",
    validationStatus: "verified_source",
  },
];

/* ------------------------------------------------------------------ */
/* Ajouts issus de la ruqya fournie — tous « à relire »                */
/* ------------------------------------------------------------------ */

const QURAN_SOURCE =
  "Texte coranique. Le Coran est guérison (Al-Isrâ' 17:82) ; le choix de ces versets pour la ruqya est une pratique des savants, pas un hadith précis (type E).";

/** Versets dont l'arabe vient de la ruqya fournie : à comparer au Mushaf. */
function coran(o: {
  id: string;
  title: string;
  titleAr: string;
  ref: string;
  keys: string[];
  arabic: string;
  phonetic: string;
  translation: string;
  context: string;
  draft?: boolean;
}): Dhikr {
  return {
    id: o.id,
    category: "ruqya",
    title: o.title,
    titleAr: o.titleAr,
    arabic: o.arabic,
    phonetic: o.phonetic,
    translation: o.translation,
    repetitions: 1,
    explanation: QURAN_SOURCE,
    merits: "",
    reference: `Source : Coran, ${o.ref} ⓘ`,
    context: o.context,
    propheticEvidenceType: "E",
    primarySource: "Coran",
    evidenceSummaryFr:
      o.draft === false
        ? `Texte uthmani et traduction Hamidullah (déjà dans l'application). ${QURAN_SOURCE}`
        : `Arabe repris de la ruqya fournie (à comparer au Mushaf) ; traduction brouillon. ${QURAN_SOURCE}`,
    verseKeys: o.keys,
    validationStatus: "needs_review",
    ...(o.draft === false ? {} : { translationStatus: "draft" as const }),
  };
}

const ajouts: Dhikr[] = [
  /* ---------- Ouverture (type 1) ---------- */
  {
    id: "ruqya-14",
    category: "ruqya",
    title: "L'appel à la prière (adhân)",
    titleAr: "الْأَذَانُ",
    arabic:
      "اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ، أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، حَيَّ عَلَى الصَّلَاةِ، حَيَّ عَلَى الصَّلَاةِ، حَيَّ عَلَى الْفَلَاحِ، حَيَّ عَلَى الْفَلَاحِ، اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ، لَا إِلَٰهَ إِلَّا اللَّهُ",
    phonetic:
      "Allâhu akbar (4 fois) • Ash-hadu an lâ ilâha illa-llâh (2 fois) • Ash-hadu anna Muhammadan rasûlu-llâh (2 fois) • Hayya 'alâ s-salâh (2 fois) • Hayya 'alâ l-falâh (2 fois) • Allâhu akbar (2 fois) • Lâ ilâha illa-llâh",
    translation:
      "Allah est le plus grand (4 fois). J'atteste qu'il n'y a de divinité qu'Allah (2 fois). J'atteste que Muhammad est le Messager d'Allah (2 fois). Venez à la prière (2 fois). Venez au succès (2 fois). Allah est le plus grand (2 fois). Il n'y a de divinité qu'Allah.",
    translationStatus: "draft",
    repetitions: 1,
    explanation:
      "Abû Hurayra rapporte que le Prophète ﷺ a dit : « Quand on appelle à la prière, le diable s'enfuit en lâchant des vents pour ne pas entendre l'appel. » Le hadith parle de l'appel à la prière ; le réciter au début d'une ruqya est une pratique déduite, pas un enseignement explicite.",
    merits: "",
    reference: "Source : Sahih al-Bukhari 608 ⓘ",
    context: "Ouverture de la ruqya",
    propheticEvidenceType: "E",
    primarySource: "Sahih al-Bukhari",
    collection: "Sahih al-Bukhari",
    hadithNumber: "608",
    narrator: "Abû Hurayra (رضي الله عنه)",
    authenticityGrade: "Sahih (recueil authentique par consensus)",
    authenticityGrader: "Al-Bukhari",
    evidenceSummaryFr:
      "Le hadith établit que le diable fuit l'adhân ; son usage en ruqya est une déduction (type E).",
    validationStatus: "needs_review",
  },
  {
    id: "ruqya-15",
    category: "ruqya",
    title: "Louange : emplissant les cieux et la terre",
    titleAr: "اللَّهُمَّ رَبَّنَا لَكَ الْحَمْدُ",
    arabic:
      "اللَّهُمَّ رَبَّنَا لَكَ الْحَمْدُ، مِلْءَ السَّمَاوَاتِ وَمِلْءَ الْأَرْضِ وَمِلْءَ مَا بَيْنَهُمَا، وَمِلْءَ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ",
    phonetic:
      "Allâhumma rabbanâ laka l-hamd, mil'a s-samâwâti wa mil'a l-ardi wa mil'a mâ baynahumâ, wa mil'a mâ shi'ta min shay'in ba'd",
    translation:
      "Ô Allah, notre Seigneur, à Toi la louange, emplissant les cieux, emplissant la terre, emplissant ce qui est entre eux, et emplissant ce que Tu voudras au-delà.",
    translationStatus: "draft",
    repetitions: 1,
    explanation:
      "'Alî ibn Abî Tâlib rapporte que le Prophète ﷺ disait cette louange en se relevant de l'inclinaison (rukû'), dans sa prière de nuit.",
    merits: "",
    reference: "Source : Sahih Muslim 771 ⓘ",
    context: "Ouverture — louange à Allah",
    propheticEvidenceType: "A",
    primarySource: "Sahih Muslim",
    collection: "Sahih Muslim",
    hadithNumber: "771",
    narrator: "'Alî ibn Abî Tâlib (رضي الله عنه)",
    authenticityGrade: "Sahih (recueil authentique par consensus)",
    authenticityGrader: "Muslim",
    evidenceSummaryFr:
      "Louange que le Prophète ﷺ disait lui-même (type A), placée ici en ouverture de la ruqya.",
    validationStatus: "needs_review",
  },
  {
    id: "ruqya-16",
    category: "ruqya",
    title: "Louange abondante, bonne et bénie",
    titleAr: "حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ",
    arabic: "رَبَّنَا وَلَكَ الْحَمْدُ، حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ",
    phonetic: "Rabbanâ wa laka l-hamd, hamdan kathîran tayyiban mubârakan fîh",
    translation: "Notre Seigneur, à Toi la louange, une louange abondante, bonne et bénie.",
    translationStatus: "draft",
    repetitions: 1,
    explanation:
      "Rifâ'a ibn Râfi' rapporte qu'un homme dit cette louange derrière le Prophète ﷺ. Après la prière, le Prophète ﷺ dit : « J'ai vu plus de trente anges se hâter pour être le premier à l'écrire. »",
    merits: "",
    reference: "Source : Sahih al-Bukhari 799 ⓘ",
    context: "Ouverture — louange à Allah",
    propheticEvidenceType: "B",
    primarySource: "Sahih al-Bukhari",
    collection: "Sahih al-Bukhari",
    hadithNumber: "799",
    narrator: "Rifâ'a ibn Râfi' az-Zuraqî (رضي الله عنه)",
    authenticityGrade: "Sahih (recueil authentique par consensus)",
    authenticityGrader: "Al-Bukhari",
    evidenceSummaryFr:
      "Parole d'un Compagnon approuvée par le Prophète ﷺ (type B). La ruqya fournie disait « الحمد لله حمدا كثيرا مباركا » : texte du hadith repris ici.",
    validationStatus: "needs_review",
  },
  {
    id: "ruqya-17",
    category: "ruqya",
    title: "Subhâna-llâhi wa bi-hamdih, 'adada khalqih (3 fois)",
    titleAr: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ",
    arabic:
      "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ",
    phonetic:
      "Subhâna-llâhi wa bi hamdih, 'adada khalqih, wa ridâ nafsih, wa zinata 'arshih, wa midâda kalimâtih",
    translation:
      "Gloire et louange à Allah, autant que le nombre de Sa création, autant que Sa satisfaction, autant que le poids de Son Trône et autant que l'encre de Ses paroles.",
    repetitions: 3,
    explanation:
      "Juwayriya rapporte que le Prophète ﷺ lui dit : « J'ai dit après toi quatre phrases, trois fois ; si on les pesait avec tout ce que tu as dit depuis ce matin, elles l'emporteraient » — puis il cita cette formule.",
    merits: "",
    reference: "Source : Sahih Muslim 2726 ⓘ",
    context: "Ouverture — trois fois",
    propheticEvidenceType: "A",
    primarySource: "Sahih Muslim",
    collection: "Sahih Muslim",
    hadithNumber: "2726",
    narrator: "Juwayriya bint al-Hârith (رضي الله عنها)",
    authenticityGrade: "Sahih (recueil authentique par consensus)",
    authenticityGrader: "Muslim",
    evidenceSummaryFr: "Parole du Prophète ﷺ (type A) ; « trois fois » est dans le hadith.",
    validationStatus: "needs_review",
  },
  {
    id: "ruqya-18",
    category: "ruqya",
    title: "Prière sur le Prophète ﷺ (Ibrâhîmiyya)",
    titleAr: "الصَّلَاةُ عَلَى النَّبِيِّ ﷺ",
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
    phonetic:
      "Allâhumma salli 'alâ Muhammadin wa 'alâ âli Muhammad, kamâ sallayta 'alâ Ibrâhîma wa 'alâ âli Ibrâhîm, innaka Hamîdun Majîd. Allâhumma bârik 'alâ Muhammadin wa 'alâ âli Muhammad, kamâ bârakta 'alâ Ibrâhîma wa 'alâ âli Ibrâhîm, innaka Hamîdun Majîd",
    translation:
      "Ô Allah, prie sur Muhammad et sur la famille de Muhammad, comme Tu as prié sur Ibrāhīm et sur la famille d'Ibrāhīm ; Tu es Digne de louange et de gloire. Ô Allah, bénis Muhammad et la famille de Muhammad, comme Tu as béni Ibrāhīm et la famille d'Ibrāhīm ; Tu es Digne de louange et de gloire.",
    repetitions: 1,
    explanation:
      "Ka'b ibn 'Ujra rapporte que les Compagnons demandèrent : « Comment prier sur toi ? » Le Prophète ﷺ leur enseigna cette formule. (Même texte que dans la page Salawāt.)",
    merits: "",
    reference: "Source : Sahih al-Bukhari 3370 ; Sahih Muslim 406 ⓘ",
    context: "Ouverture — prière sur le Prophète ﷺ",
    propheticEvidenceType: "B",
    primarySource: "Sahih al-Bukhari",
    collection: "Sahih al-Bukhari",
    hadithNumber: "3370",
    narrator: "Ka'b ibn 'Ujra (رضي الله عنه)",
    authenticityGrade: "Sahih (Al-Bukhârî et Muslim)",
    authenticityGrader: "Al-Bukhari, Muslim",
    evidenceSummaryFr:
      "Enseignée par le Prophète ﷺ (type B). La ruqya fournie mêlait deux versions (avec « في العالمين », Muslim 405) : version de Bukhârî reprise ici.",
    validationStatus: "needs_review",
  },
  {
    id: "ruqya-19",
    category: "ruqya",
    title: "Refuge contre le diable : son hamz, son nafkh et son nafth",
    titleAr: "أَعُوذُ بِاللَّهِ السَّمِيعِ الْعَلِيمِ",
    arabic:
      "أَعُوذُ بِاللَّهِ السَّمِيعِ الْعَلِيمِ مِنَ الشَّيْطَانِ الرَّجِيمِ، مِنْ هَمْزِهِ وَنَفْخِهِ وَنَفْثِهِ",
    phonetic:
      "A'ûdhu bi-llâhi s-Samî'i l-'Alîmi mina sh-shaytâni r-rajîm, min hamzihi wa nafkhihi wa nafthih",
    translation:
      "Je cherche refuge auprès d'Allah, l'Audient, l'Omniscient, contre le diable banni : contre ses incitations, son souffle d'orgueil et ses insufflations.",
    translationStatus: "draft",
    repetitions: 1,
    explanation:
      "Abû Sa'îd al-Khudrî rapporte que le Prophète ﷺ, en commençant sa prière de nuit, disait cette demande de refuge.",
    merits: "",
    reference: "Source : Sunan Abî Dâwûd 775 ; Sunan at-Tirmidhî 242 ⓘ",
    context: "Ouverture — demande de refuge",
    propheticEvidenceType: "A",
    primarySource: "Sunan Abî Dâwûd",
    collection: "Sunan Abî Dâwûd",
    hadithNumber: "775",
    narrator: "Abû Sa'îd al-Khudrî (رضي الله عنه)",
    authenticityGrade: "Sahih (Al-Albânî) — à vérifier",
    authenticityGrader: "Al-Albânî",
    evidenceSummaryFr:
      "Formule que le Prophète ﷺ disait lui-même (type A). Hors des deux Sahih : degré à confirmer.",
    validationStatus: "needs_review",
  },
  {
    id: "ruqya-20",
    category: "ruqya",
    title: "A'ûdhu bi-llâhi l-'Azîm wa bi-wajhihi l-karîm",
    titleAr: "أَعُوذُ بِاللَّهِ الْعَظِيمِ وَبِوَجْهِهِ الْكَرِيمِ",
    arabic:
      "أَعُوذُ بِاللَّهِ الْعَظِيمِ، وَبِوَجْهِهِ الْكَرِيمِ، وَسُلْطَانِهِ الْقَدِيمِ، مِنَ الشَّيْطَانِ الرَّجِيمِ",
    phonetic:
      "A'ûdhu bi-llâhi l-'Azîm, wa bi-wajhihi l-karîm, wa sultânihi l-qadîm, mina sh-shaytâni r-rajîm",
    translation:
      "Je cherche refuge auprès d'Allah l'Immense, auprès de Son noble Visage et de Son pouvoir éternel, contre le diable banni.",
    translationStatus: "draft",
    repetitions: 1,
    explanation:
      "'Abdullâh ibn 'Amr rapporte que le Prophète ﷺ disait cela en entrant à la mosquée, et ajoutait : « Quand il dit cela, le diable dit : il est protégé de moi pour le reste de la journée. »",
    merits: "",
    reference: "Source : Sunan Abî Dâwûd 466 ⓘ",
    context: "Ouverture — demande de refuge",
    propheticEvidenceType: "A",
    primarySource: "Sunan Abî Dâwûd",
    collection: "Sunan Abî Dâwûd",
    hadithNumber: "466",
    narrator: "'Abdullâh ibn 'Amr ibn al-'Âs (رضي الله عنهما)",
    authenticityGrade: "Sahih (Al-Albânî) — à vérifier",
    authenticityGrader: "Al-Albânî",
    evidenceSummaryFr:
      "Formule que le Prophète ﷺ disait lui-même en entrant à la mosquée (type A) ; usage en ruqya déduit.",
    validationStatus: "needs_review",
  },
  coran({
    id: "ruqya-21",
    title: "Refuge contre les incitations des diables (23:97-98)",
    titleAr: "هَمَزَاتُ الشَّيَاطِينِ",
    ref: "Al-Mu'minûn 23:97-98",
    keys: ["23:97", "23:98"],
    arabic:
      "وَقُل رَّبِّ أَعُوذُ بِكَ مِنْ هَمَزَاتِ الشَّيَاطِينِ•وَأَعُوذُ بِكَ رَبِّ أَن يَحْضُرُونِ",
    phonetic:
      "Wa qur rabbi a'ûdhu bika min hamazâti sh-shayâtîn • Wa a'ûdhu bika rabbi an yahdurûn",
    translation:
      "Et dis : « Seigneur, je cherche Ta protection contre les incitations des diables, et je cherche Ta protection, Seigneur, contre leur présence auprès de moi. »",
    context: "Ouverture — la ruqya fournie cite « ومن همزات الشياطين وأن يحضرون »",
  }),
  {
    id: "ruqya-22",
    category: "ruqya",
    title: "Les paroles parfaites que nul ne dépasse",
    titleAr: "كَلِمَاتُ اللَّهِ التَّامَّاتُ الَّتِي لَا يُجَاوِزُهُنَّ بَرٌّ وَلَا فَاجِرٌ",
    arabic:
      "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ الَّتِي لَا يُجَاوِزُهُنَّ بَرٌّ وَلَا فَاجِرٌ، مِنْ شَرِّ مَا خَلَقَ وَذَرَأَ وَبَرَأَ، وَمِنْ شَرِّ مَا يَنْزِلُ مِنَ السَّمَاءِ، وَمِنْ شَرِّ مَا يَعْرُجُ فِيهَا، وَمِنْ شَرِّ مَا ذَرَأَ فِي الْأَرْضِ، وَمِنْ شَرِّ مَا يَخْرُجُ مِنْهَا، وَمِنْ شَرِّ فِتَنِ اللَّيْلِ وَالنَّهَارِ، وَمِنْ شَرِّ كُلِّ طَارِقٍ إِلَّا طَارِقًا يَطْرُقُ بِخَيْرٍ يَا رَحْمَٰنُ",
    phonetic:
      "A'ûdhu bi-kalimâti-llâhi t-tâmmâti llatî lâ yujâwizuhunna barrun wa lâ fâjir, min sharri mâ khalaqa wa dhara'a wa bara', wa min sharri mâ yanzilu mina s-samâ', wa min sharri mâ ya'ruju fîhâ, wa min sharri mâ dhara'a fî l-ard, wa min sharri mâ yakhruju minhâ, wa min sharri fitani l-layli wa n-nahâr, wa min sharri kulli târiqin illâ târiqan yatruqu bi-khayr, yâ Rahmân",
    translation:
      "Je cherche refuge dans les paroles parfaites d'Allah, que ni le pieux ni le pervers ne peuvent dépasser, contre le mal de ce qu'Il a créé, répandu et produit ; contre le mal de ce qui descend du ciel et de ce qui y monte ; contre le mal de ce qu'Il a répandu sur la terre et de ce qui en sort ; contre le mal des épreuves de la nuit et du jour ; et contre le mal de tout visiteur nocturne, sauf celui qui vient avec un bien, ô Tout Miséricordieux.",
    translationStatus: "draft",
    repetitions: 1,
    explanation:
      "'Abd ar-Rahmân ibn Khanbash rapporte que, la nuit où des démons vinrent vers le Prophète ﷺ avec une torche de feu, Jibrîl lui enseigna cette demande de refuge, et leur feu s'éteignit.",
    merits: "",
    reference:
      "Source : Musnad Ahmad (hadith de 'Abd ar-Rahmân ibn Khanbash) — numéro à vérifier ⓘ",
    context: "Ouverture — contre les démons",
    propheticEvidenceType: "B",
    primarySource: "Musnad Ahmad",
    collection: "Musnad Ahmad",
    narrator: "'Abd ar-Rahmân ibn Khanbash (رضي الله عنه)",
    authenticityGrade: "À vérifier (jugé authentique par certains savants)",
    evidenceSummaryFr:
      "Enseignée par Jibrîl au Prophète ﷺ (type B). Hors des deux Sahih : numéro et degré à confirmer avant publication.",
    validationStatus: "needs_review",
  },
  {
    id: "ruqya-23",
    category: "ruqya",
    title: "Seigneur des cieux, Celui qui fend le grain",
    titleAr: "اللَّهُمَّ رَبَّ السَّمَاوَاتِ",
    arabic:
      "اللَّهُمَّ رَبَّ السَّمَوَاتِ وَرَبَّ الْأَرْضِ وَرَبَّ الْعَرْشِ الْعَظِيمِ، رَبَّنَا وَرَبَّ كُلِّ شَيْءٍ، فَالِقَ الْحَبِّ وَالنَّوَى، وَمُنْزِلَ التَّوْرَاةِ وَالْإِنْجِيلِ وَالْفُرْقَانِ، أَعُوذُ بِكَ مِنْ شَرِّ كُلِّ شَيْءٍ أَنْتَ آخِذٌ بِنَاصِيَتِهِ. اللَّهُمَّ أَنْتَ الْأَوَّلُ فَلَيْسَ قَبْلَكَ شَيْءٌ، وَأَنْتَ الْآخِرُ فَلَيْسَ بَعْدَكَ شَيْءٌ، وَأَنْتَ الظَّاهِرُ فَلَيْسَ فَوْقَكَ شَيْءٌ، وَأَنْتَ الْبَاطِنُ فَلَيْسَ دُونَكَ شَيْءٌ",
    phonetic:
      "Allâhumma rabba-s-samâwâti wa rabba-l-ardi wa rabba-l-'arshi-l-'azîm, rabbanâ wa rabba kulli shay', fâliqa-l-habbi wa-n-nawâ, wa munzila-t-tawrâti wa-l-injîli wa-l-furqân, a'ûdhu bika min sharri kulli shay'in anta âkhidhun bi-nâsiyatih. Allâhumma anta-l-awwalu fa-laysa qablaka shay', wa anta-l-âkhiru fa-laysa ba'daka shay', wa anta-z-zâhiru fa-laysa fawqaka shay', wa anta-l-bâtinu fa-laysa dûnaka shay'",
    translation:
      "Ô Allah, Seigneur des cieux, Seigneur de la terre, Seigneur du Trône immense, notre Seigneur et Seigneur de toute chose, Celui qui fend le grain et le noyau, qui as révélé la Torah, l'Évangile et le Discernement : je cherche refuge auprès de Toi contre le mal de toute chose dont Tu tiens le toupet. Ô Allah, Tu es le Premier, rien n'est avant Toi ; Tu es le Dernier, rien n'est après Toi ; Tu es l'Apparent, rien n'est au-dessus de Toi ; Tu es le Caché, rien n'est en deçà de Toi.",
    repetitions: 1,
    explanation:
      "Abû Hurayra rapporte que le Prophète ﷺ leur ordonnait de dire cela en s'allongeant pour dormir. Dans le hadith, l'invocation se termine par « اقْضِ عَنَّا الدَّيْنَ وَأَغْنِنَا مِنَ الْفَقْرِ » (acquitte nos dettes et enrichis-nous) ; la ruqya fournie la reprend jusqu'à « فَلَيْسَ دُونَكَ شَيْءٌ ».",
    merits: "",
    reference: "Source : Sahih Muslim 2713 ⓘ",
    context: "Ouverture — demande de refuge",
    propheticEvidenceType: "B",
    primarySource: "Sahih Muslim",
    collection: "Sahih Muslim",
    hadithNumber: "2713",
    narrator: "Abû Hurayra (رضي الله عنه)",
    authenticityGrade: "Sahih (recueil authentique par consensus)",
    authenticityGrader: "Muslim",
    evidenceSummaryFr:
      "Enseignée par le Prophète ﷺ (type B) ; même texte que dans le livre (chapitre du sommeil).",
    validationStatus: "needs_review",
  },
  {
    id: "ruqya-24",
    category: "ruqya",
    title: "Préserve-nous du mauvais œil, du mass et de la sorcellerie (3 fois)",
    titleAr: "اللَّهُمَّ عَافِنَا مِنَ الْعَيْنِ وَالْمَسِّ وَالسِّحْرِ",
    arabic: "اللَّهُمَّ عَافِنَا مِنَ الْعَيْنِ وَالْمَسِّ وَالسِّحْرِ",
    phonetic: "Allâhumma 'âfinâ mina l-'ayni wa l-massi wa s-sihr",
    translation:
      "Ô Allah, préserve-nous du mauvais œil, de l'atteinte (des djinns) et de la sorcellerie.",
    translationStatus: "draft",
    repetitions: 3,
    explanation:
      "Invocation libre de la ruqya fournie (« عافنا من العين والمس والسحر », 3 fois). Il n'y a pas de formule prophétique précise : c'est une demande générale, permise.",
    merits: "",
    reference: "Source : invocation générale (pas de hadith précis) ⓘ",
    context: "Ouverture — trois fois",
    propheticEvidenceType: "E",
    evidenceSummaryFr: "Invocation générale permise, sans formule prophétique spécifique (type E).",
    validationStatus: "needs_review",
  },
  {
    id: "ruqya-25",
    category: "ruqya",
    title: "Allah est plus puissant que ce que je crains",
    titleAr: "اللَّهُ أَعَزُّ مِمَّا أَخَافُ وَأَحْذَرُ",
    arabic:
      "اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ مِنْ خَلْقِهِ جَمِيعًا، اللَّهُ أَعَزُّ مِمَّا أَخَافُ وَأَحْذَرُ، أَعُوذُ بِاللَّهِ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ، الْمُمْسِكِ السَّمَاوَاتِ السَّبْعَ أَنْ يَقَعْنَ عَلَى الْأَرْضِ إِلَّا بِإِذْنِهِ، مِنْ شَرِّ إِبْلِيسَ وَجُنُودِهِ وَأَتْبَاعِهِ وَأَشْيَاعِهِ مِنَ الْجِنِّ وَالْإِنْسِ، إِلَٰهِي كُنْ لَنَا جَارًا، إِلَٰهِي كُنْ لَنَا جَارًا، إِلَٰهِي كُنْ لَنَا جَارًا مِنْ شَرِّهِمْ، جَلَّ ثَنَاؤُكَ، وَتَبَارَكَ اسْمُكَ، وَلَا إِلَٰهَ غَيْرُكَ",
    phonetic:
      "Allâhu akbar, Allâhu akbar, Allâhu akbaru min khalqihi jamî'â, Allâhu a'azzu mimmâ akhâfu wa ahdhar, a'ûdhu bi-llâhi lladhî lâ ilâha illâ huwa, al-mumsiki s-samâwâti s-sab'a an yaqa'na 'alâ l-ardi illâ bi-idhnih, min sharri Iblîsa wa junûdihi wa atbâ'ihi wa ashyâ'ihi mina l-jinni wa l-ins. Ilâhî kun lanâ jârâ (3 fois) min sharrihim, jalla thanâ'uk, wa tabâraka smuk, wa lâ ilâha ghayruk",
    translation:
      "Allah est le plus grand, Allah est le plus grand, Allah est plus grand que toute Sa création. Allah est plus puissant que ce que je crains et redoute. Je cherche refuge auprès d'Allah — nulle divinité sauf Lui —, qui retient les sept cieux de tomber sur la terre sauf par Sa permission, contre le mal d'Iblîs, de ses armées, de ses suivants et de ses partisans, djinns et humains. Mon Dieu, sois notre protecteur contre leur mal (3 fois). Majestueuse est Ta louange, béni est Ton nom, et il n'y a pas de divinité autre que Toi.",
    translationStatus: "draft",
    repetitions: 1,
    explanation:
      "Texte de la ruqya fournie, adapté d'une parole d'Ibn 'Abbâs (et d'Ibn Mas'ûd) rapportée par Al-Bukhârî dans Al-Adab al-Mufrad, à dire devant un puissant dont on craint le mal. Dans l'original, on nomme la personne (« عبدك فلان ») et l'on dit « اللهم كن لي جارا » ; la formulation exacte est à comparer avec le livre.",
    merits: "",
    reference:
      "Source : Al-Adab al-Mufrad (Al-Bukhârî), parole d'Ibn 'Abbâs — numéro et texte à vérifier ⓘ",
    context: "Ouverture — contre Iblîs et ses troupes",
    propheticEvidenceType: "C",
    primarySource: "Al-Adab al-Mufrad",
    collection: "Al-Adab al-Mufrad",
    narrator: "'Abdullâh ibn 'Abbâs (رضي الله عنهما)",
    authenticityGrade: "Chaîne jugée authentique jusqu'au Compagnon (Al-Albânî) — à vérifier",
    authenticityGrader: "Al-Albânî",
    evidenceSummaryFr:
      "Parole d'un Compagnon, pas du Prophète ﷺ (type C), adaptée ici (Iblîs au lieu d'une personne nommée).",
    validationStatus: "needs_review",
  },
  {
    id: "ruqya-26",
    category: "ruqya",
    title: "Al-hamdu li-llâhi l-Kâfî… puis invoquer librement",
    titleAr: "الْحَمْدُ لِلَّهِ الْكَافِي",
    arabic:
      "الْحَمْدُ لِلَّهِ الْكَافِي، سُبْحَانَ اللَّهِ الْأَعْلَى، حَسْبِيَ اللَّهُ وَكَفَى، مَا شَاءَ اللَّهُ قَضَى، سَمِعَ اللَّهُ لِمَنْ دَعَا (ثُمَّ ادْعُ بِمَا شِئْتَ) سَمِعَ اللَّهُ لِمَنْ دَعَا، لَيْسَ مِنَ اللَّهِ مَلْجَأٌ، وَلَا وَرَاءَ اللَّهِ مُلْتَجَأٌ",
    phonetic:
      "Al-hamdu li-llâhi l-Kâfî, subhâna-llâhi l-A'lâ, hasbiya-llâhu wa kafâ, mâ shâ'a-llâhu qadâ, sami'a-llâhu liman da'â (puis invoquer ce que l'on veut) sami'a-llâhu liman da'â, laysa mina-llâhi malja', wa lâ warâ'a-llâhi multaja'",
    translation:
      "Louange à Allah qui suffit ; gloire à Allah le Très-Haut ; Allah me suffit, et cela suffit ; ce qu'Allah veut, Il le décrète ; Allah entend celui qui L'invoque (puis on invoque ce que l'on veut) ; Allah entend celui qui L'invoque. Il n'y a pas de refuge contre Allah, ni de refuge au-delà d'Allah.",
    translationStatus: "draft",
    repetitions: 1,
    explanation:
      "Formules de la ruqya fournie. Aucun hadith authentique n'a été trouvé pour cet enchaînement : ce sont des louanges et une invocation générales, permises (type E).",
    merits: "",
    reference: "Source : formules générales (pas de hadith identifié) ⓘ",
    context: "Ouverture — puis demander à Allah ce que l'on veut",
    propheticEvidenceType: "E",
    evidenceSummaryFr:
      "Aucune source prophétique identifiée ; louange et invocation générales (type E). À valider ou retirer.",
    validationStatus: "needs_review",
  },
  coran({
    id: "ruqya-27",
    title: "Je place ma confiance en Allah (11:56) et louange (17:111)",
    titleAr: "تَوَكَّلْتُ عَلَى اللَّهِ",
    ref: "Hûd 11:56 ; Al-Isrâ' 17:111",
    keys: ["11:56", "17:111"],
    arabic:
      "إِنِّي تَوَكَّلْتُ عَلَى اللَّهِ رَبِّي وَرَبِّكُم مَّا مِن دَابَّةٍ إِلَّا هُوَ آخِذٌ بِنَاصِيَتِهَا إِنَّ رَبِّي عَلَىٰ صِرَاطٍ مُّسْتَقِيمٍ•وَقُلِ الْحَمْدُ لِلَّهِ الَّذِي لَمْ يَتَّخِذْ وَلَدًا وَلَمْ يَكُن لَّهُ شَرِيكٌ فِي الْمُلْكِ وَلَمْ يَكُن لَّهُ وَلِيٌّ مِّنَ الذُّلِّ وَكَبِّرْهُ تَكْبِيرًا",
    phonetic:
      "Innî tawakkaltu 'alâ-llâhi rabbî wa rabbikum, mâ min dâbbatin illâ huwa âkhidhun bi-nâsiyatihâ, inna rabbî 'alâ sirâtin mustaqîm • Wa quli l-hamdu li-llâhi lladhî lam yattakhidh waladan wa lam yakun lahû sharîkun fî l-mulki wa lam yakun lahû waliyyun mina dh-dhulli wa kabbirhu takbîrâ",
    translation:
      "« Je place ma confiance en Allah, mon Seigneur et le vôtre. Il n'y a pas d'être vivant qu'Il ne tienne par son toupet. Mon Seigneur est certes sur un droit chemin. » — Et dis : « Louange à Allah qui ne S'est jamais attribué d'enfant, qui n'a point d'associé en la royauté et qui n'a jamais eu de protecteur contre l'humiliation. » Et proclame hautement Sa grandeur.",
    context: "Ouverture — la ruqya fournie disait « إن ربي على صراط مستقيم » deux fois",
  }),

  /* ---------- Versets (types 1 et 2) ---------- */
  coran({
    id: "ruqya-28",
    title: "Début d'Al-Baqara (2:1-5)",
    titleAr: "أَوَّلُ سُورَةِ الْبَقَرَةِ",
    ref: "Al-Baqara 2:1-5",
    keys: ["2:1", "2:2", "2:3", "2:4", "2:5"],
    arabic:
      "الٓمٓ•ذَٰلِكَ ٱلْكِتَٰبُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًۭى لِّلْمُتَّقِينَ•ٱلَّذِينَ يُؤْمِنُونَ بِٱلْغَيْبِ وَيُقِيمُونَ ٱلصَّلَوٰةَ وَمِمَّا رَزَقْنَٰهُمْ يُنفِقُونَ•وَٱلَّذِينَ يُؤْمِنُونَ بِمَآ أُنزِلَ إِلَيْكَ وَمَآ أُنزِلَ مِن قَبْلِكَ وَبِٱلْءَاخِرَةِ هُمْ يُوقِنُونَ•أُو۟لَٰٓئِكَ عَلَىٰ هُدًۭى مِّن رَّبِّهِمْ ۖ وَأُو۟لَٰٓئِكَ هُمُ ٱلْمُفْلِحُونَ",
    phonetic:
      "Alif Lâm Mîm • Dhâlika l-kitâbu lâ rayba fîh, hudan li-l-muttaqîn… (jusqu'à) wa ulâ'ika humu l-muflihûn",
    translation:
      "Alif, Lâm, Mim. C'est le Livre au sujet duquel il n'y a aucun doute, c'est un guide pour les pieux, qui croient à l'invisible et accomplissent la Salât et dépensent (dans l'obéissance à Allah), de ce que Nous leur avons attribué, Ceux qui croient à ce qui t'a été descendu (révélé) et à ce qui a été descendu avant toi et qui croient fermement à la vie future. Ceux-là sont sur le bon chemin de leur Seigneur, et ce sont eux qui réussissent (dans cette vie et dans la vie future).",
    context: "Après Al-Fâtiha",
    draft: false,
  }),
  coran({
    id: "ruqya-29",
    title: "La sorcellerie de Bâbil (2:102-105)",
    titleAr: "آيَاتُ السِّحْرِ مِنَ الْبَقَرَةِ",
    ref: "Al-Baqara 2:102-105",
    keys: ["2:102", "2:103", "2:104", "2:105"],
    arabic:
      "وَٱتَّبَعُوا۟ مَا تَتْلُوا۟ ٱلشَّيَٰطِينُ عَلَىٰ مُلْكِ سُلَيْمَٰنَ ۖ وَمَا كَفَرَ سُلَيْمَٰنُ وَلَٰكِنَّ ٱلشَّيَٰطِينَ كَفَرُوا۟ يُعَلِّمُونَ ٱلنَّاسَ ٱلسِّحْرَ وَمَآ أُنزِلَ عَلَى ٱلْمَلَكَيْنِ بِبَابِلَ هَٰرُوتَ وَمَٰرُوتَ ۚ وَمَا يُعَلِّمَانِ مِنْ أَحَدٍ حَتَّىٰ يَقُولَآ إِنَّمَا نَحْنُ فِتْنَةٌۭ فَلَا تَكْفُرْ ۖ فَيَتَعَلَّمُونَ مِنْهُمَا مَا يُفَرِّقُونَ بِهِۦ بَيْنَ ٱلْمَرْءِ وَزَوْجِهِۦ ۚ وَمَا هُم بِضَآرِّينَ بِهِۦ مِنْ أَحَدٍ إِلَّا بِإِذْنِ ٱللَّهِ ۚ وَيَتَعَلَّمُونَ مَا يَضُرُّهُمْ وَلَا يَنفَعُهُمْ ۚ وَلَقَدْ عَلِمُوا۟ لَمَنِ ٱشْتَرَىٰهُ مَا لَهُۥ فِى ٱلْءَاخِرَةِ مِنْ خَلَٰقٍۢ ۚ وَلَبِئْسَ مَا شَرَوْا۟ بِهِۦٓ أَنفُسَهُمْ ۚ لَوْ كَانُوا۟ يَعْلَمُونَ•وَلَوْ أَنَّهُمْ ءَامَنُوا۟ وَٱتَّقَوْا۟ لَمَثُوبَةٌۭ مِّنْ عِندِ ٱللَّهِ خَيْرٌۭ ۖ لَّوْ كَانُوا۟ يَعْلَمُونَ•يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تَقُولُوا۟ رَٰعِنَا وَقُولُوا۟ ٱنظُرْنَا وَٱسْمَعُوا۟ ۗ وَلِلْكَٰفِرِينَ عَذَابٌ أَلِيمٌۭ•مَّا يَوَدُّ ٱلَّذِينَ كَفَرُوا۟ مِنْ أَهْلِ ٱلْكِتَٰبِ وَلَا ٱلْمُشْرِكِينَ أَن يُنَزَّلَ عَلَيْكُم مِّنْ خَيْرٍۢ مِّن رَّبِّكُمْ ۗ وَٱللَّهُ يَخْتَصُّ بِرَحْمَتِهِۦ مَن يَشَآءُ ۚ وَٱللَّهُ ذُو ٱلْفَضْلِ ٱلْعَظِيمِ",
    phonetic:
      "Wa-ttaba'û mâ tatlû sh-shayâtînu 'alâ mulki Sulaymân… (jusqu'à) wa-llâhu dhû l-fadli l-'azîm",
    translation:
      "Et ils suivirent ce que les diables racontent contre le règne de Solayman. Alors que Solayman n'a jamais été mécréant mais bien les diables: ils enseignent aux gens la magie ainsi que ce qui est descendu aux deux anges Hârout et Mârout, à Babylone; mais ceux-ci n'enseignaient rien à personne, qu'ils n'aient dit d'abord: «Nous ne sommes rien qu'une tentation: ne sois pas mécréant» ils apprennent auprès d'eux ce qui sème la désunion entre l'homme et son épouse. Or ils ne sont capables de nuire à personne qu'avec la permission d'Allah. Et les gens apprennent ce qui leur nuit et ne leur est pas profitable. Et ils savent, très certainement, que celui qui acquiert [ce pouvoir] n'aura aucune part dans l'au-delà. Certes, quelle détestable marchandise pour laquelle ils ont vendu leurs âmes! Si seulement ils savaient! Et s'ils croyaient et vivaient en piété, une récompense de la part d'Allah serait certes meilleure. Si seulement ils savaient! O vous qui croyez! Ne dites pas: «Râ'inâ» (favorise-nous) mais dites: «Onzurnâ» (regarde-nous); et écoutez! Un châtiment douloureux sera pour les infidèles. Ni les mécréants parmi les gens du Livre, ni les Associateurs n'aiment qu'on fasse descendre sur vous un bienfait de la part de votre Seigneur, alors qu'Allah réserve à qui Il veut sa Miséricorde. Et c'est Allah le Détenteur de l'abondante grâce.",
    context: "Contre la sorcellerie",
    draft: false,
  }),
  coran({
    id: "ruqya-30",
    title: "Votre Dieu est un Dieu unique (2:163-164)",
    titleAr: "وَإِلَٰهُكُمْ إِلَٰهٌ وَاحِدٌ",
    ref: "Al-Baqara 2:163-164",
    keys: ["2:163", "2:164"],
    arabic:
      "وَإِلَهُكُمْ إِلَهٌ وَاحِدٌ لَّا إِلَهَ إِلَّا هُوَ الرَّحْمَنُ الرَّحِيمُ•إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ وَالْفُلْكِ الَّتِي تَجْرِي فِي الْبَحْرِ بِمَا يَنفَعُ النَّاسَ وَمَا أَنزَلَ اللَّهُ مِنَ السَّمَاءِ مِن مَّاءٍ فَأَحْيَا بِهِ الْأَرْضَ بَعْدَ مَوْتِهَا وَبَثَّ فِيهَا مِن كُلِّ دَابَّةٍ وَتَصْرِيفِ الرِّيَاحِ وَالسَّحَابِ الْمُسَخَّرِ بَيْنَ السَّمَاءِ وَالْأَرْضِ لَآيَاتٍ لِّقَوْمٍ يَعْقِلُونَ",
    phonetic:
      "Wa ilâhukum ilâhun wâhid, lâ ilâha illâ huwa r-Rahmânu r-Rahîm • Inna fî khalqi s-samâwâti wa l-ard… (jusqu'à) la-âyâtin li-qawmin ya'qilûn",
    translation:
      "Et votre Divinité est une divinité unique. Pas de divinité à part Lui, le Tout Miséricordieux, le Très Miséricordieux. Dans la création des cieux et de la terre, dans l'alternance de la nuit et du jour, dans le navire qui vogue en mer chargé de ce qui est utile aux gens, dans l'eau qu'Allah fait descendre du ciel, par laquelle Il rend la vie à la terre une fois morte et y répand des bêtes de toute espèce, dans la variation des vents et dans les nuages soumis entre le ciel et la terre, il y a certes des signes pour des gens qui raisonnent.",
    context: "Après Âyat al-Kursî",
  }),
  coran({
    id: "ruqya-31",
    title: "Allah atteste (3:18-19)",
    titleAr: "شَهِدَ اللَّهُ",
    ref: "Âl 'Imrân 3:18-19",
    keys: ["3:18", "3:19"],
    arabic:
      "شَهِدَ اللَّهُ أَنَّهُ لَا إِلَهَ إِلَّا هُوَ وَالْمَلَائِكَةُ وَأُوْلُوا الْعِلْمِ قَائِمًا بِالْقِسْطِ لَا إِلَهَ إِلَّا هُوَ الْعَزِيزُ الْحَكِيمُ•إِنَّ الدِّينَ عِنْدَ اللَّهِ الْإِسْلَامُ وَمَا اخْتَلَفَ الَّذِينَ أُوتُوا الْكِتَابَ إِلَّا مِنْ بَعْدِ مَا جَاءَهُمُ الْعِلْمُ بَغْيًا بَيْنَهُمْ وَمَنْ يَكْفُرْ بِآيَاتِ اللَّهِ فَإِنَّ اللَّهَ سَرِيعُ الْحِسَابِ",
    phonetic: "Shahida-llâhu annahû lâ ilâha illâ huwa… (jusqu'à) fa-inna-llâha sarî'u l-hisâb",
    translation:
      "Allah atteste, et aussi les Anges et les doués de science, qu'il n'y a point de divinité à part Lui, Celui qui maintient la justice. Point de divinité à part Lui, le Puissant, le Sage. Certes, la religion acceptée d'Allah, c'est l'Islam. Ceux auxquels le Livre a été apporté ne se sont disputés, par jalousie entre eux, qu'après avoir reçu la science. Et quiconque ne croit pas aux signes d'Allah… alors Allah est prompt à demander compte.",
    context: "Attestation de l'unicité",
  }),
  coran({
    id: "ruqya-32",
    title: "Votre Seigneur a créé les cieux (7:54-56)",
    titleAr: "إِنَّ رَبَّكُمُ اللَّهُ",
    ref: "Al-A'râf 7:54-56",
    keys: ["7:54", "7:55", "7:56"],
    arabic:
      "إِنَّ رَبَّكُمُ اللَّهُ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ فِي سِتَّةِ أَيَّامٍ ثُمَّ اسْتَوَى عَلَى الْعَرْشِ يُغْشِي اللَّيْلَ النَّهَارَ يَطْلُبُهُ حَثِيثًا وَالشَّمْسَ وَالْقَمَرَ وَالنُّجُومَ مُسَخَّرَاتٍ بِأَمْرِهِ أَلَا لَهُ الْخَلْقُ وَالْأَمْرُ تَبَارَكَ اللَّهُ رَبُّ الْعَالَمِينَ•ادْعُوا رَبَّكُمْ تَضَرُّعًا وَخُفْيَةً إِنَّهُ لَا يُحِبُّ الْمُعْتَدِينَ•وَلَا تُفْسِدُوا فِي الْأَرْضِ بَعْدَ إِصْلَاحِهَا وَادْعُوهُ خَوْفًا وَطَمَعًا إِنَّ رَحْمَتَ اللَّهِ قَرِيبٌ مِّنَ الْمُحْسِنِينَ",
    phonetic:
      "Inna rabbakumu-llâhu lladhî khalaqa s-samâwâti wa l-ard… (jusqu'à) inna rahmata-llâhi qarîbun mina l-muhsinîn",
    translation:
      "Votre Seigneur, c'est Allah, qui a créé les cieux et la terre en six jours, puis S'est établi sur le Trône. Il couvre le jour de la nuit, qui le poursuit sans relâche ; le soleil, la lune et les étoiles sont soumis à Son ordre. La création et le commandement n'appartiennent qu'à Lui. Béni soit Allah, Seigneur de l'Univers ! Invoquez votre Seigneur avec humilité et en secret : Il n'aime pas les transgresseurs. Et ne semez pas la corruption sur la terre après qu'elle a été réformée ; invoquez-Le avec crainte et espoir : la miséricorde d'Allah est proche des bienfaisants.",
    context: "Grandeur du Créateur",
  }),
  coran({
    id: "ruqya-33",
    title: "Le bâton de Moïse (7:117-122)",
    titleAr: "أَنْ أَلْقِ عَصَاكَ",
    ref: "Al-A'râf 7:117-122",
    keys: ["7:117", "7:118", "7:119", "7:120", "7:121", "7:122"],
    arabic:
      "وَأَوْحَيْنَا إِلَى مُوسَى أَنْ أَلْقِ عَصَاكَ فَإِذَا هِيَ تَلْقَفُ مَا يَأْفِكُونَ•فَوَقَعَ الْحَقُّ وَبَطَلَ مَا كَانُوا يَعْمَلُونَ•فَغُلِبُوا هُنَالِكَ وَانقَلَبُوا صَاغِرِينَ•وَأُلْقِيَ السَّحَرَةُ سَاجِدِينَ•قَالُوا آمَنَّا بِرَبِّ الْعَالَمِينَ•رَبِّ مُوسَى وَهَارُونَ",
    phonetic:
      "Wa awhaynâ ilâ Mûsâ an alqi 'asâk, fa-idhâ hiya talqafu mâ ya'fikûn… (jusqu'à) rabbi Mûsâ wa Hârûn",
    translation:
      "Et Nous révélâmes à Moïse : « Jette ton bâton. » Et voilà qu'il se mit à engloutir ce qu'ils avaient fabriqué. Ainsi la vérité se manifesta et ce qu'ils firent fut vain. Ils furent alors vaincus et se retrouvèrent humiliés. Et les magiciens tombèrent prosternés. Ils dirent : « Nous croyons au Seigneur de l'Univers, le Seigneur de Moïse et d'Aaron. »",
    context: "Contre la sorcellerie — répéter les versets 118, 120 et 121",
  }),
  coran({
    id: "ruqya-34",
    title: "Allah annulera la magie (10:81-82)",
    titleAr: "إِنَّ اللَّهَ سَيُبْطِلُهُ",
    ref: "Yûnus 10:81-82",
    keys: ["10:81", "10:82"],
    arabic:
      "فَلَمَّا أَلْقَوْا قَالَ مُوسَى مَا جِئْتُم بِهِ السِّحْرُ إِنَّ اللَّهَ سَيُبْطِلُهُ إِنَّ اللَّهَ لَا يُصْلِحُ عَمَلَ الْمُفْسِدِينَ•وَيُحِقُّ اللَّهُ الْحَقَّ بِكَلِمَاتِهِ وَلَوْ كَرِهَ الْمُجْرِمُونَ",
    phonetic:
      "Fa-lammâ alqaw qâla Mûsâ mâ ji'tum bihi s-sihr, inna-llâha sa-yubtiluh… (jusqu'à) wa law kariha l-mujrimûn",
    translation:
      "Lorsqu'ils eurent jeté, Moïse dit : « Ce que vous avez produit, c'est de la magie. Allah l'annulera. Allah ne fait certes pas prospérer l'œuvre des corrupteurs. Et Allah, par Ses paroles, fera triompher la vérité, quelque répulsion qu'en aient les criminels. »",
    context: "Contre la sorcellerie — répéter les deux versets",
  }),
  coran({
    id: "ruqya-35",
    title: "Le magicien ne réussit pas (20:69)",
    titleAr: "وَلَا يُفْلِحُ السَّاحِرُ حَيْثُ أَتَى",
    ref: "Tâ-Hâ 20:69",
    keys: ["20:69"],
    arabic:
      "وَأَلْقِ مَا فِي يَمِينِكَ تَلْقَفْ مَا صَنَعُوا إِنَّمَا صَنَعُوا كَيْدُ سَاحِرٍ وَلَا يُفْلِحُ السَّاحِرُ حَيْثُ أَتَى",
    phonetic:
      "Wa alqi mâ fî yamînika talqaf mâ sana'û, innamâ sana'û kaydu sâhir, wa lâ yuflihu s-sâhiru haythu atâ",
    translation:
      "Jette ce qui est dans ta main droite : cela engloutira ce qu'ils ont fabriqué. Ce qu'ils ont fabriqué n'est qu'une ruse de magicien, et le magicien ne réussit pas, où qu'il aille.",
    context: "Contre la sorcellerie — à répéter",
  }),
  coran({
    id: "ruqya-36",
    title: "Pensiez-vous avoir été créés sans but ? (23:115-118)",
    titleAr: "أَفَحَسِبْتُمْ أَنَّمَا خَلَقْنَاكُمْ عَبَثًا",
    ref: "Al-Mu'minûn 23:115-118",
    keys: ["23:115", "23:116", "23:117", "23:118"],
    arabic:
      "أَفَحَسِبْتُمْ أَنَّمَا خَلَقْنَاكُمْ عَبَثًا وَأَنَّكُمْ إِلَيْنَا لَا تُرْجَعُونَ•فَتَعَالَى اللَّهُ الْمَلِكُ الْحَقُّ لَا إِلَهَ إِلَّا هُوَ رَبُّ الْعَرْشِ الْكَرِيمِ•وَمَن يَدْعُ مَعَ اللَّهِ إِلَهًا آخَرَ لَا بُرْهَانَ لَهُ بِهِ فَإِنَّمَا حِسَابُهُ عِندَ رَبِّهِ إِنَّهُ لَا يُفْلِحُ الْكَافِرُونَ•وَقُل رَّبِّ اغْفِرْ وَارْحَمْ وَأَنتَ خَيْرُ الرَّاحِمِينَ",
    phonetic:
      "A-fa-hasibtum annamâ khalaqnâkum 'abathan… (jusqu'à) wa qur rabbi-ghfir wa-rham wa anta khayru r-râhimîn",
    translation:
      "Pensiez-vous que Nous vous avions créés sans but, et que vous ne seriez pas ramenés vers Nous ? Que soit exalté Allah, le vrai Souverain ! Pas de divinité en dehors de Lui, le Seigneur du Trône noble. Et quiconque invoque avec Allah une autre divinité, sans avoir de preuve évidente, aura à en rendre compte à son Seigneur. En vérité, les mécréants ne réussiront pas. Et dis : « Seigneur, pardonne et fais miséricorde ; Tu es le meilleur des miséricordieux. »",
    context: "Fin d'Al-Mu'minûn — répéter le verset 118",
  }),
  coran({
    id: "ruqya-37",
    title: "Les rangés en rangs (37:1-10)",
    titleAr: "وَالصَّافَّاتِ صَفًّا",
    ref: "As-Sâffât 37:1-10",
    keys: ["37:1", "37:2", "37:3", "37:4", "37:5", "37:6", "37:7", "37:8", "37:9", "37:10"],
    arabic:
      "وَالصَّافَّاتِ صَفًّا•فَالزَّاجِرَاتِ زَجْرًا•فَالتَّالِيَاتِ ذِكْرًا•إِنَّ إِلَهَكُمْ لَوَاحِدٌ•رَبُّ السَّمَاوَاتِ وَالْأَرْضِ وَمَا بَيْنَهُمَا وَرَبُّ الْمَشَارِقِ•إِنَّا زَيَّنَّا السَّمَاءَ الدُّنْيَا بِزِينَةٍ الْكَوَاكِبِ•وَحِفْظًا مِّن كُلِّ شَيْطَانٍ مَّارِدٍ•لَا يَسَّمَّعُونَ إِلَى الْمَلَإِ الْأَعْلَى وَيُقْذَفُونَ مِن كُلِّ جَانِبٍ•دُحُورًا وَلَهُمْ عَذَابٌ وَاصِبٌ•إِلَّا مَنْ خَطِفَ الْخَطْفَةَ فَأَتْبَعَهُ شِهَابٌ ثَاقِبٌ",
    phonetic:
      "Wa s-sâffâti saffâ • Fa z-zâjirâti zajrâ • Fa t-tâliyâti dhikrâ… (jusqu'à) fa-atba'ahû shihâbun thâqib",
    translation:
      "Par ceux qui sont rangés en rangs, par ceux qui poussent avec force, par ceux qui récitent le rappel : votre Dieu est en vérité unique, le Seigneur des cieux et de la terre et de ce qui est entre eux, et Seigneur des Levants. Nous avons paré le ciel le plus proche d'une parure : les étoiles, afin de le protéger contre tout diable rebelle. Ils ne peuvent écouter l'assemblée suprême, car ils sont harcelés de tout côté, et refoulés ; ils ont un châtiment perpétuel. Sauf celui qui saisit au vol quelque information : un météore transperçant le poursuit alors.",
    context: "Contre les démons — répéter les versets 4, 7 et 8",
  }),
  coran({
    id: "ruqya-38",
    title: "Les djinns écoutent le Coran (46:29-32)",
    titleAr: "وَإِذْ صَرَفْنَا إِلَيْكَ نَفَرًا مِّنَ الْجِنِّ",
    ref: "Al-Ahqâf 46:29-32",
    keys: ["46:29", "46:30", "46:31", "46:32"],
    arabic:
      "وَإِذْ صَرَفْنَا إِلَيْكَ نَفَرًا مِّنَ الْجِنِّ يَسْتَمِعُونَ الْقُرْآنَ فَلَمَّا حَضَرُوهُ قَالُوا أَنصِتُوا فَلَمَّا قُضِيَ وَلَّوْا إِلَى قَوْمِهِم مُّنذِرِينَ•قَالُوا يَا قَوْمَنَا إِنَّا سَمِعْنَا كِتَابًا أُنزِلَ مِن بَعْدِ مُوسَى مُصَدِّقًا لِّمَا بَيْنَ يَدَيْهِ يَهْدِي إِلَى الْحَقِّ وَإِلَى طَرِيقٍ مُّسْتَقِيمٍ•يَا قَوْمَنَا أَجِيبُوا دَاعِيَ اللَّهِ وَآمِنُوا بِهِ يَغْفِرْ لَكُم مِّن ذُنُوبِكُمْ وَيُجِرْكُم مِّنْ عَذَابٍ أَلِيمٍ•وَمَن لَّا يُجِبْ دَاعِيَ اللَّهِ فَلَيْسَ بِمُعْجِزٍ فِي الْأَرْضِ وَلَيْسَ لَهُ مِن دُونِهِ أَوْلِيَاءُ أُوْلَئِكَ فِي ضَلَالٍ مُّبِينٍ",
    phonetic:
      "Wa idh sarafnâ ilayka nafaran mina l-jinni yastami'ûna l-Qur'ân… (jusqu'à) ulâ'ika fî dalâlin mubîn",
    translation:
      "Et lorsque Nous dirigeâmes vers toi une troupe de djinns pour qu'ils écoutent le Coran ; quand ils furent présents, ils dirent : « Écoutez attentivement » ; puis, quand ce fut terminé, ils retournèrent à leur peuple en avertisseurs. Ils dirent : « Ô notre peuple, nous venons d'entendre un Livre descendu après Moïse, confirmant ce qui l'a précédé ; il guide vers la vérité et vers un chemin droit. Ô notre peuple, répondez à celui qui appelle à Allah et croyez en Lui : Il vous pardonnera une partie de vos péchés et vous protégera d'un châtiment douloureux. » Et quiconque ne répond pas à celui qui appelle à Allah ne saura échapper à Sa puissance sur terre, et il n'aura pas de protecteurs en dehors de Lui. Ceux-là sont dans un égarement évident.",
    context: "Pour les djinns — répéter les versets 29, 30 et 31",
  }),
  coran({
    id: "ruqya-39",
    title: "Ô djinns et humains (55:33-36)",
    titleAr: "يَا مَعْشَرَ الْجِنِّ وَالْإِنسِ",
    ref: "Ar-Rahmân 55:33-36",
    keys: ["55:33", "55:34", "55:35", "55:36"],
    arabic:
      "يَا مَعْشَرَ الْجِنِّ وَالْإِنسِ إِنِ اسْتَطَعْتُمْ أَن تَنفُذُوا مِنْ أَقْطَارِ السَّمَاوَاتِ وَالْأَرْضِ فَانفُذُوا لَا تَنفُذُونَ إِلَّا بِسُلْطَانٍ•فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ•يُرْسَلُ عَلَيْكُمَا شُوَاظٌ مِّن نَّارٍ وَنُحَاسٌ فَلَا تَنتَصِرَانِ•فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ",
    phonetic:
      "Yâ ma'shara l-jinni wa l-ins… • Fa-bi-ayyi âlâ'i rabbikumâ tukadhdhibân • Yursalu 'alaykumâ shuwâzun min nârin wa nuhâs… • Fa-bi-ayyi âlâ'i rabbikumâ tukadhdhibân",
    translation:
      "Ô assemblée des djinns et des humains ! Si vous pouvez sortir des confins des cieux et de la terre, alors sortez-en. Mais vous ne pourrez en sortir qu'à l'aide d'un pouvoir. Lequel donc des bienfaits de votre Seigneur nierez-vous ? Il sera lancé contre vous un jet de flamme et de fumée, et vous ne serez pas secourus. Lequel donc des bienfaits de votre Seigneur nierez-vous ?",
    context: "Pour les djinns — répéter les versets 33, 34 et 35",
  }),
  coran({
    id: "ruqya-40",
    title: "Fin d'Al-Hashr (59:21-24)",
    titleAr: "لَوْ أَنزَلْنَا هَٰذَا الْقُرْآنَ عَلَىٰ جَبَلٍ",
    ref: "Al-Hashr 59:21-24",
    keys: ["59:21", "59:22", "59:23", "59:24"],
    arabic:
      "لَوْ أَنزَلْنَا هَذَا الْقُرْآنَ عَلَى جَبَلٍ لَّرَأَيْتَهُ خَاشِعًا مُّتَصَدِّعًا مِّنْ خَشْيَةِ اللَّهِ وَتِلْكَ الْأَمْثَالُ نَضْرِبُهَا لِلنَّاسِ لَعَلَّهُمْ يَتَفَكَّرُونَ•هُوَ اللَّهُ الَّذِي لَا إِلَهَ إِلَّا هُوَ عَالِمُ الْغَيْبِ وَالشَّهَادَةِ هُوَ الرَّحْمَنُ الرَّحِيمُ•هُوَ اللَّهُ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ سُبْحَانَ اللَّهِ عَمَّا يُشْرِكُونَ•هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ لَهُ الْأَسْمَاءُ الْحُسْنَى يُسَبِّحُ لَهُ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ وَهُوَ الْعَزِيزُ الْحَكِيمُ",
    phonetic: "Law anzalnâ hâdhâ l-Qur'âna 'alâ jabal… (jusqu'à) wa huwa l-'Azîzu l-Hakîm",
    translation:
      "Si Nous avions fait descendre ce Coran sur une montagne, tu l'aurais vue s'humilier et se fendre par crainte d'Allah. Et ces paraboles, Nous les citons aux gens afin qu'ils réfléchissent. C'est Lui, Allah. Nulle divinité autre que Lui, le Connaisseur de l'invisible et du visible. C'est Lui, le Tout Miséricordieux, le Très Miséricordieux. C'est Lui, Allah. Nulle divinité autre que Lui ; le Souverain, le Pur, la Paix, le Rassurant, le Prédominant, le Tout Puissant, le Contraignant, l'Orgueilleux. Gloire à Allah ! Il transcende ce qu'ils Lui associent. C'est Lui Allah, le Créateur, Celui qui donne un commencement à toute chose, le Formateur. À Lui les plus beaux noms. Tout ce qui est dans les cieux et la terre Le glorifie. Et c'est Lui le Puissant, le Sage.",
    context: "Les plus beaux noms — répéter les versets 21 et 22",
  }),
  coran({
    id: "ruqya-41",
    title: "Début d'Al-Jinn (72:1-9)",
    titleAr: "قُلْ أُوحِيَ إِلَيَّ",
    ref: "Al-Jinn 72:1-9",
    keys: ["72:1", "72:2", "72:3", "72:4", "72:5", "72:6", "72:7", "72:8", "72:9"],
    arabic:
      "قُلْ أُوحِيَ إِلَيَّ أَنَّهُ اسْتَمَعَ نَفَرٌ مِّنَ الْجِنِّ فَقَالُوا إِنَّا سَمِعْنَا قُرْآنًا عَجَبًا•يَهْدِي إِلَى الرُّشْدِ فَآمَنَّا بِهِ وَلَن نُّشْرِكَ بِرَبِّنَا أَحَدًا•وَأَنَّهُ تَعَالَى جَدُّ رَبِّنَا مَا اتَّخَذَ صَاحِبَةً وَلَا وَلَدًا•وَأَنَّهُ كَانَ يَقُولُ سَفِيهُنَا عَلَى اللَّهِ شَطَطًا•وَأَنَّا ظَنَنَّا أَن لَّن تَقُولَ الْإِنسُ وَالْجِنُّ عَلَى اللَّهِ كَذِبًا•وَأَنَّهُ كَانَ رِجَالٌ مِّنَ الْإِنسِ يَعُوذُونَ بِرِجَالٍ مِّنَ الْجِنِّ فَزَادُوهُمْ رَهَقًا•وَأَنَّهُمْ ظَنُّوا كَمَا ظَنَنتُمْ أَن لَّن يَبْعَثَ اللَّهُ أَحَدًا•وَأَنَّا لَمَسْنَا السَّمَاءَ فَوَجَدْنَاهَا مُلِئَتْ حَرَسًا شَدِيدًا وَشُهُبًا•وَأَنَّا كُنَّا نَقْعُدُ مِنْهَا مَقَاعِدَ لِلسَّمْعِ فَمَن يَسْتَمِعِ الْآنَ يَجِدْ لَهُ شِهَابًا رَّصَدًا",
    phonetic:
      "Qul ûhiya ilayya annahu stama'a nafarun mina l-jinn… (jusqu'à) yajid lahû shihâban rasadâ",
    translation:
      "Dis : « Il m'a été révélé qu'un groupe de djinns prêtèrent l'oreille, puis dirent : “Nous avons certes entendu une Lecture merveilleuse, qui guide vers la droiture. Nous y avons cru, et nous n'associerons jamais personne à notre Seigneur. En vérité, notre Seigneur — que Sa grandeur soit exaltée — ne S'est donné ni compagne, ni enfant. Notre insensé disait des extravagances contre Allah. Et nous pensions que ni les humains ni les djinns ne sauraient jamais proférer de mensonge contre Allah. Or, il y avait parmi les humains des hommes qui cherchaient protection auprès d'hommes parmi les djinns, mais cela ne fit qu'accroître leur détresse. Et ils avaient pensé, comme vous l'avez pensé, qu'Allah ne ressusciterait jamais personne. Nous avons tâté le ciel et nous l'avons trouvé plein d'une forte garde et de bolides. Nous y prenions place pour écouter ; mais quiconque écoute maintenant trouve contre lui un bolide aux aguets.” »",
    context: "Pour les djinns — répéter tout le passage",
  }),

  /* ---------- Duʿāʾ prophétiques (types 1 et 3) ---------- */
  {
    id: "ruqya-42",
    category: "ruqya",
    title: "As'alu-llâha l-'Azîm (7 fois)",
    titleAr: "أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ",
    arabic: "أَسْأَلُ اللَّهَ الْعَظِيمَ، رَبَّ الْعَرْشِ الْعَظِيمِ، أَنْ يَشْفِيَكَ",
    phonetic: "As'alu-llâha l-'Azîm, rabba l-'arshi l-'azîm, an yashfiyak",
    translation: "Je demande à Allah l'Immense, Seigneur du Trône immense, de te guérir.",
    translationStatus: "draft",
    repetitions: 7,
    explanation:
      "Ibn 'Abbâs rapporte que le Prophète ﷺ a dit : « Celui qui rend visite à un malade dont le terme n'est pas arrivé, et dit auprès de lui sept fois : As'alu-llâha l-'Azîm, rabba l-'arshi l-'azîm, an yashfiyak, Allah le guérira. » La ruqya fournie disait « أن يشفينا » (nous guérir) : le texte du hadith est repris ici.",
    merits: "",
    reference: "Source : Sunan Abî Dâwûd 3106 ; Sunan at-Tirmidhî 2083 ⓘ",
    context: "Auprès d'un malade — sept fois",
    propheticEvidenceType: "A",
    primarySource: "Sunan Abî Dâwûd",
    collection: "Sunan Abî Dâwûd",
    hadithNumber: "3106",
    narrator: "'Abdullâh ibn 'Abbâs (رضي الله عنهما)",
    authenticityGrade: "Hasan gharîb (At-Tirmidhî) ; Sahih (Al-Albânî) — à vérifier",
    authenticityGrader: "At-Tirmidhî, Al-Albânî",
    evidenceSummaryFr: "Parole du Prophète ﷺ (type A) ; « sept fois » est dans le hadith.",
    validationStatus: "needs_review",
  },
  {
    id: "ruqya-43",
    category: "ruqya",
    title: "Bismi-llâhi yubrîk (ruqya de Jibrîl, version de 'Â'isha)",
    titleAr: "بِاسْمِ اللَّهِ يُبْرِيكَ",
    arabic:
      "بِاسْمِ اللَّهِ يُبْرِيكَ، وَمِنْ كُلِّ دَاءٍ يَشْفِيكَ، وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ، وَشَرِّ كُلِّ ذِي عَيْنٍ",
    phonetic:
      "Bismi-llâhi yubrîk, wa min kulli dâ'in yashfîk, wa min sharri hâsidin idhâ hasad, wa sharri kulli dhî 'ayn",
    translation:
      "Au nom d'Allah, qu'Il te rétablisse ; de toute maladie qu'Il te guérisse, du mal de l'envieux quand il envie, et du mal de tout porteur de mauvais œil.",
    translationStatus: "draft",
    repetitions: 1,
    explanation:
      "'Â'isha rapporte que lorsque le Messager d'Allah ﷺ tombait malade, Jibrîl lui faisait la ruqya en disant ces paroles. La ruqya fournie disait « الله يبرينا… يشفينا » : le texte du hadith est repris ici.",
    merits: "",
    reference: "Source : Sahih Muslim 2185 ⓘ",
    context: "Contre la maladie, l'envie et le mauvais œil",
    propheticEvidenceType: "B",
    primarySource: "Sahih Muslim",
    collection: "Sahih Muslim",
    hadithNumber: "2185",
    narrator: "'Â'isha (رضي الله عنها)",
    authenticityGrade: "Sahih (recueil authentique par consensus)",
    authenticityGrader: "Muslim",
    evidenceSummaryFr: "Ruqya de Jibrîl pour le Prophète ﷺ (type B).",
    validationStatus: "needs_review",
  },
];

/** Toutes les fiches Ruqya (recherche, favoris, partage). */
export const ruqyaAdhkar: Dhikr[] = [...base, ...ajouts];

const byId = new Map(ruqyaAdhkar.map((d) => [d.id, d]));
const pick = (...n: number[]): Dhikr[] => n.map((i) => byId.get(`ruqya-${i}`)!);

/** Type 2 : الرقية بآيات القرآن الكريم — dans l'ordre de la ruqya fournie. */
const RUQYA_CORAN = pick(
  1,
  28,
  29,
  10,
  30,
  11,
  31,
  32,
  33,
  34,
  35,
  36,
  37,
  38,
  39,
  40,
  41,
  2,
  3,
  4,
  12,
);
/** Type 3 : الرقية بالأدعية النبوية. */
const RUQYA_DOUAS = pick(42, 5, 43, 7, 6, 8, 9, 13);
/** Ouverture de la ruqya complète (louange, ṣalāt, demandes de refuge). */
const RUQYA_OUVERTURE = pick(14, 15, 16, 17, 18, 19, 20, 21, 9, 8, 22, 23, 24, 25, 26, 27);

export interface RuqyaType {
  id: string;
  label: string;
  ar: string;
  list: Dhikr[];
}

/** Les 3 types de ruqya, proposés au tap sur la tuile « Ruqya ». */
export const RUQYA_TYPES: RuqyaType[] = [
  {
    id: "ruqya-complete",
    label: "Ruqya complète : Coran et duʿāʾ",
    ar: "الرقية الشرعية من كتاب الله والأدعية النبوية",
    // 8 et 9 sont déjà dans l'ouverture : pas répétés à la fin.
    list: [
      ...RUQYA_OUVERTURE,
      ...RUQYA_CORAN,
      ...RUQYA_DOUAS.filter((d) => !RUQYA_OUVERTURE.includes(d)),
    ],
  },
  {
    id: "ruqya-coran",
    label: "Ruqya par les versets du Coran",
    ar: "الرقية بآيات القرآن الكريم",
    list: RUQYA_CORAN,
  },
  {
    id: "ruqya-douas",
    label: "Ruqya par les duʿāʾ du Prophète ﷺ",
    ar: "الرقية بالأدعية النبوية",
    list: RUQYA_DOUAS,
  },
];
