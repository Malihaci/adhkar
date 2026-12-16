/**
 * Douas et hadiths authentiques proposés sur l'accueil (« Doua du moment »).
 *
 * Choix éditorial : uniquement des invocations qui NE figurent PAS déjà dans
 * les adhkār du matin / du soir de l'application, tirées du Coran, des deux Sahīh
 * (Al-Bukhārī, Muslim) ou des Sunan dont le degré « sahīh » est indiqué. Chaque entrée porte sa source et une courte explication
 * (quand la dire / ce qu'elle signifie). Aucune formule n'est reconstruite.
 */

import { ALL_ADHKAR } from "@/data/adhkar-occasions";
import { livreAdhkar } from "@/data/adhkar-livre";
import { livreAdhkar2 } from "@/data/adhkar-livre-2";

export interface DuaMoment {
  id: string;
  kind: "dua" | "hadith";
  arabic: string;
  french: string;
  /** Références (collection + numéro, degré si hors Sahīh). */
  source: string;
  /** Pour un hadith : le Compagnon qui l'a rapporté. */
  narrator?: string;
  /** Quand la dire, ou ce que cela signifie. */
  note: string;
  /** Pour un hadith : une invocation authentique en lien avec son thème. */
  dua?: { arabic: string; french: string; source: string };
  /** Gestes concrets à mettre en pratique dans la journée. */
  actions?: string[];
  /** Catégorie de l'adhkār de l'application (si l'entrée en vient). */
  category?: string;
  /** Pourquoi cette entrée est proposée maintenant (« Pour le matin »…). */
  reason?: string;
}

