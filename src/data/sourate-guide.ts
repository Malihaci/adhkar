/**
 * Guide de la sourate : contexte de révélation (asbāb al-nuzūl), grands axes,
 * leçons à retenir. Extraits arabes repris mot pour mot de Tafsir Ibn Kathīr,
 * Tafsir As-Saʿdī et Tafsir Ibn al-Qayyim (spa5k/tafsir_api). Traductions et
 * formulations françaises : brouillon à relire.
 * Généré par scripts/build-sourate-guide.py (pilote : sourate 33).
 */
export interface GuideExcerpt { title: string; ayat: string; ar: string; fr: string; source: string }
export interface GuideLesson { fr: string; ayat: string; source: string }
export interface SourateGuide {
  surah: number;
  name: string;
  meaning: string;
  nuzul: GuideExcerpt[];
  axes: GuideExcerpt[];
  lessons: GuideLesson[];
}

export const SOURATE_GUIDES: Record<number, SourateGuide> = {
  33: {
  "surah": 33,
  "name": "Al-Aḥzāb",
  "meaning": "Les coalisés",
  "nuzul": [
    {
      "title": "Sourate médinoise",
      "ayat": "Sourate",
      "ar": "مَدَنِيَّة",
      "fr": "Ibn Kathīr indique que la sourate est médinoise.",
      "source": "Tafsir Ibn Kathīr (ar)"
    },
    {
      "title": "La bataille du Fossé (al-Khandaq)",
      "ayat": "9-10",
      "ar": "وَذَلِكَ عَامَ الْخَنْدَقِ، وَذَلِكَ فِي شَوَّالٍ سَنَةَ خَمْسٍ مِنَ الهجرة على الصحيح الْمَشْهُورِ.",
      "fr": "La sourate rappelle la bataille du Fossé : Allah a repoussé les coalisés. Ibn Kathīr la situe au mois de Shawwāl de la 5ᵉ année de l'Hégire, selon l'avis le plus connu.",
      "source": "Tafsir Ibn Kathīr (ar)"
    },
    {
      "title": "Le verset du choix offert aux épouses",
      "ayat": "28-29",
      "ar": "لَمَّا نَزَلَ الْخِيَارُ قَالَ لِي رَسُولُ اللَّهِ ﷺ: \"إِنِّي أُرِيدُ أَنْ أَذْكُرَ لَكِ أَمْرًا، فَلَا تَقْضِي فِيهِ شَيْئًا حَتَّى تَسْتَأْمِرِي أَبَوَيْك",
      "fr": "Lorsque le verset du choix fut révélé, le Prophète ﷺ dit à Aïcha : « Je veux te proposer une chose ; ne décide pas avant de consulter tes deux parents. »",
      "source": "Tafsir Ibn Kathīr (ar) — récit rapporté d'après Aïcha"
    },
    {
      "title": "Le verset du voile (hijāb)",
      "ayat": "53",
      "ar": "وأنزلت آية الحجاب",
      "fr": "Le verset du voile a été révélé. Ibn Kathīr cite ce récit d'après Al-Bukhārī.",
      "source": "Tafsir Ibn Kathīr (ar) — rapporté par Al-Bukhārī"
    },
    {
      "title": "Le mariage de Zayd avec Zaynab",
      "ayat": "37",
      "ar": "وَكَانَ رَسُولُ اللَّهِ ﷺ قَدْ زَوّجه بِابْنَةِ عَمَّتِهِ زَيْنَبَ بِنْتِ جَحْشٍ الْأَسَدِيَّة",
      "fr": "Le Prophète ﷺ avait marié Zayd à Zaynab bint Jaḥsh al-Asadiyya, la fille de sa tante paternelle.",
      "source": "Tafsir Ibn Kathīr (ar)"
    },
    {
      "title": "Comment prier sur le Prophète ﷺ",
      "ayat": "56",
      "ar": "قِيلَ: يَا رَسُولَ اللَّهِ، أَمَّا السَّلَامُ عَلَيْكَ فَقد عَرَفْنَاهُ، فَكَيْفَ الصَّلَاةُ؟",
      "fr": "Des Compagnons demandèrent : « Ô Messager d'Allah, nous connaissons la façon de te saluer ; mais comment prier sur toi ? »",
      "source": "Tafsir Ibn Kathīr (ar) — hadith de Kaʿb ibn ʿUjra"
    }
  ],
  "axes": [
    {
      "title": "La crainte d'Allah et la reconnaissance",
      "ayat": "1",
      "ar": "اشكر نعمة ربك عليك، باستعمال تقواه",
      "fr": "Saʿdī explique que le Prophète ﷺ est invité à remercier son Seigneur et à le craindre, en obéissant à Ses ordres et en s'écartant de Ses interdits.",
      "source": "Tafsir As-Saʿdī (ar)"
    },
    {
      "title": "Le Prophète ﷺ, modèle à suivre",
      "ayat": "21",
      "ar": "حيث حضر الهيجاء بنفسه الكريمة، وباشر موقف الحرب، وهو الشريف الكامل، والبطل الباسل، فكيف تشحون بأنفسكم، عن أمر جاد رسول اللّه صلى اللّه عليه وسلم، بنفسه فيه؟\\\"فَتأَسَّوْا به في هذا الأمر وغيره",
      "fr": "Saʿdī relève que le Prophète ﷺ a été présent au cœur du combat : les croyants doivent suivre son exemple dans cette affaire comme dans les autres.",
      "source": "Tafsir As-Saʿdī (ar)"
    },
    {
      "title": "Soumission à Allah et à Son Messager",
      "ayat": "36",
      "ar": "أي: لا ينبغي ولا يليق، ممن اتصف بالإيمان، إلا الإسراع في مرضاة اللّه ورسوله",
      "fr": "Saʿdī : il ne convient pas à un croyant ou à une croyante, quand Allah et Son Messager ont décidé, de choisir autrement.",
      "source": "Tafsir As-Saʿdī (ar)"
    },
    {
      "title": "Ce que la suite du Messager apporte",
      "ayat": "36",
      "ar": "والمَقْصُودُ أنَّ بِحَسَبِ مُتابَعَةِ الرَّسُولِ تَكُونُ العِزَّةُ والكِفايَةُ والنُّصْرَة",
      "fr": "Ibn al-Qayyim : selon la mesure dans laquelle on suit le Messager, on obtient la force, la suffisance et le secours.",
      "source": "Tafsir Ibn al-Qayyim (ar)"
    },
    {
      "title": "Adab avec le Prophète ﷺ et sa maison",
      "ayat": "53",
      "ar": "يأمر تعالى عباده المؤمنين، بالتأدب مع رسول اللّه صلى اللّه عليه وسلم، في دخول بيوته",
      "fr": "Saʿdī : Allah ordonne aux croyants de se conduire avec adab envers le Prophète ﷺ, y compris lorsqu'ils entrent dans ses maisons.",
      "source": "Tafsir As-Saʿdī (ar)"
    },
    {
      "title": "L'honneur du Prophète ﷺ",
      "ayat": "56",
      "ar": "وهذا فيه تنبيه على كمال رسول اللّه صلى اللّه عليه وسلم، ورفعة درجته، وعلو منزلته عند اللّه وعند خلقه، ورفع ذكره",
      "fr": "Saʿdī : ce verset rappelle la perfection du Prophète ﷺ, son rang auprès d'Allah et des créatures, et l'élévation de sa renommée.",
      "source": "Tafsir As-Saʿdī (ar)"
    },
    {
      "title": "L'amanah, la responsabilité confiée",
      "ayat": "72",
      "ar": "يعظم تعالى شأن الأمانة، التي ائتمن اللّه عليها المكلفين، التي هي امتثال الأوامر، واجتناب المحارم، في حال السر والخفية",
      "fr": "Saʿdī : l'amanah est la responsabilité qu'Allah a confiée aux êtres responsables : accomplir les ordres et éviter les interdits, en secret comme en public.",
      "source": "Tafsir As-Saʿdī (ar)"
    }
  ],
  "lessons": [
    {
      "fr": "Suivre le Messager ﷺ dans tous les domaines : c'est là que se trouve la force.",
      "ayat": "21, 36",
      "source": "Tafsir As-Saʿdī (ar) ; Tafsir Ibn al-Qayyim (ar)"
    },
    {
      "fr": "Garder l'adab avec le Prophète ﷺ, ses paroles et sa maison.",
      "ayat": "53",
      "source": "Tafsir As-Saʿdī (ar)"
    },
    {
      "fr": "Prier sur le Prophète ﷺ et le saluer, car Allah et Ses anges le louent.",
      "ayat": "56",
      "source": "Tafsir As-Saʿdī (ar) ; Tafsir Ibn Kathīr (ar)"
    },
    {
      "fr": "Porter l'amanah : accomplir les ordres et s'éloigner des interdits, en secret comme en public.",
      "ayat": "72",
      "source": "Tafsir As-Saʿdī (ar)"
    }
  ]
},
};
