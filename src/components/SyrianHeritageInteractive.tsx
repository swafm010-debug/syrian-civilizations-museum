import { useState } from 'react';
import { CheckCircle2, Compass, Layers, MapPin, RotateCcw } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import type { LocalizedText } from '../types/museum';

type HeritageDomain =
  | 'all'
  | 'architecture'
  | 'crafts'
  | 'music'
  | 'dress'
  | 'cuisine'
  | 'customs'
  | 'folk-arts';

type RegionId =
  | 'damascus'
  | 'aleppo'
  | 'homs-hama'
  | 'coast'
  | 'jazira'
  | 'south'
  | 'badia';

interface HeritagePracticeExample {
  id: string;
  domain: Exclude<HeritageDomain, 'all'>;
  title: LocalizedText;
  summary: LocalizedText;
  sourceNote: LocalizedText;
  sharedNote?: LocalizedText;
}

interface HeritageRegionData {
  id: RegionId;
  name: LocalizedText;
  shortLabel: LocalizedText;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  overview: LocalizedText;
  examples: HeritagePracticeExample[];
}

const DOMAIN_FILTERS: { id: HeritageDomain; label: LocalizedText }[] = [
  { id: 'all', label: { ar: 'جميع المجالات', en: 'All Domains' } },
  { id: 'architecture', label: { ar: 'العمارة', en: 'Architecture' } },
  { id: 'crafts', label: { ar: 'الحرف', en: 'Crafts' } },
  { id: 'music', label: { ar: 'الموسيقى', en: 'Music' } },
  { id: 'dress', label: { ar: 'الأزياء', en: 'Dress' } },
  { id: 'cuisine', label: { ar: 'المطبخ', en: 'Cuisine' } },
  { id: 'customs', label: { ar: 'العادات والتقاليد', en: 'Customs' } },
  { id: 'folk-arts', label: { ar: 'الفنون الشعبية', en: 'Folk Arts' } },
];