export const DUAS_DU_MOMENT: DuaMoment[] = [
  {
    id: "rabbana-atina",
    kind: "dua",
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    french:
      "Notre Seigneur, accorde-nous une belle part ici-bas, une belle part dans l'au-delà, et protège-nous du châtiment du Feu.",
    source: "Coran 2:201 · Al-Bukhārī 6389 · Muslim 2690",
    note: "C'était l'invocation que le Prophète ﷺ répétait le plus (selon Anas). Elle réunit le bien de ce monde et celui de l'au-delà ; on peut la dire à tout moment.",
  },
  {
    id: "huda-tuqa",
    kind: "dua",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى",
    french:
      "Ô Allah, je Te demande la bonne direction, la piété, la chasteté et l'indépendance (de ne dépendre que de Toi).",
    source: "Muslim 2721",
    note: "Invocation du Prophète ﷺ. Elle demande l'essentiel : guidance, piété, pureté et suffisance. À dire à tout moment.",
  },
  {
    id: "sharh-sadr",
    kind: "dua",
    arabic: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي",
    french: "Seigneur, ouvre-moi la poitrine et facilite-moi ma tâche.",
    source: "Coran 20:25-26",
    note: "Invocation de Mūsā (ﷺ) avant d'affronter Pharaon. Utile avant une tâche difficile, un examen ou une prise de parole.",
  },
  {
    id: "zidni-ilma",
    kind: "dua",
    arabic: "رَبِّ زِدْنِي عِلْمًا",
    french: "Seigneur, augmente mon savoir.",
    source: "Coran 20:114",
    note: "Allah l'ordonne à Son Prophète ﷺ. À dire avant d'étudier, d'apprendre ou de lire le Coran.",
  },
  {
    id: "musarrif",
    kind: "dua",
    arabic: "اللَّهُمَّ مُصَرِّفَ الْقُلُوبِ صَرِّفْ قُلُوبَنَا عَلَى طَاعَتِكَ",
    french: "Ô Allah, Toi qui diriges les cœurs, oriente nos cœurs vers Ton obéissance.",
    source: "Muslim 2654",
    note: "Invocation du Prophète ﷺ : le cœur est entre les doigts du Miséricordieux. À dire à tout moment.",
  },
  {
    id: "aslih-li-dini",
    kind: "dua",
    arabic:
      "اللَّهُمَّ أَصْلِحْ لِي دِينِي الَّذِي هُوَ عِصْمَةُ أَمْرِي، وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي، وَأَصْلِحْ لِي آخِرَتِي الَّتِي فِيهَا مَعَادِي، وَاجْعَلِ الْحَيَاةَ زِيَادَةً لِي فِي كُلِّ خَيْرٍ، وَاجْعَلِ الْمَوْتَ رَاحَةً لِي مِنْ كُلِّ شَرٍّ",
    french:
      "Ô Allah, améliore ma religion, qui est la sauvegarde de toute mon affaire ; améliore ma vie ici-bas, où est ma subsistance ; améliore mon au-delà, où est mon retour ; fais de la vie un surcroît de bien pour moi et de la mort un repos loin de tout mal.",
    source: "Muslim 2720",
    note: "Invocation complète du Prophète ﷺ pour le bien de la religion, de ce monde et de l'au-delà. À dire à tout moment.",
  },
  {
    id: "niyyat",
    kind: "hadith",
    arabic: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى",
    french:
      "Les actes ne valent que par les intentions, et chacun n'obtient que ce qu'il a eu l'intention de faire.",
    source: "Al-Bukhārī 1 · Muslim 1907",
    narrator: "ʿUmar ibn al-Khaṭṭāb",
    note: "Hadith fondamental. Bon réflexe au début de la journée : renouveler son intention pour Allah avant ses actes, y compris ses lectures et ses adhkār.",
    dua: {
      arabic: "رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ",
      french: "Notre Seigneur, accepte ceci de notre part ! Car c'est Toi l'Audient, l'Omniscient.",
      source: "Coran 2:127",
    },
  },
  {
    id: "kalimatan",
    kind: "hadith",
    arabic:
      "كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
    french:
      "Deux paroles légères sur la langue, lourdes dans la balance, aimées du Miséricordieux : « Gloire et louange à Allah, gloire à Allah le Magnifique ».",
    source: "Al-Bukhārī 6406 · Muslim 2694",
    narrator: "Abū Hurayra",
    note: "Un dhikr très simple à répéter dans la journée, en marchant ou en attendant : très léger à dire, très lourd en récompense.",
    dua: {
      arabic: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
      french: "Ô Allah, aide-moi à T'évoquer, à Te remercier et à bien T'adorer.",
      source: "Abū Dāwūd 1522 · An-Nasāʾī 1303 (sahīh)",
    },
  },
  {
    id: "adwamuha",
    kind: "hadith",
    arabic: "أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ",
    french: "Les actes les plus aimés d'Allah sont les plus réguliers, même s'ils sont peu nombreux.",
    source: "Al-Bukhārī 6464 · Muslim 783",
    narrator: "ʿĀʾisha",
    note: "Encouragement à la régularité : mieux vaut peu, chaque jour, que beaucoup rarement (Wird, adhkār, prières).",
    dua: {
      arabic: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً إِنَّكَ أَنتَ الْوَهَّابُ",
      french: "Notre Seigneur, ne laisse pas dévier nos cœurs après que Tu nous as guidés, et accorde-nous Ta miséricorde : c'est Toi le Grand Donateur.",
      source: "Coran 3:8",
    },
  },
  {
    id: "khayrukum",
    kind: "hadith",
    arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
    french: "Les meilleurs d'entre vous sont ceux qui apprennent le Coran et l'enseignent.",
    source: "Al-Bukhārī 5027",
    narrator: "ʿUthmān ibn ʿAffān",
    note: "Un rappel du mérite d'apprendre le Coran et de le transmettre, même un seul verset.",
    dua: {
      arabic: "رَبِّ زِدْنِي عِلْمًا",
      french: "Seigneur, augmente mon savoir.",
      source: "Coran 20:114",
    },
  },
  {
    id: "yuhibbu-li-akhihi",
    kind: "hadith",
    arabic: "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
    french:
      "Aucun de vous ne croit vraiment tant qu'il n'aime pas pour son frère ce qu'il aime pour lui-même.",
    source: "Al-Bukhārī 13 · Muslim 45",
    narrator: "Anas ibn Mālik",
    note: "La foi complète passe par le bon comportement envers les autres : vouloir pour eux le bien qu'on veut pour soi.",
    dua: {
      arabic: "رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِلَّذِينَ آمَنُوا رَبَّنَا إِنَّكَ رَءُوفٌ رَّحِيمٌ",
      french: "Notre Seigneur, pardonne-nous ainsi qu'à nos frères qui nous ont précédés dans la foi, et ne mets dans nos cœurs aucune rancœur envers ceux qui ont cru. Notre Seigneur, Tu es Compatissant et Miséricordieux.",
      source: "Coran 59:10",
    },
  },
  {
    id: "talab-ilm",
    kind: "hadith",
    arabic:
      "مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ",
    french:
      "Quiconque emprunte un chemin pour y chercher une science, Allah lui facilite grâce à cela un chemin vers le Paradis.",
    source: "Muslim 2699",
    narrator: "Abū Hurayra",
    note: "Mérite de la quête du savoir : y compris le tadabbur (méditation du Coran) et l'étude de sa religion.",
    dua: {
      arabic: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي",
      french: "Seigneur, ouvre-moi la poitrine et facilite-moi ma tâche.",
      source: "Coran 20:25-26",
    },
  },
  {
    id: "salat-ashr",
    kind: "hadith",
    arabic: "مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْرًا",
    french: "Quiconque prie une fois sur moi, Allah priera dix fois sur lui.",
    source: "Muslim 408",
    narrator: "Abū Hurayra",
    note: "Mérite de la prière sur le Prophète ﷺ, que l'on multiplie surtout le vendredi.",
    dua: {
      arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
      french: "Ô Allah, prie sur Muhammad et sur la famille de Muhammad comme Tu as prié sur la famille d'Ibrāhīm. Tu es Digne de louange et de gloire.",
      source: "Al-Bukhārī 6357",
    },
  },
  {
    id: "hawqala",
    kind: "dua",
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    french: "Il n'y a de force ni de puissance qu'en Allah.",
    source: "Al-Bukhārī 4205 · Muslim 2704",
    note: "Le Prophète ﷺ l'a décrite comme un trésor du Paradis. À dire dans la difficulté ou quand une tâche dépasse nos forces.",
  },
  {
    id: "hasbunallah",
    kind: "dua",
    arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    french: "Allah nous suffit, et quel excellent garant !",
    source: "Coran 3:173 · Al-Bukhārī 4563",
    note: "Paroles d'Ibrāhīm (ﷺ) quand il fut jeté dans le feu, et des Compagnons face à la peur. À dire en cas de crainte ou d'épreuve.",
  },
  {
    id: "ihtimam",
    kind: "dua",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ",
    french:
      "Ô Allah, je cherche refuge auprès de Toi contre le souci et la tristesse, l'impuissance et la paresse, l'avarice et la lâcheté, le poids des dettes et la domination des hommes.",
    source: "Al-Bukhārī 6369",
    note: "Invocation que le Prophète ﷺ faisait très souvent. À dire en cas d'inquiétude, de tristesse ou de dette.",
  },
  {
    id: "adhab-qabr",
    kind: "dua",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَمِنْ عَذَابِ جَهَنَّمَ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ",
    french:
      "Ô Allah, je cherche refuge auprès de Toi contre le châtiment de la tombe, contre le châtiment de l'Enfer, contre les épreuves de la vie et de la mort, et contre le mal de l'épreuve de l'Antéchrist (Al-Masīh ad-Dajjāl).",
    source: "Muslim 588",
    note: "Le Prophète ﷺ ordonnait de la dire à la fin du tachahhud, avant le salām de la prière.",
  },
  {
    id: "khayr-aw-yasmut",
    kind: "hadith",
    arabic: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
    french: "Que celui qui croit en Allah et au Jour dernier dise du bien ou qu'il se taise.",
    source: "Al-Bukhārī 6018 · Muslim 47",
    narrator: "Abū Hurayra",
    note: "Règle d'or de la parole : avant de parler, se demander si cela est un bien, sinon garder le silence.",
    dua: {
      arabic: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي يَفْقَهُوا قَوْلِي",
      french: "Seigneur, ouvre-moi la poitrine, facilite-moi ma tâche, et dénoue le nœud de ma langue afin qu'ils comprennent ma parole.",
      source: "Coran 20:25-28",
    },
  },
  {
    id: "shadid-ghadab",
    kind: "hadith",
    arabic: "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ",
    french: "Le fort n'est pas celui qui terrasse les autres, le fort est celui qui se maîtrise lorsqu'il est en colère.",
    source: "Al-Bukhārī 6114 · Muslim 2609",
    narrator: "Abū Hurayra",
    note: "La vraie force est la maîtrise de soi. À se rappeler au moment où la colère monte.",
    dua: {
      arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
      french: "Je cherche refuge auprès d'Allah contre Satan le banni.",
      source: "Al-Bukhārī 6115 · Muslim 2610",
    },
  },
  {
    id: "nasiha",
    kind: "hadith",
    arabic: "الدِّينُ النَّصِيحَةُ",
    french: "La religion, c'est la sincérité (le bon conseil).",
    source: "Muslim 55",
    narrator: "Tamīm ad-Dārī",
    note: "Être sincère envers Allah, Son Livre, Son Messager ﷺ, les dirigeants des musulmans et les gens en général.",
    dua: {
      arabic: "رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا",
      french: "Notre Seigneur, accorde-nous une miséricorde de Ta part et assure-nous la droiture dans notre affaire.",
      source: "Coran 18:10",
    },
  },
  {
    id: "qulub",
    kind: "hadith",
    arabic: "إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ، وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ",
    french: "Allah ne regarde ni vos apparences ni vos biens, mais Il regarde vos cœurs et vos actes.",
    source: "Muslim 2564",
    narrator: "Abū Hurayra",
    note: "Ce qui compte devant Allah, c'est la sincérité du cœur et la qualité des actes, pas l'apparence ni la richesse.",
    dua: {
      arabic: "اللَّهُمَّ مُصَرِّفَ الْقُلُوبِ صَرِّفْ قُلُوبَنَا عَلَى طَاعَتِكَ",
      french: "Ô Allah, Toi qui diriges les cœurs, oriente nos cœurs vers Ton obéissance.",
      source: "Muslim 2654",
    },
  },
  {
    id: "amr-mu-min",
    kind: "hadith",
    arabic:
      "عَجَبًا لِأَمْرِ الْمُؤْمِنِ إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ، وَلَيْسَ ذَاكَ لِأَحَدٍ إِلَّا لِلْمُؤْمِنِ: إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ",
    french:
      "Comme l'affaire du croyant est étonnante : tout est un bien pour lui, et cela n'appartient qu'au croyant. S'il lui arrive une joie, il remercie, et c'est un bien pour lui ; s'il lui arrive un malheur, il patiente, et c'est un bien pour lui.",
    source: "Muslim 2999",
    narrator: "Ṣuhayb ar-Rūmī",
    note: "Dans la joie comme dans l'épreuve, le croyant gagne : par la gratitude ou par la patience.",
    dua: {
      arabic: "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ",
      french: "Seigneur, inspire-moi de remercier Ton bienfait dont Tu m'as comblé ainsi que mes parents, et d'accomplir une bonne œuvre que Tu agrées.",
      source: "Coran 27:19",
    },
  },
  {
    id: "afuww",
    kind: "dua",
    arabic: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
    french: "Ô Allah, Tu es Pardonneur et Tu aimes le pardon : pardonne-moi.",
    source: "At-Tirmidhī 3513 (sahīh) · Ibn Māja 3850",
    note: "ʿĀʾisha demanda quoi dire si elle rencontrait la nuit du Destin : le Prophète ﷺ lui enseigna cette invocation. Surtout dans les dernières nuits du Ramadan, mais permise en tout temps.",
  },
  {
    id: "yunus",
    kind: "dua",
    arabic: "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
    french: "Il n'y a de divinité que Toi ! Gloire à Toi ! J'étais vraiment du nombre des injustes.",
    source: "Coran 21:87 · At-Tirmidhī 3505 (sahīh)",
    note: "Invocation de Yūnus (ﷺ) dans le ventre de la baleine. Le Prophète ﷺ a dit qu'aucun musulman ne l'invoque pour une affaire sans qu'Allah l'exauce. À dire dans l'épreuve.",
  },
  {
    id: "aini-ala-dhikrik",
    kind: "dua",
    arabic: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    french: "Ô Allah, aide-moi à T'évoquer, à Te remercier et à bien T'adorer.",
    source: "Abū Dāwūd 1522 · An-Nasāʾī 1303 (sahīh)",
    note: "Le Prophète ﷺ la recommanda à Muʿādh : à dire à la fin de chaque prière.",
  },
  {
    id: "dua-ibada",
    kind: "hadith",
    arabic: "الدُّعَاءُ هُوَ الْعِبَادَةُ",
    french: "L'invocation, c'est l'adoration.",
    source: "Abū Dāwūd 1479 · At-Tirmidhī 2969 (sahīh)",
    narrator: "An-Nuʿmān ibn Bashīr",
    note: "Invoquer Allah est en soi un acte d'adoration : ne pas hésiter à Lui demander, grand ou petit.",
    dua: {
      arabic: "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ",
      french: "Seigneur, fais de moi quelqu'un qui accomplit assidûment la prière, ainsi que de ma descendance. Notre Seigneur, accepte mon invocation.",
      source: "Coran 14:40",
    },
  },
  {
    id: "tahur",
    kind: "hadith",
    arabic: "الطُّهُورُ شَطْرُ الْإِيمَانِ",
    french: "La purification est la moitié de la foi.",
    source: "Muslim 223",
    narrator: "Abū Mālik al-Ashʿarī",
    note: "Rappel de l'importance de la pureté (ablutions, propreté) pour la prière et la vie du croyant.",
  },
  {
    id: "kalima-tayyiba",
    kind: "hadith",
    arabic: "الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ",
    french: "La bonne parole est une aumône.",
    source: "Al-Bukhārī 2989 · Muslim 1009",
    narrator: "Abū Hurayra",
    note: "Un mot gentil, un conseil, un salut : tout bien fait aux autres est une aumône, même sans argent.",
  },
  {
    id: "dalla-ala-khayr",
    kind: "hadith",
    arabic: "مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ",
    french: "Celui qui guide vers un bien aura une récompense semblable à celle de celui qui l'accomplit.",
    source: "Muslim 1893",
    narrator: "Abū Masʿūd al-Anṣārī",
    note: "Encourage à indiquer, partager et transmettre le bien : l'application peut en faire partie.",
  },
  {
    id: "muslim-salima",
    kind: "hadith",
    arabic: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ",
    french: "Le musulman est celui dont les musulmans sont à l'abri de la langue et de la main.",
    source: "Al-Bukhārī 10 · Muslim 40",
    narrator: "ʿAbdullāh ibn ʿAmr",
    note: "Définition du bon musulman par son comportement : ne pas blesser par la parole ni par les actes.",
  },
  {
    id: "la-taghdab",
    kind: "hadith",
    arabic: "لَا تَغْضَبْ",
    french: "Ne te mets pas en colère.",
    source: "Al-Bukhārī 6116",
    narrator: "Abū Hurayra",
    note: "Un homme demanda au Prophète ﷺ de lui donner un conseil : il répéta plusieurs fois « Ne te mets pas en colère ».",
  },
  {
    id: "baradayn",
    kind: "hadith",
    arabic: "مَنْ صَلَّى الْبَرْدَيْنِ دَخَلَ الْجَنَّةَ",
    french: "Celui qui accomplit les deux prières fraîches (Fajr et ʿAsr) entrera au Paradis.",
    source: "Al-Bukhārī 574 · Muslim 635",
    narrator: "Abū Mūsā al-Ashʿarī",
    note: "Mérite de préserver la prière de l'aube et celle de l'après-midi, deux moments où l'on se relâche facilement.",
  },
  {
    id: "mu-min-qawi",
    kind: "hadith",
    arabic: "الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ وَفِي كُلٍّ خَيْرٌ",
    french: "Le croyant fort est meilleur et plus aimé d'Allah que le croyant faible, et il y a du bien en chacun.",
    source: "Muslim 2664",
    narrator: "Abū Hurayra",
    note: "Encourage à être fort dans sa foi et ses actes, à rechercher ce qui est utile, à demander l'aide d'Allah et à ne pas se décourager.",
  },
  {
    id: "jamil",
    kind: "hadith",
    arabic: "إِنَّ اللَّهَ جَمِيلٌ يُحِبُّ الْجَمَالَ",
    french: "Allah est Beau et Il aime la beauté.",
    source: "Muslim 91",
    narrator: "ʿAbdullāh ibn Masʿūd",
    note: "Prononcé en réponse à un homme qui craignait que le soin de sa tenue soit de l'orgueil : l'orgueil est de refuser la vérité et de mépriser les gens.",
  },
  {
    id: "la-yarham",
    kind: "hadith",
    arabic: "مَنْ لَا يَرْحَمْ لَا يُرْحَمْ",
    french: "Celui qui ne fait pas miséricorde ne recevra pas miséricorde.",
    source: "Al-Bukhārī 5997 · Muslim 2318",
    narrator: "Abū Hurayra",
    note: "Le Prophète ﷺ l'a dit après avoir embrassé son petit-fils Al-Ḥasan : la miséricorde envers les gens est une condition pour recevoir celle d'Allah.",
  },
  {
    id: "yassiru",
    kind: "hadith",
    arabic: "يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا",
    french: "Facilitez et ne compliquez pas ; annoncez la bonne nouvelle et ne faites pas fuir.",
    source: "Al-Bukhārī 69 · Muslim 1734",
    narrator: "Anas ibn Mālik",
    note: "Règle de conduite pour inviter au bien, enseigner et conseiller : douceur, simplicité et encouragement.",
  },
  {
    id: "ittaqu-nar",
    kind: "hadith",
    arabic: "اتَّقُوا النَّارَ وَلَوْ بِشِقِّ تَمْرَةٍ",
    french: "Protégez-vous du Feu, ne serait-ce qu'avec une demi-datte.",
    source: "Al-Bukhārī 1417 · Muslim 1016",
    narrator: "ʿAdī ibn Ḥātim",
    note: "Même une toute petite aumône compte. Ce qui est donné sincèrement, même en petite quantité, est une protection.",
  },
  {
    id: "ballighu",
    kind: "hadith",
    arabic: "بَلِّغُوا عَنِّي وَلَوْ آيَةً",
    french: "Transmettez de moi, ne serait-ce qu'un verset.",
    source: "Al-Bukhārī 3461",
    narrator: "ʿAbdullāh ibn ʿAmr",
    note: "Encouragement à transmettre ce que l'on sait de la religion, même peu, à condition de ne rapporter que ce qui est authentique.",
  },
  {
    id: "satara-muslim",
    kind: "hadith",
    arabic: "وَمَنْ سَتَرَ مُسْلِمًا سَتَرَهُ اللَّهُ يَوْمَ الْقِيَامَةِ",
    french: "Quiconque couvre (les fautes d')un musulman, Allah le couvrira au Jour de la Résurrection.",
    source: "Al-Bukhārī 2442 · Muslim 2580",
    narrator: "ʿAbdullāh ibn ʿUmar",
    note: "Ne pas exposer les défauts des autres : discrétion et bienveillance. Le même hadith dit que celui qui répond à un besoin de son frère, Allah répond à son besoin.",
  },
  {
    id: "tazkiya-nafs",
    kind: "dua",
    arabic: "اللَّهُمَّ آتِ نَفْسِي تَقْوَاهَا، وَزَكِّهَا أَنْتَ خَيْرُ مَنْ زَكَّاهَا، أَنْتَ وَلِيُّهَا وَمَوْلَاهَا",
    french:
      "Ô Allah, donne à mon âme sa piété et purifie-la : Tu es le meilleur à la purifier, Tu es son protecteur et son maître.",
    source: "Muslim 2722",
    narrator: "Zayd ibn Arqam",
    note: "Invocation du Prophète ﷺ pour la purification de l'âme. À dire à tout moment.",
  },
  {
    id: "ilm-la-yanfa",
    kind: "dua",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عِلْمٍ لَا يَنْفَعُ، وَمِنْ قَلْبٍ لَا يَخْشَعُ، وَمِنْ نَفْسٍ لَا تَشْبَعُ، وَمِنْ دَعْوَةٍ لَا يُسْتَجَابُ لَهَا",
    french:
      "Ô Allah, je cherche refuge auprès de Toi contre une science qui ne profite pas, un cœur qui ne s'humilie pas, une âme qui n'est jamais rassasiée et une invocation qui n'est pas exaucée.",
    source: "Muslim 2722",
    narrator: "Zayd ibn Arqam",
    note: "Invocation du Prophète ﷺ. À dire en apprenant, en priant ou à tout moment.",
  },
];

