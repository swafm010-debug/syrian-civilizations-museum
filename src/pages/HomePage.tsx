import { ArrowLeft, ArrowRight, Compass, Layers, MapPin, Shield } from 'lucide-react';
import { useState } from 'react';
import { useMuseum } from '../context/MuseumContext';
import { useMuseum } from '../context/MuseumContext';
import { useMuseumContent } from '../context/MuseumContentContext';
import type { ArtifactRecord } from '../types/museum';
import { SafeImage } from '../components/SafeImage';
import { RevealOnScroll } from '../components/RevealOnScroll';
import {
  ArtifactDetailModal,
  ArtifactShowcaseCard,
} from '../components/ArtifactShowcaseCard';

export function HomePage() {
  const { language, t, navigate, visitedHalls } = useMuseum();
  const { content } = useMuseumContent();
  const { halls: HALLS, artifacts: ARTIFACTS } = content;
  const [selectedArtifact, setSelectedArtifact] = useState<ArtifactRecord | null>(null);
  const isAr = language === 'ar';
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;

  const featuredHalls = HALLS.slice(0, 6);
  const closingHall = HALLS[6];
  const featuredArtifacts = ARTIFACTS.slice(0, 3);

  return (
    <div className="w-full">
      {/* 1. Cinematic Opening Hero */}
      <section className="relative min-h-[calc(100vh-72px)] max-h-[920px] flex items-end md:items-center overflow-hidden border-b border-[#C5A46D]/18">
        <div className="absolute inset-0">
          <SafeImage
            imageKey="hero"
            alt={isAr ? 'معالم سورية أثرية وأعمدة تدمر تحت ضوء الغروب الذهبي' : 'Monumental Syrian colonnades in warm golden twilight'}
            containerClassName="w-full h-full"
            className="object-center scale-[1.01]"
            eager
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(21,21,21,0.58) 0%, rgba(21,21,21,0.42) 38%, rgba(21,21,21,0.88) 84%, #151515 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: isAr
                ? 'linear-gradient(270deg, rgba(21,21,21,0.86) 0%, rgba(21,21,21,0.52) 48%, rgba(21,21,21,0.18) 100%)'
                : 'linear-gradient(90deg, rgba(21,21,21,0.86) 0%, rgba(21,21,21,0.52) 48%, rgba(21,21,21,0.18) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-24">
          <div className="max-w-2xl space-y-6 animate-museum-enter">
            <p className="text-xs md:text-sm text-[#C5A46D] tracking-wide">
              {isAr
                ? 'مدارس البيان النموذجية · الأسبوع البرمجي العربي · السياحة العربية'
                : 'Al-Bayan Model Schools · Arab Code Week · Arab Tourism'}
            </p>

            <h1
              className={`font-semibold text-[#F5F1E8] leading-[1.2] ${
                isAr
                  ? 'text-[clamp(2.2rem,5vw,4.1rem)]'
                  : 'font-en-serif text-[clamp(2.6rem,5.4vw,4.8rem)] leading-[1.08]'
              }`}
            >
              {isAr
                ? 'سورية.. حكاية حضارة لا تنتهي'
                : 'Syria.. A Timeless Story of Civilization'}
            </h1>

            <p className="text-base md:text-lg text-[#D8C8A8] leading-relaxed max-w-xl">
              {isAr
                ? 'متحف رقمي سينمائي يفتح أمامك أبواب سبع قاعات حضارية لاكتشاف إرث إيبلا وأوغاريت وماري وتدمر، وما تبعها من عصور رومانية وبيزنطية وإسلامية وتراث حي.'
                : 'A cinematic virtual museum inviting you through seven historical halls to explore Ebla, Ugarit, Mari, Palmyra, Roman and Byzantine cities, Islamic architecture, and living heritage.'}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate({ page: 'lobby' })}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C5A46D] text-[#151515] font-semibold text-sm md:text-base hover:bg-[#d4b886] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>
                  {isAr ? 'ابدأ رحلتك عبر الزمن' : 'Begin Your Journey Through Time'}
                </span>
                <ForwardArrow className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate({ page: 'map' })}
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#C5A46D]/45 text-[#F5F1E8] text-sm md:text-base hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MapPin className="w-4 h-4" />
                <span>{isAr ? 'خريطة الحضارات' : 'Explore the Map'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Curatorial Strip */}
      <section className="border-b border-[#C5A46D]/14 bg-[#181715]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div>
            <p className="text-xs text-[#9E9689]">{isAr ? 'القاعات الحضارية' : 'Exhibition Halls'}</p>
            <p className="text-lg font-semibold text-[#F5F1E8] mt-1 tabular-nums">
              {isAr ? '٧ قاعات مستقلة' : '7 Dedicated Halls'}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#9E9689]">{isAr ? 'تقدمك الحالي' : 'Your Progress'}</p>
            <p className="text-lg font-semibold text-[#C5A46D] mt-1 tabular-nums">
              {isAr
                ? `${visitedHalls.length} من ${HALLS.length} قاعات`
                : `${visitedHalls.length} of ${HALLS.length} Visited`}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#9E9689]">{isAr ? 'بيئة التشغيل' : 'Architecture'}</p>
            <p className="text-lg font-semibold text-[#F5F1E8] mt-1">
              {isAr ? 'محلية دون مفاتيح API' : 'Offline & Zero API Keys'}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#9E9689]">{isAr ? 'حالة المشروع' : 'Release Stage'}</p>
            <p className="text-lg font-semibold text-[#D8C8A8] mt-1">
              {isAr ? 'المرحلة الأولى — الواجهة' : 'Phase 1 — Interface'}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Civilizations Halls Section */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-20 md:py-24">
        <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs text-[#C5A46D]">
              {isAr ? 'جناح العرض الدائم' : 'Permanent Exhibition'}
            </p>
            <h2
              className={`text-3xl md:text-4xl font-semibold text-[#F5F1E8] ${
                isAr ? '' : 'font-en-serif md:text-5xl'
              }`}
            >
              {isAr ? 'القاعات الحضارية السبع' : 'The Seven Civilization Halls'}
            </h2>
            <p className="text-base text-[#D8C8A8]/85 leading-relaxed">
              {isAr
                ? 'رحلة مرتبة عبر سبع قاعات مترابطة تستعرض ملامح العمران والكتابة والفن والتراث السوري، مع مساحات مهيأة للوسائط والنماذج ثلاثية الأبعاد.'
                : 'A curated sequence through seven interconnected halls celebrating Syrian architecture, writing, art, and living heritage.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate({ page: 'lobby' })}
            className="inline-flex items-center gap-2 text-sm text-[#C5A46D] hover:text-[#F5F1E8] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{isAr ? 'دخول البهو الرئيسي' : 'Enter Grand Lobby'}</span>
            <ForwardArrow className="w-4 h-4" />
          </button>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredHalls.map((hall, index) => (
            <RevealOnScroll key={hall.id} delayMs={index * 60}>
              <article
                onClick={() => navigate({ page: 'hall', slug: hall.id })}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate({ page: 'hall', slug: hall.id });
                  }
                }}
                className="group bg-[#252525] border border-[#C5A46D]/16 flex flex-col h-full cursor-pointer transition-transform duration-300 editorial-ease hover:-translate-y-1 museum-card-shadow"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <SafeImage
                    imageKey={hall.imageKey}
                    alt={t(hall.title)}
                    containerClassName="w-full h-full"
                    className="transition-transform duration-700 editorial-ease group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515]/85 via-[#151515]/20 to-transparent" />
                  <span className="absolute bottom-4 start-4 text-xs text-[#C5A46D] tabular-nums">
                    {hall.chapterNumber} / 07
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-[#F5F1E8] group-hover:text-[#C5A46D] transition-colors">
                      {t(hall.title)}
                    </h3>
                    <p className="text-sm text-[#D8C8A8]/85 leading-relaxed line-clamp-2">
                      {t(hall.shortDescription)}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#C5A46D]/14 flex items-center justify-between text-xs text-[#C5A46D]">
                    <span>{t(hall.regionLabel)}</span>
                    <span className="inline-flex items-center gap-1">
                      {isAr ? 'دخول القاعة' : 'Enter'}
                      <ForwardArrow className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>

        {/* Highlighted 7th closing hall banner */}
        {closingHall && (
          <RevealOnScroll className="mt-6">
            <article
              onClick={() => navigate({ page: 'hall', slug: closingHall.id })}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigate({ page: 'hall', slug: closingHall.id });
                }
              }}
              className="group bg-[#252525] border border-[#C5A46D]/20 grid grid-cols-1 lg:grid-cols-12 items-stretch cursor-pointer museum-card-shadow overflow-hidden"
            >
              <div className="lg:col-span-5 min-h-[240px]">
                <SafeImage
                  imageKey={closingHall.imageKey}
                  alt={t(closingHall.title)}
                  containerClassName="w-full h-full min-h-[240px]"
                />
              </div>
              <div className="lg:col-span-7 p-8 md:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="text-xs text-[#C5A46D] tabular-nums">
                    {closingHall.chapterNumber} / 07 · {t(closingHall.regionLabel)}
                  </p>
                  <h3
                    className={`text-2xl md:text-3xl font-semibold text-[#F5F1E8] group-hover:text-[#C5A46D] transition-colors ${
                      isAr ? '' : 'font-en-serif md:text-4xl'
                    }`}
                  >
                    {t(closingHall.title)}
                  </h3>
                  <p className="text-base text-[#D8C8A8]/85 leading-relaxed max-w-2xl">
                    {t(closingHall.shortDescription)}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#C5A46D]">
                  <span>{isAr ? 'استكشاف القاعة الختامية' : 'Explore Closing Hall'}</span>
                  <ForwardArrow className="w-4 h-4" />
                </div>
              </div>
            </article>
          </RevealOnScroll>
        )}
      </section>

      {/* 3. Discover Artifacts Section */}
      <section className="bg-[#191816] border-y border-[#C5A46D]/14 py-20 md:py-24">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8">
          <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs text-[#C5A46D]">
                {isAr ? 'أرشيف المقتنيات الرقمية' : 'Digital Catalog Archive'}
              </p>
              <h2
                className={`text-3xl md:text-4xl font-semibold text-[#F5F1E8] ${
                  isAr ? '' : 'font-en-serif md:text-5xl'
                }`}
              >
                {isAr ? 'اكتشف القطع الأثرية' : 'Discover the Artifacts'}
              </h2>
              <p className="text-base text-[#D8C8A8]/85 leading-relaxed">
                {isAr
                  ? 'بنية عرض متحفية جاهزة لاستقبال البطاقات الموثقة للقطع الأثرية من ملفات JSON منظمة، مع تفاصيل المادة والأبعاد والسياق المتحفي.'
                  : 'A museum catalog architecture ready to display verified artifact records driven by structured JSON data.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'gallery' })}
              className="inline-flex items-center gap-2 text-sm text-[#C5A46D] hover:text-[#F5F1E8] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{isAr ? 'فتح المعرض الأثري الكامل' : 'Open Full Gallery'}</span>
              <ForwardArrow className="w-4 h-4" />
            </button>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArtifacts.map((item) => (
              <ArtifactShowcaseCard
                key={item.id}
                artifact={item}
                onSelect={setSelectedArtifact}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Rediscover the Past & 5. Archaeologist Challenge */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <RevealOnScroll>
            <div className="bg-[#252525] border border-[#C5A46D]/18 p-8 md:p-10 h-full flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs text-[#C5A46D]">
                  <Layers className="w-4 h-4" />
                  <span>{isAr ? 'الخط الزمني التفاعلي' : 'Interactive Timeline'}</span>
                </div>
                <h2
                  className={`text-2xl md:text-3xl font-semibold text-[#F5F1E8] ${
                    isAr ? '' : 'font-en-serif md:text-4xl'
                  }`}
                >
                  {isAr ? 'إعادة اكتشاف الماضي' : 'Rediscovering the Past'}
                </h2>
                <p className="text-base text-[#D8C8A8]/85 leading-relaxed">
                  {isAr
                    ? 'تصفح التسلسل الحضاري عبر القاعات السبع في تجربة زمنية هادئة تقارن التحولات المعمارية والثقافية، مع إبقاء التواريخ الدقيقة لمرحلة التوثيق المعتمد.'
                    : 'Step through the seven civilizational stages in an interactive timeline comparing architectural and cultural themes.'}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'timeline' })}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#C5A46D] text-[#151515] font-semibold text-sm hover:bg-[#d4b886] transition-colors cursor-pointer"
                >
                  <span>{isAr ? 'صفحة إعادة الزمن' : 'Open Time Journey'}</span>
                  <ForwardArrow className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'characters' })}
                  className="text-sm text-[#D8C8A8] hover:text-[#C5A46D] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  {isAr ? 'الشخصيات التاريخية' : 'Historical Figures'}
                </button>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={80}>
            <div className="bg-[#1c1b18] border border-[#C5A46D]/24 p-8 md:p-10 h-full flex flex-col justify-between gap-8 gold-radial-glow">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs text-[#C5A46D]">
                  <Compass className="w-4 h-4" />
                  <span>{isAr ? 'جناح الأنشطة التعليمية القادمة' : 'Upcoming Educational Wing'}</span>
                </div>
                <h2
                  className={`text-2xl md:text-3xl font-semibold text-[#F5F1E8] ${
                    isAr ? '' : 'font-en-serif md:text-4xl'
                  }`}
                >
                  {isAr ? 'تحدي عالم الآثار' : 'The Archaeologist Challenge'}
                </h2>
                <p className="text-base text-[#D8C8A8]/85 leading-relaxed">
                  {isAr
                    ? 'مساحة مخصصة للألعاب التعليمية وأسئلة الاستكشاف في المراحل التالية من المشروع. يمكنك الآن الاطلاع على خطة التحدي ومتابعة جاهزية تقدمك داخل القاعات.'
                    : 'A dedicated wing reserved for interactive archaeological challenges in upcoming phases. Review the blueprint and track your current hall visits.'}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'challenge' })}
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[#C5A46D] text-[#F5F1E8] font-semibold text-sm hover:bg-[#C5A46D] hover:text-[#151515] transition-colors cursor-pointer"
                >
                  <Shield className="w-4 h-4" />
                  <span>{isAr ? 'استعراض صفحة التحدي' : 'Preview Challenge Wing'}</span>
                </button>
                <span className="text-xs text-[#9E9689]">
                  {isAr ? 'قيد الإعداد للمرحلة القادمة' : 'Scheduled for Phase 2'}
                </span>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <ArtifactDetailModal
        artifact={selectedArtifact}
        onClose={() => setSelectedArtifact(null)}
      />
    </div>
  );
}
