import type { SourateFicheLivre } from "@/data/sourate-fiche-livre";

const fiche: SourateFicheLivre = {
  surah: 81,
  pages: "278-279",
  headerAr: "السورة (مكية) عدد آياتها (٢٩)",
  headerFr: "Sourate mecquoise, 29 āyāt.",
  sections: [
    {
      titleAr: "اسم السورة المباركة",
      titleFr: "Nom de la sourate bénie",
      items: [
        {
          ar: "التكوير.",
          fr: "At-Takwīr (L'Obscurcissement).",
        },
      ],
    },
    {
      titleAr: "مناسبة التسمية",
      titleFr: "Raison de ce nom",
      items: [
        {
          ar: "لأن الله تعالى ذكر تكوير الشمس في مطلع علامات القيامة في هذه السورة.",
          fr: "Parce qu'Allah mentionne l'obscurcissement (l'enroulement) du soleil en tête des signes de la Résurrection dans cette sourate.",
          ayat: "1",
        },
      ],
    },
    {
      titleAr: "المحور الرئيسي للسورة",
      titleFr: "Axe central de la sourate",
      items: [
        {
          ar: "الأمان في سلوك طريق الرحمن.",
          fr: "La sécurité se trouve en suivant le chemin du Tout Miséricordieux.",
        },
      ],
    },
    {
      titleAr: "مواضيع السورة المباركة",
      titleFr: "Thèmes de la sourate bénie",
      items: [
        {
          ar: "حقيقة يوم القيامة وأهواله:\n- في الدنيا ﴿١: ٦﴾.\n- بعد البعث ﴿٧: ١٤﴾.",
          fr: "La réalité du Jour de la Résurrection et ses terreurs :\n– dans ce monde (1-6) ;\n– après la résurrection (7-14).",
          ayat: "1-14",
        },
        {
          ar: "حقيقة الوحي:\n- القسم بدلائل كونية ﴿١٥: ١٨﴾.\n- إثبات نبوة محمد ﷺ ﴿١٩: ٢٤﴾.\n- إثبات أن القرآن وحي من عند الله ﴿٢٥: ٢٨﴾.",
          fr: "La réalité de la révélation :\n– le serment par des preuves de l'univers (15-18) ;\n– la preuve de la prophétie de Muḥammad ﷺ (19-24) ;\n– la preuve que le Coran est une révélation venue d'Allah (25-28).",
          ayat: "15-28",
        },
        {
          ar: "مشيئة العباد لا تخرج عن مشيئة الله تعالى ﴿٢٩﴾.",
          fr: "La volonté des serviteurs ne sort pas de la volonté d'Allah.",
          ayat: "29",
        },
      ],
    },
    {
      titleAr: "فوائد ولطائف حول السورة المباركة",
      titleFr: "Enseignements et subtilités de la sourate",
      items: [
        {
          ar: "علو شأن (جبريل عليه السلام) عند الله تعالى ﴿١٩: ٢١﴾.",
          fr: "Le haut rang de Jibrīl (paix sur lui) auprès d'Allah.",
          ayat: "19-21",
        },
        {
          ar: "أقسم الله تعالى بـثلاثة عشر قسماً على أن كل نفس ستنبأ بما عملت في الدنيا، وذلك ليهتم العبد في حياته بما ينفعه في هذا اليوم، ويُحسن العمل، ولا يكثر من اللهو والعبث.",
          fr: "Allah a fait treize serments pour affirmer que chaque âme sera informée de ce qu'elle a fait dans ce monde : pour que le serviteur s'occupe dans sa vie de ce qui lui sera utile ce jour-là, qu'il fasse de belles œuvres, et qu'il ne multiplie pas les divertissements et les futilités.",
          ayat: "1-14",
        },
        {
          ar: "قال ﷺ: «من سره أن ينظر إلى يوم القيامة، كأنه رأي العين فليقرأ: إذا الشمس كورت وإذا السماء انفطرت وإذا السماء انشقت».",
          fr: "Le Prophète ﷺ a dit : « Que celui qui aime regarder le Jour de la Résurrection comme s'il le voyait de ses yeux lise : “Quand le soleil sera obscurci”, “Quand le ciel se rompra” et “Quand le ciel se déchirera”. »",
          refAr: "رواه أحمد والترمذي (صحيح الجامع: ٦٢٩٣)",
          refFr: "Rapporté par Aḥmad et at-Tirmidhī ; Ṣaḥīḥ al-Jāmiʿ n° 6293 (selon ʿĀdil Muḥammad Khalīl)",
        },
        {
          ar: "قال ﷺ: شيبتني هود وأخواتها (الواقعة والمرسلات وعم يتساءلون وإذا الشمس كورت)",
          fr: "Le Prophète ﷺ a dit : « Hūd et ses sœurs (al-Wāqiʿa, al-Mursalāt, ʿAmma yatasāʾalūn et Idhā ash-shamsu kuwwirat) m'ont fait blanchir les cheveux. »",
          refAr: "رواه الترمذي وصححه الألباني في السلسلة الصحيحة: ٩٥٥",
          refFr: "Rapporté par at-Tirmidhī ; authentifié par al-Albānī, as-Silsila aṣ-Ṣaḥīḥa n° 955 (selon ʿĀdil Muḥammad Khalīl)",
        },
        {
          ar: "احرص أيها الكريم، على صُحْبة صالحة، تَنْفَعُك يوم القيامة، إمَّا تُذكِّرُك بالله، أو تَشْفَع لك عند الله، وإيَّاك وصُحْبة السوء، فهي خسارة، في الدنيا، والآخرة، قال تعالى ﴿وَإِذَا ٱلنُّفُوسُ زُوِّجَتْ ﴿٧﴾﴾.\nقال عمر بن الخطاب (رضي الله عنه): يُعْرَفُ الفاجرُ مع الفاجرِ، ويُقْرَنُ الصالحُ مع الصالح. (القرطبي)",
          fr: "Ô noble lecteur, recherche une bonne compagnie qui te sera utile le Jour de la Résurrection : soit elle te rappelle Allah, soit elle intercède pour toi auprès d'Allah. Et prends garde à la mauvaise compagnie : c'est une perte dans ce monde et dans l'au-delà. Allah dit : « et les âmes accouplées » (81:7)\nʿUmar ibn al-Khaṭṭāb (qu'Allah l'agrée) a dit : « Le pervers est uni au pervers, et le vertueux est associé au vertueux. »",
          ayat: "7",
          refAr: "القرطبي",
          refFr: "Parole de ʿUmar rapportée par al-Qurṭubī (selon ʿĀdil Muḥammad Khalīl)",
        },
      ],
    },
  ],
};

export default fiche;
