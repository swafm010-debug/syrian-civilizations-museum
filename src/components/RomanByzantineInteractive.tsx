import { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Compass,
  Landmark,
  MapPin,
} from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';

interface AncientCity {
  id: string;
  x: number;
  y: number;
  nameAr: string;
  nameEn: string;
  eraAr: string;
  eraEn: string;
  roleAr: string;
  roleEn: string;
}

const ANCIENT_CITIES: AncientCity[] = [
  {
    id: 'antioch',
    x: 158,
    y: 66,
    nameAr: 'أنطاكية (على العاصي)',
    nameEn: 'Antioch (on the Orontes)',
    eraAr: 'العصران الروماني والبيزنطي المبكر',
    eraEn: 'Roman & Early Byzantine',
    roleAr:
      'إحدى أكبر حواضر الشرق الروماني ومركز إداري وثقافي ومسيحي بارز (موقعها الحديث أنطاكية في تركيا حالياً).',
    roleEn:
      'One of the greatest metropolises of the Roman East and a major administrative and early Christian center (modern Antakya, Turkey).',
  },
  {
    id: 'laodicea',
    x: 108,
    y: 122,
    nameAr: 'اللاذقية (لاودكية)',
    nameEn: 'Laodicea (Latakia)',
    eraAr: 'العصران الهلنستي والروماني',
    eraEn: 'Hellenistic & Roman',
    roleAr:
      'ميناء متوسطي رئيسي يربط الساحل السوري بالممرات الداخلية وتجارة الحبوب والزيت والنبيذ.',
    roleEn:
      'Key Mediterranean port linking coastal shipping with inland Syrian agricultural and commercial routes.',
  },
  {
    id: 'apamea',
    x: 194,
    y: 132,
    nameAr: 'أفاميا',
    nameEn: 'Apamea',
    eraAr: 'العصور الهلنستية والرومانية والبيزنطية',
    eraEn: 'Hellenistic, Roman & Byzantine',
    roleAr:
      'اشتهرت بشارعها العظيم المعمد (نحو 1.8 كم) ومدرستها الفلسفية الأفلاطونية المحدثة وفسيفسائها الفاخرة.',
    roleEn:
      'Renowned for its grand colonnaded avenue (~1.8 km), Neoplatonic philosophical tradition, and lavish mosaics.',
  },
  {
    id: 'emesa',
    x: 204,
    y: 186,
    nameAr: 'حمص (إيميسا)',
    nameEn: 'Emesa (Homs)',
    eraAr: 'العصر الروماني الإمبراطوري',
    eraEn: 'Imperial Roman Era',
    roleAr:
      'عقدة مواصلات بين وادي العاصي وتدمر، برزت دينياً وسياسياً في القرن الثالث الميلادي بفضل أسرة سيبتيميوس سيفيروس وزوجته جوليا دومنا.',
    roleEn:
      'Crossroads between the Orontes Valley and Palmyra; prominent politically and religiously through the Severan dynasty.',
  },
  {
    id: 'damascus',
    x: 192,
    y: 252,
    nameAr: 'دمشق',
    nameEn: 'Damascus',
    eraAr: 'استمرار حضري متعدد العصور',
    eraEn: 'Continuous Multi-Period City',
    roleAr:
      'مدينة عريقة حافظت على مخططها الشبكي الروماني (الشارع المستقيم) وضمّت معبد جوبيتر الذي تحوّل لاحقاً إلى الجامع الأموي.',
    roleEn:
      'Ancient city preserving its Roman street grid (Via Recta) and Temple of Jupiter precinct, later transformed under the Umayyads.',
  },
  {
    id: 'shahba',
    x: 238,
    y: 288,
    nameAr: 'شهبا (فيليبوبوليس)',
    nameEn: 'Shahba (Philippopolis)',
    eraAr: 'منتصف القرن الثالث الميلادي',
    eraEn: 'Mid-3rd Century CE',
    roleAr:
      'مسقط رأس الإمبراطور فيليب العربي (244–249 م) الذي أعاد تخطيطها مدينةً إمبراطوريةً مزوّدة بمسرح وحمامات ولوحات فسيفساء نادرة.',
    roleEn:
      'Birthplace of Emperor Philip the Arab (244–249 CE), rebuilt on a monumental Roman plan with baths, theater, and mosaics.',
  },
  {
    id: 'bosra',
    x: 222,
    y: 318,
    nameAr: 'بصرى',
    nameEn: 'Bosra (Bostra)',
    eraAr: 'من القرن الثاني الميلادي فصاعداً',
    eraEn: '2nd Century CE Onward',
    roleAr:
      'عاصمة ولاية العربية الرومانية بعد عام 106 م؛ تشتهر بمسرحها الروماني الضخم المبني من البازلت الأسود.',
    roleEn:
      'Capital of Roman Arabia after 106 CE; celebrated for its remarkably preserved black basalt Roman theater.',
  },
  {
    id: 'dura',
    x: 542,
    y: 196,
    nameAr: 'دورا أوروبوس',
    nameEn: 'Dura-Europos',
    eraAr: 'العصران البارثي والروماني (حتى نحو 256 م)',
    eraEn: 'Parthian & Roman (to c. 256 CE)',
    roleAr:
      'مدينة حدودية على الفرات حفظ مناخها الجاف معابد وكنيساً يهودياً وكنيسةً منزليةً مسيحيةً ومباني سكنيةً تعكس تعددها الديني.',
    roleEn:
      'Euphrates frontier city famed for preserving diverse temples, a painted synagogue, a Christian house-church, and urban blocks.',
  },
];