const REGIONS: HeritageRegionData[] = [
  {
    id: 'damascus',
    name: { ar: 'دمشق وريفها', en: 'Damascus & Rural Environs' },
    shortLabel: { ar: 'دمشق وريفها', en: 'Damascus' },
    cx: 195,
    cy: 258,
    rx: 46,
    ry: 34,
    overview: {
      ar: 'تشتهر بالترابط بين البيوت الدمشقية ذات الأفنية الداخلية والبحرات، والأسواق والخانات، والحرف الدقيقة كالبروكار ونفخ الزجاج والتطعيم الخشبي والوردة الشامية في القلمون.',
      en: 'Known for courtyard houses with fountains, historic souqs and khans, fine crafts such as brocade, glassblowing, wood inlay, and Damascene rose cultivation in Qalamun.',
    },
    examples: [
      {
        id: 'dam-arch',
        domain: 'architecture',
        title: { ar: 'البيت الدمشقي والفناء الداخلي (البحرة والقاعة)', en: 'Damascene Courtyard House (Bahra & Qa‘a)' },
        summary: {
          ar: 'تخطيط منفتح على الداخل لتلطيف المناخ الحار الجاف باستخدام الحجر والخشب والماء والظل.',
          en: 'Inward-facing design mitigating heat and dry air through stone, wood, water, and shade.',
        },
        sourceNote: { ar: 'مجموعة متحف المتروبوليتان (1970.170) ويونسكو (مدينة دمشق القديمة).', en: 'The Met (1970.170) & UNESCO Ancient City of Damascus.' },
      },
      {
        id: 'dam-glass',
        domain: 'crafts',
        title: { ar: 'نفخ الزجاج السوري التقليدي', en: 'Traditional Syrian Glassblowing' },
        summary: {
          ar: 'إعادة تدوير الزجاج وصهره وتشكيله يدوياً في أفران من الطوب بألوان الأزرق والأخضر والقرمزي.',
          en: 'Melting recycled glass in handmade brick ovens and shaping vibrant vessels with blowpipes.',
        },
        sourceNote: { ar: 'اليونسكو — قائمة الصون العاجل (2023، ملف 01956).', en: 'UNESCO Urgent Safeguarding List (2023, File 01956).' },
      },
      {
        id: 'dam-rose',
        domain: 'customs',
        title: { ar: 'موسم الوردة الشامية في المراح', en: 'Damascene Rose Harvest in Al-Mrah' },
        summary: {
          ar: 'قطف يدوي صباحي في شهر أيار وتقطير تقليدي في أوانٍ نحاسية واحتفالات زراعية وغنائية جماعية.',
          en: 'Handpicking in May, copper distillation of rose water, and communal harvest festivities.',
        },
        sourceNote: { ar: 'اليونسكو — القائمة التمثيلية (2019، ملف 01369).', en: 'UNESCO Representative List (2019, File 01369).' },
      },
      {
        id: 'dam-shadow',
        domain: 'folk-arts',
        title: { ar: 'مسرح خيال الظل (كراكوز وعواظ)', en: 'Shadow Play (Karakoz & Eiwaz)' },
        summary: {
          ar: 'عروض مسرحية ساخرة بدمى جلدية شفافة خلف ستار مضاء تعالج قضايا الحياة اليومية.',
          en: 'Satirical puppet theater behind an illuminated screen addressing everyday social themes.',
        },
        sourceNote: { ar: 'اليونسكو — قائمة الصون العاجل (2018، ملف 01368).', en: 'UNESCO Urgent Safeguarding List (2018, File 01368).' },
      },
      {
        id: 'dam-dress',
        domain: 'dress',
        title: { ar: 'أثواب القلمون المطرّزة والمنسوجات الحريرية', en: 'Qalamun Embroidered Dresses & Silk Textiles' },
        summary: {
          ar: 'أزياء احتفالية مطبوعة ومطرّزة بالحرير والخيوط المعدنية تختلف زخارفها بين البلدات.',
          en: 'Festive cotton and silk garments embroidered with metal-wrapped threads varying by town.',
        },
        sourceNote: { ar: 'متحف المتروبوليتان (C.I.53.21.4 و09.50.2764).', en: 'The Met (C.I.53.21.4 & 09.50.2764).' },
      },
      {
        id: 'dam-music',
        domain: 'music',
        title: { ar: 'صناعة العود والعزف عليه ضمن التخت الشرقي', en: 'Oud Crafting & Performance' },
        summary: {
          ar: 'حرفة وعزف مشتركان في دمشق وحلب ومدن سورية متعددة، ضمن ملف ترشيح مشترك لدى اليونسكو.',
          en: 'Practiced across Damascus, Aleppo, and other Syrian cities; inscribed as a joint UNESCO element.',
        },
        sourceNote: { ar: 'اليونسكو — القائمة التمثيلية (2022، ملف 01867).', en: 'UNESCO Representative List (2022, File 01867).' },
        sharedNote: { ar: 'ممارسة مشتركة بين عدة مناطق سورية.', en: 'Shared across multiple Syrian regions.' },
      },
      {
        id: 'dam-food',
        domain: 'cuisine',
        title: { ar: 'المؤونة الشتوية والحلويات الشامية ومربيات الورد', en: 'Seasonal Pantry, Pastries & Rose Preserves' },
        summary: {
          ar: 'ارتباط المائدة الدمشقية بمنتجات الغوطة والزراعة الموسمية وتجفيف الفواكه والخضار.',
          en: 'Damascene table rooted in orchard harvests, seasonal preserves, and dried produce.',
        },
        sourceNote: { ar: 'اليونسكو (ملف الوردة الشامية 01369) وتوثيق ثقافة الطعام الشامي.', en: 'UNESCO (File 01369) & Levantine culinary documentation.' },
        sharedNote: { ar: 'تتشارك مناطق سورية عدة في تقاليد المؤونة.', en: 'Pantry traditions are shared across Syria.' },
      },
    ],
  },
  {
    id: 'aleppo',
    name: { ar: 'حلب', en: 'Aleppo' },
    shortLabel: { ar: 'حلب', en: 'Aleppo' },
    cx: 222,
    cy: 98,
    rx: 52,
    ry: 34,
    overview: {
      ar: 'مركز تاريخي عريق للأسواق المسقوفة والخانات، وحرفة صابون الغار التقليدي، والغناء الموشح والقدود الحلبية، ومطبخ متنوع يتقاطع فيه النفوذ التجاري مع الزراعة الشمالية.',
      en: 'Historic center of covered souqs and khans, traditional Ghar soap-making, Muwashahat and Al-Qudoud al-Halabiya singing, and a richly layered culinary heritage.',
    },
    examples: [
      {
        id: 'alp-soap',
        domain: 'crafts',
        title: { ar: 'صناعة صابون الغار الحلبي (المصبنة)', en: 'Aleppo Ghar Soap Craftsmanship' },
        summary: {
          ar: 'إنتاج شتوي تقليدي يمزج زيت الزيتون وزيت الغار ويقطّع يدوياً ويُختم بأختام العائلات في المصابن.',
          en: 'Winter-season craft combining olive and laurel oils, hand-cut, stamped, and cured for months.',
        },
        sourceNote: { ar: 'اليونسكو — القائمة التمثيلية (2024، ملف 02132).', en: 'UNESCO Representative List (2024, File 02132).' },
      },
      {
        id: 'alp-qudoud',
        domain: 'music',
        title: { ar: 'القدود الحلبية والموشحات', en: 'Al-Qudoud al-Halabiya & Muwashahat' },
        summary: {
          ar: 'قالب غنائي تقليدي ذو ألحان ثابتة تُبدَّل كلماتها بحسب السياق الديني أو الاحتفالي.',
          en: 'Traditional vocal repertoire with fixed melodies adapted to spiritual and festive lyrics.',
        },
        sourceNote: { ar: 'اليونسكو — القائمة التمثيلية (2021، ملف 01578).', en: 'UNESCO Representative List (2021, File 01578).' },
      },
      {
        id: 'alp-arch',
        domain: 'architecture',
        title: { ar: 'البيت الحلبي والأسواق الحجرية والخانات', en: 'Aleppan Courtyard House, Stone Souqs & Khans' },
        summary: {
          ar: 'عمارة حجرية كلسية مصممة حول أفنية مظلّلة مع إيوان صيفي وأسواق مترابطة.',
          en: 'Limestone architecture structured around shaded courtyards, summer iwans, and vaulted souqs.',
        },
        sourceNote: { ar: 'اليونسكو — قائمة التراث العالمي (مدينة حلب القديمة، 1986).', en: 'UNESCO World Heritage List (Ancient City of Aleppo, 1986).' },
      },
      {
        id: 'alp-food',
        domain: 'cuisine',
        title: { ar: 'التوابل والكبب وتقاليد الضيافة الحلبية', en: 'Spices, Kibbeh Variants & Hospitality' },
        summary: {
          ar: 'تنوع واسع في استخدام الفستق والبهارات والرمان والخبز في مناسبات المدينة.',
          en: 'Notable variety in spice blends, pistachio, pomegranate, and festive dishes.',
        },
        sourceNote: { ar: 'دراسات التراث الغذائي الشامي والمشترك الإقليمي.', en: 'Studies of Levantine culinary heritage.' },
        sharedNote: { ar: 'تُعرف أطباق مثل الكبة في مناطق سورية متعددة بنكهات محلية مختلفة.', en: 'Dishes such as kibbeh appear across Syria with regional styles.' },
      },
      {
        id: 'alp-dress',
        domain: 'dress',
        title: { ar: 'الأقمشة المنسوجة والأزياء الحضرية والريفية', en: 'Woven Fabrics & Urban/Rural Dress' },
        summary: {
          ar: 'تاريخ طويل لنسج القطن والحرير والعباءات وتفاوت واضح بين أزياء المدينة والقرى المحيطة.',
          en: 'Long tradition of silk/cotton weaving and distinct urban versus rural garments.',
        },
        sourceNote: { ar: 'متحف المتروبوليتان (مجموعة C.I.39.91.6a–e).', en: 'The Met (group C.I.39.91.6a–e).' },
      },
      {
        id: 'alp-folk',
        domain: 'folk-arts',
        title: { ar: 'مجالس الحكواتي والأمثال الشعبية', en: 'Hakawati Storytelling & Proverbs' },
        summary: {
          ar: 'تقليد سردي شفهي يتشارك فيه الرواة في مقاهي حلب ودمشق ومدن سورية أخرى.',
          en: 'Oral storytelling shared across cafés in Aleppo, Damascus, and other Syrian towns.',
        },
        sourceNote: { ar: 'توثيق التراث الشفهي السوري.', en: 'Syrian oral heritage documentation.' },
        sharedNote: { ar: 'ممارسة مشتركة في عدة مدن سورية.', en: 'Shared across multiple Syrian cities.' },
      },
    ],
  },
  {
    id: 'homs-hama',
    name: { ar: 'حمص وحماة', en: 'Homs & Hama' },
    shortLabel: { ar: 'حمص وحماة', en: 'Homs & Hama' },
    cx: 204,
    cy: 176,
    rx: 46,
    ry: 32,
    overview: {
      ar: 'منطقة وسطى تجمع بين الحجر البازلتي والكلسي، والنواعير الخشبية التاريخية على نهر العاصي، وحرف النسيج والخزف، والدبكة والمناسبات الاجتماعية المتنوعة.',
      en: 'Central Syria uniting basalt and limestone masonry, historic wooden waterwheels on the Orontes, textile weaving, pottery, and lively social dances.',
    },
    examples: [
      {
        id: 'hh-arch',
        domain: 'architecture',
        title: { ar: 'النواعير والعمارة البازلتية-الكلسية (الأبلق)', en: 'Orontes Waterwheels & Ablaq Masonry' },
        summary: {
          ar: 'هندسة خشبية لرفع المياه في حماة، وتوظيف تباين الحجر الأسود والأبيض في مباني حمص وحماة.',
          en: 'Traditional wooden water-lifting wheels in Hama and contrasting stone courses in urban architecture.',
        },
        sourceNote: { ar: 'مراجع العمارة التقليدية في حوض العاصي ووزارة الثقافة السورية.', en: 'Orontes heritage architecture references.' },
      },
      {
        id: 'hh-craft',
        domain: 'crafts',
        title: { ar: 'النسيج اليدوي والفخار المحلي', en: 'Hand Weaving & Local Pottery' },
        summary: {
          ar: 'أنوال نسيج منزلية ومشاغل فخار وخزف تغطي احتياجات الريف والمدينة.',
          en: 'Home looms and pottery workshops serving domestic and regional markets.',
        },
        sourceNote: { ar: 'توثيق الحرف السورية التقليدية.', en: 'Traditional Syrian crafts documentation.' },
        sharedNote: { ar: 'تنتشر حرفة النول والفخار في مناطق سورية عديدة.', en: 'Looms and pottery are widespread across Syria.' },
      },
      {
        id: 'hh-food',
        domain: 'cuisine',
        title: { ar: 'الحلويات التقليدية ومطبخ القمح واللبن', en: 'Traditional Sweets, Wheat & Dairy Kitchen' },
        summary: {
          ar: 'حضور بارز لمنتجات القمح (البرغل والسميد) ومشتقات الألبان والحلويات المرتبطة بالمناسبات.',
          en: 'Prominent role of bulgur, semolina, dairy products, and festive sweets.',
        },
        sourceNote: { ar: 'توثيق المطبخ السوري الإقليمي.', en: 'Regional Syrian culinary studies.' },
        sharedNote: { ar: 'الأطباق الأساسية للقمح واللبن مشتركة مع اختلاف طرق التحضير.', en: 'Wheat and dairy staples are shared with regional variations.' },
      },
      {
        id: 'hh-customs',
        domain: 'customs',
        title: { ar: 'الدبكة والأهازيج في الأعراس والمواسم', en: 'Dabkeh & Songs at Weddings and Seasons' },
        summary: {
          ar: 'حلقات رقص جماعية وأغانٍ شعبية تختلف إيقاعاتها وخطواتها بين القرى والمدن.',
          en: 'Collective line dances and songs varying in tempo and steps between towns and villages.',
        },
        sourceNote: { ar: 'دراسات الفنون الشعبية السورية.', en: 'Syrian folk performance studies.' },
        sharedNote: { ar: 'تُمارس الدبكة بأنماط إقليمية في معظم المناطق السورية.', en: 'Dabkeh appears regionally across most of Syria.' },
      },
    ],
  },
  {
    id: 'coast',
    name: { ar: 'الساحل السوري', en: 'Syrian Coast' },
    shortLabel: { ar: 'الساحل', en: 'Coast' },
    cx: 132,
    cy: 146,
    rx: 32,
    ry: 46,
    overview: {
      ar: 'مناطق جبلية وساحلية رطبة تشكّلت فيها العمارة الحجرية ذات الأسقف القرميدية أو الخشبية، ومطبخ غني بالزيتون والحمضيات والأعشاب البرية، وحرف السلال والفخار.',
      en: 'Coastal and mountainous zone shaped by humid climates, stone houses with pitched or timber roofs, olive- and citrus-rich cuisine, basketry, and pottery.',
    },
    examples: [
      {
        id: 'cst-arch',
        domain: 'architecture',
        title: { ar: 'العمارة الحجرية الجبلية والبيوت الساحلية', en: 'Mountain Stone Houses & Coastal Masonry' },
        summary: {
          ar: 'جدران حجرية سميكة وأسقف مائلة ومصاطب زراعية تتكيّف مع الأمطار والانحدار الجبلي.',
          en: 'Thick stone walls, pitched roofs, and terraced plots adapted to rainfall and mountain slopes.',
        },
        sourceNote: { ar: 'دراسات العمارة الريفية المتوسطية في سورية.', en: 'Syrian Mediterranean vernacular architecture studies.' },
      },
      {
        id: 'cst-food',
        domain: 'cuisine',
        title: { ar: 'المطبخ الساحلي (زيت الزيتون والأعشاب والمكدوس والسمك)', en: 'Coastal Cuisine (Olive Oil, Herbs & Seafood)' },
        summary: {
          ar: 'اعتماد واضح على زيت الزيتون البكر والأعشاب البرية والحمضيات ومأكولات البحر في المدن الساحلية.',
          en: 'Strong reliance on olive oil, wild herbs, citrus, and coastal seafood preparations.',
        },
        sourceNote: { ar: 'توثيق المطبخ المتوسطي والساحلي في سورية.', en: 'Syrian coastal food heritage documentation.' },
      },
      {
        id: 'cst-craft',
        domain: 'crafts',
        title: { ar: 'صناعة السلال والألياف النباتية والفخار', en: 'Basketry, Plant Fibers & Coastal Pottery' },
        summary: {
          ar: 'استخدام القصب والأغصان والألياف المحلية لصناعة السلال والحصر والأواني اليومية.',
          en: 'Use of reeds and local fibers for baskets, mats, and everyday vessels.',
        },
        sourceNote: { ar: 'توثيق الحرف البيئية المحلية.', en: 'Local ecological crafts documentation.' },
        sharedNote: { ar: 'حرف الألياف النباتية حاضرة في الساحل والداخل والجزيرة.', en: 'Plant-fiber crafts are also practiced inland and in Al-Jazira.' },
      },
      {
        id: 'cst-music',
        domain: 'music',
        title: { ar: 'المواويل والأهازيج الجبلية والبحرية', en: 'Mawawil & Mountain/Coastal Folk Songs' },
        summary: {
          ar: 'غناء شعبي مرتبط بمواسم قطاف الزيتون والمناسبات العائلية والبحر.',
          en: 'Folk songs linked to olive harvests, family celebrations, and coastal life.',
        },
        sourceNote: { ar: 'توثيق التراث الغنائي الشعبي السوري.', en: 'Syrian folk vocal heritage studies.' },
      },
    ],
  },
  {
    id: 'jazira',
    name: { ar: 'الجزيرة السورية', en: 'Al-Jazira (Northeast Syria)' },
    shortLabel: { ar: 'الجزيرة', en: 'Al-Jazira' },
    cx: 356,
    cy: 112,
    rx: 74,
    ry: 42,
    overview: {
      ar: 'سهل نهري واسع يجمع تنوعاً ثقافياً ولغوياً غنياً، مع عمارة طينية متكيّفة مع الحرارة، ومطبخ يعتمد على الحبوب والخبز والألبان، وموسيقى الربابة والغناء السهلي.',
      en: 'Fertile river plain rich in cultural and linguistic diversity, marked by earthen architecture adapted to heat, grain- and dairy-centered cuisine, and rababa music.',
    },
    examples: [
      {
        id: 'jaz-arch',
        domain: 'architecture',
        title: { ar: 'العمارة الطينية (اللبن والقباب) في السهول', en: 'Earthen Mudbrick Architecture & Domes' },
        summary: {
          ar: 'مواد محلية عالية العزل الحراري من الطين والتبن تحفظ البرودة صيفاً والدفء شتاءً.',
          en: 'Locally sourced mudbrick and straw offering strong thermal insulation in extreme seasons.',
        },
        sourceNote: { ar: 'دراسات العمارة الطينية التقليدية في سورية.', en: 'Syrian earthen vernacular architecture studies.' },
      },
      {
        id: 'jaz-music',
        domain: 'music',
        title: { ar: 'الربابة والمقامات الشعبية وأغاني السهل', en: 'Rababa & Rural Folk Repertoires' },
        summary: {
          ar: 'آلة وترية قوسية ترافق الحكايات الشعرية والمواويل في الجزيرة والبادية والجنوب.',
          en: 'Single-string bowed instrument accompanying poetic tales and songs across rural plains.',
        },
        sourceNote: { ar: 'توثيق الآلات الموسيقية الشعبية في سورية.', en: 'Syrian folk instrument documentation.' },
        sharedNote: { ar: 'تُستخدم الربابة في الجزيرة والبادية وحوران.', en: 'Rababa is shared across Al-Jazira, Badia, and Hawran.' },
      },
      {
        id: 'jaz-food',
        domain: 'cuisine',
        title: { ar: 'ثقافة التنور والخبز والبرغل ومنتجات الحبوب', en: 'Tannour Bread, Bulgur & Grain Cuisine' },
        summary: {
          ar: 'إعداد الخبز يومياً في التنور وتنوع وصفات القمح والألبان والكمأة الموسمية.',
          en: 'Daily tannour bread baking alongside wheat, dairy, and seasonal desert truffles.',
        },
        sourceNote: { ar: 'توثيق التراث الغذائي في الجزيرة والفرات.', en: 'Al-Jazira and Euphrates culinary heritage notes.' },
      },
      {
        id: 'jaz-dress',
        domain: 'dress',
        title: { ar: 'الأثواب الفراتية والعباءات والأزياء متعددة المكونات', en: 'Euphrates Dresses & Diverse Community Attire' },
        summary: {
          ar: 'تنوع لوني وزخرفي يعكس تعدد المكونات الثقافية والريفية والبدوية في المنطقة.',
          en: 'Color and embroidery variety reflecting the region’s diverse rural and nomadic communities.',
        },
        sourceNote: { ar: 'دراسات الأزياء الشعبية السورية.', en: 'Syrian regional costume documentation.' },
      },
    ],
  },
  {
    id: 'south',
    name: { ar: 'المناطق الجنوبية (حوران وجبل العرب)', en: 'Southern Region (Hawran & Jabal al-Arab)' },
    shortLabel: { ar: 'الجنوب', en: 'South' },
    cx: 196,
    cy: 318,
    rx: 44,
    ry: 28,
    overview: {
      ar: 'موطن العمارة البازلتية السوداء المميزة بأقواسها الحجرية، ومضافات الضيافة، ومواسم الحصاد والأهازيج الشعبية، ومطبخ القمح والسمن والألبان.',
      en: 'Heartland of distinctive black basalt masonry with stone arches, hospitality reception halls (madafas), harvest songs, and wheat-and-dairy cuisine.',
    },
    examples: [
      {
        id: 'sth-arch',
        domain: 'architecture',
        title: { ar: 'البيوت البازلتية والقناطر الحجرية', en: 'Black Basalt Houses & Stone Arches' },
        summary: {
          ar: 'توظيف الحجر البازلتي البركاني المحلي في الأسقف والجدران والمضافات دون الاعتماد على الخشب النادر.',
          en: 'Using local volcanic basalt slabs and arches for walls, roofs, and reception rooms.',
        },
        sourceNote: { ar: 'اليونسكو (بصرى القديمة) ودراسات العمارة الحورانية.', en: 'UNESCO Ancient City of Bosra & Hawran architectural studies.' },
      },
      {
        id: 'sth-customs',
        domain: 'customs',
        title: { ar: 'تقاليد المضافة والقهوة المرّة وحل الخلافات', en: 'Madafa Hospitality & Bitter Coffee Rituals' },
        summary: {
          ar: 'مساحة اجتماعية للضيافة واستقبال العابرين والتداول في شؤون المجتمع.',
          en: 'Communal hospitality space for welcoming guests and mediating local affairs.',
        },
        sourceNote: { ar: 'توثيق العادات الاجتماعية في جنوب سورية.', en: 'Southern Syrian social heritage notes.' },
        sharedNote: { ar: 'تُشترك تقاليد القهوة والضيافة مع البادية والريف السوري.', en: 'Coffee and hospitality customs are shared with the Badia and rural Syria.' },
      },
      {
        id: 'sth-folk',
        domain: 'folk-arts',
        title: { ar: 'الهجيني والحداء وأهازيج الحصاد', en: 'Al-Hijini, Hida’ & Harvest Chants' },
        summary: {
          ar: 'فنون غنائية شفهية ارتبطت بالعمل الزراعي الجماعي والسفر والمناسبات الاجتماعية.',
          en: 'Oral poetic chants tied to collective harvests, journeys, and social gatherings.',
        },
        sourceNote: { ar: 'توثيق التراث الشفهي في حوران والبادية.', en: 'Oral heritage notes from Hawran and the Badia.' },
      },
      {
        id: 'sth-food',
        domain: 'cuisine',
        title: { ar: 'المليحي والسمن العربي والقمح المسلوق', en: 'Traditional Wheat, Ghee & Festive Dishes' },
        summary: {
          ar: 'أطباق جماعية ترتبط بالولائم والمناسبات الزراعية ومنتجات المراعي والحبوب.',
          en: 'Communal dishes rooted in grain harvests, pastoral dairy, and festive banquets.',
        },
        sourceNote: { ar: 'توثيق المطبخ الشعبي في جنوب سورية.', en: 'Southern Syrian folk cuisine notes.' },
      },
    ],
  },
  {
    id: 'badia',
    name: { ar: 'البادية السورية', en: 'Syrian Badia (Steppe)' },
    shortLabel: { ar: 'البادية', en: 'Badia' },
    cx: 324,
    cy: 236,
    rx: 68,
    ry: 50,
    overview: {
      ar: 'مجال التنقل الرعوي والتبادل التاريخي مع المدن والواحات، تتجلى فيه ثقافة بيت الشعر، وحياكة البسط والصوف، والشعر النبطي والربابة، وتقاليد الضيافة والقهوة.',
      en: 'Zone of pastoral mobility and exchange with oasis towns, expressed through woven black goat-hair tents, wool crafts, oral poetry, rababa, and hospitality.',
    },
    examples: [
      {
        id: 'bad-arch',
        domain: 'architecture',
        title: { ar: 'بيت الشعر وتكيّفه مع التنقل والمناخ', en: 'Bayt al-Sha‘r (Woven Tent) & Climate Adaptation' },
        summary: {
          ar: 'مسكن مرن من شعر الماعز قابل للطي والتوسيع، يحمي من الشمس والرياح الصحراوية.',
          en: 'Modular goat-hair shelter engineered for mobility, sun protection, and desert airflow.',
        },
        sourceNote: { ar: 'دراسات الإثنوغرافيا في البادية السورية.', en: 'Syrian steppe ethnographic studies.' },
      },
      {
        id: 'bad-craft',
        domain: 'crafts',
        title: { ar: 'غزل الصوف وحياكة البسط والسدو', en: 'Wool Spinning & Traditional Flatweave Textiles' },
        summary: {
          ar: 'نسج الأغطية والفواصل والوسائد بخيوط الصوف المصبوغ بألوان ترابية وهندسية.',
          en: 'Weaving rugs, tent dividers, and cushions from naturally dyed sheep and goat wool.',
        },
        sourceNote: { ar: 'توثيق الحرف النسجية في البادية والجزيرة.', en: 'Steppe and Al-Jazira textile craft documentation.' },
      },
      {
        id: 'bad-dress',
        domain: 'dress',
        title: { ar: 'العباءة (البشت) والأزياء المكيّفة مع البادية', en: 'The Cloak (Bisht) & Steppe Attire' },
        summary: {
          ar: 'ملابس فضفاضة تقي من تقلبات الحرارة؛ وأُدرج «البشت» في اليونسكو ضمن ملف عربي مشترك (2025).',
          en: 'Loose garments suited to desert climate; Bisht practices inscribed in a joint UNESCO 2025 file.',
        },
        sourceNote: { ar: 'اليونسكو — ملف مشترك بمشاركة سورية (2025).', en: 'UNESCO joint multinational file with Syria (2025).' },
        sharedNote: { ar: 'عنصر ثقافي مشترك بين عدة دول عربية.', en: 'Shared heritage element across multiple Arab countries.' },
      },
      {
        id: 'bad-customs',
        domain: 'customs',
        title: { ar: 'إكرام الضيف وتحميص القهوة والشعر الشفهي', en: 'Hospitality, Coffee Roasting & Oral Poetry' },
        summary: {
          ar: 'تقاليد متوارثة للترحيب وصون الذاكرة الجماعية عبر القصائد الملقاة على الربابة.',
          en: 'Enduring customs of welcoming travelers and preserving memory through recited poetry.',
        },
        sourceNote: { ar: 'دراسات التراث الشفهي والاجتماعي في البادية.', en: 'Oral and social heritage studies of the Syrian steppe.' },
      },
    ],
  },
];

