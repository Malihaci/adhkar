/**
 * Hadiths courts d'Al-Bukhārī et de Muslim ajoutés à la rotation « Un hadith
 * à retenir » de l'accueil (en plus de `hadith-court.ts` et des hadiths
 * d'an-Nawawī rapportés par Al-Bukhārī ou Muslim).
 *
 * Textes copiés de public/data/bukhari.json et muslim.json (fawazahmed0/
 * hadith-api ; traduction française : traducteur non identifié). Arabe : le
 * matn seul, sans la chaîne de transmission. Numéro de Muslim : celui de
 * Muḥammad Fuʾād ʿAbd al-Bāqī. Aucune explication ajoutée.
 */
export interface HadithAccueil {
  id: string;
  book: "bukhari" | "muslim";
  /** Numéro dans l'édition source (public/data). */
  n: number;
  /** Référence affichée, ex. « Al-Bukhārī 6114 », « Muslim 2999 ». */
  label: string;
  ar: string;
  fr: string;
}

export const HADITHS_ACCUEIL: HadithAccueil[] = [
  {
    "id": "bukhari-71",
    "book": "bukhari",
    "n": 71,
    "label": "Al-Bukhārī 71",
    "ar": "مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ، وَإِنَّمَا أَنَا قَاسِمٌ وَاللَّهُ يُعْطِي، وَلَنْ تَزَالَ هَذِهِ الأُمَّةُ قَائِمَةً عَلَى أَمْرِ اللَّهِ لاَ يَضُرُّهُمْ مَنْ خَالَفَهُمْ حَتَّى يَأْتِيَ أَمْرُ اللَّهِ",
    "fr": "Rapporté par Muawiya : J’ai entendu le Messager d’Allah (ﷺ) dire : « Si Allah veut du bien à une personne, Il lui fait comprendre la religion. Je ne fais que distribuer, mais le don vient d’Allah. (Et souvenez-vous) que cette communauté (les vrais musulmans) continuera à suivre strictement les enseignements d’Allah et ils ne seront pas blessés par ceux qui prennent un autre chemin jusqu’à ce que l’ordre d’Allah (le Jour du Jugement) soit établi. »"
  },
  {
    "id": "bukhari-6114",
    "book": "bukhari",
    "n": 6114,
    "label": "Al-Bukhārī 6114",
    "ar": "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ",
    "fr": "Rapporté par Abu Huraira : Le Messager d'Allah (ﷺ) a dit : « Le fort n’est pas celui qui l’emporte sur les autres par sa force, mais celui qui sait se maîtriser lorsqu’il est en colère. »"
  },
  {
    "id": "bukhari-6412",
    "book": "bukhari",
    "n": 6412,
    "label": "Al-Bukhārī 6412",
    "ar": "نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ، الصِّحَّةُ وَالْفَرَاغُ",
    "fr": "Rapporté par Ibn `Abbas : Le Prophète (ﷺ) a dit : « Il y a deux bienfaits dont beaucoup de gens se laissent tromper : la santé et le temps libre. »"
  },
  {
    "id": "bukhari-6416",
    "book": "bukhari",
    "n": 6416,
    "label": "Al-Bukhārī 6416",
    "ar": "كُنْ فِي الدُّنْيَا كَأَنَّكَ غَرِيبٌ، أَوْ عَابِرُ سَبِيلٍ",
    "fr": "Rapporté par Mujahid : `Abdullah bin `Umar a dit : Le Messager d’Allah (ﷺ) m’a pris par l’épaule et a dit : « Sois dans ce monde comme un étranger ou un voyageur. » Le rapporteur a ajouté : Ibn `Umar disait : « Si tu survis jusqu’au soir, ne t’attends pas à vivre jusqu’au matin, et si tu survis jusqu’au matin, ne t’attends pas à vivre jusqu’au soir. Tire profit de ta santé avant la maladie, et de ta vie avant la mort. »"
  },
  {
    "id": "bukhari-6465",
    "book": "bukhari",
    "n": 6465,
    "label": "Al-Bukhārī 6465",
    "ar": "سُئِلَ النَّبِيُّ صلى الله عليه وسلم أَىُّ الأَعْمَالِ أَحَبُّ إِلَى اللَّهِ قَالَ أَدْوَمُهَا وَإِنْ قَلَّ. وَقَالَ اكْلَفُوا مِنَ الأَعْمَالِ مَا تُطِيقُونَ",
    "fr": "Rapporté par `Aisha : On a demandé au Prophète (ﷺ) : Quelles sont les actions les plus aimées d'Allah ? Il a répondu : Les actions régulières et constantes, même si elles sont peu nombreuses. Il a ajouté : Ne vous engagez que dans les actions que vous pouvez accomplir"
  },
  {
    "id": "bukhari-6406",
    "book": "bukhari",
    "n": 6406,
    "label": "Al-Bukhārī 6406",
    "ar": "كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ، سُبْحَانَ اللَّهِ الْعَظِيمِ، سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    "fr": "Rapporté par Abu Huraira : Le Prophète ﷺ a dit : « Il y a deux expressions très faciles à dire, mais très lourdes dans la balance et très aimées du Tout Miséricordieux (Allah) : ‘Subhan Allah Al-`Azim’ et ‘Subhan Allah wa bihamdihi’. »"
  },
  {
    "id": "bukhari-6407",
    "book": "bukhari",
    "n": 6407,
    "label": "Al-Bukhārī 6407",
    "ar": "مَثَلُ الَّذِي يَذْكُرُ رَبَّهُ وَالَّذِي لاَ يَذْكُرُ مَثَلُ الْحَىِّ وَالْمَيِّتِ",
    "fr": "Rapporté par Abu Musa : Le Prophète ﷺ a dit : « L’exemple de celui qui fait les louanges de son Seigneur (Allah) comparé à celui qui ne les fait pas, est comme celui d’un être vivant comparé à un mort. »"
  },
  {
    "id": "bukhari-10",
    "book": "bukhari",
    "n": 10,
    "label": "Al-Bukhārī 10",
    "ar": "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ، وَالْمُهَاجِرُ مَنْ هَجَرَ مَا نَهَى اللَّهُ عَنْهُ",
    "fr": "Rapporté par 'Abdullah bin 'Amr : Le Prophète (ﷺ) a dit : Un musulman est celui qui ne fait de mal à aucun autre musulman, ni par ses paroles ni par ses actes. Et un Muhajir (émigrant) est celui qui abandonne tout ce qu'Allah a interdit"
  },
  {
    "id": "bukhari-39",
    "book": "bukhari",
    "n": 39,
    "label": "Al-Bukhārī 39",
    "ar": "إِنَّ الدِّينَ يُسْرٌ، وَلَنْ يُشَادَّ الدِّينَ أَحَدٌ إِلاَّ غَلَبَهُ، فَسَدِّدُوا وَقَارِبُوا وَأَبْشِرُوا، وَاسْتَعِينُوا بِالْغَدْوَةِ وَالرَّوْحَةِ وَشَىْءٍ مِنَ الدُّلْجَةِ",
    "fr": "Rapporté par Abu Huraira : Le Prophète (ﷺ) a dit : « La religion est très facile et celui qui se complique trop la vie dans sa pratique religieuse ne pourra pas continuer ainsi. Donc, ne soyez pas extrêmes, essayez plutôt de vous rapprocher de la perfection et réjouissez-vous car vous serez récompensés ; et puisez de la force en adorant Allah le matin, l’après-midi et pendant les dernières heures de la nuit. »"
  },
  {
    "id": "bukhari-2446",
    "book": "bukhari",
    "n": 2446,
    "label": "Al-Bukhārī 2446",
    "ar": "الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا",
    "fr": "Rapporté par Abu Musa : Le Prophète (ﷺ) a dit : « Un croyant envers un autre croyant est comme un bâtiment dont les différentes parties se soutiennent les unes les autres. » Le Prophète (ﷺ) a alors joint ses mains en croisant les doigts"
  },
  {
    "id": "bukhari-6021",
    "book": "bukhari",
    "n": 6021,
    "label": "Al-Bukhārī 6021",
    "ar": "كُلُّ مَعْرُوفٍ صَدَقَةٌ",
    "fr": "Rapporté par Jabir bin `Abdullah : Le Prophète (ﷺ) a dit : « Encourager tout ce qui est bien est une aumône (Sadaqa). »"
  },
  {
    "id": "bukhari-6125",
    "book": "bukhari",
    "n": 6125,
    "label": "Al-Bukhārī 6125",
    "ar": "يَسِّرُوا وَلاَ تُعَسِّرُوا، وَسَكِّنُوا وَلاَ تُنَفِّرُوا",
    "fr": "Rapporté par Anas bin Malik : Le Prophète (ﷺ) a dit : « Rendez les choses faciles pour les gens, ne les rendez pas difficiles, rassurez-les (en leur annonçant de bonnes nouvelles) et ne les repoussez pas. »"
  },
  {
    "id": "bukhari-6013",
    "book": "bukhari",
    "n": 6013,
    "label": "Al-Bukhārī 6013",
    "ar": "مَنْ لاَ يَرْحَمُ لاَ يُرْحَمُ",
    "fr": "Rapporté par Jarir bin `Abdullah : Le Prophète (ﷺ) a dit : « Celui qui n’est pas miséricordieux envers les autres ne recevra pas de miséricorde. »"
  },
  {
    "id": "bukhari-6117",
    "book": "bukhari",
    "n": 6117,
    "label": "Al-Bukhārī 6117",
    "ar": "الْحَيَاءُ لاَ يَأْتِي إِلاَّ بِخَيْرٍ",
    "fr": "Rapporté par Abu As-Sawar Al-Adawi : `Imran bin Husain a dit : Le Prophète (ﷺ) a dit : « La pudeur (haya’) n’apporte que du bien. » Bashir bin Ka`b a alors dit : « Il est écrit dans le livre de la sagesse : la pudeur mène à la dignité ; la pudeur mène à la tranquillité. » `Imran lui a répondu : « Je te rapporte la parole du Messager d’Allah (ﷺ) et toi, tu me parles de ton livre (de sagesse) ? »"
  },
  {
    "id": "bukhari-1417",
    "book": "bukhari",
    "n": 1417,
    "label": "Al-Bukhārī 1417",
    "ar": "اتَّقُوا النَّارَ وَلَوْ بِشِقِّ تَمْرَةٍ",
    "fr": "Rapporté par `Adi bin Hatim : J'ai entendu le Prophète (ﷺ) dire : « Protégez-vous du Feu de l'Enfer, même en donnant la moitié d'une datte en aumône. »"
  },
  {
    "id": "bukhari-6133",
    "book": "bukhari",
    "n": 6133,
    "label": "Al-Bukhārī 6133",
    "ar": "لاَ يُلْدَغُ الْمُؤْمِنُ مِنْ جُحْرٍ وَاحِدٍ مَرَّتَيْنِ",
    "fr": "Rapporté par Abu Huraira : Le Prophète (ﷺ) a dit : « Un croyant ne se fait pas piquer deux fois par le même trou. »"
  },
  {
    "id": "bukhari-2447",
    "book": "bukhari",
    "n": 2447,
    "label": "Al-Bukhārī 2447",
    "ar": "الظُّلْمُ ظُلُمَاتٌ يَوْمَ الْقِيَامَةِ",
    "fr": "Rapporté par Ibn ‘Umar : Le Prophète (ﷺ) a dit : « L’injustice sera une obscurité le Jour de la Résurrection. »"
  },
  {
    "id": "bukhari-6064",
    "book": "bukhari",
    "n": 6064,
    "label": "Al-Bukhārī 6064",
    "ar": "إِيَّاكُمْ وَالظَّنَّ، فَإِنَّ الظَّنَّ أَكْذَبُ الْحَدِيثِ، وَلاَ تَحَسَّسُوا، وَلاَ تَجَسَّسُوا، وَلاَ تَحَاسَدُوا، وَلاَ تَدَابَرُوا، وَلاَ تَبَاغَضُوا، وَكُونُوا عِبَادَ اللَّهِ إِخْوَانًا",
    "fr": "Rapporté par Abu Huraira : Le Prophète (ﷺ) a dit : « Méfiez-vous des soupçons, car le soupçon est le pire des mensonges. Ne cherchez pas les défauts des autres, ne vous espionnez pas, ne soyez pas jaloux les uns des autres, ne vous coupez pas les uns des autres, ne vous détestez pas. Ô serviteurs d’Allah ! Soyez frères comme Allah vous l’a ordonné. »"
  },
  {
    "id": "bukhari-2444",
    "book": "bukhari",
    "n": 2444,
    "label": "Al-Bukhārī 2444",
    "ar": "انْصُرْ أَخَاكَ ظَالِمًا أَوْ مَظْلُومًا. قَالُوا يَا رَسُولَ اللَّهِ هَذَا نَنْصُرُهُ مَظْلُومًا، فَكَيْفَ نَنْصُرُهُ ظَالِمًا قَالَ تَأْخُذُ فَوْقَ يَدَيْهِ",
    "fr": "Rapporté par Anas : Le Messager d’Allah (ﷺ) a dit : « Aide ton frère, qu’il soit injuste ou victime d’injustice. » Les gens ont demandé : « Ô Messager d’Allah (ﷺ) ! Il est normal de l’aider s’il est victime, mais comment l’aider s’il est injuste ? » Le Prophète (ﷺ) a dit : « En l’empêchant de commettre l’injustice. »"
  },
  {
    "id": "bukhari-6487",
    "book": "bukhari",
    "n": 6487,
    "label": "Al-Bukhārī 6487",
    "ar": "حُجِبَتِ النَّارُ بِالشَّهَوَاتِ، وَحُجِبَتِ الْجَنَّةُ بِالْمَكَارِهِ",
    "fr": "Rapporté par Abu Huraira : Le Messager d’Allah (ﷺ) a dit : « Le Feu (de l’Enfer) est entouré de toutes sortes de désirs et de passions, tandis que le Paradis est entouré de choses difficiles ou désagréables. »"
  },
  {
    "id": "bukhari-3484",
    "book": "bukhari",
    "n": 3484,
    "label": "Al-Bukhārī 3484",
    "ar": "إِنَّ مِمَّا أَدْرَكَ النَّاسُ مِنْ كَلاَمِ النُّبُوَّةِ إِذَا لَمْ تَسْتَحِي فَاصْنَعْ مَا شِئْتَ",
    "fr": "Rapporté par Abu Mus'ud : Le Prophète (ﷺ) a dit : Parmi les paroles des prophètes que les gens ont retenues, il y a : « Si tu n’as pas honte, fais ce que tu veux. »"
  },
  {
    "id": "bukhari-6478",
    "book": "bukhari",
    "n": 6478,
    "label": "Al-Bukhārī 6478",
    "ar": "إِنَّ الْعَبْدَ لَيَتَكَلَّمُ بِالْكَلِمَةِ مِنْ رِضْوَانِ اللَّهِ لاَ يُلْقِي لَهَا بَالاً، يَرْفَعُ اللَّهُ بِهَا دَرَجَاتٍ، وَإِنَّ الْعَبْدَ لَيَتَكَلَّمُ بِالْكَلِمَةِ مِنْ سَخَطِ اللَّهِ لاَ يُلْقِي لَهَا بَالاً يَهْوِي بِهَا فِي جَهَنَّمَ",
    "fr": "Rapporté par Abu Huraira : Le Prophète (ﷺ) a dit : « Un serviteur (d’Allah) peut dire une parole qui plaît à Allah sans y accorder d’importance, et grâce à cela, Allah l’élèvera en degrés. Un serviteur (d’Allah) peut aussi prononcer une parole (sans y faire attention) qui déplaît à Allah, et à cause de cela, il sera jeté en Enfer. »"
  },
  {
    "id": "muslim-6774",
    "book": "muslim",
    "n": 6774,
    "label": "Muslim 2664",
    "ar": "الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ وَفِي كُلٍّ خَيْرٌ احْرِصْ عَلَى مَا يَنْفَعُكَ وَاسْتَعِنْ بِاللَّهِ وَلاَ تَعْجِزْ وَإِنْ أَصَابَكَ شَىْءٌ فَلاَ تَقُلْ لَوْ أَنِّي فَعَلْتُ كَانَ كَذَا وَكَذَا. وَلَكِنْ قُلْ قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ فَإِنَّ لَوْ تَفْتَحُ عَمَلَ الشَّيْطَانِ",
    "fr": "Rapporté par Abu Huraira رضي الله عنه : Le Messager d’Allah ﷺ a dit : « Le croyant fort est meilleur et plus aimé d’Allah que le croyant faible, mais il y a du bien en chacun. Recherche ce qui t’est bénéfique (dans l’au-delà), demande l’aide d’Allah et ne te décourage pas. Si un malheur t’arrive, ne dis pas : “Si je n’avais pas fait ceci, cela ne serait pas arrivé”, mais dis : “Allah a fait ce qu’Il avait décidé.” Car le “si” ouvre la porte au diable. »"
  },
  {
    "id": "muslim-7500",
    "book": "muslim",
    "n": 7500,
    "label": "Muslim 2999",
    "ar": "عَجَبًا لأَمْرِ الْمُؤْمِنِ إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ وَلَيْسَ ذَاكَ لأَحَدٍ إِلاَّ لِلْمُؤْمِنِ إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ",
    "fr": "Rapporté par Suhaib رضي الله عنه : Le Messager d’Allah ﷺ a dit : « Les affaires du croyant sont étonnantes, car tout ce qui lui arrive est un bien pour lui, et cela n’est vrai que pour le croyant. S’il lui arrive quelque chose de plaisant, il remercie (Allah), et c’est un bien pour lui. S’il lui arrive un malheur et qu’il patiente, c’est aussi un bien pour lui. »"
  },
  {
    "id": "muslim-6592",
    "book": "muslim",
    "n": 6592,
    "label": "Muslim 2588",
    "ar": "مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ وَمَا زَادَ اللَّهُ عَبْدًا بِعَفْوٍ إِلاَّ عِزًّا وَمَا تَوَاضَعَ أَحَدٌ لِلَّهِ إِلاَّ رَفَعَهُ اللَّهُ",
    "fr": "Rapporté par Abu Huraira : Le Messager d’Allah ﷺ a dit : « L’aumône ne diminue pas la richesse, personne ne pardonne à autrui sans qu’Allah n’augmente son honneur, et personne ne s’humilie pour Allah sans qu’Allah n’élève son rang. »"
  },
  {
    "id": "muslim-267",
    "book": "muslim",
    "n": 267,
    "label": "Muslim 91",
    "ar": "لاَ يَدْخُلُ الْجَنَّةَ مَنْ كَانَ فِي قَلْبِهِ مِثْقَالُ ذَرَّةٍ مِنْ كِبْرٍ",
    "fr": "Rapporté par ‘Abdullah : Le Messager d’Allah ﷺ a dit : « Celui qui a dans son cœur ne serait-ce qu’un grain de moutarde d’orgueil n’entrera pas au Paradis. »"
  },
  {
    "id": "muslim-7417",
    "book": "muslim",
    "n": 7417,
    "label": "Muslim 2956",
    "ar": "الدُّنْيَا سِجْنُ الْمُؤْمِنِ وَجَنَّةُ الْكَافِرِ",
    "fr": "Rapporté par Abu Huraira رضي الله عنه : Le Messager d’Allah ﷺ a dit : « La vie d’ici-bas est une prison pour le croyant et un paradis pour le non-croyant. »"
  },
  {
    "id": "muslim-6601",
    "book": "muslim",
    "n": 6601,
    "label": "Muslim 2593",
    "ar": "يَا عَائِشَةُ إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ وَيُعْطِي عَلَى الرِّفْقِ مَا لاَ يُعْطِي عَلَى الْعُنْفِ وَمَا لاَ يُعْطِي عَلَى مَا سِوَاهُ",
    "fr": "Rapporté par Aïsha (l’épouse du Messager d’Allah ﷺ) رضي الله عنها : Le Messager d’Allah ﷺ a dit : « Aïsha, Allah est vraiment doux et Il aime la douceur. Il accorde par la douceur ce qu’Il n’accorde pas par la violence, ni par quoi que ce soit d’autre. »"
  },
  {
    "id": "muslim-6576",
    "book": "muslim",
    "n": 6576,
    "label": "Muslim 2578",
    "ar": "اتَّقُوا الظُّلْمَ فَإِنَّ الظُّلْمَ ظُلُمَاتٌ يَوْمَ الْقِيَامَةِ وَاتَّقُوا الشُّحَّ فَإِنَّ الشُّحَّ أَهْلَكَ مَنْ كَانَ قَبْلَكُمْ حَمَلَهُمْ عَلَى أَنْ سَفَكُوا دِمَاءَهُمْ وَاسْتَحَلُّوا مَحَارِمَهُمْ",
    "fr": "Rapporté par Jabir ibn Abdullah رضي الله عنه : Le Messager d’Allah ﷺ a dit : « Méfiez-vous de l’injustice, car l’injustice sera une obscurité le Jour de la Résurrection. Méfiez-vous aussi de l’avarice, car l’avarice a détruit ceux qui vous ont précédés : elle les a poussés à verser le sang et à rendre licite ce qui leur était interdit. »"
  },
  {
    "id": "muslim-6586",
    "book": "muslim",
    "n": 6586,
    "label": "Muslim 2586",
    "ar": "مَثَلُ الْمُؤْمِنِينَ فِي تَوَادِّهِمْ وَتَرَاحُمِهِمْ وَتَعَاطُفِهِمْ مَثَلُ الْجَسَدِ إِذَا اشْتَكَى مِنْهُ عُضْوٌ تَدَاعَى لَهُ سَائِرُ الْجَسَدِ بِالسَّهَرِ وَالْحُمَّى",
    "fr": "Rapporté par Nu’man ibn Bashir : Le Messager d’Allah ﷺ a dit : « Les croyants, dans leur amour, leur affection et leur compassion mutuels, sont comme un seul corps : si un membre souffre, tout le corps souffre à cause de l’insomnie et de la fièvre. »"
  },
  {
    "id": "muslim-4223",
    "book": "muslim",
    "n": 4223,
    "label": "Muslim 1631",
    "ar": "إِذَا مَاتَ الإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلاَّ مِنْ ثَلاَثَةٍ إِلاَّ مِنْ صَدَقَةٍ جَارِيَةٍ أَوْ عِلْمٍ يُنْتَفَعُ بِهِ أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ",
    "fr": "Rapporté par Abu Huraira رضي الله عنه : Le Messager d’Allah ﷺ a dit : « Quand une personne meurt, ses actions s’arrêtent, sauf pour trois choses : une aumône continue, un savoir dont les gens profitent, ou un enfant pieux qui prie pour lui (le défunt). »"
  },
  {
    "id": "muslim-6690",
    "book": "muslim",
    "n": 6690,
    "label": "Muslim 2626",
    "ar": "لاَ تَحْقِرَنَّ مِنَ الْمَعْرُوفِ شَيْئًا وَلَوْ أَنْ تَلْقَى أَخَاكَ بِوَجْهٍ طَلْقٍ",
    "fr": "Rapporté par Abu Dharr رضي الله عنه : Le Messager d’Allah ﷺ m’a dit : « Ne considère jamais un acte de bien comme insignifiant, même si c’est simplement de rencontrer ton frère avec le sourire. »"
  }
];