/** Gestes concrets à appliquer dans la journée, par entrée. */
const ACTIONS: Record<string, string[]> = {
  "rabbana-atina": ["La dire en sortant de chez vous ou entre deux prières.", "La répéter après une prière."],
  "huda-tuqa": ["La dire après la prière du matin.", "Choisir aujourd'hui un acte de piété précis et le faire."],
  "sharh-sadr": ["La dire avant de commencer un travail ou une tâche difficile.", "Commencer par la plus petite étape."],
  "zidni-ilma": ["La dire avant de lire ou d'étudier.", "Apprendre aujourd'hui un nouveau verset ou un nouveau sens."],
  musarrif: ["La dire le matin et le soir.", "Éviter aujourd'hui une occasion qui éloigne votre cœur d'Allah."],
  "aslih-li-dini": ["La dire en début de journée.", "Choisir un domaine (religion, travail, famille) à améliorer aujourd'hui."],
  niyyat: ["Renouveler votre intention avant la première tâche de la journée.", "Faire d'un acte ordinaire (travail, repas, sommeil) un acte pour Allah."],
  kalimatan: ["Dire 33 fois « Subḥāna Llāhi wa bi-ḥamdih » en marchant ou en attendant.", "Garder un dhikr sur la langue pendant un trajet."],
  adwamuha: ["Fixer un petit acte quotidien (une page de Coran, un dhikr) et le tenir sept jours.", "Ne pas vous surcharger : mieux vaut peu, mais chaque jour."],
  khayrukum: ["Lire une page de Coran aujourd'hui.", "Apprendre ou réviser un verset avec un proche ou un enfant."],
  "yuhibbu-li-akhihi": ["Souhaiter à quelqu'un le bien que vous voulez pour vous, et le lui dire.", "Faire une invocation pour un frère ou une sœur en son absence."],
  "talab-ilm": ["Consacrer 10 minutes à apprendre quelque chose de votre religion.", "Écouter un cours ou lire le sens d'un verset."],
  "salat-ashr": ["Envoyer au moins 10 prières sur le Prophète ﷺ aujourd'hui.", "Le vendredi, en multiplier le nombre."],
  hawqala: ["La dire dès qu'une difficulté vous dépasse.", "La répéter quand vous êtes fatigué ou découragé."],
  hasbunallah: ["La dire quand vous avez peur ou êtes inquiet.", "Puis agir : prendre le moyen utile et confier le reste à Allah."],
  ihtimam: ["La dire le matin et le soir.", "Quand une inquiétude revient, la dire puis faire une petite chose utile."],
  "adhab-qabr": ["La dire à la fin du tachahhud, avant le salām.", "L'apprendre par cœur cette semaine."],
  "khayr-aw-yasmut": ["Avant de répondre, vous demander : est-ce un bien ?", "Choisir le silence face à une dispute ou un ragot."],
  "shadid-ghadab": ["Quand la colère monte : dire « Aʿūdhu bi-Llāh », respirer, puis vous asseoir.", "Reporter votre réponse de quelques minutes."],
  nasiha: ["Donner un conseil sincère et doux à quelqu'un aujourd'hui.", "Être honnête dans votre travail."],
  qulub: ["Vérifier votre intention avant un bon acte.", "Faire une bonne action discrète que personne ne verra."],
  "amr-mu-min": ["Dire « Al-ḥamdu li-Llāh » pour trois bienfaits aujourd'hui.", "Face à une difficulté, patienter et dire « Innā li-Llāhi wa innā ilayhi rājiʿūn »."],
  yunus: ["La dire dans une difficulté.", "La répéter avec présence de cœur."],
  tahur: ["Faire vos ablutions avec soin.", "Garder votre tenue et votre lieu de prière propres."],
  "kalima-tayyiba": ["Dire aujourd'hui un mot gentil à trois personnes.", "Saluer et sourire en entrant dans un lieu."],
  "dalla-ala-khayr": ["Partager un rappel authentique ou un bon conseil à quelqu'un.", "Indiquer à un proche un bien qu'il peut accomplir."],
  "muslim-salima": ["Surveiller votre langue en parlant des autres.", "Éviter les messages ou propos qui blessent."],
  "la-taghdab": ["Repérer ce qui vous énerve aujourd'hui et préparer votre réaction.", "Dire « Aʿūdhu bi-Llāh » dès les premiers signes de colère."],
  baradayn: ["Prier Fajr et ʿAsr à l'heure.", "Mettre un rappel avant ces deux prières."],
  "mu-min-qawi": ["Choisir une chose utile à accomplir aujourd'hui et la terminer.", "Prendre soin de votre corps (sommeil, marche) pour mieux adorer."],
  jamil: ["Soigner votre tenue et la propreté de votre lieu de prière.", "Rester humble : ne pas mépriser les gens."],
  "la-yarham": ["Être doux envers un enfant, un parent ou un animal aujourd'hui.", "Appeler ou rendre visite à une personne âgée."],
  yassiru: ["Expliquer avec simplicité quand vous conseillez quelqu'un.", "Encourager plutôt que critiquer."],
  "ittaqu-nar": ["Donner une petite aumône aujourd'hui, même symbolique.", "Mettre une pièce de côté chaque jour."],
  ballighu: ["Transmettre un verset ou un hadith authentique appris récemment.", "Apprendre un rappel pour pouvoir le partager."],
  "satara-muslim": ["Ne pas répéter les défauts que vous avez vus chez quelqu'un.", "Aider un proche dans un besoin discret."],
  "tazkiya-nafs": ["La dire après la prière.", "Choisir un défaut à corriger aujourd'hui."],
  "ilm-la-yanfa": ["La dire après la prière ou avant d'apprendre.", "Mettre en pratique aujourd'hui une chose apprise."],
};