interface CityBuilding {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  labelAr: string;
  labelEn: string;
  functionAr: string;
  functionEn: string;
  significanceAr: string;
  significanceEn: string;
  exampleAr: string;
  exampleEn: string;
}

const CITY_BUILDINGS: CityBuilding[] = [
  {
    id: 'street',
    x: 86,
    y: 148,
    w: 548,
    h: 36,
    labelAr: 'الشارع الرئيسي المعمد',
    labelEn: 'Main Colonnaded Street',
    functionAr: 'شريان الحركة والمواكب والربط بين بوابات المدينة ومرافقها الرئيسية.',
    functionEn: 'Primary civic spine linking city gates, plazas, and public monuments.',
    significanceAr:
      'نظّم حركة القوافل والمشاة وحمى المتسوقين بأروقته المظللة، كما عكس مكانة المدينة ومستوى ثرائها.',
    significanceEn:
      'Sheltered pedestrians and shops with shaded porticoes while showcasing civic prestige.',
    exampleAr: 'أفاميا (شارع الأعمدة بطول نحو 1.8 كم) ودمشق (الشارع المستقيم).',
    exampleEn: 'Apamea (~1.8 km Great Colonnade) and Damascus (Via Recta).',
  },
  {
    id: 'gate',
    x: 24,
    y: 130,
    w: 58,
    h: 72,
    labelAr: 'البوابة / القوس',
    labelEn: 'Monumental Gate / Arch',
    functionAr: 'مدخل دفاعي وتشريفي يفصل بين الفضاء الحضري الداخلي والطرق الخارجية.',
    functionEn: 'Ceremonial and defensive threshold connecting the city to regional roads.',
    significanceAr:
      'نظّمت الدخول وجباية الرسوم وأعلنت الهوية المعمارية والإدارية للمدينة أمام القادمين.',
    significanceEn:
      'Regulated entry and tolls while projecting civic and imperial identity.',
    exampleAr: 'باب شرقي في دمشق والبوابات البازلتية في بصرى وشهبا.',
    exampleEn: 'Bab Sharqi in Damascus and the basalt gates of Bosra and Shahba.',
  },
  {
    id: 'agora',
    x: 230,
    y: 52,
    w: 142,
    h: 82,
    labelAr: 'الساحة العامة (الأغورا)',
    labelEn: 'Public Plaza (Agora / Forum)',
    functionAr: 'فضاء مفتوح للاجتماعات المدنية والإعلانات الرسمية والتفاعل الاجتماعي.',
    functionEn: 'Open civic heart for public gatherings, decrees, and social life.',
    significanceAr:
      'مثّلت مركز الحياة السياسية البلدية والتواصل اليومي بين سكان المدينة وضيوفها.',
    significanceEn:
      'Anchored municipal administration and everyday community exchange.',
    exampleAr: 'الساحات العامة في أفاميا ودورا أوروبوس وتدمر.',
    exampleEn: 'Civic agoras documented at Apamea, Dura-Europos, and Palmyra.',
  },
  {
    id: 'market',
    x: 386,
    y: 52,
    w: 120,
    h: 82,
    labelAr: 'السوق (الماكيلوم)',
    labelEn: 'Market (Macellum)',
    functionAr: 'مجمع دكاكين مخصّص لبيع المواد الغذائية والحرف اليومية والسلع الإقليمية.',
    functionEn: 'Organized shops trading food, local crafts, and regional commodities.',
    significanceAr:
      'حرّك الاقتصاد المحلي وربط إنتاج القرى المحيطة بأسواق المدينة الحرفية.',
    significanceEn:
      'Connected rural agricultural surplus with urban workshops and households.',
    exampleAr: 'دكاكين الأروقة في أفاميا وسوق دورا أوروبوس (الأغورا التجارية).',
    exampleEn: 'Porticoed shops in Apamea and the commercial agora of Dura-Europos.',
  },
  {
    id: 'temple',
    x: 96,
    y: 44,
    w: 120,
    h: 90,
    labelAr: 'المعبد',
    labelEn: 'Temple Sanctuary',
    functionAr: 'حرم ديني لأداء القرابين والطقوس الجماعية والاحتفالات الموسمية.',
    functionEn: 'Sacred precinct for offerings, communal rites, and seasonal festivals.',
    significanceAr:
      'جمع بين المعتقدات المحلية السورية والتأثيرات اليونانية–الرومانية في تخطيطه وزخارفه.',
    significanceEn:
      'Blended local Syrian deities and rituals with Graeco-Roman architectural forms.',
    exampleAr: 'معبد جوبيتر بدمشق، ومعبد أرتميس في دورا أوروبوس.',
    exampleEn: 'Temple of Jupiter in Damascus; Temple of Artemis at Dura-Europos.',
  },
  {
    id: 'baths',
    x: 522,
    y: 46,
    w: 128,
    h: 88,
    labelAr: 'الحمامات العامة',
    labelEn: 'Public Baths (Thermae)',
    functionAr: 'مرفق صحي واجتماعي يضم قاعات ماء بارد وفاتر وحار (Frigidarium / Tepidarium / Caldarium).',
    functionEn: 'Health and social complex with cold, warm, and hot bathing chambers.',
    significanceAr:
      'لم تقتصر على النظافة الشخصية، بل كانت ملتقى يومياً للتعارف ومناقشة شؤون المدينة.',
    significanceEn:
      'Served beyond hygiene as a vital daily venue for leisure and civic conversation.',
    exampleAr: 'الحمامات الإمبراطورية في شهبا (فيليبوبوليس) والحمامات الجنوبية في بصرى.',
    exampleEn: 'Imperial Baths at Shahba (Philippopolis) and South Baths at Bosra.',
  },
  {
    id: 'theater',
    x: 96,
    y: 200,
    w: 150,
    h: 100,
    labelAr: 'المسرح',
    labelEn: 'Roman Theater',
    functionAr: 'مدرج نصف دائري للعروض المسرحية والموسيقية والاحتفالات العامة.',
    functionEn: 'Semicircular stone auditorium for drama, music, and public assemblies.',
    significanceAr:
      'برهن على براعة الهندسة الصوتية الرومانية وجعل الثقافة الترفيهية متاحة للجمهور.',
    significanceEn:
      'Showcased Roman acoustic engineering and shared urban entertainment.',
    exampleAr: 'المسرح الروماني البازلتي في بصرى (القرن 2 م) ومسرح شهبا.',
    exampleEn: 'The 2nd-century basalt Roman Theater at Bosra and the theater of Shahba.',
  },
  {
    id: 'residential',
    x: 264,
    y: 200,
    w: 224,
    h: 100,
    labelAr: 'المنطقة السكنية',
    labelEn: 'Residential Quarter',
    functionAr: 'أحياء منظمة على شبكة شوارع تضم بيوتاً ذات أفنية داخلية وفسيفساء في الميسورة منها.',
    functionEn: 'Grid-laid blocks of courtyard houses, many decorated with floor mosaics.',
    significanceAr:
      'تعكس التنوع الاجتماعي والاقتصادي لسكان المدن السورية وطرق تكيف العمارة مع المناخ.',
    significanceEn:
      'Illustrates everyday domestic life, social diversity, and climate-adapted courtyards.',
    exampleAr: 'المربعات السكنية في دورا أوروبوس، وبيوت أنطاكية وأفاميا المزدانة بالفسيفساء.',
    exampleEn: 'Residential insulae at Dura-Europos and mosaic villas of Antioch and Apamea.',
  },
  {
    id: 'water',
    x: 506,
    y: 200,
    w: 144,
    h: 100,
    labelAr: 'المنشأة المائية',
    labelEn: 'Water System / Nymphaeum',
    functionAr: 'قنوات جرّ المياه والخزانات والأسبلة العامة لتأمين مياه الشرب والحمامات.',
    functionEn: 'Aqueducts, cisterns, and public fountains supplying drinking and bath water.',
    significanceAr:
      'ضرورة هندسية لازدهار المدن وتوسعها السكاني ولا سيما في المناطق شبه الجافة.',
    significanceEn:
      'Essential civic infrastructure enabling dense urban life in semi-arid climates.',
    exampleAr: 'قنوات المياه في أفاميا وبصرى وخزانات المياه الحجرية في القرى الشمالية.',
    exampleEn: 'Aqueducts of Apamea and Bosra, and stone cisterns in northern villages.',
  },
];

