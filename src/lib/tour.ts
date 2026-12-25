/**
 * Visite guidée : trois parcours courts qui mettent en évidence les vrais
 * boutons (repérés par `data-tour="…"`). Textes d'interface en français et en
 * arabe (avec harakāt), rédigés pour l'appli : arabe = BROUILLON à relire.
 * Un `target` absent à l'écran donne une bulle centrée (jamais un blocage).
 */

export type TourId = "accueil" | "coran" | "adhkar";

export interface TourStep {
  /** Valeur de `data-tour` du bouton à mettre en évidence. */
  target?: string;
  /** Page où l'étape se déroule (`{last}` = dernière page du Mushaf lue). */
  route?: string;
  title: string;
  fr: string;
  ar: string;
}

export interface Tour {
  id: TourId;
  title: string;
  titleAr: string;
  steps: TourStep[];
}

export const TOURS: Tour[] = [
  {
    id: "accueil",
    title: "Accueil et barre du bas",
    titleAr: "الرَّئِيسِيَّةُ وَالشَّرِيطُ السُّفْلِيُّ",
    steps: [
      {
        route: "/",
        title: "Bienvenue",
        fr: "Une courte visite pour découvrir les boutons. Tu peux la passer à tout moment ; elle reste disponible dans Plus › Visite guidée.",
        ar: "جَوْلَةٌ قَصِيرَةٌ لِلتَّعَرُّفِ عَلَى الأَزْرَارِ. يُمْكِنُكَ تَخَطِّيهَا فِي أَيِّ وَقْتٍ، وَتَجِدُهَا دَائِمًا فِي «المَزِيد».",
      },
      {
        route: "/",
        target: "nav-accueil",
        title: "Accueil",
        fr: "Ton point de départ : ce qu'il y a à faire maintenant, ta lecture à reprendre et une doua du moment.",
        ar: "نُقْطَةُ الِانْطِلَاقِ: مَا يَنْبَغِي فِعْلُهُ الآنَ، وَمُتَابَعَةُ قِرَاءَتِكَ، وَدُعَاءُ اللَّحْظَةِ.",
      },
      {
        route: "/",
        target: "nav-coran",
        title: "Coran",
        fr: "Ouvre ta dernière page lue dans le Mushaf de Médine.",
        ar: "يَفْتَحُ آخِرَ صَفْحَةٍ قَرَأْتَهَا فِي مُصْحَفِ المَدِينَةِ.",
      },
      {
        route: "/",
        target: "nav-hadith",
        title: "Hadith",
        fr: "Les hadiths d'al-Bukhārī et de Muslim, à chercher par numéro ou par mot.",
        ar: "أَحَادِيثُ البُخَارِيِّ وَمُسْلِمٍ، وَالبَحْثُ بِالرَّقْمِ أَوْ بِالكَلِمَةِ.",
      },
      {
        route: "/",
        target: "nav-adhkar",
        title: "Adhkār",
        fr: "Matin, soir, coucher, et tous les thèmes : maladie, angoisse, deuil, voyage, repas…",
        ar: "الصَّبَاحُ وَالمَسَاءُ وَالنَّوْمُ، وَكُلُّ المَوَاضِيعِ: المَرَضُ وَالكَرْبُ وَالجَنَازَةُ وَالسَّفَرُ وَالطَّعَامُ…",
      },
      {
        route: "/",
        target: "nav-plus",
        title: "Plus",
        fr: "Favoris, écoute de sourates, horaires de prière, Qibla, paramètres… et cette visite guidée.",
        ar: "المُفَضَّلَةُ، وَالاِسْتِمَاعُ إِلَى السُّوَرِ، وَأَوْقَاتُ الصَّلَاةِ، وَالقِبْلَةُ، وَالإِعْدَادَاتُ… وَهَذِهِ الجَوْلَةُ.",
      },
    ],
  },
  {
    id: "coran",
    title: "Dans le Coran",
    titleAr: "فِي القُرْآنِ",
    steps: [
      {
        route: "/quran/page/{last}",
        target: "quran-chercher",
        title: "Chercher",
        fr: "Cherche un mot, une sourate ou une āyah dans tout le Coran.",
        ar: "ابْحَثْ عَنْ كَلِمَةٍ أَوْ سُورَةٍ أَوْ آيَةٍ فِي القُرْآنِ كُلِّهِ.",
      },
      {
        route: "/quran/page/{last}",
        target: "quran-lire",
        title: "Lire (▶)",
        fr: "Lance la récitation. Elle reprend à la dernière āyah lue.",
        ar: "يَبْدَأُ التِّلَاوَةَ، وَيَسْتَأْنِفُ مِنْ آخِرِ آيَةٍ قَرَأْتَهَا.",
      },
      {
        route: "/quran/page/{last}",
        target: "quran-méditer",
        title: "Méditer",
        fr: "Les leçons de la page, le sens des mots et les enseignements des āyāt.",
        ar: "دُرُوسُ الصَّفْحَةِ، وَمَعَانِي الكَلِمَاتِ، وَالفَوَائِدُ المُسْتَنْبَطَةُ مِنَ الآيَاتِ.",
      },
      {
        route: "/quran/page/{last}",
        target: "quran-options",
        title: "Options",
        fr: "Affichage (Mushaf ou une āyah par bloc ; arabe, français, phonétique, tafsīr), taille du texte, tajwīd, récitateur et répétitions.",
        ar: "طَرِيقَةُ العَرْضِ (المُصْحَفُ أَوْ آيَةٌ آيَةٌ؛ عَرَبِيٌّ، فَرَنْسِيٌّ، نُطْقٌ، تَفْسِيرٌ)، وَحَجْمُ الخَطِّ، وَالتَّجْوِيدُ، وَالقَارِئُ، وَالتَّكْرَارُ.",
      },
      {
        route: "/quran/page/{last}",
        target: "quran-bulb",
        title: "L'ampoule de la sourate",
        fr: "Dans le bandeau qui annonce une sourate, l'ampoule ouvre sa fiche : contexte de révélation, grands axes, leçons à retenir.",
        ar: "فِي شَرِيطِ بِدَايَةِ السُّورَةِ، المِصْبَاحُ يَفْتَحُ بِطَاقَتَهَا: سَبَبُ النُّزُولِ، وَالمَحَاوِرُ، وَالدُّرُوسُ.",
      },
      {
        route: "/quran/page/{last}",
        title: "Toucher une āyah",
        fr: "Touche une āyah : la barre du bas propose Écouter, Favori, Marquer (ton marque-page), Copier, Partager et Étudier.",
        ar: "المَسْ آيَةً فَتَظْهَرُ: اِسْتِمَاع، مُفَضَّلَة، عَلَامَة، نَسْخ، مُشَارَكَة، دِرَاسَة.",
      },
      {
        route: "/quran/page/{last}",
        title: "Étudier : tafsīr et onglets",
        fr: "« Étudier » ouvre l'āyah : choisis un tafsīr dans la liste, puis les onglets Méditation, Agir, Conseils, Révélation et Hadiths (un onglet sans contenu est masqué).",
        ar: "«دِرَاسَة» تَفْتَحُ الآيَةَ: اخْتَرْ تَفْسِيرًا مِنَ القَائِمَةِ، ثُمَّ التَّبْوِيبَاتِ: تَدَبُّر، عَمَل، تَوْجِيهَات، أَسْبَاب النُّزُول، أَحَادِيث.",
      },
    ],
  },
  {
    id: "adhkar",
    title: "Adhkār et hadiths",
    titleAr: "الأَذْكَارُ وَالأَحَادِيثُ",
    steps: [
      {
        route: "/adhkar-adab",
        target: "adab-search",
        title: "Recherche",
        fr: "Cherche un adhkār en français ou en arabe, au clavier ou à la voix.",
        ar: "ابْحَثْ عَنْ ذِكْرٍ بِالفَرَنْسِيَّةِ أَوْ بِالعَرَبِيَّةِ، كِتَابَةً أَوْ صَوْتًا.",
      },
      {
        route: "/adhkar-adab",
        target: "lang-toggle",
        title: "AR / FR",
        fr: "Passe l'affichage des cartes en arabe ou en français.",
        ar: "بَدِّلْ عَرْضَ البِطَاقَاتِ بَيْنَ العَرَبِيَّةِ وَالفَرَنْسِيَّةِ.",
      },
      {
        route: "/adhkar-adab",
        target: "adab-favoris",
        title: "Favoris",
        fr: "Ne garde que les adhkār que tu as marqués d'une étoile.",
        ar: "يَعْرِضُ فَقَطِ الأَذْكَارَ الَّتِي وَضَعْتَ عَلَيْهَا نَجْمَةً.",
      },
      {
        route: "/adhkar-adab",
        target: "adab-card",
        title: "Une carte = un adhkār",
        fr: "Touche une carte pour lire et compter. L'étoile en coin l'ajoute à tes favoris.",
        ar: "المَسْ بِطَاقَةً لِلْقِرَاءَةِ وَالعَدِّ. وَالنَّجْمَةُ فِي الزَّاوِيَةِ تُضِيفُهَا إِلَى المُفَضَّلَةِ.",
      },
      {
        route: "/hadith",
        target: "hadith-recueil",
        title: "Hadiths : le recueil",
        fr: "Choisis le recueil : al-Bukhārī ou Muslim.",
        ar: "اخْتَرِ الكِتَابَ: صَحِيحُ البُخَارِيِّ أَوْ صَحِيحُ مُسْلِمٍ.",
      },
      {
        route: "/hadith",
        target: "hadith-search",
        title: "Hadiths : la recherche",
        fr: "Tape un numéro (par exemple 1) ou un mot (par exemple jeûne), en français ou en arabe.",
        ar: "اُكْتُبْ رَقْمًا (مَثَلًا 1) أَوْ كَلِمَةً (مَثَلًا الصَّوْم)، بِالفَرَنْسِيَّةِ أَوْ بِالعَرَبِيَّةِ.",
      },
    ],
  },
];

export const TOUR_DONE_KEY = "nm-tour-done";
export const TOUR_EVENT = "nm-tour:start";

/** Lance un ou plusieurs parcours à la suite (depuis n'importe où). */
export function startTour(ids: TourId[] = TOURS.map((t) => t.id)) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(TOUR_EVENT, { detail: { ids } }));
}