const ACTIVITY_ITEMS: {
  id: string;
  example: LocalizedText;
  correctDomain: Exclude<HeritageDomain, 'all'>;
  explanation: LocalizedText;
}[] = [
  {
    id: 'act-1',
    example: {
      ar: 'إعادة صهر الزجاج وتشكيله بأنبوب النفخ في أفران من الطوب',
      en: 'Melting recycled glass and shaping it with blowpipes inside brick ovens',
    },
    correctDomain: 'crafts',
    explanation: {
      ar: 'تُصنّف ضمن الحرف والصناعات التقليدية؛ وقد أُدرجت حرفة نفخ الزجاج السوري في قائمة اليونسكو للصون العاجل عام 2023.',
      en: 'Belongs to traditional crafts; traditional Syrian glassblowing was inscribed on UNESCO’s Urgent Safeguarding List in 2023.',
    },
  },
  {
    id: 'act-2',
    example: {
      ar: 'استخدام الفناء الداخلي والبحرة في دمشق أو الحجر البازلتي في حوران',
      en: 'Using an inward courtyard and fountain in Damascus or black basalt in Hawran',
    },
    correctDomain: 'architecture',
    explanation: {
      ar: 'تُصنّف ضمن العمارة السورية التقليدية، التي تتنوع تبعاً للمناخ والمواد المحلية في كل منطقة.',
      en: 'Belongs to traditional Syrian architecture, adapted to each region’s climate and local stone or earth.',
    },
  },
  {
    id: 'act-3',
    example: {
      ar: 'أداء ألحان ثابتة تُكيَّف كلماتها حسب المناسبة الدينية أو الاجتماعية في حلب',
      en: 'Performing fixed melodies with lyrics adapted to spiritual or social occasions in Aleppo',
    },
    correctDomain: 'music',
    explanation: {
      ar: 'إنها القدود الحلبية، أحد أبرز أشكال التراث الموسيقي الغنائي المسجل لدى اليونسكو عام 2021.',
      en: 'This describes Al-Qudoud al-Halabiya, inscribed on UNESCO’s Representative List in 2021.',
    },
  },
  {
    id: 'act-4',
    example: {
      ar: 'تحريك دمى جلدية شفافة خلف ستار مضاء في عروض ساخرة لـ «كراكوز وعواظ»',
      en: 'Animating translucent leather puppets behind a lit screen in “Karakoz & Eiwaz” shows',
    },
    correctDomain: 'folk-arts',
    explanation: {
      ar: 'مسرح خيال الظل من الفنون الشعبية والأدائية والتراث الشفهي المسجل في قائمة الصون العاجل عام 2018.',
      en: 'Shadow play is a folk performing and oral tradition inscribed on the Urgent Safeguarding List in 2018.',
    },
  },
];

