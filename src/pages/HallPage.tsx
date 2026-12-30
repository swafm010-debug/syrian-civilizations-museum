import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CalendarClock, ExternalLink, MapPin } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import {
  useMuseumContent,
} from '../context/MuseumContentContext';
import type { ArtifactRecord, HallSlug } from '../types/museum';
import { SafeImage } from '../components/SafeImage';
import { ModelViewerPlaceholder } from '../components/ModelViewerPlaceholder';
import { LocalMediaPlayer } from '../components/LocalMediaPlayer';
import { HallMusicBar } from '../components/HallMusicBar';
import { HallDocumentedSection } from '../components/HallDocumentedSection';
import {
  ArtifactDetailModal,
  ArtifactShowcaseCard,
} from '../components/ArtifactShowcaseCard';
import { RevealOnScroll } from '../components/RevealOnScroll';

interface HallPageProps {
  slug: HallSlug;
}

export function HallPage({ slug }: HallPageProps) {
  const { language, t, navigate, markHallVisited } = useMuseum();
  const { getAdjacentHalls, getArtifactsByHall, getHallBySlug } = useMuseumContent();
  const [selectedArtifact, setSelectedArtifact] = useState<ArtifactRecord | null>(null);
  const isAr = language === 'ar';
  const BackArrow = isAr ? ArrowRight : ArrowLeft;
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;

  const hall = getHallBySlug(slug);

  useEffect(() => {
    setSelectedArtifact(null);
    if (hall) {
      markHallVisited(hall.id);
    }
  }, [hall, markHallVisited]);

  if (!hall) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-24 text-center space-y-6">
        <h1 className="text-2xl font-semibold text-[#F5F1E8]">
          {isAr ? 'القاعة غير متوفرة' : 'Hall not found'}
        </h1>
        <button
          type="button"
          onClick={() => navigate({ page: 'lobby' })}
          className="px-6 py-3 bg-[#C5A46D] text-[#151515] font-semibold text-sm cursor-pointer"
        >
          {isAr ? 'العودة إلى البهو الرئيسي' : 'Return to Grand Lobby'}
        </button>
      </div>
    );
  }

  const artifacts = getArtifactsByHall(hall.id);
  const singleArtifacts = artifacts.filter(
    (item) => item.recordKind !== 'corpus' && item.recordKind !== 'intangible'
  );
  const documentCorpora = artifacts.filter((item) => item.recordKind === 'corpus');
  const intangibleRecords = artifacts.filter((item) => item.recordKind === 'intangible');
  const { prev, next } = getAdjacentHalls(hall.id);
  const related = hall.relatedHalls
    .map((id) => getHallBySlug(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="w-full">
      {/* Hall Hero Image */}
      <section className="relative min-h-[460px] md:min-h-[540px] flex items-end overflow-hidden border-b border-[#C5A46D]/18">
        <div className="absolute inset-0">
          <SafeImage
            imageKey={hall.imageKey}
            alt={t(hall.title)}
            containerClassName="w-full h-full"
            eager
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(21,21,21,0.45) 0%, rgba(21,21,21,0.52) 45%, rgba(21,21,21,0.94) 92%, #151515 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 md:px-8 py-12 md:py-16 space-y-6">
          <button
            type="button"
            onClick={() => navigate({ page: 'lobby' })}
            className="inline-flex items-center gap-2 text-sm text-[#D8C8A8] hover:text-[#C5A46D] transition-colors cursor-pointer"
          >
            <BackArrow className="w-4 h-4" />
            <span>{isAr ? 'العودة إلى البهو الرئيسي' : 'Back to Grand Lobby'}</span>
          </button>

          <div className="space-y-3 max-w-3xl animate-museum-enter">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#C5A46D]">
              <span className="tabular-nums">
                {isAr ? `القاعة ${hall.chapterNumber} من 07` : `Hall ${hall.chapterNumber} of 07`}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {t(hall.regionLabel)}
              </span>
            </div>

            <h1
              className={`text-3xl md:text-5xl font-semibold text-[#F5F1E8] ${
                isAr ? '' : 'font-en-serif md:text-6xl'
              }`}
            >
              {t(hall.title)}
            </h1>
            <p className="text-base md:text-xl text-[#D8C8A8]">
              {t(hall.subtitle)}
            </p>
          </div>
        </div>
      </section>

      {/* Hall Ambient Music Controls */}
      <HallMusicBar />

      {/* Main Editorial Intro + Historical Period Card */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs text-[#C5A46D]">
              {isAr ? 'مقدمة القاعة' : 'Curatorial Introduction'}
            </p>
            <p className="text-base md:text-lg text-[#F5F1E8]/92 leading-[1.9] max-w-prose">
              {t(hall.introduction)}
            </p>

            <div className="pt-4 border-t border-[#C5A46D]/16">
              <p className="text-xs text-[#9E9689] mb-4">
                {isAr ? 'محاور العرض داخل القاعة' : 'Curatorial Themes'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {hall.curatorialThemes.map((theme, idx) => (
                  <div
                    key={idx}
                    className="bg-[#1c1b18] border border-[#C5A46D]/16 p-4 space-y-1.5"
                  >
                    <span className="text-xs text-[#C5A46D] tabular-nums">
                      0{idx + 1}
                    </span>
                    <p className="text-sm text-[#F5F1E8] leading-snug">
                      {t(theme)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Historical Period Card (exact dates reserved for verified content phase) */}
          <aside className="lg:col-span-5 bg-[#252525] border border-[#C5A46D]/24 p-7 md:p-8 space-y-6">
            <div className="flex items-center gap-2.5 text-[#C5A46D]">
              <CalendarClock className="w-5 h-5" />
              <h2 className="text-lg font-semibold text-[#F5F1E8]">
                {isAr ? 'بطاقة الفترة التاريخية' : 'Historical Period Card'}
              </h2>
            </div>

            <dl className="divide-y divide-[#C5A46D]/15 border-t border-b border-[#C5A46D]/15 text-sm">
              <div className="py-4 space-y-1">
                <dt className="text-xs text-[#9E9689]">
                  {isAr ? 'الإطار العام' : 'General Era'}
                </dt>
                <dd className="text-base font-medium text-[#F5F1E8]">
                  {t(hall.periodCard.eraLabel)}
                </dd>
              </div>
              <div className="py-4 space-y-1">
                <dt className="text-xs text-[#9E9689]">
                  {isAr ? 'حالة التواريخ الدقيقة' : 'Exact Dates Status'}
                </dt>
                <dd className="text-[#C5A46D]">
                  {t(hall.periodCard.dateStatusNote)}
                </dd>
              </div>
              <div className="py-4 space-y-1">
                <dt className="text-xs text-[#9E9689]">
                  {isAr ? 'ملاحظة التوثيق' : 'Documentation Note'}
                </dt>
                <dd className="text-[#D8C8A8]/85 leading-relaxed">
                  {t(hall.periodCard.documentedDatePlaceholder)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => navigate({ page: 'map' })}
              className="w-full py-3 border border-[#C5A46D]/45 text-sm text-[#F5F1E8] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer"
            >
              {isAr ? 'عرض الموقع على خريطة الحضارات' : 'Locate on Civilizations Map'}
            </button>
          </aside>
        </div>
      </section>

      {/* Verified Local Site & Landmark Photographs */}
      {hall.sitePhotos && hall.sitePhotos.length > 0 && (
        <section className="max-w-[1280px] mx-auto px-5 md:px-8 pb-16">
          <RevealOnScroll className="space-y-6">
            <div className="space-y-1.5 border-b border-[#C5A46D]/16 pb-4">
              <p className="text-xs text-[#C5A46D]">
                {isAr ? 'التوثيق الفوتوغرافي الميداني' : 'Documentary Photography'}
              </p>
              <h2 className="text-2xl md:text-3xl font-semibold text-[#F5F1E8]">
                {isAr
                  ? 'صور فوتوغرافية موثقة للموقع والمعالم'
                  : 'Verified Site & Landmark Photographs'}
              </h2>
            </div>

            <div
              className={`grid grid-cols-1 gap-6 ${
                hall.sitePhotos.length === 1
                  ? 'md:grid-cols-1 max-w-3xl'
                  : hall.sitePhotos.length === 2
                    ? 'md:grid-cols-2'
                    : 'md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {hall.sitePhotos.map((photo, idx) => (
                <figure
                  key={photo.localPath}
                  className="bg-[#252525] border border-[#C5A46D]/18 overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/10] w-full bg-[#151515] overflow-hidden">
                    <img
                      src={photo.localPath}
                      alt={photo.caption ? t(photo.caption) : `${t(hall.title)} ${idx + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="p-4 text-xs text-[#D8C8A8]/90 leading-relaxed space-y-1.5 flex-1 flex flex-col justify-between">
                    {photo.caption && (
                      <p className="text-sm text-[#F5F1E8] leading-snug">{t(photo.caption)}</p>
                    )}
                    <div className="pt-2 border-t border-[#C5A46D]/12 text-[11px] text-[#9E9689] space-y-1">
                      <p>
                        <span>{isAr ? 'المصدر: ' : 'Institution: '}</span>
                        <span className="text-[#D8C8A8]">{t(photo.institution)}</span>
                      </p>
                      <p>
                        <span>{isAr ? 'نسب الصورة: ' : 'Credit: '}</span>
                        <span className="text-[#D8C8A8]">{t(photo.authorCredit)}</span>
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                        <span>
                          {isAr ? 'الترخيص: ' : 'License: '}
                          {photo.licenseUrl ? (
                            <a
                              href={photo.licenseUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              dir="ltr"
                              className="text-[#C5A46D] hover:text-[#F5F1E8] underline underline-offset-2"
                            >
                              {photo.license}
                            </a>
                          ) : (
                            <span dir="ltr" className="text-[#C5A46D]">{photo.license}</span>
                          )}
                        </span>
                        <a
                          href={photo.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#C5A46D] hover:text-[#F5F1E8] underline underline-offset-2"
                        >
                          <span>{isAr ? 'صفحة المصدر' : 'Source Page'}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </RevealOnScroll>
        </section>
      )}

      {/* Prepared 3D Model Viewer Slot */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 pb-16">
        <RevealOnScroll>
          <ModelViewerPlaceholder hall={hall} />
        </RevealOnScroll>
      </section>

      {/* Hall Artifacts Space */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 pb-16">
        <RevealOnScroll className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#C5A46D]/16 pb-5">
            <div className="space-y-1.5">
              <p className="text-xs text-[#C5A46D]">
                {isAr ? 'مقتنيات القاعة' : 'Hall Collection'}
              </p>
              <h2 className="text-2xl md:text-3xl font-semibold text-[#F5F1E8]">
                {isAr ? 'مساحة القطع الأثرية' : 'Artifacts Showcase'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'gallery' })}
              className="text-sm text-[#C5A46D] hover:text-[#F5F1E8] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isAr ? 'تصفح المعرض الأثري الكامل' : 'Browse Full Gallery'}
            </button>
          </div>

          {singleArtifacts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {singleArtifacts.map((item) => (
                <ArtifactShowcaseCard
                  key={item.id}
                  artifact={item}
                  onSelect={setSelectedArtifact}
                />
              ))}
            </div>
          ) : (
            <div className="bg-[#252525] border border-dashed border-[#C5A46D]/25 p-8 text-sm text-[#D8C8A8]">
              {isAr
                ? 'لا توجد بطاقات قطع أثرية مضافة لهذه القاعة حالياً.'
                : 'No artifact records are populated for this hall yet.'}
            </div>
          )}

          {documentCorpora.length > 0 && (
            <div className="pt-10 border-t border-[#C5A46D]/18 space-y-6">
              <div className="space-y-1.5">
                <p className="text-xs text-[#C5A46D]">
                  {isAr
                    ? 'مجموعة وثائق تاريخية (منفصلة عن القطع الأثرية المفردة)'
                    : 'Historical Document Corpus (Distinct from Single Artifacts)'}
                </p>
                <h3 className="text-xl md:text-2xl font-semibold text-[#F5F1E8]">
                  {isAr ? 'الأرشيفات ومجموعات الوثائق' : 'Royal Archives & Document Corpora'}
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {documentCorpora.map((item) => (
                  <ArtifactShowcaseCard
                    key={item.id}
                    artifact={item}
                    onSelect={setSelectedArtifact}
                  />
                ))}
              </div>
            </div>
          )}

          {intangibleRecords.length > 0 && (
            <div className="pt-10 border-t border-[#C5A46D]/18 space-y-6">
              <div className="space-y-1.5">
                <p className="text-xs text-[#C5A46D]">
                  {isAr
                    ? 'تراث ثقافي حي (منفصل عن القطع المتحفية المفردة — دون أرقام جرد متحفية)'
                    : 'Living Cultural Heritage (Distinct from Museum Objects — No Museum Accession Numbers)'}
                </p>
                <h3 className="text-xl md:text-2xl font-semibold text-[#F5F1E8]">
                  {isAr
                    ? 'الممارسات التراثية غير المادية الموثقة (اليونسكو)'
                    : 'Documented Intangible Cultural Heritage (UNESCO)'}
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {intangibleRecords.map((item) => (
                  <ArtifactShowcaseCard
                    key={item.id}
                    artifact={item}
                    onSelect={setSelectedArtifact}
                  />
                ))}
              </div>
            </div>
          )}
        </RevealOnScroll>
      </section>

      {/* Documented Historical Dossier, Timeline, Discover Yourself & References */}
      {hall.documentedContent && (
        <div className="pb-16">
          <HallDocumentedSection key={hall.id} hall={hall} />
        </div>
      )}

      {/* Local Audio & Video Player Slot */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 pb-16">
        <RevealOnScroll className="space-y-6">
          <div className="space-y-1.5 border-b border-[#C5A46D]/16 pb-5">
            <p className="text-xs text-[#C5A46D]">
              {isAr ? 'الوسائط المحلية' : 'Local Media'}
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#F5F1E8]">
              {isAr ? 'مساحة الفيديو والصوت' : 'Audio & Video Wing'}
            </h2>
          </div>

          <LocalMediaPlayer hall={hall} />
        </RevealOnScroll>
      </section>

      {/* Discover More Section */}
      <section className="bg-[#191816] border-t border-[#C5A46D]/16 py-16">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs text-[#C5A46D]">
                {isAr ? 'استكمال الرحلة' : 'Continue Exploring'}
              </p>
              <h2 className="text-2xl md:text-3xl font-semibold text-[#F5F1E8]">
                {isAr ? 'اكتشف المزيد' : 'Discover More'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'library' })}
              className="text-sm text-[#C5A46D] hover:text-[#F5F1E8] underline underline-offset-4 transition-colors cursor-pointer"
            >
              {isAr ? 'مكتبة المعرفة والمراجع' : 'Knowledge Library'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate({ page: 'hall', slug: item.id })}
                className="group text-start bg-[#252525] border border-[#C5A46D]/16 p-6 hover:border-[#C5A46D]/50 transition-colors cursor-pointer flex flex-col justify-between gap-5"
              >
                <div className="space-y-2">
                  <span className="text-xs text-[#C5A46D] tabular-nums">
                    {item.chapterNumber} / 07
                  </span>
                  <h3 className="text-lg font-semibold text-[#F5F1E8] group-hover:text-[#C5A46D] transition-colors">
                    {t(item.title)}
                  </h3>
                  <p className="text-sm text-[#D8C8A8]/80 leading-relaxed line-clamp-2">
                    {t(item.shortDescription)}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#C5A46D]">
                  {isAr ? 'انتقل إلى القاعة' : 'Enter Hall'}
                  <ForwardArrow className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>

          {/* Previous / Next Hall Navigation + Return to Lobby */}
          <div className="pt-8 border-t border-[#C5A46D]/16 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {prev && (
                <button
                  type="button"
                  onClick={() => navigate({ page: 'hall', slug: prev.id })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#C5A46D]/35 text-sm text-[#F5F1E8] hover:border-[#C5A46D] transition-colors cursor-pointer"
                >
                  <BackArrow className="w-4 h-4" />
                  <span>{t(prev.title)}</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigate({ page: 'lobby' })}
              className="px-6 py-2.5 bg-[#C5A46D] text-[#151515] font-semibold text-sm hover:bg-[#d4b886] transition-colors cursor-pointer"
            >
              {isAr ? 'العودة إلى البهو' : 'Return to Lobby'}
            </button>

            <div className="flex items-center justify-end gap-3">
              {next && (
                <button
                  type="button"
                  onClick={() => navigate({ page: 'hall', slug: next.id })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#C5A46D]/35 text-sm text-[#F5F1E8] hover:border-[#C5A46D] transition-colors cursor-pointer"
                >
                  <span>{t(next.title)}</span>
                  <ForwardArrow className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <ArtifactDetailModal
        artifact={selectedArtifact}
        onClose={() => setSelectedArtifact(null)}
      />
    </div>
  );
}
