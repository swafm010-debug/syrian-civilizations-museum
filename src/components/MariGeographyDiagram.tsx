import { MapPin } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';

interface TradeNode {
  id: string;
  x: number;
  y: number;
  labelAr: string;
  labelEn: string;
  subAr: string;
  subEn: string;
  isMari?: boolean;
}

const NODES: TradeNode[] = [
  {
    id: 'ugarit',
    x: 105,
    y: 120,
    labelAr: 'أوغاريت',
    labelEn: 'Ugarit',
    subAr: 'الساحل المتوسطي',
    subEn: 'Mediterranean port',
  },
  {
    id: 'ebla',
    x: 205,
    y: 112,
    labelAr: 'إيبلا',
    labelEn: 'Ebla',
    subAr: 'شمال غرب سورية',
    subEn: 'NW Syria',
  },
  {
    id: 'aleppo',
    x: 245,
    y: 78,
    labelAr: 'يمحاض / حلب',
    labelEn: 'Yamhad / Aleppo',
    subAr: 'ممر القوافل',
    subEn: 'Caravan hub',
  },
  {
    id: 'mari',
    x: 412,
    y: 184,
    labelAr: 'ماري (تل الحريري)',
    labelEn: 'Mari (Tell Hariri)',
    subAr: 'قرب البوكمال — الفرات الأوسط',
    subEn: 'Near Abu Kamal — Middle Euphrates',
    isMari: true,
  },
  {
    id: 'babylon',
    x: 560,
    y: 256,
    labelAr: 'بابل',
    labelEn: 'Babylon',
    subAr: 'بلاد الرافدين الجنوبية',
    subEn: 'Southern Mesopotamia',
  },
  {
    id: 'eshnunna',
    x: 615,
    y: 196,
    labelAr: 'إشنونا / ديالى',
    labelEn: 'Eshnunna / Diyala',
    subAr: 'طريق القصدير الشرقي',
    subEn: 'Eastern tin route',
  },
];