const ARCHITECTURE_PLATES: {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
}[] = [
  {
    id: 'damascus-house',
    title: { ar: 'مخطط البيت الدمشقي والفناء الداخلي', en: 'Damascene Courtyard House Plan' },
    caption: { ar: 'تنظيم محوري حول البحرة والإيوان يوفّر الظل والخصوصية والتهوية.', en: 'Axial layout around a central fountain and iwan providing shade and airflow.' },
  },
  {
    id: 'weaving-loom',
    title: { ar: 'رسم تعليمي لنول النسيج اليدوي', en: 'Traditional Weaving Loom Schematic' },
    caption: { ar: 'تقاطع خيوط السداة واللحمة لإنتاج المنسوجات الحريرية والقطنية والصوفية.', en: 'Interlacing warp and weft threads for silk, cotton, and wool textiles.' },
  },
  {
    id: 'brocade-stages',
    title: { ar: 'مراحل مبسّطة لصناعة البروكار', en: 'Simplified Brocade Weaving Stages' },
    caption: { ar: 'من إعداد الخيوط ورسم النقش على البطاقات إلى النسج بالخيوط المعدنية.', en: 'From thread preparation and pattern cards to metallic-thread weaving.' },
  },
  {
    id: 'instruments',
    title: { ar: 'العود والقانون والناي (الأجزاء الأساسية)', en: 'Oud, Qanun & Nay (Basic Parts)' },
    caption: { ar: 'آلات وترية وهوائية محورية في التخت الشرقي والموسيقى التقليدية.', en: 'Core string and wind instruments in traditional Levantine ensembles.' },
  },
  {
    id: 'embroidery',
    title: { ar: 'نماذج توضيحية لزخارف التطريز', en: 'Illustrative Embroidery Motifs' },
    caption: { ar: 'نماذج تعليمية عامة لا تمثل منطقة واحدة بعينها ولا تُعد حصراً لمحافظة محددة.', en: 'General educational motifs—not exclusive to any single Syrian region.' },
  },
  {
    id: 'wood-mosaic',
    title: { ar: 'نموذج تعليمي للموزاييك الخشبي', en: 'Wooden Mosaic (Marquetry) Pattern' },
    caption: { ar: 'وحدات هندسية نجمية متكررة تُنفَّذ بتطعيم أخشاب متعددة الألوان والصدف.', en: 'Repeating geometric star units inlaid with contrasting woods and mother-of-pearl.' },
  },
  {
    id: 'brass-vessels',
    title: { ar: 'أوانٍ نحاسية تقليدية', en: 'Traditional Brass Vessels' },
    caption: { ar: 'أشكال شائعة للصواني والأباريق ودلّة القهوة المزيّنة بالطرق والنقش.', en: 'Common forms of hammered and engraved trays, ewers, and coffee pots.' },
  },
  {
    id: 'ghar-soap',
    title: { ar: 'مراحل صناعة صابون الغار التقليدي', en: 'Traditional Aleppo Ghar Soap Stages' },
    caption: { ar: 'الطبخ الشتوي بالزيت، الفرد والتقطيع اليدوي، الختم، ثم التجفيف لأشهر.', en: 'Winter boiling of olive and laurel oils, cutting, stamping, and months of curing.' },
  },
];