/** Moments de la journée. */
export type Slot = "aube" | "matin" | "apres-midi" | "soir" | "nuit" | "tard";

export function slotOf(now: Date): Slot {
  const h = now.getHours();
  if (h >= 4 && h < 8) return "aube";
  if (h >= 8 && h < 12) return "matin";
  if (h >= 12 && h < 17) return "apres-midi";
  if (h >= 17 && h < 20) return "soir";
  if (h >= 20) return "nuit";
  return "tard";
}

/** Entrées choisies à la main pour un moment précis de la journée. */
const SLOTS: Record<string, Slot[]> = {
  niyyat: ["aube", "matin"],
  "huda-tuqa": ["aube", "matin"],
  "aslih-li-dini": ["aube", "matin"],
  "zidni-ilma": ["aube", "matin"],
  "sharh-sadr": ["aube", "matin"],
  adwamuha: ["aube", "matin"],
  ihtimam: ["aube", "matin"],
  baradayn: ["aube", "apres-midi"],
  hawqala: ["apres-midi"],
  "mu-min-qawi": ["matin", "apres-midi"],
  "amr-mu-min": ["soir", "nuit"],
  "tazkiya-nafs": ["soir", "nuit"],
  "ilm-la-yanfa": ["soir", "nuit"],
};

/** Adhkār de l'application : le moment où ils ont leur place, et le geste associé. */
const APP_CATEGORY: Record<string, { slots: Slot[] | "any"; reason: string; action: string } | undefined> = {
  morning: { slots: ["aube", "matin"], reason: "Pour le matin", action: "À faire le matin, avant Dhuhr." },
  evening: { slots: ["soir", "nuit"], reason: "Pour le soir", action: "À faire le soir." },
  coucher: { slots: ["nuit", "tard"], reason: "Avant de dormir", action: "À dire avant de dormir." },
  reveil: { slots: ["aube", "matin"], reason: "Au réveil", action: "À dire au réveil." },
  apres_priere: { slots: "any", reason: "Après la prière", action: "À dire après la prière." },
  dua_coran: { slots: "any", reason: "Invocation du Coran", action: "À dire à tout moment, avec présence de cœur." },
  sortie: { slots: "any", reason: "En sortant de chez soi", action: "À dire en sortant de chez soi." },
};