export function RomanByzantineInteractive() {
  const { language } = useMuseum();
  const isAr = language === 'ar';

  const [selectedCityId, setSelectedCityId] = useState<string>('apamea');
  const [selectedBuildingId, setSelectedBuildingId] = useState<string>('street');
  const [cityQuizAnswer, setCityQuizAnswer] = useState<number | null>(null);

  const selectedCity =
    ANCIENT_CITIES.find((c) => c.id === selectedCityId) ?? ANCIENT_CITIES[2];
  const selectedBuilding =
    CITY_BUILDINGS.find((b) => b.id === selectedBuildingId) ?? CITY_BUILDINGS[0];

  return (
    <div className="space-y-20">
      {/* 1. Schematic Map of Major Syrian Cities (Roman & Byzantine) */}
      <section
        aria-labelledby="rb-cities-map-heading"
        className="max-w-[1280px] mx-auto px-5 md:px-8 space-y-6"
      >
        <div className="space-y-2 border-b border-[#C5A46D]/18 pb-4">
          <p className="inline-flex items-center gap-1.5 text-xs text-[#C5A46D]">
            <MapPin className="w-4 h-4" />
            <span>
              {isAr
                ? 'خريطة تخطيطية محلية توضيحية · وليست خريطة حدود سياسية حديثة أو خريطة أثرية مساحية'
                : 'Local schematic reference map · Not modern political borders or surveyed cartography'}
            </span>
          </p>
          <h2
            id="rb-cities-map-heading"
            className="text-2xl md:text-3xl font-semibold text-[#F5F1E8]"
          >
            {isAr
              ? 'المدن السورية الكبرى في العهدين الروماني والبيزنطي'
              : 'Major Cities of Roman & Byzantine Syria'}
          </h2>
          <p className="text-sm text-[#D8C8A8]/88 max-w-3xl leading-relaxed">
            {isAr
              ? 'لم تزدهر هذه المدن جميعها في لحظة واحدة ولم تؤدِّ الوظيفة نفسها؛ انقر على أي مدينة للتعرف على موقعها التقريبي وحقبة بروزها ودورها الحضاري.'
              : 'These cities did not all peak simultaneously or play identical roles; click any city to inspect its approximate setting, prime era, and historical function.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-[#1b1a17] border border-[#C5A46D]/24 p-4 md:p-6">
            <div className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 660 360"
                className="w-full h-auto min-w-[500px]"
                role="img"
                aria-label={
                  isAr
                    ? 'خريطة تخطيطية للمدن السورية في العهدين الروماني والبيزنطي'
                    : 'Schematic map of major Syrian cities in the Roman and Byzantine periods'
                }
              >
                {/* Mediterranean coast */}
                <path
                  d="M 0 0 L 112 0 C 118 52 104 102 90 156 C 78 214 68 278 58 360 L 0 360 Z"
                  fill="#232a30"
                  fillOpacity="0.65"
                />
                <text
                  x="44"
                  y="212"
                  fill="#8FA3B3"
                  fontSize="11"
                  textAnchor="middle"
                  transform="rotate(-82 44 212)"
                >
                  {isAr ? 'البحر المتوسط' : 'Mediterranean'}
                </text>

                {/* Orontes hint */}
                <path
                  d="M 204 206 C 202 178 198 156 194 132 C 188 102 176 80 158 66"
                  fill="none"
                  stroke="#6C8C9E"
                  strokeOpacity="0.45"
                  strokeWidth="2.5"
                />
                {/* Euphrates hint */}
                <path
                  d="M 332 0 C 378 62 438 122 504 170 L 598 242 L 660 286"
                  fill="none"
                  stroke="#6C8C9E"
                  strokeOpacity="0.55"
                  strokeWidth="4.5"
                />
                <text x="454" y="102" fill="#9FC0D1" fontSize="10.5">
                  {isAr ? 'نهر الفرات' : 'Euphrates'}
                </text>

                {/* Schematic regional road links */}
                <path
                  d="M 108 122 L 194 132 L 204 186 L 192 252 L 222 318 M 158 66 L 194 132 M 192 252 L 238 288 L 222 318"
                  fill="none"
                  stroke="#C5A46D"
                  strokeOpacity="0.28"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                <path
                  d="M 204 186 Q 375 186 542 196"
                  fill="none"
                  stroke="#C5A46D"
                  strokeOpacity="0.24"
                  strokeWidth="1.2"
                  strokeDasharray="4 5"
                />

                {/* City Markers */}
                {ANCIENT_CITIES.map((city) => {
                  const isSel = city.id === selectedCity.id;
                  const labelX =
                    city.id === 'laodicea'
                      ? city.x + 12
                      : city.id === 'dura'
                        ? city.x - 10
                        : city.id === 'shahba'
                          ? city.x + 16
                          : city.x;
                  const labelY =
                    city.id === 'emesa'
                      ? city.y + 20
                      : city.id === 'bosra'
                        ? city.y + 20
                        : city.id === 'shahba'
                          ? city.y + 4
                          : city.y - 14;
                  const anchor =
                    city.id === 'laodicea' || city.id === 'shahba'
                      ? 'start'
                      : city.id === 'dura'
                        ? 'end'
                        : 'middle';

                  return (
                    <g
                      key={city.id}
                      onClick={() => setSelectedCityId(city.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={isAr ? city.nameAr : city.nameEn}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedCityId(city.id);
                        }
                      }}
                    >
                      {isSel && (
                        <circle
                          cx={city.x}
                          cy={city.y}
                          r="15"
                          fill="#C5A46D"
                          fillOpacity="0.2"
                          stroke="#C5A46D"
                          strokeWidth="1.4"
                        />
                      )}
                      <circle
                        cx={city.x}
                        cy={city.y}
                        r={isSel ? 6.5 : 5}
                        fill={isSel ? '#F5F1E8' : '#C5A46D'}
                        stroke="#151515"
                        strokeWidth="1.5"
                      />
                      <text
                        x={labelX}
                        y={labelY}
                        fill={isSel ? '#F5F1E8' : '#D8C8A8'}
                        fontSize={isSel ? 12 : 10.5}
                        fontWeight={isSel ? 700 : 500}
                        textAnchor={anchor}
                      >
                        {isAr ? city.nameAr.split(' (')[0] : city.nameEn.split(' (')[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#252525] border border-[#C5A46D]/22 p-6 space-y-4">
            <div className="space-y-1 border-b border-[#C5A46D]/14 pb-3">
              <p className="text-xs text-[#C5A46D]">
                {isAr ? selectedCity.eraAr : selectedCity.eraEn}
              </p>
              <h3 className="text-xl font-semibold text-[#F5F1E8]">
                {isAr ? selectedCity.nameAr : selectedCity.nameEn}
              </h3>
            </div>
            <p className="text-sm text-[#D8C8A8]/92 leading-relaxed">
              {isAr ? selectedCity.roleAr : selectedCity.roleEn}
            </p>
            <div className="pt-3 border-t border-[#C5A46D]/12 flex flex-wrap gap-1.5">
              {ANCIENT_CITIES.map((city) => (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => setSelectedCityId(city.id)}
                  className={`px-2 py-1 text-[11px] border cursor-pointer transition-colors ${
                    city.id === selectedCity.id
                      ? 'border-[#C5A46D] text-[#C5A46D] bg-[#C5A46D]/12'
                      : 'border-[#C5A46D]/18 text-[#9E9689] hover:text-[#F5F1E8]'
                  }`}
                >
                  {isAr ? city.nameAr.split(' (')[0] : city.nameEn.split(' (')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Flagship Interactive Module: Journey Through a Roman Syrian City */}
      <section
        aria-labelledby="rb-city-journey-heading"
        className="max-w-[1280px] mx-auto px-5 md:px-8 space-y-8"
      >
        <div className="space-y-2 border-b border-[#C5A46D]/18 pb-5">
          <p className="inline-flex items-center gap-1.5 text-xs text-[#C5A46D]">
            <Compass className="w-4 h-4" />
            <span>
              {isAr
                ? 'محاكاة تعليمية مستوحاة من العمارة الحضرية الرومانية'
                : 'Educational simulation inspired by Roman urban architecture'}
            </span>
          </p>
          <h2
            id="rb-city-journey-heading"
            className="text-2xl md:text-3xl font-semibold text-[#F5F1E8]"
          >
            {isAr
              ? 'رحلة عبر مدينة سورية رومانية'
              : 'A Journey Through a Roman Syrian City'}
          </h2>
          <p className="text-sm text-[#D8C8A8]/90 max-w-3xl leading-relaxed">
            {isAr
              ? 'انقر على أي مرفق معماري داخل هذا المخطط التخطيطي للتعرف على وظيفته وأهميته الاجتماعية أو الاقتصادية أو الدينية وأمثلته السورية الموثّقة. هذا المخطط تعليمي عام وليس إعادة بناء أثرية لمدينة واحدة بعينها.'
              : 'Click any civic structure in this schematic layout to learn its function, social/economic/religious importance, and verified Syrian parallels. This is a general educational simulation rather than an exact reconstruction of one site.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive City Grid SVG */}
          <div className="lg:col-span-8 bg-[#1b1a17] border border-[#C5A46D]/24 p-4 md:p-6">
            <div className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 676 340"
                className="w-full h-auto min-w-[540px]"
                role="img"
                aria-label={
                  isAr
                    ? 'مخطط تفاعلي تعليمي لمدينة سورية رومانية يضم تسعة مرافق'
                    : 'Interactive educational plan of a Roman Syrian city with nine structures'
                }
              >
                {/* City Wall Frame */}
                <rect
                  x="16"
                  y="24"
                  width="644"
                  height="292"
                  fill="#171614"
                  stroke="#C5A46D"
                  strokeOpacity="0.35"
                  strokeWidth="2"
                  strokeDasharray="8 4"
                />

                {CITY_BUILDINGS.map((b) => {
                  const isSel = b.id === selectedBuilding.id;
                  return (
                    <g
                      key={b.id}
                      onClick={() => setSelectedBuildingId(b.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={isAr ? b.labelAr : b.labelEn}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedBuildingId(b.id);
                        }
                      }}
                    >
                      <rect
                        x={b.x}
                        y={b.y}
                        width={b.w}
                        height={b.h}
                        rx="3"
                        fill={isSel ? '#3a3022' : '#26231e'}
                        stroke={isSel ? '#F5F1E8' : '#C5A46D'}
                        strokeOpacity={isSel ? 1 : 0.62}
                        strokeWidth={isSel ? 2.2 : 1.3}
                      />
                      {/* Simple decorative architectural texture per element */}
                      {b.id === 'theater' && (
                        <path
                          d={`M ${b.x + 28} ${b.y + 84} A 47 47 0 0 1 ${b.x + 122} ${b.y + 84}`}
                          fill="none"
                          stroke="#C5A46D"
                          strokeOpacity="0.45"
                          strokeWidth="1.5"
                        />
                      )}
                      {b.id === 'street' && (
                        <>
                          {[130, 190, 250, 310, 370, 430, 490, 550, 610].map((cx) => (
                            <g key={cx}>
                              <circle cx={cx} cy={b.y + 5} r="2.2" fill="#C5A46D" fillOpacity="0.7" />
                              <circle cx={cx} cy={b.y + 31} r="2.2" fill="#C5A46D" fillOpacity="0.7" />
                            </g>
                          ))}
                        </>
                      )}
                      <text
                        x={b.x + b.w / 2}
                        y={b.y + b.h / 2 + 4}
                        fill={isSel ? '#F5F1E8' : '#D8C8A8'}
                        fontSize={b.id === 'gate' ? 9 : 11}
                        fontWeight={isSel ? 700 : 500}
                        textAnchor="middle"
                      >
                        {isAr ? b.labelAr.split(' (')[0] : b.labelEn.split(' (')[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
            <div className="pt-3 mt-2 border-t border-[#C5A46D]/14 flex flex-wrap gap-2">
              {CITY_BUILDINGS.map((b, idx) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setSelectedBuildingId(b.id)}
                  className={`px-2.5 py-1 text-[11px] border cursor-pointer transition-colors ${
                    b.id === selectedBuilding.id
                      ? 'border-[#C5A46D] text-[#C5A46D] bg-[#C5A46D]/14'
                      : 'border-[#C5A46D]/18 text-[#9E9689] hover:text-[#F5F1E8]'
                  }`}
                >
                  {idx + 1}. {isAr ? b.labelAr.split(' (')[0] : b.labelEn.split(' (')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Building Info Panel */}
          <div className="lg:col-span-4 bg-[#252525] border border-[#C5A46D]/22 p-6 space-y-4">
            <div className="space-y-1 border-b border-[#C5A46D]/14 pb-3">
              <p className="inline-flex items-center gap-1.5 text-xs text-[#C5A46D]">
                <Building2 className="w-3.5 h-3.5" />
                <span>{isAr ? 'مرفق حضري تخطيطي' : 'Urban Facility'}</span>
              </p>
              <h3 className="text-xl font-semibold text-[#F5F1E8]">
                {isAr ? selectedBuilding.labelAr : selectedBuilding.labelEn}
              </h3>
            </div>
            <div className="space-y-3 text-sm leading-relaxed">
              <div>
                <p className="text-xs text-[#C5A46D] mb-0.5">
                  {isAr ? 'الوظيفة الأساسية' : 'Primary Function'}
                </p>
                <p className="text-[#F5F1E8]/92">
                  {isAr ? selectedBuilding.functionAr : selectedBuilding.functionEn}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#C5A46D] mb-0.5">
                  {isAr ? 'الأهمية الاجتماعية والاقتصادية/الدينية' : 'Civic Significance'}
                </p>
                <p className="text-[#D8C8A8]/90">
                  {isAr ? selectedBuilding.significanceAr : selectedBuilding.significanceEn}
                </p>
              </div>
              <div className="pt-2 border-t border-[#C5A46D]/12">
                <p className="text-xs text-[#C5A46D] mb-0.5">
                  {isAr ? 'أمثلة سورية موثقة:' : 'Verified Syrian parallels:'}
                </p>
                <p className="text-xs text-[#D8C8A8]/88">
                  {isAr ? selectedBuilding.exampleAr : selectedBuilding.exampleEn}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* End-of-experience interactive question */}
        <div className="bg-[#191816] border border-[#C5A46D]/18 p-6 space-y-3">
          <p className="text-xs text-[#C5A46D]">
            {isAr ? 'سؤال نهاية الجولة (فهم وظائف المدينة)' : 'End-of-Journey Check (Urban Functions)'}
          </p>
          <p className="text-sm md:text-base font-medium text-[#F5F1E8]">
            {isAr
              ? 'أي مرفق في المدينة السورية الرومانية جمع بين النظافة الصحية واللقاء الاجتماعي اليومي ومناقشة شؤون المدينة؟'
              : 'Which facility in a Roman Syrian city combined public hygiene with daily social gathering and civic conversation?'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              { ar: 'البوابة الدفاعية', en: 'Defensive Gate' },
              { ar: 'الحمامات العامة (Thermae)', en: 'Public Baths (Thermae)' },
              { ar: 'قناة جرّ المياه الخارجية', en: 'Outer Aqueduct' },
            ].map((opt, idx) => {
              const isCorrect = idx === 1;
              const chosen = cityQuizAnswer === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCityQuizAnswer(idx)}
                  className={`text-start px-3.5 py-2.5 text-xs md:text-sm border transition-colors cursor-pointer ${
                    cityQuizAnswer === null
                      ? 'bg-[#252525] border-[#C5A46D]/20 text-[#D8C8A8] hover:border-[#C5A46D]/60'
                      : isCorrect
                        ? 'bg-[#C5A46D]/16 border-[#C5A46D] text-[#F5F1E8]'
                        : chosen
                          ? 'bg-[#382320] border-[#a86258] text-[#F5F1E8]'
                          : 'bg-[#1b1a18] border-[#C5A46D]/10 text-[#9E9689]'
                  }`}
                >
                  {isAr ? opt.ar : opt.en}
                </button>
              );
            })}
          </div>
          {cityQuizAnswer !== null && (
            <p className="text-xs text-[#D8C8A8]/90 inline-flex items-start gap-1.5 leading-relaxed">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A46D] shrink-0 mt-0.5" />
              <span>
                {isAr
                  ? 'صحيح: شكّلت الحمامات العامة (مثل حمامات شهبا وبصرى) مساحة يومية مزدوجة للصحة والتواصل الاجتماعي والمدني.'
                  : 'Correct: Public baths (such as those at Shahba and Bosra) served both hygienic needs and daily civic socializing.'}
              </span>
            </p>
          )}
        </div>
      </section>

      {/* 3. Architectural Schematic Plates (5 Local SVG Diagrams) */}
      <section
        aria-labelledby="rb-architectural-plates-heading"
        className="max-w-[1280px] mx-auto px-5 md:px-8 space-y-6"
      >
        <div className="space-y-1.5 border-b border-[#C5A46D]/18 pb-4">
          <p className="inline-flex items-center gap-1.5 text-xs text-[#C5A46D]">
            <Landmark className="w-4 h-4" />
            <span>
              {isAr
                ? 'رسوم معمارية تفسيرية محلية (SVG) · وليست صوراً فوتوغرافية'
                : 'Local explanatory architectural SVGs · Not archival photographs'}
            </span>
          </p>
          <h2
            id="rb-architectural-plates-heading"
            className="text-2xl md:text-3xl font-semibold text-[#F5F1E8]"
          >
            {isAr
              ? 'مخططات معمارية من العهدين الروماني والبيزنطي'
              : 'Roman & Byzantine Architectural Schematics'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1. Colonnaded Street */}
          <article className="bg-[#252525] border border-[#C5A46D]/18 overflow-hidden">
            <div className="bg-[#181715] p-3 border-b border-[#C5A46D]/12">
              <svg viewBox="0 0 320 165" className="w-full h-auto" role="img" aria-label={isAr ? 'مخطط شارع ذي أعمدة' : 'Colonnaded street schematic'}>
                <rect width="320" height="165" fill="#181715" />
                <polygon points="108,34 212,34 294,148 26,148" fill="#23201c" stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1.2" />
                {[0, 1, 2, 3, 4].map((i) => {
                  const t = i / 4;
                  const y = 42 + t * 94;
                  const lx = 104 - t * 62;
                  const rx = 216 + t * 62;
                  const h = 16 + t * 34;
                  return (
                    <g key={i}>
                      <line x1={lx} y1={y} x2={lx} y2={y - h} stroke="#D8C8A8" strokeOpacity="0.72" strokeWidth={2 + t * 2} />
                      <line x1={rx} y1={y} x2={rx} y2={y - h} stroke="#D8C8A8" strokeOpacity="0.72" strokeWidth={2 + t * 2} />
                    </g>
                  );
                })}
                <line x1="42" y1="78" x2="104" y2="26" stroke="#C5A46D" strokeOpacity="0.65" strokeWidth="1.5" />
                <line x1="278" y1="78" x2="216" y2="26" stroke="#C5A46D" strokeOpacity="0.65" strokeWidth="1.5" />
              </svg>
            </div>
            <div className="p-4 space-y-1.5">
              <h3 className="text-sm font-semibold text-[#F5F1E8]">
                {isAr ? 'الشارع ذو الأعمدة (نموذج أفاميا)' : 'Colonnaded Street (Apamea Type)'}
              </h3>
              <p className="text-xs text-[#D8C8A8]/85 leading-relaxed">
                {isAr
                  ? 'رسم منظوري مبسط يوضّح الرواقين المظللين على جانبَي الطريق الحجري المركزي.'
                  : 'Perspective schematic illustrating shaded porticoes flanking a paved central avenue.'}
              </p>
            </div>
          </article>

          {/* 2. Roman Theater */}
          <article className="bg-[#252525] border border-[#C5A46D]/18 overflow-hidden">
            <div className="bg-[#181715] p-3 border-b border-[#C5A46D]/12">
              <svg viewBox="0 0 320 165" className="w-full h-auto" role="img" aria-label={isAr ? 'مخطط مسرح روماني' : 'Roman theater plan schematic'}>
                <rect width="320" height="165" fill="#181715" />
                <rect x="64" y="24" width="192" height="22" fill="#2b261f" stroke="#C5A46D" strokeOpacity="0.7" strokeWidth="1.3" />
                <rect x="84" y="46" width="152" height="12" fill="#211e1a" stroke="#D8C8A8" strokeOpacity="0.5" strokeWidth="1" />
                {[34, 52, 70, 88].map((r) => (
                  <path key={r} d={`M ${160 - r} 58 A ${r} ${r} 0 0 0 ${160 + r} 58`} fill="none" stroke={r === 88 ? '#C5A46D' : '#D8C8A8'} strokeOpacity={r === 34 ? 0.75 : 0.48} strokeWidth={r === 88 ? 2 : 1.2} />
                ))}
                <text x="160" y="38" fill="#F5F1E8" fontSize="9" textAnchor="middle">
                  {isAr ? 'جدار المنصة (Scaenae Frons)' : 'Stage Wall (Scaenae Frons)'}
                </text>
              </svg>
            </div>
            <div className="p-4 space-y-1.5">
              <h3 className="text-sm font-semibold text-[#F5F1E8]">
                {isAr ? 'المسرح الروماني (نموذج بصرى)' : 'Roman Theater (Bosra Type)'}
              </h3>
              <p className="text-xs text-[#D8C8A8]/85 leading-relaxed">
                {isAr
                  ? 'مدرج نصف دائري متدرّج (Cavea) يواجه منصة مسرحية مغلقة لتقوية الصوت.'
                  : 'Semicircular tiered seating (cavea) facing a monumental stage wall for acoustics.'}
              </p>
            </div>
          </article>

          {/* 3. Roman Baths */}
          <article className="bg-[#252525] border border-[#C5A46D]/18 overflow-hidden">
            <div className="bg-[#181715] p-3 border-b border-[#C5A46D]/12">
              <svg viewBox="0 0 320 165" className="w-full h-auto" role="img" aria-label={isAr ? 'مخطط حمامات رومانية' : 'Roman baths schematic'}>
                <rect width="320" height="165" fill="#181715" />
                {[
                  { x: 26, fill: '#222b32', label: isAr ? 'بارد' : 'Cold' },
                  { x: 118, fill: '#2a2621', label: isAr ? 'فاتر' : 'Warm' },
                  { x: 210, fill: '#362620', label: isAr ? 'حار' : 'Hot' },
                ].map((room) => (
                  <g key={room.x}>
                    <rect x={room.x} y="42" width="84" height="86" fill={room.fill} stroke="#C5A46D" strokeOpacity="0.65" strokeWidth="1.4" />
                    <text x={room.x + 42} y="90" fill="#F5F1E8" fontSize="11" textAnchor="middle">
                      {room.label}
                    </text>
                  </g>
                ))}
                <text x="160" y="26" fill="#C5A46D" fontSize="9.5" textAnchor="middle">
                  {isAr ? 'تدرّج الحرارة عبر القاعات المتصلة' : 'Graduated thermal sequence'}
                </text>
              </svg>
            </div>
            <div className="p-4 space-y-1.5">
              <h3 className="text-sm font-semibold text-[#F5F1E8]">
                {isAr ? 'الحمامات الرومانية العامة' : 'Roman Public Baths'}
              </h3>
              <p className="text-xs text-[#D8C8A8]/85 leading-relaxed">
                {isAr
                  ? 'تسلسل غرف باردة وفاترة وحارة مزوّدة بتدفئة أرضية ومرافق لتجمع السكان.'
                  : 'Connected cold, warm, and hot halls using underfloor heating and communal pools.'}
              </p>
            </div>
          </article>

          {/* 4. Byzantine Basilica */}
          <article className="bg-[#252525] border border-[#C5A46D]/18 overflow-hidden">
            <div className="bg-[#181715] p-3 border-b border-[#C5A46D]/12">
              <svg viewBox="0 0 320 165" className="w-full h-auto" role="img" aria-label={isAr ? 'مخطط كنيسة بازيليكية بيزنطية' : 'Byzantine basilica plan schematic'}>
                <rect width="320" height="165" fill="#181715" />
                <rect x="44" y="34" width="194" height="98" fill="#23201b" stroke="#D8C8A8" strokeOpacity="0.65" strokeWidth="1.5" />
                {/* Narthex */}
                <line x1="74" y1="34" x2="74" y2="132" stroke="#C5A46D" strokeOpacity="0.6" strokeWidth="1.3" />
                {/* Colonnades separating nave & side aisles */}
                {[98, 126, 154, 182, 210].map((cx) => (
                  <g key={cx}>
                    <circle cx={cx} cy="58" r="2.6" fill="#C5A46D" />
                    <circle cx={cx} cy="108" r="2.6" fill="#C5A46D" />
                  </g>
                ))}
                {/* Eastern Apse */}
                <path d="M 238 56 A 27 27 0 0 1 238 110" fill="#2b261f" stroke="#C5A46D" strokeOpacity="0.78" strokeWidth="1.6" />
                <text x="156" y="88" fill="#F5F1E8" fontSize="10" textAnchor="middle">
                  {isAr ? 'الصحن الأوسط' : 'Central Nave'}
                </text>
              </svg>
            </div>
            <div className="p-4 space-y-1.5">
              <h3 className="text-sm font-semibold text-[#F5F1E8]">
                {isAr ? 'الكنيسة البازيليكية البيزنطية' : 'Byzantine Basilica Plan'}
              </h3>
              <p className="text-xs text-[#D8C8A8]/85 leading-relaxed">
                {isAr
                  ? 'مخطط طولي يضم رواق المدخل وصحناً أوسط وأجنحةً جانبيةً وحنيةً شرقية.'
                  : 'Longitudinal plan featuring a narthex, central nave, side aisles, and eastern apse.'}
              </p>
            </div>
          </article>

          {/* 5. Ancient Villages of Northern Syria */}
          <article className="bg-[#252525] border border-[#C5A46D]/18 overflow-hidden md:col-span-2 lg:col-span-2">
            <div className="bg-[#181715] p-3 border-b border-[#C5A46D]/12">
              <svg viewBox="0 0 640 165" className="w-full h-auto" role="img" aria-label={isAr ? 'مخطط عمارة القرى الأثرية في شمال سورية' : 'Northern Syria ancient villages schematic'}>
                <rect width="640" height="165" fill="#181715" />
                <line x1="20" y1="140" x2="620" y2="140" stroke="#D8C8A8" strokeOpacity="0.45" strokeWidth="1.4" />
                {/* Limestone house with upper portico */}
                <rect x="64" y="64" width="160" height="76" fill="#27231e" stroke="#D8C8A8" strokeOpacity="0.6" strokeWidth="1.4" />
                <polygon points="56,64 144,32 232,64" fill="#2d261f" stroke="#C5A46D" strokeOpacity="0.7" strokeWidth="1.3" />
                {[88, 120, 152, 184].map((x) => (
                  <line key={x} x1={x} y1="68" x2={x} y2="104" stroke="#C5A46D" strokeOpacity="0.7" strokeWidth="2.2" />
                ))}
                {/* Olive press / agricultural court hint */}
                <rect x="260" y="96" width="108" height="44" fill="#211e1a" stroke="#C5A46D" strokeOpacity="0.52" strokeWidth="1.2" />
                <circle cx="314" cy="118" r="11" fill="none" stroke="#D8C8A8" strokeOpacity="0.65" strokeWidth="2" />
                {/* Village church tower */}
                <rect x="410" y="54" width="150" height="86" fill="#26221d" stroke="#C5A46D" strokeOpacity="0.68" strokeWidth="1.4" />
                <rect x="444" y="28" width="38" height="26" fill="#2b261f" stroke="#D8C8A8" strokeOpacity="0.55" strokeWidth="1.2" />
                <text x="144" y="156" fill="#D8C8A8" fontSize="10" textAnchor="middle">
                  {isAr ? 'منزل كلسي برواق علوي' : 'Limestone porticoed house'}
                </text>
                <text x="314" y="156" fill="#C5A46D" fontSize="10" textAnchor="middle">
                  {isAr ? 'معصرة زيتون ريفية' : 'Rural olive press'}
                </text>
                <text x="485" y="156" fill="#D8C8A8" fontSize="10" textAnchor="middle">
                  {isAr ? 'كنيسة ودير القرية' : 'Village church & monastery'}
                </text>
              </svg>
            </div>
            <div className="p-4 space-y-1.5">
              <h3 className="text-sm font-semibold text-[#F5F1E8]">
                {isAr
                  ? 'عمارة القرى القديمة في شمال سورية (المدن المنسية — يونسكو 2011)'
                  : 'Ancient Villages of Northern Syria (Dead Cities — UNESCO 2011)'}
              </h3>
              <p className="text-xs text-[#D8C8A8]/85 leading-relaxed">
                {isAr
                  ? 'تكامل المنازل الحجرية الكلسية ومعاصر الزيتون والخزانات والكنائس ضمن أكثر من 700 مستوطنة ريفية بين القرنين 1 و7 م.'
                  : 'Integration of limestone dwellings, olive presses, cisterns, and churches across over 700 rural settlements from the 1st–7th centuries CE.'}
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
