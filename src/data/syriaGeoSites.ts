import type { HallSlug, LocalizedText } from '../types/museum';

export type SyriaPeriodFilter =
  | 'all'
  | 'bronze-age'
  | 'classical'
  | 'islamic-heritage';

export interface SyriaGeoSite {
  id: string;
  hallId: HallSlug;
  isHallPrimary: boolean;
  periodGroup: Exclude<SyriaPeriodFilter, 'all'>;
  lat: number;
  lng: number;
  siteName: LocalizedText;
  regionLabel: LocalizedText;
  eraShort: LocalizedText;
  brief: LocalizedText;
  photoPath: string;
  coordinateSource: LocalizedText;
}

export const PERIOD_FILTERS: Array<{
  id: SyriaPeriodFilter;
  label: LocalizedText;
  eraHint: LocalizedText;
}> = [
  {
    id: 'all',
    label: { ar: 'جميع الفترات', en: 'All Periods' },
    eraHint: { ar: '١٠ مواقع أثرية وتراثية', en: '10 documented sites' },
  },
  {
    id: 'bronze-age',
    label: { ar: 'العصر البرونزي', en: 'Bronze Age' },
    eraHint: { ar: 'نحو 2900–1185 ق.م', en: 'c. 2900–1185 BCE' },
  },
  {
    id: 'classical',
    label: { ar: 'التدمري والروماني والبيزنطي', en: 'Palmyrene, Roman & Byzantine' },
    eraHint: { ar: 'القرن ١ ق.م – ٧ م', en: '1st c. BCE – 7th c. CE' },
  },
  {
    id: 'islamic-heritage',
    label: { ar: 'الإسلامي والتراث الحي', en: 'Islamic & Living Heritage' },
    eraHint: { ar: 'القرن ٧ م – الحاضر', en: '7th c. CE – Present' },
  },
];

/**
 * Verified WGS84 geographic coordinates (latitude, longitude) for all archaeological
 * and heritage sites represented in the museum's seven halls.
 * All photoPath assets reference existing local verified site photographs.
 */