/**
 * Adhkār de l'application dont la source est le Coran, Al-Bukhārī ou Muslim
 * (jamais un autre degré). Les rouqya et les adhkār de voyage ne sont pas
 * proposés ici (ils ont leur propre place dans l'application).
 */
const FROM_APP: DuaMoment[] = ALL_ADHKAR.filter(
  (d) =>
    d.arabic.length <= 220 && /Coran|Bukh|Muslim/i.test(d.reference) && APP_CATEGORY[d.category] !== undefined,
).map((d) => {
  const c = APP_CATEGORY[d.category]!;
  return {
    id: "app-" + d.id,
    kind: "dua" as const,
    arabic: d.arabic,
    french: d.translation,
    source: d.reference,
    narrator: d.narrator || undefined,
    note: [d.context || d.explanation, d.merits].filter(Boolean).map((t) => (/[.!?»)]$/.test(t.trim()) ? t.trim() : t.trim() + ".")).join(" "),
    category: d.category,
    actions: [c.action, ...(d.repetitions > 1 ? [`À répéter ${d.repetitions} fois.`] : [])],
  };
});

/**
 * Réserve du « Doua du moment » : uniquement des entrées tirées du Coran,
 * d'Al-Bukhārī ou de Muslim, chacune avec ses gestes à mettre en pratique.
 * Tout est dans le code de l'application : disponible hors connexion.
 */
