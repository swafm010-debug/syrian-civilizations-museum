import { useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Landmark,
  Languages,
  MapPin,
  Package,
  ShieldCheck,
} from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import palmyreneData from '../data/palmyreneAlphabet.json';

type RouteId = 'gulf' | 'mediterranean';

interface CaravanStop {
  id: string;
  route: RouteId | 'hub';
  x: number;
  y: number;
  labelAr: string;
  labelEn: string;
  roleAr: string;
  roleEn: string;
  noteAr: string;
  noteEn: string;
  goodsAr: string[];
  goodsEn: string[];
  isHub?: boolean;
}

const STOPS: CaravanStop[] = [
  {
    id: 'palmyra',
    route: 'hub',
    x: 340,
    y: 168,
    labelAr: 'تدمر (الواحة المركزية)',
    labelEn: 'Palmyra (Central Oasis)',
    roleAr: 'مركز تنظيم القوافل وجباية الرسوم البلدية (نحو القرن 1–3 م)',
    roleEn: 'Caravan organization & municipal tariff hub (c. 1st–3rd c. CE)',
    noteAr:
      'واحة مزوّدة بينابيع كبريتية وبساتين نخيل وسط البادية السورية. نظّمت العائلات التجارية ورؤساء القوافل (السينوديارخ) الرحلات البعيدة وموّلوا حمايتها كما توثق نقوش القرن الثاني الميلادي.',
    noteEn:
      'A steppe oasis nourished by springs and date palms. Merchant families and caravan leaders (synodiarchs) organized and financed long-distance expeditions, as attested in 2nd-century CE honorific inscriptions.',
    goodsAr: ['التمور والمنتجات المحلية', 'الأرجوان والزجاج', 'المنسوجات الصوفية', 'الضرائب والتبادل النقدي'],
    goodsEn: ['Dates & local produce', 'Purple-dyed textiles', 'Glassware', 'Tolls & silver coinage'],
    isHub: true,
  },
  {
    id: 'dura-euphrates',
    route: 'gulf',
    x: 472,
    y: 150,
    labelAr: 'الفرات الأوسط (محطات العبور النهرية)',
    labelEn: 'Middle Euphrates (River Crossings)',
    roleAr: 'نقاط تزويد بالماء والمؤن ومراقبة العبور نحو وادي الرافدين',
    roleEn: 'Supply points & crossing stations toward Mesopotamia',
    noteAr:
      'انطلقت القوافل شرقاً عبر مسارات البادية نحو حوض الفرات لتتصل بالممرات النهرية والبرية المتجهة جنوباً إلى بابل والخليج.',
    noteEn:
      'Caravans crossed the steppe eastward toward the Euphrates basin, linking with riverine and overland corridors heading south toward Babylonia and the Gulf.',
    goodsAr: ['المياه والمؤن الصحراوية', 'الصوف والجلود', 'البضائع المعاد شحنها'],
    goodsEn: ['Water & steppe provisions', 'Wool & leather', 'Transshipped cargo'],
  },
  {
    id: 'vologesias',
    route: 'gulf',
    x: 562,
    y: 214,
    labelAr: 'فولوغاسياس (قرب بابل)',
    labelEn: 'Vologesias (near Babylon)',
    roleAr: 'حاضرة تجارية بارثية ضمّت جالية ومخازن تجار من تدمر',
    roleEn: 'Parthian commercial city hosting Palmyrene merchant enclaves',
    noteAr:
      'تُشير النقوش التدمرية (مثل CIS II 3917 من 108 م وPAT 0197 من 132 م) إلى نشاط مستمر لتجار تدمر في فولوغاسياس ودور أعيان مثل شوعدو في رعاية قوافلها.',
    noteEn:
      'Palmyrene inscriptions (such as CIS II 3917 of 108 CE and PAT 0197 of 132 CE) attest to an active Palmyrene merchant community in Vologesias supported by civic patrons like Soados.',
    goodsAr: ['الحرير الصيني (عبر وسطاء)', 'العطور والراتنجات', 'الفخار والبرونز'],
    goodsEn: ['Chinese silk (via intermediaries)', 'Aromatics & resins', 'Ceramics & bronze'],
  },
  {
    id: 'charax',
    route: 'gulf',
    x: 642,
    y: 280,
    labelAr: 'سباسينو كاراكس (رأس الخليج)',
    labelEn: 'Spasinou Charax (Head of the Gulf)',
    roleAr: 'ميناء الوصل مع السفن القادمة عبر الخليج والمحيط الهندي',
    roleEn: 'Maritime gateway linking caravans to Persian Gulf & Indian Ocean ships',
    noteAr:
      'وثّقت نقوش تدمر (مثل PAT 0294 المؤرخ 193 م) عودة قوافل تدمريّة من سباسينو كاراكس محمّلة بسلع التجارة البحرية القادمة من الهند عبر وسطاء متعددين.',
    noteEn:
      'Palmyrene epigraphy (e.g., PAT 0294, dated 193 CE) records caravans returning from Spasinou Charax carrying goods arriving via Gulf and Indian Ocean maritime trade networks.',
    goodsAr: ['التوابل والفلفل', 'اللؤلؤ والعطور الهندية', 'الأحجار الكريمة والعاج', 'المنسوجات الحريرية'],
    goodsEn: ['Spices & pepper', 'Pearls & Indian aromatics', 'Precious stones & ivory', 'Silk textiles'],
  },
  {
    id: 'emesa',
    route: 'mediterranean',
    x: 214,
    y: 170,
    labelAr: 'إيميسا (حمص)',
    labelEn: 'Emesa (Homs)',
    roleAr: 'بوابة غربية حيوية نحو وادي العاصي والمدن الداخلية',
    roleEn: 'Western gateway toward the Orontes Valley and inland cities',
    noteAr:
      'تشكّل المسافة البرية غرباً من تدمر عبر البادية نحو حمص ممراً طبيعياً يربط الواحة بشبكة الطرق الرومانية الشامية المؤدية إلى الساحل والجنوب.',
    noteEn:
      'Westward from Palmyra, overland steppe tracks linked the oasis to Emesa and the Roman road network spanning the Orontes Valley and coastal Levant.',
    goodsAr: ['الزيتون والخمور والغلال', 'الأنسجة المصبوغة', 'البضائع الشرقية الموزَّعة غرباً'],
    goodsEn: ['Olive oil, wine & grain', 'Dyed fabrics', 'Eastern goods bound westward'],
  },
  {
    id: 'med-ports',
    route: 'mediterranean',
    x: 112,
    y: 120,
    labelAr: 'موانئ المتوسط وأنطاكية',
    labelEn: 'Mediterranean Ports & Antioch',
    roleAr: 'منافذ التوزيع نحو روما وسائر حوض البحر الأبيض المتوسط',
    roleEn: 'Distribution outlets serving Rome and the wider Mediterranean',
    noteAr:
      'من الساحل الشامي وأنطاكية كانت السلع الآتية عبر تدمر تُشحن بحراً إلى أسواق الإمبراطورية الرومانية، ما يؤكد أن تدمر حلقة ضمن شبكة طرق متعددة لا الطريق الوحيد.',
    noteEn:
      'From Levantine ports and Antioch, goods passing through Palmyra moved by sea into Roman Mediterranean markets — showing Palmyra operated within a multi-route network, not as a sole Silk Road passage.',
    goodsAr: ['الزجاج الشامي الفاخر', 'الأواني المعدنية والخزف الروماني', 'سلع فاخرة عابرة للبحر'],
    goodsEn: ['Fine Levantine glassware', 'Metalware & Roman ceramics', 'Luxury maritime imports/exports'],
  },
];