export const SYRIA_GEO_SITES: SyriaGeoSite[] = [
  {
    id: 'ebla',
    hallId: 'ebla',
    isHallPrimary: true,
    periodGroup: 'bronze-age',
    lat: 35.79806,
    lng: 36.79806,
    siteName: {
      ar: 'إيبلا (تل مرديخ)',
      en: 'Ebla (Tell Mardikh)',
    },
    regionLabel: {
      ar: 'محافظة إدلب — شمال غرب سورية',
      en: 'Idlib Governorate — Northwestern Syria',
    },
    eraShort: {
      ar: 'العصر البرونزي المبكر (نحو 2400–2300 ق.م)',
      en: 'Early Bronze Age (c. 2400–2300 BCE)',
    },
    brief: {
      ar: 'عاصمة مملكة إيبلا وحاضنة الأرشيف الملكي الشهير في القصر G الذي ضم آلاف الرقم المسمارية.',
      en: 'Capital of the Kingdom of Ebla, famed for the Palace G royal archive of cuneiform clay tablets.',
    },
    photoPath: './assets/archaeological-sites/site-ebla.jpg',
    coordinateSource: {
      ar: 'إحداثيات موثقة: 35°47′53″N, 36°47′53″E (سجل المواقع الأثرية / Wikipedia)',
      en: 'Verified WGS84: 35°47′53″N, 36°47′53″E (Archaeological Survey / Wikipedia)',
    },
  },
  {
    id: 'ugarit',
    hallId: 'ugarit',
    isHallPrimary: true,
    periodGroup: 'bronze-age',
    lat: 35.60194,
    lng: 35.78194,
    siteName: {
      ar: 'أوغاريت (رأس شمرا)',
      en: 'Ugarit (Ras Shamra)',
    },
    regionLabel: {
      ar: 'شمال اللاذقية — الساحل السوري',
      en: 'North of Latakia — Syrian Coast',
    },
    eraShort: {
      ar: 'العصر البرونزي المتأخر (نحو 1450–1185 ق.م)',
      en: 'Late Bronze Age (c. 1450–1185 BCE)',
    },
    brief: {
      ar: 'ميناء متوسطي ومملكة تجارية وثقافية عُرفت بأبجديتها المسمارية ونصوص دورة بعل وأقدم تدوين موسيقي.',
      en: 'Mediterranean port kingdom renowned for its cuneiform abecedary, Baal Cycle texts, and Hurrian hymn.',
    },
    photoPath: './assets/archaeological-sites/site-ugarit.jpg',
    coordinateSource: {
      ar: 'إحداثيات موثقة: 35°36′07″N, 35°46′55″E (سجل رأس شمرا الأثري)',
      en: 'Verified WGS84: 35°36′07″N, 35°46′55″E (Ras Shamra Archaeological Record)',
    },
  },
  {
    id: 'mari',
    hallId: 'mari',
    isHallPrimary: true,
    periodGroup: 'bronze-age',
    lat: 34.54944,
    lng: 40.89000,
    siteName: {
      ar: 'ماري (تل الحريري)',
      en: 'Mari (Tell Hariri)',
    },
    regionLabel: {
      ar: 'حوض الفرات الأوسط — قرب البوكمال',
      en: 'Middle Euphrates — Near Abu Kamal',
    },
    eraShort: {
      ar: 'العصر البرونزي المبكر والمتوسط (نحو 2900–1761 ق.م)',
      en: 'Early & Middle Bronze Age (c. 2900–1761 BCE)',
    },
    brief: {
      ar: 'مدينة نهرية كبرى على الفرات تحكمت بالتجارة بين بلاد الرافدين والشام، واشتهرت بقصرها الملكي وأرشيفها.',
      en: 'Major Euphrates river-state bridging Mesopotamia and the Levant, celebrated for its palace and royal archives.',
    },
    photoPath: './assets/archaeological-sites/site-mari.jpg',
    coordinateSource: {
      ar: 'إحداثيات موثقة: 34°32′58″N, 40°53′24″E (تل الحريري / Wikipedia)',
      en: 'Verified WGS84: 34°32′58″N, 40°53′24″E (Tell Hariri / Wikipedia)',
    },
  },
  {
    id: 'palmyra',
    hallId: 'palmyra',
    isHallPrimary: true,
    periodGroup: 'classical',
    lat: 34.55417,
    lng: 38.26667,
    siteName: {
      ar: 'تدمر الأثرية (بالميرا)',
      en: 'Ancient Site of Palmyra',
    },
    regionLabel: {
      ar: 'البادية السورية الوسطى — محافظة حمص',
      en: 'Central Syrian Desert — Homs Governorate',
    },
    eraShort: {
      ar: 'القرن الأول ق.م – القرن الثالث الميلادي',
      en: '1st Century BCE – 3rd Century CE',
    },
    brief: {
      ar: 'واحة القوافل الملكية في البادية السورية، اشتهرت بالشارع المستقيم ومعبد بعل والتماثيل النصفية الجنائزية.',
      en: 'Oasis caravan metropolis in the Syrian steppe, famed for its Great Colonnade, Sanctuary of Bel, and funerary busts.',
    },
    photoPath: './assets/archaeological-sites/site-palmyra.jpg',
    coordinateSource: {
      ar: 'إحداثيات موثقة: 34°33′15″N, 38°16′00″E (قائمة اليونسكو للتراث العالمي)',
      en: 'Verified WGS84: 34°33′15″N, 38°16′00″E (UNESCO World Heritage Official)',
    },
  },
  {
    id: 'bosra',
    hallId: 'roman-byzantine',
    isHallPrimary: true,
    periodGroup: 'classical',
    lat: 32.51806,
    lng: 36.48167,
    siteName: {
      ar: 'مدينة بصرى القديمة',
      en: 'Ancient City of Bosra',
    },
    regionLabel: {
      ar: 'حوران / محافظة درعا — جنوب سورية',
      en: 'Hauran / Daraa Governorate — Southern Syria',
    },
    eraShort: {
      ar: 'العهد النبطي والروماني والبيزنطي',
      en: 'Nabataean, Roman & Byzantine Eras',
    },
    brief: {
      ar: 'عاصمة الولاية العربية الرومانية، وتحتضن مسرحاً رومانياً محفوظاً بالكامل مبنياً من الحجر البازلتي الأسود.',
      en: 'Capital of Roman Arabia, renowned for its remarkably intact black-basalt Roman theater.',
    },
    photoPath: './assets/archaeological-sites/site-bosra.jpg',
    coordinateSource: {
      ar: 'إحداثيات موثقة: 32°31′05″N, 36°28′54″E (قائمة اليونسكو للتراث العالمي)',
      en: 'Verified WGS84: 32°31′05″N, 36°28′54″E (UNESCO World Heritage Official)',
    },
  },
  {
    id: 'apamea',
    hallId: 'roman-byzantine',
    isHallPrimary: false,
    periodGroup: 'classical',
    lat: 35.41667,
    lng: 36.38333,
    siteName: {
      ar: 'أفاميا (قلعة المضيق)',
      en: 'Apamea on the Orontes',
    },
    regionLabel: {
      ar: 'سهل الغاب / محافظة حماة — وسط غرب سورية',
      en: 'Ghab Plain / Hama Governorate — West-Central Syria',
    },
    eraShort: {
      ar: 'العهد السلوقي والروماني والبيزنطي',
      en: 'Seleucid, Roman & Byzantine Eras',
    },
    brief: {
      ar: 'حاضرة كبرى على وادي العاصي اشتهرت بشارعها المعمد الممتد لنحو كيلومترين ومدرستها الفلسفية ولوحات الفسيفساء.',
      en: 'Major Orontes metropolis famed for its two-kilometer colonnaded Cardo Maximus, philosophical school, and mosaics.',
    },
    photoPath: './assets/archaeological-sites/site-apamea.jpg',
    coordinateSource: {
      ar: 'إحداثيات موثقة: 35°25′00″N, 36°23′00″E (المسح الأثري / Wikipedia)',
      en: 'Verified WGS84: 35°25′00″N, 36°23′00″E (Archaeological Record / Wikipedia)',
    },
  },
  {
    id: 'umayyad',
    hallId: 'islamic',
    isHallPrimary: true,
    periodGroup: 'islamic-heritage',
    lat: 33.51139,
    lng: 36.30667,
    siteName: {
      ar: 'دمشق القديمة (الجامع الأموي الكبير)',
      en: 'Damascus (Great Umayyad Mosque)',
    },
    regionLabel: {
      ar: 'دمشق القديمة — جنوب سورية',
      en: 'Old City of Damascus — Southern Syria',
    },
    eraShort: {
      ar: 'العصر الأموي وما تلاه (تشييد 705–715 م)',
      en: 'Umayyad Era & Successive Periods (705–715 CE)',
    },
    brief: {
      ar: 'قلب دمشق التاريخية وأحد أقدم وأعظم مساجد العالم الإسلامي، يجمع الفسيفساء الدمشقية والعمارة الحجرية المتعاقبة.',
      en: 'Heart of historic Damascus and a landmark of early Islamic architecture with renowned golden mosaics.',
    },
    photoPath: './assets/archaeological-sites/site-umayyad.jpg',
    coordinateSource: {
      ar: 'إحداثيات موثقة: 33°30′41″N, 36°18′24″E (دمشق القديمة / اليونسكو)',
      en: 'Verified WGS84: 33°30′41″N, 36°18′24″E (Ancient City of Damascus / UNESCO)',
    },
  },
  {
    id: 'crac',
    hallId: 'islamic',
    isHallPrimary: false,
    periodGroup: 'islamic-heritage',
    lat: 34.75694,
    lng: 36.29472,
    siteName: {
      ar: 'قلعة الحصن (كراك دي شوفالييه)',
      en: 'Crac des Chevaliers',
    },
    regionLabel: {
      ar: 'ريف حمص الغربي — ممر حمص',
      en: 'Western Homs Countryside — Homs Gap',
    },
    eraShort: {
      ar: 'العصور الوسطى والأيوبية والمملوكية (القرن ١١–١٣ م)',
      en: 'Medieval, Ayyubid & Mamluk Eras (11th–13th c. CE)',
    },
    brief: {
      ar: 'من أبرز القلاع الدفاعية المحفوظة في الشرق، تشرف على الممر الاستراتيجي بين الساحل السوري والداخل.',
      en: 'One of the best-preserved medieval fortresses, commanding the strategic pass between the coast and interior.',
    },
    photoPath: './assets/archaeological-sites/site-crac.jpg',
    coordinateSource: {
      ar: 'إحداثيات موثقة: 34°45′25″N, 36°17′41″E (قائمة اليونسكو للتراث العالمي)',
      en: 'Verified WGS84: 34°45′25″N, 36°17′41″E (UNESCO World Heritage Official)',
    },
  },
  {
    id: 'aleppo',
    hallId: 'islamic',
    isHallPrimary: false,
    periodGroup: 'islamic-heritage',
    lat: 36.19917,
    lng: 37.16250,
    siteName: {
      ar: 'قلعة حلب التاريخية',
      en: 'Citadel of Aleppo',
    },
    regionLabel: {
      ar: 'مدينة حلب القديمة — شمال سورية',
      en: 'Ancient City of Aleppo — Northern Syria',
    },
    eraShort: {
      ar: 'طبقات متعاقبة أبرزها العهد الحمداني والأيوبي والمملوكي',
      en: 'Multi-period Citadel (Hamdanid, Ayyubid & Mamluk)',
    },
    brief: {
      ar: 'حصن حلب المنيف فوق تل استيطان عريق، يبرز البوابة المحصنة وقاعة العرش ومآثر العمارة الحلبية.',
      en: 'Monumental fortified acropolis rising above Old Aleppo, famed for its glacis, entrance bridge, and Ayyubid throne hall.',
    },
    photoPath: './assets/archaeological-sites/site-aleppo.jpg',
    coordinateSource: {
      ar: 'إحداثيات موثقة: 36°11′57″N, 37°09′45″E (مدينة حلب القديمة / اليونسكو)',
      en: 'Verified WGS84: 36°11′57″N, 37°09′45″E (Ancient City of Aleppo / UNESCO)',
    },
  },
  {
    id: 'azm',
    hallId: 'heritage',
    isHallPrimary: true,
    periodGroup: 'islamic-heritage',
    lat: 33.51000,
    lng: 36.30694,
    siteName: {
      ar: 'قصر العظم (التراث الدمشقي الحي)',
      en: 'Azem Palace (Damascene Living Heritage)',
    },
    regionLabel: {
      ar: 'البزورية — دمشق القديمة',
      en: 'Al-Buzuriyah — Old Damascus',
    },
    eraShort: {
      ar: 'القرن الثامن عشر الميلادي — استمرارية التراث الحي',
      en: '18th Century CE — Living Heritage Continuum',
    },
    brief: {
      ar: 'نموذج حي للعمارة الدمشقية بالأبلق والحرف اليدوية الشامية والفنون التقليدية المحفوظة في قاعات القصر.',
      en: 'Landmark of Damascene ablaq courtyard architecture housing traditional Syrian crafts and living heritage.',
    },
    photoPath: './assets/heritage/site-azm.jpg',
    coordinateSource: {
      ar: 'إحداثيات موثقة: 33°30′36″N, 36°18′25″E (متحف التقاليد الشعبية — دمشق)',
      en: 'Verified WGS84: 33°30′36″N, 36°18′25″E (Museum of Popular Traditions, Damascus)',
    },
  },
];