export function MariGeographyDiagram() {
  const { language } = useMuseum();
  const isAr = language === 'ar';

  return (
    <section
      aria-labelledby="mari-geo-diagram-title"
      className="max-w-[1280px] mx-auto px-5 md:px-8 space-y-6"
    >
      <div className="space-y-1.5 border-b border-[#C5A46D]/18 pb-4">
        <div className="flex items-center gap-2 text-xs text-[#C5A46D]">
          <MapPin className="w-4 h-4" />
          <span>
            {isAr
              ? 'رسم تخطيطي محلي مبسط · وليس خريطة مساحية دقيقة'
              : 'Simplified local schematic diagram · Not a surveyed cartographic map'}
          </span>
        </div>
        <h2
          id="mari-geo-diagram-title"
          className="text-2xl md:text-3xl font-semibold text-[#F5F1E8]"
        >
          {isAr
            ? 'ماري على مفترق الفرات وطرق التجارة القديمة'
            : 'Mari on the Middle Euphrates Trade Crossroads'}
        </h2>
        <p className="text-sm text-[#D8C8A8]/88 max-w-3xl leading-relaxed">
          {isAr
            ? 'يوضح هذا المخطط موقع ماري (تل الحريري قرب مدينة البوكمال الحالية) على الضفة اليمنى لنهر الفرات، وكيف ربطت بين بلاد الرافدين شرقاً ومدن بلاد الشام والساحل المتوسطي غرباً.'
            : 'This schematic illustrates Mari (Tell Hariri, near modern Abu Kamal) on the right bank of the Euphrates, bridging southern Mesopotamia to the east with inland Syria and the Mediterranean coast to the west.'}
        </p>
      </div>

      <div className="bg-[#1b1a17] border border-[#C5A46D]/24 p-4 md:p-6">
        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 720 320"
            className="w-full h-auto min-w-[540px]"
            role="img"
            aria-label={
              isAr
                ? 'خريطة تخطيطية مبسطة لموقع مملكة ماري على نهر الفرات مقارنةً بإيبلا وأوغاريت وبابل'
                : 'Simplified schematic map showing Mari on the Euphrates relative to Ebla, Ugarit, and Babylon'
            }
          >
            {/* Subtle Mediterranean coast hint */}
            <path
              d="M 0 0 L 82 0 C 90 64 78 135 66 200 C 56 248 48 286 42 320 L 0 320 Z"
              fill="#232a30"
              fillOpacity="0.65"
            />
            <text
              x="36"
              y="260"
              fill="#8FA3B3"
              fontSize="11"
              textAnchor="middle"
              transform="rotate(-82 36 260)"
              style={{ direction: isAr ? 'rtl' : 'ltr' }}
            >
              {isAr ? 'البحر المتوسط' : 'Mediterranean Sea'}
            </text>

            {/* Trade corridor dashed arcs */}
            <path
              d="M 105 120 Q 160 118 205 112"
              fill="none"
              stroke="#C5A46D"
              strokeOpacity="0.45"
              strokeWidth="1.4"
              strokeDasharray="5 4"
            />
            <path
              d="M 205 112 Q 228 92 245 78"
              fill="none"
              stroke="#C5A46D"
              strokeOpacity="0.45"
              strokeWidth="1.4"
              strokeDasharray="5 4"
            />
            <path
              d="M 245 78 Q 332 108 412 184"
              fill="none"
              stroke="#C5A46D"
              strokeOpacity="0.55"
              strokeWidth="1.6"
              strokeDasharray="5 4"
            />
            <path
              d="M 412 184 Q 510 176 615 196"
              fill="none"
              stroke="#C5A46D"
              strokeOpacity="0.42"
              strokeWidth="1.4"
              strokeDasharray="5 4"
            />
            <path
              d="M 412 184 Q 486 226 560 256"
              fill="none"
              stroke="#C5A46D"
              strokeOpacity="0.5"
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />

            {/* Euphrates River (simplified path) */}
            <path
              d="M 290 0 C 312 52 332 102 366 138 C 392 164 404 176 422 192 C 468 228 525 256 610 296 L 664 320"
              fill="none"
              stroke="#6C8C9E"
              strokeOpacity="0.65"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M 290 0 C 312 52 332 102 366 138 C 392 164 404 176 422 192 C 468 228 525 256 610 296 L 664 320"
              fill="none"
              stroke="#9FC0D1"
              strokeOpacity="0.45"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <text
              x="346"
              y="64"
              fill="#9FC0D1"
              fontSize="12"
              textAnchor="start"
              style={{ direction: isAr ? 'rtl' : 'ltr' }}
            >
              {isAr ? 'نهر الفرات' : 'Euphrates River'}
            </text>

            {/* Tigris subtle hint */}
            <path
              d="M 480 0 C 520 68 575 130 622 204 C 650 248 678 286 704 320"
              fill="none"
              stroke="#6C8C9E"
              strokeOpacity="0.32"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <text
              x="560"
              y="92"
              fill="#8FA3B3"
              fillOpacity="0.72"
              fontSize="11"
              textAnchor="start"
              style={{ direction: isAr ? 'rtl' : 'ltr' }}
            >
              {isAr ? 'نهر دجلة' : 'Tigris River'}
            </text>

            {/* City Nodes */}
            {NODES.map((node) => {
              const labelY = node.isMari ? node.y - 24 : node.y + 22;
              const subY = node.isMari ? node.y - 9 : node.y + 36;
              return (
                <g key={node.id}>
                  {node.isMari && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="19"
                      fill="#C5A46D"
                      fillOpacity="0.14"
                      stroke="#C5A46D"
                      strokeOpacity="0.75"
                      strokeWidth="1.4"
                    />
                  )}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.isMari ? 7 : 4.5}
                    fill={node.isMari ? '#C5A46D' : '#D8C8A8'}
                    stroke="#151515"
                    strokeWidth="1.5"
                  />
                  <text
                    x={node.x}
                    y={labelY}
                    fill={node.isMari ? '#F5F1E8' : '#D8C8A8'}
                    fontSize={node.isMari ? 14 : 11.5}
                    fontWeight={node.isMari ? 700 : 500}
                    textAnchor="middle"
                    style={{ direction: isAr ? 'rtl' : 'ltr' }}
                  >
                    {isAr ? node.labelAr : node.labelEn}
                  </text>
                  <text
                    x={node.x}
                    y={subY}
                    fill={node.isMari ? '#C5A46D' : '#9E9689'}
                    fontSize={node.isMari ? 10.5 : 9.5}
                    textAnchor="middle"
                    style={{ direction: isAr ? 'rtl' : 'ltr' }}
                  >
                    {isAr ? node.subAr : node.subEn}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-4 pt-3 border-t border-[#C5A46D]/14 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#9E9689]">
          <span>
            {isAr
              ? 'الدائرة الذهبية المزدوجة تميّز مملكة ماري (تل الحريري) عن بقية المراكز الحضارية المجاورة.'
              : 'Double gold ring distinguishes Mari (Tell Hariri) from neighboring Bronze Age centers.'}
          </span>
          <span>
            {isAr
              ? 'الخطوط المتقطعة تمثل محاور التبادل النهري والقوافلي التقريبية (القصدير، النحاس، النسيج، الأخشاب).'
              : 'Dashed lines indicate schematic river and caravan corridors (tin, copper, textiles, timber).'}
          </span>
        </div>
      </div>
    </section>
  );
}
