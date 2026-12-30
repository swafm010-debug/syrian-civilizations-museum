import { Compass, Layers, Shield } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import { useMuseumContent } from '../context/MuseumContentContext';

export function ChallengePage() {
  const { language, visitedHalls, progressPercent, navigate } = useMuseum();
  const { content } = useMuseumContent();
  const HALLS = content.halls;
  const isAr = language === 'ar';

  const plannedModules = [
    {
      icon: Compass,
      titleAr: 'رحلة البحث عن القطع المفقودة',
      titleEn: 'Artifact Discovery Quests',
      descAr:
        'تحدٍ تعليمي مخطط له للمراحل اللاحقة يتيح للزائر مطابقة الأوصاف الموثقة بالقطع المعروضة داخل القاعات.',
      descEn:
        'Planned educational activity matching verified artifact descriptions inside the museum halls.',
    },
    {
      icon: Layers,
      titleAr: 'ترتيب الحقب والطبقات الأثرية',
      titleEn: 'Chronological Layer Sorting',
      descAr:
        'نشاط تفاعلي سيعتمد على التواريخ الموثقة فور استكمال ملف المحتوى التاريخي المعتمد.',
      descEn:
        'Interactive activity relying on verified historical dates once documentation is complete.',
    },
    {
      icon: Shield,
      titleAr: 'ميثاق صون التراث',
      titleEn: 'Heritage Preservation Missions',
      descAr:
        'أسئلة تطبيقية تبرز قيمة السياحة العربية المستدامة والحفاظ على المواقع الأثرية.',
      descEn:
        'Applied scenarios highlighting sustainable Arab tourism and archaeological conservation.',
    },
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-14 md:py-20 space-y-12">
      <header className="max-w-3xl space-y-4 animate-museum-enter">
        <p className="text-xs text-[#C5A46D]">
          {isAr ? 'الأنشطة والألعاب التعليمية (مؤجلة)' : 'Educational Challenges (Deferred)'}
        </p>
        <h1
          className={`text-3xl md:text-5xl font-semibold text-[#F5F1E8] ${
            isAr ? '' : 'font-en-serif md:text-6xl'
          }`}
        >
          {isAr ? 'تحدي عالم الآثار' : 'The Archaeologist Challenge'}
        </h1>
        <p className="text-base text-[#D8C8A8]/85 leading-relaxed">
          {isAr
            ? 'لا تتضمن المرحلة الأولى تفعيل الألعاب أو الاختبارات الفعلية، وتقتصر هذه الصفحة على توضيح هيكل التحديات القادمة وعرض تقدمك الحقيقي في زيارة قاعات المتحف.'
            : 'Phase 1 does not activate live games or quizzes. This page outlines the planned challenge tracks and shows your real hall exploration progress.'}
        </p>
      </header>

      {/* Real Exploration Readiness Bar */}
      <section className="bg-[#252525] border border-[#C5A46D]/24 p-7 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 flex-1 max-w-2xl">
          <p className="text-xs text-[#C5A46D]">
            {isAr ? 'جاهزية الاستكشاف الحالية' : 'Current Exploration Readiness'}
          </p>
          <p className="text-xl font-semibold text-[#F5F1E8] tabular-nums">
            {isAr
              ? `قمت بزيارة ${visitedHalls.length} من أصل ${HALLS.length} قاعات (${progressPercent}%)`
              : `You have visited ${visitedHalls.length} of ${HALLS.length} halls (${progressPercent}%)`}
          </p>
          <div className="w-full h-1.5 bg-[#151515] overflow-hidden mt-3">
            <div
              className="h-full bg-[#C5A46D] transition-[width] duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate({ page: 'lobby' })}
          className="px-6 py-3 bg-[#C5A46D] text-[#151515] font-semibold text-sm hover:bg-[#d4b886] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isAr ? 'استكمل زيارة القاعات' : 'Continue Visiting Halls'}
        </button>
      </section>

      {/* Planned Modules */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plannedModules.map((mod) => {
          const Icon = mod.icon;
          return (
            <article
              key={mod.titleEn}
              className="bg-[#1b1a18] border border-[#C5A46D]/18 p-7 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 bg-[#252525] border border-[#C5A46D]/25 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#C5A46D]" />
                </div>
                <h2 className="text-lg font-semibold text-[#F5F1E8]">
                  {isAr ? mod.titleAr : mod.titleEn}
                </h2>
                <p className="text-sm text-[#D8C8A8]/85 leading-relaxed">
                  {isAr ? mod.descAr : mod.descEn}
                </p>
              </div>
              <p className="text-xs text-[#9E9689] pt-3 border-t border-[#C5A46D]/12">
                {isAr ? 'مخطط للمرحلة اللاحقة' : 'Planned for subsequent phase'}
              </p>
            </article>
          );
        })}
      </section>
    </div>
  );
}