/**
 * Livre « Adhkār et ādāb » (ʿAbd al-Muḥsin al-Qāsim) : seulement les adhkār
 * et douas rapportés par Al-Bukhārī et/ou Muslim. Le titre de la fiche dit
 * quand les dire.
 */
const FROM_LIVRE: DuaMoment[] = [...livreAdhkar, ...livreAdhkar2]
  .filter((d) => d.arabic.length <= 320 && /Bukh|Muslim|Muttafaq/i.test(d.reference) && !/Ahmad|Dâwûd|Tirmidh|Nasâ|Mâja|Hâkim/.test(d.reference))
  .map((d) => ({
    id: d.id,
    kind: "dua" as const,
    arabic: d.arabic,
    french: d.translation,
    source: d.reference.replace(/^Source : /, ""),
    note: [d.title.replace(/\.?$/, "."), d.explanation].filter(Boolean).join(" "),
    category: "livre",
    reason: d.title,
  }));

export const DUA_POOL: DuaMoment[] = (() => {
  const pool: DuaMoment[] = [
    ...DUAS_DU_MOMENT.filter((d) => /Coran|Bukh|Muslim/i.test(d.source) && ACTIONS[d.id]).map((d) => ({
      ...d,
      actions: ACTIONS[d.id],
    })),
    ...FROM_APP.filter((a) => !DUAS_DU_MOMENT.some((m) => m.arabic === a.arabic)),
  ];
  // Même formule déjà présente (texte arabe sans voyelles identique) : on ne la double pas.
  const key = (s: string) => s.replace(/[\u064B-\u0652\u0670\u0640\s،؛.]/g, "");
  const known = new Set(pool.map((d) => key(d.arabic)));
  for (const d of FROM_LIVRE) {
    if (known.has(key(d.arabic))) continue;
    known.add(key(d.arabic));
    pool.push(d);
  }
  return pool;
})();