function HeritageDiagramSvg({ id, isAr }: { id: string; isAr: boolean }) {
  return (
    <svg viewBox="0 0 320 180" className="w-full h-auto block bg-[#161513]" aria-hidden="true">
      <rect x="0" y="0" width="320" height="180" fill="#161513" />
      <rect x="10" y="10" width="300" height="160" fill="none" stroke="#C5A46D" strokeOpacity="0.22" strokeWidth="1" />

      {id === 'damascus-house' && (
        <g stroke="#C5A46D" strokeWidth="1.3" fill="none">
          <rect x="44" y="26" width="232" height="128" strokeOpacity="0.7" />
          <rect x="104" y="54" width="112" height="72" fill="#1e1c18" strokeOpacity="0.8" />
          <polygon points="160,72 178,90 160,108 142,90" fill="#2a3940" stroke="#C5A46D" />
          <circle cx="160" cy="90" r="6" fill="#C5A46D" fillOpacity="0.45" />
          <rect x="128" y="26" width="64" height="28" fill="#24211b" />
          <rect x="44" y="64" width="60" height="52" fill="#211f1a" />
          <rect x="216" y="64" width="60" height="52" fill="#211f1a" />
          <line x1="160" y1="154" x2="160" y2="126" stroke="#D8C8A8" strokeDasharray="3 3" />
          <text x="160" y="44" textAnchor="middle" fill="#F5F1E8" stroke="none" fontSize="10">{isAr ? 'الإيوان' : 'Iwan'}</text>
          <text x="160" y="121" textAnchor="middle" fill="#D8C8A8" stroke="none" fontSize="9">{isAr ? 'الفناء والبحرة' : 'Courtyard & Fountain'}</text>
          <text x="74" y="94" textAnchor="middle" fill="#D8C8A8" stroke="none" fontSize="9">{isAr ? 'قاعة' : 'Qa‘a'}</text>
          <text x="246" y="94" textAnchor="middle" fill="#D8C8A8" stroke="none" fontSize="9">{isAr ? 'غرف' : 'Rooms'}</text>
        </g>
      )}

      {id === 'weaving-loom' && (
        <g stroke="#C5A46D" strokeWidth="1.4" fill="none">
          <rect x="64" y="30" width="192" height="120" strokeWidth="2.5" strokeOpacity="0.8" />
          {Array.from({ length: 13 }).map((_, idx) => (
            <line
              key={idx}
              x1={80 + idx * 13}
              y1="32"
              x2={80 + idx * 13}
              y2="148"
              stroke="#D8C8A8"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
          ))}
          {[76, 92, 108, 124].map((y, idx) => (
            <line
              key={y}
              x1="68"
              y1={y}
              x2="252"
              y2={y}
              stroke={idx % 2 === 0 ? '#C5A46D' : '#8b4d3f'}
              strokeWidth="3"
              strokeOpacity="0.85"
            />
          ))}
          <rect x="44" y="88" width="232" height="8" rx="4" fill="#2a241d" stroke="#C5A46D" />
          <text x="160" y="24" textAnchor="middle" fill="#D8C8A8" stroke="none" fontSize="9">
            {isAr ? 'السداة (عمودي) · اللحمة (أفقي) · المكوك' : 'Warp · Weft · Shuttle'}
          </text>
        </g>
      )}

      {id === 'brocade-stages' && (
        <g>
          {[
            { x: 26, n: '1', t: isAr ? 'الخيوط' : 'Threads' },
            { x: 100, n: '2', t: isAr ? 'التصميم' : 'Pattern' },
            { x: 174, n: '3', t: isAr ? 'النسج' : 'Weaving' },
            { x: 248, n: '4', t: isAr ? 'الزخرفة' : 'Finish' },
          ].map((st, idx) => (
            <g key={st.n}>
              <rect x={st.x} y="56" width="52" height="68" fill="#24221d" stroke="#C5A46D" strokeOpacity="0.7" />
              <circle cx={st.x + 26} cy="78" r="11" fill="#C5A46D" fillOpacity="0.16" stroke="#C5A46D" />
              <text x={st.x + 26} y="82" textAnchor="middle" fill="#C5A46D" fontSize="11" fontWeight="bold">{st.n}</text>
              <text x={st.x + 26} y="109" textAnchor="middle" fill="#F5F1E8" fontSize="9.5">{st.t}</text>
              {idx < 3 && (
                <path d={`M ${st.x + 54} 90 L ${st.x + 71} 90`} stroke="#C5A46D" strokeWidth="1.5" markerEnd="" />
              )}
            </g>
          ))}
          <text x="160" y="148" textAnchor="middle" fill="#9E9689" fontSize="9">
            {isAr ? 'مراحل مبسّطة: حرير + خيوط معدنية مذهّبة أو مفضّضة' : 'Silk + metallic-wrapped threads'}
          </text>
        </g>
      )}

      {id === 'instruments' && (
        <g stroke="#C5A46D" strokeWidth="1.3" fill="none">
          {/* Oud */}
          <ellipse cx="76" cy="112" rx="30" ry="38" fill="#2c2218" />
          <rect x="70" y="42" width="12" height="36" fill="#221a13" />
          <circle cx="76" cy="100" r="9" stroke="#D8C8A8" strokeDasharray="2 2" />
          <path d="M 70 42 L 62 28 L 72 28 L 76 42" fill="#221a13" />
          <text x="76" y="164" textAnchor="middle" fill="#F5F1E8" stroke="none" fontSize="10">{isAr ? 'العود' : 'Oud'}</text>

          {/* Qanun */}
          <polygon points="132,126 218,126 218,68 164,68" fill="#26201a" />
          {[78, 88, 98, 108, 118].map((y) => (
            <line key={y} x1={134 + (126 - y) * 0.55} y1={y} x2="216" y2={y} stroke="#D8C8A8" strokeOpacity="0.5" strokeWidth="0.9" />
          ))}
          <text x="175" y="164" textAnchor="middle" fill="#F5F1E8" stroke="none" fontSize="10">{isAr ? 'القانون' : 'Qanun'}</text>

          {/* Nay */}
          <rect x="256" y="34" width="12" height="114" rx="4" fill="#2d261c" />
          {[62, 76, 90, 104, 118, 132].map((y) => (
            <circle key={y} cx="262" cy={y} r="2.1" fill="#151515" stroke="#D8C8A8" />
          ))}
          <text x="262" y="164" textAnchor="middle" fill="#F5F1E8" stroke="none" fontSize="10">{isAr ? 'الناي' : 'Nay'}</text>
        </g>
      )}

      {id === 'embroidery' && (
        <g stroke="#C5A46D" fill="none">
          {[70, 160, 250].map((cx, i) => (
            <g key={cx} transform={`translate(${cx} 90)`}>
              <polygon points="0,-38 34,0 0,38 -34,0" stroke={i === 1 ? '#b25c4c' : '#C5A46D'} strokeWidth="2" />
              <polygon points="0,-24 21,0 0,24 -21,0" stroke="#D8C8A8" strokeWidth="1.2" strokeDasharray="3 3" />
              <circle cx="0" cy="0" r="5" fill={i === 1 ? '#C5A46D' : '#b25c4c'} stroke="none" />
              {[-1, 1].map((sx) => (
                <path key={sx} d={`M ${sx * 16} -22 L ${sx * 24} -30 M ${sx * 16} 22 L ${sx * 24} 30`} stroke="#D8C8A8" strokeWidth="1.2" />
              ))}
            </g>
          ))}
          <text x="160" y="156" textAnchor="middle" fill="#9E9689" stroke="none" fontSize="9">
            {isAr ? 'نماذج هندسية توضيحية (لا تُنسب حصراً لمنطقة واحدة)' : 'Illustrative geometric motifs (not region-exclusive)'}
          </text>
        </g>
      )}

      {id === 'wood-mosaic' && (
        <g stroke="#C5A46D" strokeWidth="1">
          {[110, 160, 210].map((cx) =>
            [62, 114].map((cy) => (
              <g key={`${cx}-${cy}`} transform={`translate(${cx} ${cy})`}>
                <polygon points="0,-22 15,-15 22,0 15,15 0,22 -15,15 -22,0 -15,-15" fill="#2b2117" />
                <polygon points="0,-13 13,0 0,13 -13,0" fill="#D8C8A8" fillOpacity="0.22" />
                <circle cx="0" cy="0" r="3" fill="#F5F1E8" fillOpacity="0.65" />
              </g>
            ))
          )}
          <text x="160" y="158" textAnchor="middle" fill="#9E9689" stroke="none" fontSize="9">
            {isAr ? 'تجميع نجمي هندسي متكرر بتطعيم الخشب والصدف' : 'Repeating inlaid star geometry'}
          </text>
        </g>
      )}

      {id === 'brass-vessels' && (
        <g stroke="#C5A46D" strokeWidth="1.5" fill="#2a2219">
          {/* Tray */}
          <ellipse cx="90" cy="118" rx="46" ry="22" />
          <ellipse cx="90" cy="118" rx="34" ry="15" fill="none" stroke="#D8C8A8" strokeDasharray="3 3" />
          {/* Ewer */}
          <path d="M 164 136 Q 146 106 168 78 L 166 50 L 180 50 L 178 78 Q 200 106 182 136 Z" />
          <path d="M 180 62 Q 206 58 196 96" fill="none" />
          {/* Coffee pot (dallah) */}
          <path d="M 236 136 Q 222 110 236 86 L 234 72 L 254 72 L 252 86 Q 266 110 252 136 Z" />
          <path d="M 235 80 Q 214 78 212 62" fill="none" />
          <path d="M 253 84 Q 274 84 268 118" fill="none" />
        </g>
      )}

      {id === 'ghar-soap' && (
        <g>
          {[
            { x: 24, label: isAr ? 'طبخ الزيت' : 'Boil Oils' },
            { x: 96, label: isAr ? 'الفرد والتبريد' : 'Pour & Cool' },
            { x: 168, label: isAr ? 'التقطيع والختم' : 'Cut & Stamp' },
            { x: 240, label: isAr ? 'التعتيق' : 'Cure (Months)' },
          ].map((s, idx) => (
            <g key={s.label}>
              <rect x={s.x} y="54" width="56" height="62" rx="3" fill="#2a2d21" stroke="#C5A46D" strokeOpacity="0.7" />
              <rect x={s.x + 14} y="66" width="28" height="20" fill="#7c8754" fillOpacity={0.35 + idx * 0.14} stroke="#D8C8A8" strokeOpacity="0.55" />
              <text x={s.x + 28} y="106" textAnchor="middle" fill="#F5F1E8" fontSize="8.8">{s.label}</text>
              {idx < 3 && (
                <line x1={s.x + 58} y1="84" x2={s.x + 70} y2="84" stroke="#C5A46D" strokeWidth="1.4" />
              )}
            </g>
          ))}
          <text x="160" y="148" textAnchor="middle" fill="#9E9689" fontSize="9">
            {isAr ? 'زيت زيتون + زيت غار داخل المصابن التقليدية' : 'Olive oil + laurel oil in traditional masbanas'}
          </text>
        </g>
      )}
    </svg>
  );
}

