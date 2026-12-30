import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import { useMuseumContent } from '../context/MuseumContentContext';
import { SafeImage } from '../components/SafeImage';

export function TimelinePage() {
  const { language, t, navigate } = useMuseum();
  const { content } = useMuseumContent();
  const HALLS = content.halls;
  const [activeIndex, setActiveIndex] = useState(0);
  const isAr = language === 'ar';
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;

  const activeHall = HALLS[activeIndex] ?? HALLS[0];

  return (
    <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-14 md:py-20 space-y-12">
      <header className="max-w-3xl space-y-4 animate-museum-enter">
        <p className="text-xs text-[#C5A46D]">
          {isAr ? 'مسار السرد التاريخي' : 'Curatorial Sequence'}
        </p>
        <h1
          className={`text-3xl md:text-5xl font-semibold text-[#F5F1E8] ${
            isAr ? '' : 'font-en-serif md:text-6xl'
          }`}
        >
          {isAr ? 'إعادة الزمن' : 'Reconstructing Time'}
        </h1>
        <p className="text-base text-[#D8C8A8]/85 leading-relaxed">
          {isAr
            ? 'تنقل عبر المراحل الحضارية السبع للمتحف بصورة متدرجة. تُترك التواريخ الرقمية الدقيقة لمرحلة المحتوى الموثق التزاماً بالدقة العلمية.'
            : 'Move step by step through the seven civilizational stages of the museum. Exact numerical dates are reserved for the verified documentation phase.'}
        </p>
      </header>

      {/* Interactive Horizontal Stage Selector */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[680px] grid grid-cols-7 gap-2 border-b border-[#C5A46D]/18 pb-4">
          {HALLS.map((hall, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={hall.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-start p-3 transition-colors cursor-pointer border-b-2 ${
                  active
                    ? 'border-[#C5A46D] bg-[#252525] text-[#F5F1E8]'
                    : 'border-transparent hover:bg-[#1c1b18] text-[#9E9689]'
                }`}
              >
                <span className="block text-xs text-[#C5A46D] tabular-nums">
                  {hall.chapterNumber}
                </span>
                <span className="block text-xs mt-1 truncate">
                  {t(hall.title)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Era Feature Stage */}
      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#252525] border border-[#C5A46D]/22 museum-card-shadow overflow-hidden">
        <div className="lg:col-span-6 min-h-[300px]">
          <SafeImage
            imageKey={activeHall.imageKey}
            alt={t(activeHall.title)}
            containerClassName="w-full h-full min-h-[300px]"
          />
        </div>
        <div className="lg:col-span-6 p-8 md:p-10 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#C5A46D]">
              <span className="tabular-nums">
                {isAr ? `المرحلة ${activeHall.chapterNumber} من 07` : `Stage ${activeHall.chapterNumber} of 07`}
              </span>
              <span aria-hidden="true">·</span>
              <span>{t(activeHall.regionLabel)}</span>
            </div>

            <h2
              className={`text-2xl md:text-4xl font-semibold text-[#F5F1E8] ${
                isAr ? '' : 'font-en-serif md:text-5xl'
              }`}
            >
              {t(activeHall.title)}
            </h2>

            <p className="text-sm text-[#C5A46D]">
              {t(activeHall.periodCard.eraLabel)}
            </p>

            <p className="text-base text-[#D8C8A8]/90 leading-relaxed">
              {t(activeHall.introduction)}
            </p>

            <p className="text-xs text-[#9E9689] pt-2 border-t border-[#C5A46D]/14">
              {t(activeHall.periodCard.dateStatusNote)}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => navigate({ page: 'hall', slug: activeHall.id })}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#C5A46D] text-[#151515] font-semibold text-sm hover:bg-[#d4b886] transition-colors cursor-pointer"
            >
              <span>{isAr ? 'دخول قاعة المرحلة' : 'Enter This Hall'}</span>
              <ForwardArrow className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                className="px-4 py-2 text-xs border border-[#C5A46D]/35 text-[#F5F1E8] disabled:opacity-35 disabled:cursor-not-allowed hover:border-[#C5A46D] cursor-pointer"
              >
                {isAr ? 'السابق' : 'Previous'}
              </button>
              <button
                type="button"
                disabled={activeIndex === HALLS.length - 1}
                onClick={() => setActiveIndex((i) => Math.min(HALLS.length - 1, i + 1))}
                className="px-4 py-2 text-xs border border-[#C5A46D]/35 text-[#F5F1E8] disabled:opacity-35 disabled:cursor-not-allowed hover:border-[#C5A46D] cursor-pointer"
              >
                {isAr ? 'التالي' : 'Next'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