const REASON: Record<Slot, string> = {
  aube: "Pour bien commencer la journée",
  matin: "Pour la matinée",
  "apres-midi": "Pour l'après-midi",
  soir: "Pour la fin de journée",
  nuit: "Pour la soirée",
  tard: "Pour la nuit",
};

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Liste ordonnée pour CE moment : d'abord ce qui a sa place maintenant (adhkār
 * du matin le matin, du soir le soir, avant de dormir la nuit, la prière sur le
 * Prophète ﷺ le vendredi…), puis le reste. L'ordre change tous les 4 h et chaque
 * jour, sans jamais proposer un adhkār du matin le soir. Les flèches de
 * l'accueil parcourent cette liste.
 */
export function duaListFor(now: Date): DuaMoment[] {
  const slot = slotOf(now);
  const friday = now.getDay() === 5;
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now.getTime() - startOfYear.getTime()) / 86400000);
  const seed = String(dayOfYear * 6 + Math.floor(now.getHours() / 4));

  const scored: { d: DuaMoment; score: number }[] = [];
  for (const d of DUA_POOL) {
    const c = d.category ? APP_CATEGORY[d.category] : undefined;
    let score = 1;
    let reason: string | undefined = d.category === "livre" ? d.reason : undefined;
    if (c) {
      if (c.slots !== "any" && !c.slots.includes(slot)) continue; // jamais hors de son moment
      // Adhkār du matin / du soir : seulement à leur moment, mais mêlés au
      // reste (ils ont déjà leur propre page) pour varier ce qui est proposé.
      score = c.slots === "any" || d.category === "morning" || d.category === "evening" ? 1 : 3;
      reason = c.reason;
    } else if (SLOTS[d.id]?.includes(slot)) {
      score = 2;
      reason = REASON[slot];
    }
    if (friday && d.id === "salat-ashr") {
      score = 5;
      reason = "Pour le vendredi";
    }
    scored.push({ d: reason ? { ...d, reason } : d, score });
  }
  scored.sort((a, b) => b.score - a.score || hash(seed + a.d.id) - hash(seed + b.d.id));
  return scored.map((x) => x.d);
}