export function SyrianHeritageInteractive() {
  const { language, t } = useMuseum();
  const isAr = language === 'ar';

  const [selectedRegionId, setSelectedRegionId] = useState<RegionId>('damascus');
  const [selectedDomain, setSelectedDomain] = useState<HeritageDomain>('all');
  const [activityChoices, setActivityChoices] = useState<Record<string, Exclude<HeritageDomain, 'all'>>>({});

  const activeRegion = REGIONS.find((r) => r.id === selectedRegionId) ?? REGIONS[0];
  const filteredExamples =
    selectedDomain === 'all'
      ? activeRegion.examples
      : activeRegion.examples.filter((ex) => ex.domain === selectedDomain);

  const activityAnswered = Object.keys(activityChoices).length;
  const activityCorrect = ACTIVITY_ITEMS.filter(
    (item) => activityChoices[item.id] === item.correctDomain
  ).length;

  return (
    <section className="max-w-[1280px] mx-auto px-5 md:px-8 space-y-14">
      {/* Header */}
      <div className="space-y-2 border-b border-[#C5A46D]/18 pb-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#C5A46D]">
          <Compass className="w-4 h-4" />
          <span>
            {isAr
              ? 'خريطة تخطيطية تعليمية — ليست حدوداً سياسية أو خريطة إثنوغرافية دقيقة'
              : 'Educational schematic map — not modern borders or an exact ethnographic survey'}
          </span>
        </div>
        <h2 className="text-2xl md:text-3xl font-semibold text-[#F5F1E8]">
          {isAr ? 'رحلة في التراث السوري' : 'A Journey Through Syrian Heritage'}
        </h2>
        <p className="text-sm text-[#D8C8A8]/85 max-w-3xl leading-relaxed">
          {isAr
            ? 'اختر منطقة جغرافية وثقافية على الخريطة التخطيطية ثم رشّح حسب المجال التراثي لاكتشاف نماذج موثّقة، مع التذكير بأن كثيراً من الممارسات مشتركة بين عدة مناطق سورية.'
            : 'Select a cultural region on the schematic map and filter by heritage domain to explore documented examples—bearing in mind that many traditions are shared across multiple regions.'}
        </p>
      </div>

      {/* Domain Filter Bar */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2 text-xs text-[#9E9689]">
          <Layers className="w-3.5 h-3.5 text-[#C5A46D]" />
          <span>{isAr ? 'تصفية حسب المجال التراثي:' : 'Filter by heritage domain:'}</span>
        </div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label={isAr ? 'مجالات التراث' : 'Heritage domains'}>
          {DOMAIN_FILTERS.map((filter) => {
            const active = selectedDomain === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDomain(filter.id)}
                className={`px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#C5A46D] text-[#151515] border-[#C5A46D] font-semibold'
                    : 'bg-[#1f1e1b] text-[#D8C8A8] border-[#C5A46D]/20 hover:border-[#C5A46D]/60'
                }`}
              >
                {t(filter.label)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Map + Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 bg-[#1b1a17] border border-[#C5A46D]/22 p-4 sm:p-5 space-y-3">
          <svg
            viewBox="0 0 470 370"
            className="w-full h-auto block bg-[#141311]"
            role="img"
            aria-label={isAr ? 'خريطة تخطيطية للمناطق التراثية السورية' : 'Schematic map of Syrian heritage regions'}
          >
            {/* Mediterranean sea schematic hint */}
            <rect x="0" y="0" width="96" height="370" fill="#172024" />
            <text x="48" y="185" textAnchor="middle" fill="#6f8b96" fontSize="10" transform="rotate(-90 48 185)">
              {isAr ? 'المتوسط (تخطيطي)' : 'Mediterranean (schematic)'}
            </text>

            {/* General landmass envelope (stylized, not precise administrative border) */}
            <path
              d="M 102 96 Q 190 40 315 55 Q 430 62 442 132 Q 422 215 360 296 Q 275 344 176 352 Q 112 315 104 240 Z"
              fill="#22201b"
              stroke="#C5A46D"
              strokeOpacity="0.28"
              strokeWidth="1.5"
              strokeDasharray="6 5"
            />

            {/* Euphrates schematic flow line */}
            <path
              d="M 272 56 Q 312 128 366 158 Q 408 184 426 218"
              fill="none"
              stroke="#4d7583"
              strokeWidth="3.2"
              strokeOpacity="0.55"
            />
            <text x="394" y="170" fill="#89adb8" fontSize="8.5" textAnchor="middle">
              {isAr ? 'الفرات' : 'Euphrates'}
            </text>

            {/* Clickable & keyboard-accessible heritage zones */}
            {REGIONS.map((region) => {
              const active = region.id === selectedRegionId;
              const matchesDomain =
                selectedDomain === 'all' ||
                region.examples.some((ex) => ex.domain === selectedDomain);
              return (
                <g
                  key={region.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={active}
                  aria-label={t(region.name)}
                  onClick={() => setSelectedRegionId(region.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedRegionId(region.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <ellipse
                    cx={region.cx}
                    cy={region.cy}
                    rx={region.rx}
                    ry={region.ry}
                    fill={active ? '#C5A46D' : '#2f2b23'}
                    fillOpacity={active ? 0.3 : matchesDomain ? 0.72 : 0.25}
                    stroke={active ? '#F5F1E8' : '#C5A46D'}
                    strokeOpacity={active ? 0.95 : matchesDomain ? 0.65 : 0.25}
                    strokeWidth={active ? 2 : 1.2}
                    strokeDasharray={active ? undefined : '4 3'}
                  />
                  <text
                    x={region.cx}
                    y={region.cy + 4}
                    textAnchor="middle"
                    fill={active ? '#F5F1E8' : '#D8C8A8'}
                    fontSize="11.5"
                    fontWeight={active ? 700 : 500}
                  >
                    {t(region.shortLabel)}
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="text-[11px] text-[#9E9689] leading-relaxed">
            {isAr
              ? 'ملاحظة: الرسم تخطيطي مبسّط يهدف لإظهار التنوع الثقافي والجغرافي فقط، وليس خريطة حدود سياسية أو مسحاً إثنوغرافياً دقيقاً.'
              : 'Note: Simplified schematic illustrating geographic and cultural diversity—not a political or exact ethnographic map.'}
          </p>
        </div>

        <div className="lg:col-span-6 bg-[#252525] border border-[#C5A46D]/20 p-6 space-y-5">
          <div className="space-y-2 border-b border-[#C5A46D]/14 pb-4">
            <div className="flex items-center gap-2 text-xs text-[#C5A46D]">
              <MapPin className="w-3.5 h-3.5" />
              <span>{isAr ? 'المنطقة المختارة' : 'Selected Region'}</span>
            </div>
            <h3 className="text-xl font-semibold text-[#F5F1E8]">{t(activeRegion.name)}</h3>
            <p className="text-sm text-[#D8C8A8]/90 leading-relaxed">{t(activeRegion.overview)}</p>
          </div>

          {filteredExamples.length > 0 ? (
            <div className="space-y-4">
              {filteredExamples.map((ex) => {
                const domainObj = DOMAIN_FILTERS.find((d) => d.id === ex.domain);
                return (
                  <article key={ex.id} className="bg-[#1b1a17] border border-[#C5A46D]/16 p-4 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#C5A46D]">
                      <span>{domainObj ? t(domainObj.label) : ex.domain}</span>
                      {ex.sharedNote && (
                        <span className="text-[#9E9689]">{t(ex.sharedNote)}</span>
                      )}
                    </div>
                    <h4 className="text-sm md:text-base font-semibold text-[#F5F1E8]">
                      {t(ex.title)}
                    </h4>
                    <p className="text-xs md:text-sm text-[#D8C8A8]/88 leading-relaxed">
                      {t(ex.summary)}
                    </p>
                    <p className="text-[11px] text-[#9E9689] pt-1">
                      {isAr ? 'المصدر: ' : 'Source: '}
                      {t(ex.sourceNote)}
                    </p>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-[#9E9689] py-4">
              {isAr
                ? 'لا تتوفر بطاقة مفصلة لهذا المجال داخل هذه المنطقة تحديداً ضمن هذا الملخص، رغم احتمالية حضوره محلياً. جرّب اختيار «جميع المجالات» أو منطقة أخرى.'
                : 'No dedicated card is listed for this specific filter here (though related practices may exist locally). Try “All Domains” or another region.'}
            </p>
          )}
        </div>
      </div>

      {/* 8 Explanatory Local SVG Plates */}
      <div className="space-y-6">
        <div className="space-y-1.5">
          <p className="text-xs text-[#C5A46D]">
            {isAr ? 'لوحات توضيحية محلية (SVG)' : 'Local Explanatory Plates (SVG)'}
          </p>
          <h3 className="text-xl md:text-2xl font-semibold text-[#F5F1E8]">
            {isAr ? 'مخططات العمارة والحرف والموسيقى والتقاليد' : 'Architecture, Craft, Music & Tradition Schematics'}
          </h3>
          <p className="text-xs text-[#9E9689]">
            {isAr
              ? 'جميع الرسوم التالية رسوم توضيحية تعليمية محلية وليست صوراً فوتوغرافية أصلية للقطع أو الممارسات.'
              : 'All diagrams below are local educational illustrations and not original photographs.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ARCHITECTURE_PLATES.map((plate) => (
            <figure
              key={plate.id}
              className="bg-[#252525] border border-[#C5A46D]/16 flex flex-col overflow-hidden"
            >
              <HeritageDiagramSvg id={plate.id} isAr={isAr} />
              <figcaption className="p-4 space-y-1.5 flex-1">
                <h4 className="text-sm font-semibold text-[#F5F1E8] leading-snug">
                  {t(plate.title)}
                </h4>
                <p className="text-xs text-[#D8C8A8]/80 leading-relaxed">
                  {t(plate.caption)}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* End-of-Journey Interactive Classification Activity */}
      <div className="bg-[#191816] border border-[#C5A46D]/20 p-6 md:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#C5A46D]/14 pb-4">
          <div className="space-y-1">
            <p className="text-xs text-[#C5A46D]">
              {isAr ? 'نشاط تفاعلي ختامي' : 'End-of-Journey Activity'}
            </p>
            <h3 className="text-xl font-semibold text-[#F5F1E8]">
              {isAr ? 'صنّف المثال التراثي حسب مجاله' : 'Classify Each Heritage Example'}
            </h3>
          </div>
          {activityAnswered > 0 && (
            <div className="flex items-center gap-4 text-xs">
              <span className="text-[#C5A46D] tabular-nums">
                {isAr
                  ? `المطابقة: ${activityCorrect} / ${ACTIVITY_ITEMS.length}`
                  : `Matched: ${activityCorrect} / ${ACTIVITY_ITEMS.length}`}
              </span>
              <button
                type="button"
                onClick={() => setActivityChoices({})}
                className="inline-flex items-center gap-1 text-[#D8C8A8] hover:text-[#C5A46D] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'إعادة' : 'Reset'}</span>
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ACTIVITY_ITEMS.map((item) => {
            const chosen = activityChoices[item.id];
            const isCorrect = chosen === item.correctDomain;
            return (
              <div key={item.id} className="bg-[#252525] border border-[#C5A46D]/16 p-5 space-y-3.5">
                <p className="text-sm font-semibold text-[#F5F1E8] leading-relaxed">
                  {t(item.example)}
                </p>
                <div className="flex flex-wrap gap-2">
                  {DOMAIN_FILTERS.filter((f) =>
                    ['crafts', 'architecture', 'music', 'folk-arts'].includes(f.id)
                  ).map((opt) => {
                    const optId = opt.id as Exclude<HeritageDomain, 'all'>;
                    const selected = chosen === optId;
                    const correctOpt = optId === item.correctDomain;
                    let cls =
                      'bg-[#1b1a17] border-[#C5A46D]/20 text-[#D8C8A8] hover:border-[#C5A46D]/60';
                    if (chosen) {
                      if (correctOpt) {
                        cls = 'bg-[#C5A46D]/18 border-[#C5A46D] text-[#F5F1E8]';
                      } else if (selected && !correctOpt) {
                        cls = 'bg-[#382320] border-[#a86258] text-[#F5F1E8]';
                      } else {
                        cls = 'bg-[#1b1a17] border-[#C5A46D]/10 text-[#9E9689]';
                      }
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setActivityChoices((prev) => ({ ...prev, [item.id]: optId }))
                        }
                        className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${cls}`}
                      >
                        {t(opt.label)}
                      </button>
                    );
                  })}
                </div>
                {chosen && (
                  <p className="text-xs text-[#D8C8A8]/90 leading-relaxed flex items-start gap-2 pt-2 border-t border-[#C5A46D]/12">
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        isCorrect ? 'text-[#C5A46D]' : 'text-[#9E9689]'
                      }`}
                    />
                    <span>{t(item.explanation)}</span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
