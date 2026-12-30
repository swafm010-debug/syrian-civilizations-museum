import { useMuseum } from '../context/MuseumContext';
import { useMuseumContent } from '../context/MuseumContentContext';
import { VirtualGuideSlot } from '../components/VirtualGuideSlot';

export function CharactersPage() {
  const { language, navigate } = useMuseum();
  const { content } = useMuseumContent();
  const isAr = language === 'ar';

  return (
    <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-14 md:py-20 space-y-12">
      <header className="max-w-3xl space-y-4 animate-museum-enter">
        <p className="text-xs text-[#C5A46D]">
          {isAr ? 'جناح الشخصيات والمرشدين (مؤجل)' : 'Deferred Interactive Wing'}
        </p>
        <h1
          className={`text-3xl md:text-5xl font-semibold text-[#F5F1E8] ${
            isAr ? '' : 'font-en-serif md:text-6xl'
          }`}
        >
          {isAr ? 'الشخصيات التاريخية' : 'Historical Figures'}
        </h1>
        <p className="text-base text-[#D8C8A8]/85 leading-relaxed">
          {isAr
            ? 'وفق خطة المرحلة الأولى، تم تجهيز البنية البرمجية القابلة لإعادة الاستخدام لعرض الشخصيات الافتراضية والرواة التاريخيين دون تفعيل محادثات وهمية أو شخصيات غير منفذة.'
            : 'Per the Phase 1 roadmap, reusable component slots are prepared here for future historical guides without activating mock dialogue or unimplemented characters.'}
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {content.figures.map((figure) => (
          <VirtualGuideSlot key={figure.id} figure={figure} />
        ))}
      </section>

      <section className="bg-[#1b1a18] border border-[#C5A46D]/18 p-7 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <p className="text-base font-semibold text-[#F5F1E8]">
            {isAr
              ? 'استكشف القاعات الحضارية الآن'
              : 'Explore the Exhibition Halls Today'}
          </p>
          <p className="text-sm text-[#D8C8A8]/80">
            {isAr
              ? 'يمكنك تصفح جميع القاعات السبع والاطلاع على مقدماتها ومحاورها المعمارية والثقافية.'
              : 'All seven civilization halls are open for browsing with introductions and curatorial themes.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate({ page: 'lobby' })}
          className="px-6 py-3 bg-[#C5A46D] text-[#151515] font-semibold text-sm hover:bg-[#d4b886] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isAr ? 'دخول البهو الرئيسي' : 'Go to Grand Lobby'}
        </button>
      </section>
    </div>
  );
}
