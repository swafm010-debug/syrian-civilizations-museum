import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import { useMuseum } from '../context/MuseumContext';
import { useMuseumContent } from '../context/MuseumContentContext';
import { SafeImage } from '../components/SafeImage';
import { RevealOnScroll } from '../components/RevealOnScroll';

export function LobbyPage() {
  const { language, t, navigate, visitedHalls, progressPercent, resetProgress } = useMuseum();
  const { content } = useMuseumContent();
  const HALLS = content.halls;
  const isAr = language === 'ar';
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className="w-full gold-radial-glow">
      {/* Grand Lobby Header */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 pt-14 md:pt-20 pb-10 border-b border-[#C5A46D]/16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl animate-museum-enter">
            <p className="text-xs text-[#C5A46D]">
              {isAr ? 'البوابة المركزية للمتحف' : 'Central Exhibition Hall'}
            </p>
            <h1
              className={`text-3xl md:text-5xl font-semibold text-[#F5F1E8] ${
                isAr ? '' : 'font-en-serif md:text-6xl'
              }`}
            >
              {isAr ? 'البهو الرئيسي' : 'The Grand Lobby'}
            </h1>
            <p className="text-base md:text-lg text-[#D8C8A8]/85 leading-relaxed">
              {isAr
                ? 'من هنا تتفرع سبع قاعات حضارية كبرى. اختر القاعة التي ترغب في دخولها، ويُحفظ تقدم زيارتك محلياً على جهازك دون أي تسجيل حساب.'
                : 'From this atrium branch seven monumental civilization halls. Choose a hall to enter; your exploration progress is saved locally in your browser.'}
            </p>
          </div>

          {/* Visitor Progress Meter */}
          <div className="w-full lg:w-[340px] bg-[#252525] border border-[#C5A46D]/22 p-6 space-y-4 shrink-0">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-xs text-[#D8C8A8]">
                {isAr ? 'تقدم استكشاف القاعات' : 'Exploration Progress'}
              </span>
              <span className="text-lg font-semibold text-[#C5A46D] tabular-nums">
                {progressPercent}%
              </span>
            </div>

            <div
              className="w-full h-1.5 bg-[#151515] overflow-hidden"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={isAr ? 'نسبة القاعات التي تمت زيارتها' : 'Percentage of halls visited'}
            >
              <div
                className="h-full bg-[#C5A46D] transition-[width] duration-500 editorial-ease"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="flex items-center justify-between gap-3 text-xs text-[#9E9689]">
              <span className="tabular-nums">
                {isAr
                  ? `تمت زيارة ${visitedHalls.length} من أصل ${HALLS.length} قاعات`
                  : `${visitedHalls.length} of ${HALLS.length} halls visited`}
              </span>
              {visitedHalls.length > 0 && (
                <button
                  type="button"
                  onClick={resetProgress}
                  className="inline-flex items-center gap-1 text-[#D8C8A8] hover:text-[#C5A46D] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{isAr ? 'إعادة الضبط' : 'Reset'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Monumental 7 Hall Cards */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {HALLS.map((hall, index) => {
            const isVisited = visitedHalls.includes(hall.id);
            const isWide = index === 6;

            return (
              <RevealOnScroll
                key={hall.id}
                delayMs={index * 50}
                className={isWide ? 'lg:col-span-2' : ''}
              >
                <article
                  className={`group bg-[#252525] border border-[#C5A46D]/18 museum-card-shadow overflow-hidden flex flex-col h-full ${
                    isWide ? 'lg:grid lg:grid-cols-12 items-stretch' : ''
                  }`}
                >
                  <div
                    className={`relative overflow-hidden ${
                      isWide ? 'lg:col-span-6 min-h-[260px]' : 'aspect-[16/10]'
                    }`}
                  >
                    <SafeImage
                      imageKey={hall.imageKey}
                      alt={t(hall.title)}
                      containerClassName="w-full h-full min-h-[240px]"
                      className="transition-transform duration-700 editorial-ease group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#151515]/88 via-[#151515]/25 to-transparent" />
                    <div className="absolute bottom-4 start-5 end-5 flex items-center justify-between gap-2 text-xs">
                      <span className="text-[#C5A46D] tabular-nums">
                        {isAr ? `القاعة ${hall.chapterNumber}` : `Hall ${hall.chapterNumber}`}
                      </span>
                      {isVisited && (
                        <span className="inline-flex items-center gap-1.5 text-[#F5F1E8]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A46D]" />
                          {isAr ? 'تمت الزيارة' : 'Visited'}
                        </span>
                      )}
                    </div>
                  </div>

                  <div
                    className={`p-7 md:p-8 flex flex-col justify-between gap-6 flex-1 ${
                      isWide ? 'lg:col-span-6' : ''
                    }`}
                  >
                    <div className="space-y-3">
                      <p className="text-xs text-[#9E9689]">{t(hall.regionLabel)}</p>
                      <h2
                        className={`text-2xl md:text-3xl font-semibold text-[#F5F1E8] ${
                          isAr ? '' : 'font-en-serif md:text-4xl'
                        }`}
                      >
                        {t(hall.title)}
                      </h2>
                      <p className="text-sm text-[#C5A46D]">{t(hall.subtitle)}</p>
                      <p className="text-sm md:text-base text-[#D8C8A8]/85 leading-relaxed">
                        {t(hall.shortDescription)}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-[#C5A46D]/14 flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs text-[#9E9689]">
                        {t(hall.periodCard.eraLabel)}
                      </span>
                      <button
                        type="button"
                        onClick={() => navigate({ page: 'hall', slug: hall.id })}
                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#C5A46D] text-[#151515] font-semibold text-sm hover:bg-[#d4b886] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>
                          {isVisited
                            ? isAr
                              ? 'العودة إلى القاعة'
                              : 'Revisit Hall'
                            : isAr
                              ? 'دخول القاعة'
                              : 'Enter Hall'}
                        </span>
                        <ForwardArrow className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>

      {/* Secondary Museum Wings Directory */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 pt-6 pb-8">
        <div className="border-t border-[#C5A46D]/16 pt-12">
          <p className="text-xs text-[#C5A46D] mb-6">
            {isAr ? 'أجنحة مساندة' : 'Companion Wings'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                titleAr: 'خريطة الحضارات',
                titleEn: 'Civilizations Map',
                descAr: 'توزيع القاعات على الخريطة التخطيطية',
                descEn: 'Schematic location of every hall',
                route: { page: 'map' } as const,
              },
              {
                titleAr: 'المعرض الأثري',
                titleEn: 'Artifact Gallery',
                descAr: 'استعراض بطاقات القطع الأثرية',
                descEn: 'Filterable catalog of artifact slots',
                route: { page: 'gallery' } as const,
              },
              {
                titleAr: 'إعادة الزمن',
                titleEn: 'Time Journey',
                descAr: 'تسلسل تفاعلي عبر الحقب',
                descEn: 'Interactive sequence of eras',
                route: { page: 'timeline' } as const,
              },
              {
                titleAr: 'مكتبة المعرفة',
                titleEn: 'Knowledge Library',
                descAr: 'دليل المراجع والتوثيق المعتمد',
                descEn: 'Structured references catalog',
                route: { page: 'library' } as const,
              },
            ].map((wing) => (
              <button
                key={wing.titleEn}
                type="button"
                onClick={() => navigate(wing.route)}
                className="p-5 text-start bg-[#1b1a18] border border-[#C5A46D]/16 hover:border-[#C5A46D]/50 transition-colors cursor-pointer space-y-1.5"
              >
                <p className="text-base font-semibold text-[#F5F1E8]">
                  {isAr ? wing.titleAr : wing.titleEn}
                </p>
                <p className="text-xs text-[#9E9689]">
                  {isAr ? wing.descAr : wing.descEn}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