export function pickDuaOfTheMoment(now: Date, _isDay?: boolean, offset = 0): DuaMoment {
  const list = duaListFor(now);
  const n = list.length;
  return list[((offset % n) + n) % n];
}

/**
 * Dhikr de l'accueil : adhkār de l'application (Coran, Al-Bukhārī, Muslim) qui
 * ont leur place maintenant. Matin et après-midi : adhkār du matin / du réveil ;
 * soir : adhkār du soir ; nuit : adhkār du soir et d'avant le coucher ; entre
 * les deux : après la prière. Ordre mélangé chaque jour pour varier.
 */
export function dhikrListFor(now: Date): DuaMoment[] {
  const slot = slotOf(now);
  const wanted: Record<Slot, string[]> = {
    aube: ["morning", "reveil"],
    matin: ["morning", "reveil"],
    "apres-midi": ["apres_priere", "morning"],
    soir: ["evening", "apres_priere"],
    nuit: ["evening", "coucher"],
    tard: ["coucher"],
  };
  const cats = wanted[slot];
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const day = Math.floor((now.getTime() - startOfYear.getTime()) / 86400000);
  const list = DUA_POOL.filter((d) => d.category && cats.includes(d.category) && d.arabic.length <= 220);
  const base = list.length > 0 ? list : DUA_POOL.filter((d) => d.category && d.category !== "livre");
  return [...base].sort((a, b) => hash(day + a.id) - hash(day + b.id));
}