const JOURNEY_ROUTES: Record<
  RouteId,
  {
    labelAr: string;
    labelEn: string;
    summaryAr: string;
    summaryEn: string;
    pathD: string;
    stopIds: string[];
  }
> = {
  gulf: {
    labelAr: 'المسار الشرقي: نحو الفرات والخليج',
    labelEn: 'Eastern Route: Euphrates & Gulf',
    summaryAr:
      'يمثل المسار الموثّق في نقوش القرن الثاني الميلادي حيث سافر التجار التدمريون إلى فولوغاسياس وميناء سباسينو كاراكس.',
    summaryEn:
      'Represents the corridor attested in 2nd-century CE inscriptions connecting Palmyra with Vologesias and Spasinou Charax.',
    pathD: 'M 340 168 Q 410 150 472 150 Q 524 166 562 214 Q 604 246 642 280',
    stopIds: ['palmyra', 'dura-euphrates', 'vologesias', 'charax'],
  },
  mediterranean: {
    labelAr: 'المسار الغربي: نحو حمص والمتوسط',
    labelEn: 'Western Route: Emesa & Mediterranean',
    summaryAr:
      'يوضح اتصال تدمر بالطرق البرية الرومانية غرباً نحو وادي العاصي وموانئ البحر المتوسط وأنطاكية.',
    summaryEn:
      'Illustrates Palmyra’s overland link westward to Emesa, Roman Levantine roads, and Mediterranean outlets.',
    pathD: 'M 340 168 Q 276 168 214 170 Q 158 158 112 120',
    stopIds: ['palmyra', 'emesa', 'med-ports'],
  },
};