export const GEOGRAPHIC_DATA_SOURCES = {
  baseTiles: {
    ar: 'خرائط الأساس الجغرافية: مساهمو OpenStreetMap (ODbL) عبر خوادم OpenStreetMap القياسية.',
    en: 'Base map tiles: OpenStreetMap contributors (ODbL) via standard OpenStreetMap tile servers.',
  },
  boundaryLayer: {
    ar: 'الحدود الجغرافية للجمهورية العربية السورية: قاعدة بيانات geoBoundaries (SYR ADM0 — رخصة ODbL 1.0).',
    en: 'National boundary polygon of Syria: geoBoundaries (SYR ADM0 — ODbL 1.0).',
  },
  siteCoordinates: {
    ar: 'إحداثيات المواقع الأثرية: نظام WGS84 استناداً إلى سجلات اليونسكو والمسوحات الأثرية الموثقة.',
    en: 'Archaeological site coordinates: WGS84 coordinates derived from UNESCO and documented archaeological records.',
  },
  connectivityNote: {
    ar: 'ملاحظة تشغيلية: تتطلب خلفية خرائط OpenStreetMap اتصالاً نشطاً بالإنترنت لتحميل الشرائح الجغرافية، بينما تبقى حدود سورية ومواقع الآثار متاحة محلياً.',
    en: 'Connectivity note: OpenStreetMap background tiles require an active internet connection; Syria’s verified border and site markers remain bundled locally.',
  },
};