export function PalmyraCaravanJourney() {
  const { language } = useMuseum();
  const isAr = language === 'ar';

  const [activeRoute, setActiveRoute] = useState<RouteId>('gulf');
  const [selectedStopId, setSelectedStopId] = useState<string>('palmyra');
  const [journeyAnswer, setJourneyAnswer] = useState<number | null>(null);
  const [selectedLetterCode, setSelectedLetterCode] = useState<string>('U+10860');

  const route = JOURNEY_ROUTES[activeRoute];
  const activeStops = STOPS.filter(
    (s) => s.route === 'hub' || s.route === activeRoute
  );
  const selectedStop =
    STOPS.find((s) => s.id === selectedStopId) ?? STOPS[0];

  const selectedLetter =
    palmyreneData.letters.find((l) => l.codePoint === selectedLetterCode) ??
    palmyreneData.letters[0];

  const handleSwitchRoute = (newRoute: RouteId) => {
    setActiveRoute(newRoute);
    if (
      selectedStopId !== 'palmyra' &&
      !JOURNEY_ROUTES[newRoute].stopIds.includes(selectedStopId)
    ) {
      setSelectedStopId('palmyra');
    }
  };

  return (
    <div className="space-y-20">
      {/* 1. Interactive Caravan Journey */}
      <section
        aria-labelledby="palmyra-caravan-heading"
        className="max-w-[1280px] mx-auto px-5 md:px-8 space-y-8"
      >
        <div className="space-y-3 border-b border-[#C5A46D]/18 pb-5">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#C5A46D]">
            <span className="inline-flex items-center gap-1.5">
              <Compass className="w-4 h-4" />
              <span>
                {isAr
                  ? 'محاكاة تعليمية مستوحاة من طرق التجارة القديمة'
                  : 'Educational simulation inspired by ancient trade routes'}
              </span>
            </span>
          </div>
          <h2
            id="palmyra-caravan-heading"
            className="text-2xl md:text-3xl font-semibold text-[#F5F1E8]"
          >
            {isAr ? 'رحلة قافلة تدمريّة' : 'Journey of a Palmyrene Caravan'}
          </h2>
          <p className="text-sm text-[#D8C8A8]/90 max-w-3xl leading-relaxed">
            {isAr
              ? 'استكشف محورَين موثقَين تاريخياً انطلاقاً من واحة تدمر دون افتراض أسماء تجار أو تواريخ رحلات مختلقة. تُظهر الخريطة التخطيطية المحلية أن تدمر كانت عقدة مهمة ضمن شبكة طرق متعددة تربط الخليج العربي والهند بالبحر المتوسط، وليست الطريق الوحيد لما عُرف لاحقاً بطريق الحرير.'
              : 'Explore two historically attested corridors radiating from Palmyra without invented merchant names or fabricated expedition dates. This local schematic map highlights Palmyra as a vital node in a multi-route network linking the Persian Gulf and India to the Mediterranean — not the sole path of the Silk Road.'}
          </p>

          {/* Route Selector */}
          <div className="flex flex-wrap gap-3 pt-2">
            {(['gulf', 'mediterranean'] as RouteId[]).map((id) => {
              const isSelected = activeRoute === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSwitchRoute(id)}
                  className={`px-4 py-2 text-xs md:text-sm border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#C5A46D]/18 border-[#C5A46D] text-[#F5F1E8]'
                      : 'bg-[#1b1a17] border-[#C5A46D]/22 text-[#D8C8A8] hover:border-[#C5A46D]/60'
                  }`}
                >
                  {isAr ? JOURNEY_ROUTES[id].labelAr : JOURNEY_ROUTES[id].labelEn}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Local SVG Schematic Map */}
          <div className="lg:col-span-8 bg-[#1b1a17] border border-[#C5A46D]/24 p-4 md:p-6 space-y-3">
            <div className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 720 340"
                className="w-full h-auto min-w-[540px]"
                role="img"
                aria-label={
                  isAr
                    ? 'خريطة تخطيطية محلية لطرق القوافل التدمرية بين المتوسط والفرات والخليج'
                    : 'Local schematic map of Palmyrene caravan routes between the Mediterranean, Euphrates, and Persian Gulf'
                }
              >
                {/* Mediterranean water edge */}
                <path
                  d="M 0 0 L 92 0 C 102 68 88 148 72 222 C 60 274 52 308 46 340 L 0 340 Z"
                  fill="#232a30"
                  fillOpacity="0.68"
                />
                <text
                  x="38"
                  y="240"
                  fill="#8FA3B3"
                  fontSize="11"
                  textAnchor="middle"
                  transform="rotate(-80 38 240)"
                >
                  {isAr ? 'البحر المتوسط' : 'Mediterranean'}
                </text>

                {/* Persian Gulf hint */}
                <path
                  d="M 624 340 C 626 308 648 286 678 272 L 720 264 L 720 340 Z"
                  fill="#232a30"
                  fillOpacity="0.72"
                />
                <text
                  x="674"
                  y="322"
                  fill="#8FA3B3"
                  fontSize="10"
                  textAnchor="middle"
                >
                  {isAr ? 'الخليج العربي' : 'Persian Gulf'}
                </text>

                {/* Subtle Syrian steppe label */}
                <text
                  x="336"
                  y="246"
                  fill="#D8C8A8"
                  fillOpacity="0.28"
                  fontSize="13"
                  textAnchor="middle"
                >
                  {isAr ? 'البادية السورية' : 'Syrian Steppe / Desert'}
                </text>

                {/* Alternative northern/southern Silk Road context lines */}
                <path
                  d="M 118 46 Q 340 24 610 92"
                  fill="none"
                  stroke="#9E9689"
                  strokeOpacity="0.25"
                  strokeWidth="1.2"
                  strokeDasharray="3 5"
                />
                <text
                  x="370"
                  y="34"
                  fill="#9E9689"
                  fillOpacity="0.6"
                  fontSize="9.5"
                  textAnchor="middle"
                >
                  {isAr
                    ? 'مسارات بديلة شمالية (توضيح لتعدد الطرق)'
                    : 'Alternative northern routes (multi-route context)'}
                </text>

                {/* Euphrates & Tigris */}
                <path
                  d="M 320 0 C 350 48 410 100 472 150 C 522 190 578 236 642 282"
                  fill="none"
                  stroke="#6C8C9E"
                  strokeOpacity="0.58"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M 526 0 C 562 66 604 148 648 228 L 664 268"
                  fill="none"
                  stroke="#6C8C9E"
                  strokeOpacity="0.32"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <text x="415" y="72" fill="#9FC0D1" fontSize="10.5" textAnchor="start">
                  {isAr ? 'الفرات' : 'Euphrates'}
                </text>
                <text x="580" y="96" fill="#8FA3B3" fillOpacity="0.7" fontSize="10" textAnchor="start">
                  {isAr ? 'دجلة' : 'Tigris'}
                </text>

                {/* Inactive route faint line */}
                <path
                  d={JOURNEY_ROUTES[activeRoute === 'gulf' ? 'mediterranean' : 'gulf'].pathD}
                  fill="none"
                  stroke="#D8C8A8"
                  strokeOpacity="0.22"
                  strokeWidth="1.8"
                  strokeDasharray="4 4"
                />

                {/* Active highlighted route */}
                <path
                  d={route.pathD}
                  fill="none"
                  stroke="#C5A46D"
                  strokeOpacity="0.95"
                  strokeWidth="3"
                  strokeDasharray="7 5"
                />

                {/* Clickable Stops */}
                {STOPS.map((stop) => {
                  const isOnActiveRoute =
                    stop.isHub || stop.route === activeRoute;
                  const isSelected = stop.id === selectedStop.id;
                  const labelOffsetY =
                    stop.id === 'charax'
                      ? -18
                      : stop.id === 'med-ports'
                        ? -16
                        : stop.isHub
                          ? -22
                          : stop.id === 'emesa'
                            ? 24
                            : -18;

                  return (
                    <g
                      key={stop.id}
                      onClick={() => {
                        if (!isOnActiveRoute && stop.route !== 'hub') {
                          setActiveRoute(stop.route);
                        }
                        setSelectedStopId(stop.id);
                      }}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={isAr ? stop.labelAr : stop.labelEn}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          if (!isOnActiveRoute && stop.route !== 'hub') {
                            setActiveRoute(stop.route);
                          }
                          setSelectedStopId(stop.id);
                        }
                      }}
                    >
                      {(stop.isHub || isSelected) && (
                        <circle
                          cx={stop.x}
                          cy={stop.y}
                          r={stop.isHub ? 19 : 15}
                          fill="#C5A46D"
                          fillOpacity={isSelected ? '0.24' : '0.12'}
                          stroke="#C5A46D"
                          strokeOpacity={isSelected ? '1' : '0.65'}
                          strokeWidth="1.4"
                        />
                      )}
                      <circle
                        cx={stop.x}
                        cy={stop.y}
                        r={stop.isHub ? 7.5 : 5.5}
                        fill={
                          isSelected
                            ? '#F5F1E8'
                            : isOnActiveRoute
                              ? '#C5A46D'
                              : '#6c665b'
                        }
                        stroke="#151515"
                        strokeWidth="1.5"
                      />
                      <text
                        x={stop.id === 'charax' ? stop.x - 10 : stop.x}
                        y={stop.y + labelOffsetY}
                        fill={
                          isSelected
                            ? '#F5F1E8'
                            : isOnActiveRoute
                              ? '#D8C8A8'
                              : '#9E9689'
                        }
                        fontSize={stop.isHub ? 12.5 : 10.5}
                        fontWeight={stop.isHub || isSelected ? 700 : 500}
                        textAnchor={stop.id === 'charax' ? 'end' : 'middle'}
                      >
                        {isAr ? stop.labelAr.split(' (')[0] : stop.labelEn.split(' (')[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="pt-3 border-t border-[#C5A46D]/14 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#9E9689]">
              <span>
                {isAr ? route.summaryAr : route.summaryEn}
              </span>
              <span className="text-[#C5A46D]">
                {isAr
                  ? 'انقر على أي محطة على الخريطة لعرض التفاصيل'
                  : 'Click any stop on the map to inspect details'}
              </span>
            </div>
          </div>

          {/* Active Stop Inspector */}
          <div className="lg:col-span-4 bg-[#252525] border border-[#C5A46D]/22 p-6 space-y-5 h-full">
            <div className="space-y-1.5 border-b border-[#C5A46D]/14 pb-4">
              <div className="flex items-center gap-2 text-xs text-[#C5A46D]">
                <MapPin className="w-3.5 h-3.5" />
                <span>{isAr ? selectedStop.roleAr : selectedStop.roleEn}</span>
              </div>
              <h3 className="text-xl font-semibold text-[#F5F1E8]">
                {isAr ? selectedStop.labelAr : selectedStop.labelEn}
              </h3>
            </div>

            <p className="text-sm text-[#D8C8A8]/92 leading-relaxed">
              {isAr ? selectedStop.noteAr : selectedStop.noteEn}
            </p>

            <div className="space-y-2.5 pt-2 border-t border-[#C5A46D]/12">
              <p className="inline-flex items-center gap-1.5 text-xs text-[#C5A46D]">
                <Package className="w-3.5 h-3.5" />
                <span>
                  {isAr ? 'أبرز السلع المتداولة تاريخياً:' : 'Historically traded goods:'}
                </span>
              </p>
              <ul className="space-y-1.5 text-xs text-[#F5F1E8]/90">
                {(isAr ? selectedStop.goodsAr : selectedStop.goodsEn).map((g, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="text-[#C5A46D]">·</span>
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Stop Stepper */}
            <div className="pt-3 border-t border-[#C5A46D]/12 flex flex-wrap gap-2">
              {activeStops.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedStopId(s.id)}
                  className={`px-2.5 py-1 text-[11px] border transition-colors cursor-pointer ${
                    s.id === selectedStop.id
                      ? 'border-[#C5A46D] text-[#C5A46D] bg-[#C5A46D]/12'
                      : 'border-[#C5A46D]/18 text-[#9E9689] hover:text-[#F5F1E8]'
                  }`}
                >
                  {idx + 1}. {isAr ? s.labelAr.split(' (')[0] : s.labelEn.split(' (')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* End-of-journey merchant role note + reflective question */}
        <div className="bg-[#191816] border border-[#C5A46D]/18 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-2">
            <p className="inline-flex items-center gap-1.5 text-xs text-[#C5A46D]">
              <ShieldCheck className="w-4 h-4" />
              <span>
                {isAr ? 'دور التجار التدمريين ورؤساء القوافل' : 'Role of Merchants & Synodiarchs'}
              </span>
            </p>
            <p className="text-sm text-[#D8C8A8]/90 leading-relaxed">
              {isAr
                ? 'لم يكن نجاح القوافل يعتمد على الموقع الجغرافي فحسب، بل على تنظيم اجتماعي وقانوني دقيق: قادة قوافل (Synodiarchs) يموّلون الرحلات ويؤمّنون حمايتها عبر البادية، ومجالس بلدية تقرّ التعريفة الضريبية كما يظهر في مسلة 137 م، وجاليات تجارية تدمرية تقيم في مدن مثل فولوغاسياس.'
                : 'Caravan success depended on social and legal organization, not geography alone: caravan leaders (synodiarchs) financed and protected desert crossings, civic councils enforced tax tariffs (as in the 137 CE Tariff), and Palmyrene expatriate communities operated in cities such as Vologesias.'}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3 border-t lg:border-t-0 lg:border-s border-[#C5A46D]/14 pt-4 lg:pt-0 lg:ps-6">
            <p className="text-xs text-[#C5A46D]">
              {isAr ? 'سؤال نهاية الرحلة (تأمل استكشافي)' : 'End-of-Journey Reflection'}
            </p>
            <p className="text-sm md:text-base font-medium text-[#F5F1E8]">
              {isAr
                ? 'لماذا احتاجت قوافل تدمر إلى التعاون مع موانئ مثل سباسينو كاراكس عند رأس الخليج؟'
                : 'Why did Palmyrene caravans rely on hubs like Spasinou Charax at the head of the Persian Gulf?'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                {
                  ar: 'لربط القوافل البرية بالتجارة البحرية القادمة عبر الخليج من الهند',
                  en: 'To link overland caravans with maritime trade coming via the Gulf from India',
                },
                {
                  ar: 'لأن تدمر كانت تطل مباشرةً على شاطئ البحر الأحمر',
                  en: 'Because Palmyra lay directly on the Red Sea shoreline',
                },
              ].map((opt, idx) => {
                const chosen = journeyAnswer === idx;
                const isCorrect = idx === 0;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setJourneyAnswer(idx)}
                    className={`text-start px-3.5 py-2.5 text-xs md:text-sm border transition-colors cursor-pointer ${
                      journeyAnswer === null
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
            {journeyAnswer !== null && (
              <p className="text-xs text-[#D8C8A8]/90 inline-flex items-start gap-1.5 leading-relaxed">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A46D] shrink-0 mt-0.5" />
                <span>
                  {isAr
                    ? 'صحيح: شكّلت سباسينو كاراكس حلقة الوصل بين قوافل البادية والسفن البحرية الآتية عبر الخليج، وهو ما توثقه نقوش تدمر العائدة إلى القرن الثاني الميلادي.'
                    : 'Correct: Spasinou Charax connected overland desert caravans with maritime vessels arriving via the Gulf, as attested in 2nd-century CE Palmyrene inscriptions.'}
                </span>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 2. Architectural Monuments Schematic Strip (Great Colonnade, Temple of Bel, Tower Tombs) */}
      <section
        aria-labelledby="palmyra-monuments-heading"
        className="max-w-[1280px] mx-auto px-5 md:px-8 space-y-6"
      >
        <div className="space-y-1.5 border-b border-[#C5A46D]/18 pb-4">
          <p className="inline-flex items-center gap-1.5 text-xs text-[#C5A46D]">
            <Landmark className="w-4 h-4" />
            <span>
              {isAr
                ? 'رسوم معمارية تخطيطية محلية (SVG) · وليست صوراً فوتوغرافية'
                : 'Local schematic architectural plates (SVG) · Not archival photographs'}
            </span>
          </p>
          <h2
            id="palmyra-monuments-heading"
            className="text-2xl md:text-3xl font-semibold text-[#F5F1E8]"
          >
            {isAr
              ? 'ملامح العمارة التدمرية: الأعمدة والمعبد والمدافن'
              : 'Palmyrene Architecture: Colonnade, Sanctuary & Tower Tombs'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Great Colonnade */}
          <article className="bg-[#252525] border border-[#C5A46D]/18 overflow-hidden flex flex-col">
            <div className="bg-[#181715] p-3 border-b border-[#C5A46D]/12">
              <svg viewBox="0 0 320 180" className="w-full h-auto" role="img" aria-label={isAr ? 'رسم تخطيطي للرواق العظيم في تدمر' : 'Schematic of the Great Colonnade at Palmyra'}>
                <rect x="0" y="0" width="320" height="180" fill="#181715" />
                <line x1="16" y1="152" x2="304" y2="152" stroke="#C5A46D" strokeOpacity="0.65" strokeWidth="2" />
                <line x1="20" y1="54" x2="300" y2="54" stroke="#D8C8A8" strokeOpacity="0.6" strokeWidth="2.5" />
                <line x1="20" y1="46" x2="300" y2="46" stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1.2" />
                {[38, 78, 118, 158, 198, 238, 278].map((x) => (
                  <g key={x}>
                    <rect x={x - 6} y="56" width="12" height="94" fill="#272420" stroke="#D8C8A8" strokeOpacity="0.6" strokeWidth="1.2" />
                    <rect x={x - 9} y="54" width="18" height="6" fill="#C5A46D" fillOpacity="0.7" />
                    {/* Honorific statue bracket (console) */}
                    <rect x={x + 6} y="92" width="7" height="4" fill="#C5A46D" fillOpacity="0.85" />
                  </g>
                ))}
                <text x="160" y="28" fill="#C5A46D" fontSize="10" textAnchor="middle">
                  {isAr ? 'الأكتاف الحاملة لتماثيل الشخصيات المكرَّمة' : 'Honorific statue brackets (consoles)'}
                </text>
              </svg>
            </div>
            <div className="p-5 space-y-2">
              <h3 className="text-base font-semibold text-[#F5F1E8]">
                {isAr ? 'الشارع المستقيم والرواق العظيم' : 'The Great Colonnade'}
              </h3>
              <p className="text-xs text-[#D8C8A8]/88 leading-relaxed">
                {isAr
                  ? 'شريان حضري رئيسي يمتد عبر المدينة وتتميّز أعمدته الكورينثية بأكتاف حجرية بارزة لحمل تماثيل رؤساء القوافل وأعيان تدمر.'
                  : 'Primary civic avenue lined with Corinthian columns bearing projecting brackets that once carried statues of caravan leaders and benefactors.'}
              </p>
            </div>
          </article>

          {/* Card 2: Temple of Bel */}
          <article className="bg-[#252525] border border-[#C5A46D]/18 overflow-hidden flex flex-col">
            <div className="bg-[#181715] p-3 border-b border-[#C5A46D]/12">
              <svg viewBox="0 0 320 180" className="w-full h-auto" role="img" aria-label={isAr ? 'رسم تخطيطي لمعبد بل في تدمر' : 'Schematic of the Temple of Bel at Palmyra'}>
                <rect x="0" y="0" width="320" height="180" fill="#181715" />
                {/* Outer temenos wall */}
                <rect x="28" y="34" width="264" height="122" fill="none" stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1.4" />
                <line x1="28" y1="95" x2="46" y2="95" stroke="#181715" strokeWidth="14" />
                {/* Podium & cella */}
                <rect x="92" y="54" width="136" height="86" fill="#23201c" stroke="#D8C8A8" strokeOpacity="0.65" strokeWidth="1.5" />
                {/* Outer colonnade dots */}
                {[104, 128, 152, 176, 200, 216].map((x) => (
                  <g key={x}>
                    <circle cx={x} cy="62" r="2.2" fill="#C5A46D" />
                    <circle cx={x} cy="132" r="2.2" fill="#C5A46D" />
                  </g>
                ))}
                {/* Offset side doorway hint */}
                <rect x="116" y="72" width="88" height="50" fill="#191714" stroke="#C5A46D" strokeOpacity="0.7" strokeWidth="1.3" />
                <rect x="112" y="88" width="8" height="18" fill="#181715" stroke="#F5F1E8" strokeOpacity="0.6" strokeWidth="1" />
                <text x="160" y="24" fill="#C5A46D" fontSize="10" textAnchor="middle">
                  {isAr ? 'مخطط تخطيطي: الفناء الواسع والحرم الداخلي' : 'Schematic plan: temenos court & cella'}
                </text>
              </svg>
            </div>
            <div className="p-5 space-y-2">
              <h3 className="text-base font-semibold text-[#F5F1E8]">
                {isAr ? 'معبد بل (دُشّن 32 م)' : 'Temple of Bel (Dedicated 32 CE)'}
              </h3>
              <p className="text-xs text-[#D8C8A8]/88 leading-relaxed">
                {isAr
                  ? 'يمزج بين التخطيط الكلاسيكي ذي الأعمدة والتقاليد الشرقية المحلية في فناء مسوّر فسيح؛ تعرّض المعبد لأضرار وتدمير جسيم عام 2015 م.'
                  : 'Merged classical colonnaded forms with local Near Eastern sanctuary traditions inside a vast walled court; severely destroyed in 2015.'}
              </p>
            </div>
          </article>

          {/* Card 3: Tower Tombs */}
          <article className="bg-[#252525] border border-[#C5A46D]/18 overflow-hidden flex flex-col">
            <div className="bg-[#181715] p-3 border-b border-[#C5A46D]/12">
              <svg viewBox="0 0 320 180" className="w-full h-auto" role="img" aria-label={isAr ? 'رسم تخطيطي للمدافن البرجية في تدمر' : 'Schematic of Tower Tombs at Palmyra'}>
                <rect x="0" y="0" width="320" height="180" fill="#181715" />
                <line x1="20" y1="154" x2="300" y2="154" stroke="#D8C8A8" strokeOpacity="0.45" strokeWidth="1.4" />
                {/* Distant stepped hills */}
                <path d="M 20 154 L 84 114 L 154 146 L 232 108 L 300 154" fill="#201d19" stroke="#C5A46D" strokeOpacity="0.24" strokeWidth="1" />
                {/* Main Tower Tomb */}
                <rect x="122" y="34" width="76" height="120" fill="#28241f" stroke="#C5A46D" strokeOpacity="0.78" strokeWidth="1.5" />
                {[58, 82, 106, 130].map((y) => (
                  <line key={y} x1="122" y1={y} x2="198" y2={y} stroke="#D8C8A8" strokeOpacity="0.42" strokeWidth="1.1" />
                ))}
                <rect x="150" y="130" width="20" height="24" fill="#161412" stroke="#C5A46D" strokeOpacity="0.65" strokeWidth="1" />
                <rect x="154" y="64" width="12" height="12" fill="#161412" stroke="#D8C8A8" strokeOpacity="0.45" strokeWidth="0.9" />
                {/* Smaller distant tower */}
                <rect x="228" y="74" width="42" height="80" fill="#231f1b" stroke="#D8C8A8" strokeOpacity="0.45" strokeWidth="1.2" />
                <text x="160" y="22" fill="#C5A46D" fontSize="10" textAnchor="middle">
                  {isAr ? 'عمارة جنائزية متعددة الطوابق (وادي القبور)' : 'Multi-story family tombs (Valley of the Tombs)'}
                </text>
              </svg>
            </div>
            <div className="p-5 space-y-2">
              <h3 className="text-base font-semibold text-[#F5F1E8]">
                {isAr ? 'المدافن البرجية والأنصاب الجنائزية' : 'Tower Tombs & Funerary Chambers'}
              </h3>
              <p className="text-xs text-[#D8C8A8]/88 leading-relaxed">
                {isAr
                  ? 'انتصبت خارج أسوار المدينة لحفظ رفات العائلات التدمرية، وزُينت حجراتها الداخلية بتماثيل نصفية منحوتة ومكتوبة بالآرامية التدمرية.'
                  : 'Built outside the city walls as multi-story family tombs, enclosing burial niches sealed with inscribed limestone funerary busts.'}
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* 3. Compact Palmyrene 22-Letter Alphabet Reference (Unicode U+10860–U+10876) */}
      <section
        aria-labelledby="palmyrene-alphabet-heading"
        className="max-w-[1280px] mx-auto px-5 md:px-8 space-y-6"
      >
        <div className="space-y-2 border-b border-[#C5A46D]/18 pb-4">
          <p className="inline-flex items-center gap-1.5 text-xs text-[#C5A46D]">
            <Languages className="w-4 h-4" />
            <span>
              {isAr
                ? 'مرجع خطي مبسّط · وفق معيار Unicode (U+10860–U+1087F)'
                : 'Simplified Script Reference · Unicode Block U+10860–U+1087F'}
            </span>
          </p>
          <h2
            id="palmyrene-alphabet-heading"
            className="text-2xl md:text-3xl font-semibold text-[#F5F1E8]"
          >
            {isAr
              ? 'الأبجدية التدمرية الآرامية (22 حرفاً)'
              : 'The Palmyrene Aramaic Alphabet (22 Letters)'}
          </h2>
          <p className="text-xs md:text-sm text-[#D8C8A8]/88 max-w-3xl leading-relaxed">
            {isAr
              ? 'تُكتب الآرامية التدمرية من اليمين إلى اليسار، واستُخدمت في النقوش الجنائزية والدينية والتكريمية إلى جانب اليونانية في النصوص الرسمية ثنائية اللغة. ملاحظة: يعتمد ظهور شكل الحرف القديم مباشرةً على دعم الخطوط المثبّتة في جهاز الزائر.'
              : 'Palmyrene Aramaic was written right-to-left in funerary, religious, and honorific inscriptions, frequently paired with Greek in official bilingual decrees. Note: rendering the ancient glyphs depends on local system font support.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div
            dir="rtl"
            className="lg:col-span-8 bg-[#1b1a17] border border-[#C5A46D]/22 p-4 md:p-5 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2"
          >
            {palmyreneData.letters.map((letter) => {
              const isSelected = letter.codePoint === selectedLetter.codePoint;
              return (
                <button
                  key={letter.codePoint}
                  type="button"
                  onClick={() => setSelectedLetterCode(letter.codePoint)}
                  aria-pressed={isSelected}
                  className={`py-2.5 px-1.5 border flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#C5A46D]/20 border-[#C5A46D] text-[#F5F1E8]'
                      : 'bg-[#252525] border-[#C5A46D]/16 text-[#D8C8A8] hover:border-[#C5A46D]/55'
                  }`}
                >
                  <span className="text-lg leading-none" dir="rtl">
                    {letter.glyph}
                  </span>
                  <span className="text-xs text-[#C5A46D]">{letter.arabicEquiv}</span>
                  <span className="text-[10px] font-mono text-[#9E9689]">
                    {letter.transliteration}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-4 bg-[#252525] border border-[#C5A46D]/22 p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-[#C5A46D]/14 pb-3">
              <span className="text-3xl text-[#F5F1E8]" dir="rtl">
                {selectedLetter.glyph}
              </span>
              <span className="text-xs font-mono text-[#C5A46D]">
                {selectedLetter.codePoint}
              </span>
            </div>
            <div className="space-y-1.5 text-xs md:text-sm">
              <p className="text-[#F5F1E8] font-medium">
                {selectedLetter.unicodeName}
              </p>
              <p className="text-[#D8C8A8]">
                {isAr ? 'الترتيب:' : 'Order:'}{' '}
                <span className="text-[#C5A46D] tabular-nums">{selectedLetter.order} / 22</span>
              </p>
              <p className="text-[#D8C8A8]">
                {isAr ? 'المقابل العربي التقريبي:' : 'Arabic equivalent:'}{' '}
                <span className="text-[#F5F1E8]">{selectedLetter.arabicEquiv}</span>
              </p>
              <p className="text-[#D8C8A8]">
                {isAr ? 'النقل العلمي (Transliteration):' : 'Scholarly transliteration:'}{' '}
                <span className="font-mono text-[#C5A46D]">{selectedLetter.transliteration}</span>
              </p>
            </div>
            <p className="pt-3 border-t border-[#C5A46D]/12 text-[11px] text-[#9E9689] leading-relaxed">
              {isAr
                ? `يتضمن معيار Unicode أيضاً شكلاً ختامياً مميزاً لحرف النون: ${palmyreneData.metadata.finalNun.glyph} (${palmyreneData.metadata.finalNun.codePoint}).`
                : `Unicode also encodes a distinct final form of Nun: ${palmyreneData.metadata.finalNun.glyph} (${palmyreneData.metadata.finalNun.codePoint}).`}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
