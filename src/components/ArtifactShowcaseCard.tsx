import { ExternalLink, X } from 'lucide-react';
import { useEffect } from 'react';
import { useMuseum } from '../context/MuseumContext';
import type { ArtifactRecord } from '../types/museum';
import { useMuseumContent } from '../context/MuseumContentContext';
import { SafeImage } from './SafeImage';
import { ArtifactIllustrationSvg } from './ArtifactIllustrationSvg';

interface ArtifactShowcaseCardProps {
  artifact: ArtifactRecord;
  onSelect: (artifact: ArtifactRecord) => void;
}

function getPhotoBadgeLabel(
  kind: NonNullable<ArtifactRecord['photo']>['photoKind'],
  isAr: boolean
) {
  switch (kind) {
    case 'comparative':
      return isAr ? 'صورة نموذج مقارن' : 'Comparative example';
    case 'reproduction':
      return isAr ? 'صورة إعادة نسج توثيقية' : 'Documentary reproduction';
    case 'documentary':
      return isAr ? 'صورة توثيقية لعنصر تراثي' : 'Documentary heritage photo';
    default:
      return isAr ? 'صورة فوتوغرافية أصلية' : 'Original photo';
  }
}

function getPhotoModalHeading(
  kind: NonNullable<ArtifactRecord['photo']>['photoKind'],
  isAr: boolean
) {
  switch (kind) {
    case 'comparative':
      return isAr ? 'صورة فوتوغرافية لنموذج مقارن' : 'Comparative Example Photograph';
    case 'reproduction':
      return isAr ? 'صورة توثيقية لنموذج إعادة نسج' : 'Documentary Reproduction Photograph';
    case 'documentary':
      return isAr ? 'صورة فوتوغرافية توثيقية' : 'Documentary Photograph';
    default:
      return isAr ? 'الصورة الفوتوغرافية الأصلية' : 'Original Photograph';
  }
}

export function ArtifactShowcaseCard({ artifact, onSelect }: ArtifactShowcaseCardProps) {
  const { language, t } = useMuseum();
  const { getHallBySlug } = useMuseumContent();
  const isAr = language === 'ar';
  const hall = getHallBySlug(artifact.hallId);

  return (
    <article className="group bg-[#252525] border border-[#C5A46D]/16 flex flex-col h-full transition-transform duration-300 editorial-ease hover:-translate-y-0.5 museum-card-shadow">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#191815]">
        {artifact.photo ? (
          <div className="w-full h-full flex items-center justify-center p-2 pb-9 bg-[#12110f]">
            <img
              src={artifact.photo.localPath}
              alt={t(artifact.title)}
              loading="lazy"
              className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-700 editorial-ease group-hover:scale-[1.03]"
            />
          </div>
        ) : artifact.illustrationType ? (
          <ArtifactIllustrationSvg
            type={artifact.illustrationType}
            label={t(artifact.title)}
          />
        ) : (
          <SafeImage
            imageKey={artifact.imageKey ?? 'heritagePlate'}
            alt={t(artifact.title)}
            containerClassName="w-full h-full"
            className="transition-transform duration-700 editorial-ease group-hover:scale-[1.03]"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#151515]/88 via-[#151515]/10 to-transparent pointer-events-none" />
        {artifact.photo ? (
          <span className="absolute bottom-2.5 start-3 end-3 text-[11px] text-[#F5F1E8]/95 truncate">
            {getPhotoBadgeLabel(artifact.photo.photoKind, isAr)} ·{' '}
            <span dir="ltr">{artifact.photo.license}</span>
          </span>
        ) : (
          artifact.isConceptualImage && (
            <span className="absolute bottom-2.5 start-3 text-[11px] text-[#D8C8A8]/90">
              {artifact.recordKind === 'corpus'
                ? isAr
                  ? 'رسم توضيحي رمزي لمجموعة'
                  : 'Schematic illustration of group/corpus'
                : artifact.recordKind === 'intangible'
                  ? isAr
                    ? 'رسم توضيحي تعليمي لممارسة تراثية'
                    : 'Educational illustration of heritage practice'
                  : isAr
                    ? 'رسم توضيحي تعليمي'
                    : 'Educational illustration'}
            </span>
          )
        )}
      </div>

      <div className="p-6 flex flex-col flex-1 justify-between gap-5">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#C5A46D]">
            <span className="tabular-nums font-mono">{artifact.accessionCode}</span>
            <span aria-hidden="true">·</span>
            <span>{t(artifact.category)}</span>
          </div>
          <h3 className="text-lg font-semibold text-[#F5F1E8] leading-snug">
            {t(artifact.title)}
          </h3>
          {hall && (
            <p className="text-xs text-[#9E9689]">{t(hall.title)}</p>
          )}
          <p className="text-sm text-[#D8C8A8]/85 leading-relaxed line-clamp-3">
            {t(artifact.description)}
          </p>
        </div>

        <div className="pt-4 border-t border-[#C5A46D]/14 flex items-center justify-between gap-3">
          <span className="text-xs text-[#9E9689]">
            {artifact.status === 'planned'
              ? isAr
                ? 'بطاقة قيد التوثيق'
                : 'Awaiting documentation'
              : artifact.recordKind === 'corpus'
                ? isAr
                  ? 'مجموعة موثقة'
                  : 'Documented group / corpus'
                : artifact.recordKind === 'intangible'
                  ? isAr
                    ? 'ممارسة تراثية غير مادية'
                    : 'Intangible heritage practice'
                  : isAr
                    ? 'سجل موثق'
                    : 'Documented record'}
          </span>
          <button
            type="button"
            onClick={() => onSelect(artifact)}
            className="text-sm text-[#C5A46D] hover:text-[#F5F1E8] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4 cursor-pointer"
          >
            {isAr ? 'استعراض البطاقة' : 'View Record'}
          </button>
        </div>
      </div>
    </article>
  );
}

interface ArtifactDetailModalProps {
  artifact: ArtifactRecord | null;
  onClose: () => void;
}

export function ArtifactDetailModal({ artifact, onClose }: ArtifactDetailModalProps) {
  const { language, t, navigate } = useMuseum();
  const { getHallBySlug, getReferencesByIds } = useMuseumContent();
  const isAr = language === 'ar';

  useEffect(() => {
    if (!artifact) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [artifact, onClose]);

  if (!artifact) return null;
  const hall = getHallBySlug(artifact.hallId);
  const refs = artifact.referenceIds ? getReferencesByIds(artifact.referenceIds) : [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="artifact-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#1c1c1c] border border-[#C5A46D]/30 museum-card-shadow"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#1c1c1c]/95 border-b border-[#C5A46D]/18">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#C5A46D]">
            <span className="font-mono tabular-nums">{artifact.accessionCode}</span>
            <span aria-hidden="true">·</span>
            <span>{t(artifact.category)}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق البطاقة' : 'Close record'}
            className="p-2 text-[#D8C8A8] hover:text-[#F5F1E8] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-5 bg-[#151515] flex flex-col">
            {artifact.photo ? (
              <>
                <div className="bg-[#12110f] flex items-center justify-center p-2">
                  <img
                    src={artifact.photo.localPath}
                    alt={t(artifact.title)}
                    className="max-w-full max-h-[380px] w-auto h-auto object-contain"
                  />
                </div>
                <div className="px-4 py-3 text-[11px] text-[#D8C8A8]/90 bg-[#141311] border-t border-[#C5A46D]/18 leading-relaxed space-y-1.5">
                  <p className="text-[#C5A46D] font-semibold">
                    {getPhotoModalHeading(artifact.photo.photoKind, isAr)}
                  </p>
                  <p>
                    <span className="text-[#9E9689]">{isAr ? 'المؤسسة: ' : 'Institution: '}</span>
                    {t(artifact.photo.institution)}
                  </p>
                  <p>
                    <span className="text-[#9E9689]">{isAr ? 'نسب الصورة: ' : 'Credit: '}</span>
                    {t(artifact.photo.authorCredit)}
                  </p>
                  <p>
                    <span className="text-[#9E9689]">{isAr ? 'الترخيص: ' : 'License: '}</span>
                    {artifact.photo.licenseUrl ? (
                      <a
                        href={artifact.photo.licenseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        dir="ltr"
                        className="text-[#C5A46D] hover:text-[#F5F1E8] underline underline-offset-2"
                      >
                        {artifact.photo.license}
                      </a>
                    ) : (
                      <span dir="ltr">{artifact.photo.license}</span>
                    )}
                  </p>
                  {artifact.photo.caption && (
                    <p className="text-[#9E9689]">{t(artifact.photo.caption)}</p>
                  )}
                  <p>
                    <a
                      href={artifact.photo.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#C5A46D] hover:text-[#F5F1E8] underline underline-offset-2"
                    >
                      <span>{isAr ? 'صفحة المصدر الأصلية' : 'Original Source Page'}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </p>
                </div>

                {artifact.illustrationType && (
                  <div className="border-t border-[#C5A46D]/20 bg-[#171614] p-4 space-y-2">
                    <p className="text-[11px] font-semibold text-[#C5A46D]">
                      {isAr ? 'رسم توضيحي' : 'Educational Illustration'}
                    </p>
                    <div className="aspect-[4/3] w-full overflow-hidden border border-[#C5A46D]/14 bg-[#151515]">
                      <ArtifactIllustrationSvg
                        type={artifact.illustrationType}
                        label={t(artifact.title)}
                      />
                    </div>
                    <p className="text-[11px] text-[#9E9689] leading-relaxed">
                      {isAr
                        ? 'رسم توضيحي محلي (SVG) منفصل عن الصورة الفوتوغرافية الأصلية.'
                        : 'Local schematic SVG illustration, kept separate from the original photograph.'}
                    </p>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="flex-1 min-h-[260px]">
                  {artifact.illustrationType ? (
                    <ArtifactIllustrationSvg
                      type={artifact.illustrationType}
                      label={t(artifact.title)}
                    />
                  ) : (
                    <SafeImage
                      imageKey={artifact.imageKey ?? 'heritagePlate'}
                      alt={t(artifact.title)}
                      containerClassName="w-full h-full min-h-[260px]"
                    />
                  )}
                </div>
                {(artifact.imageAttribution || artifact.originalPhotoSource) && (
                  <div className="px-4 py-3 text-[11px] text-[#9E9689] bg-[#141311] border-t border-[#C5A46D]/14 leading-relaxed space-y-2">
                    {artifact.imageAttribution && (
                      <p>
                        <span className="text-[#D8C8A8]">
                          {isAr ? 'الوسيط المعروض حالياً: ' : 'Displayed visual: '}
                        </span>
                        {t(artifact.imageAttribution)}
                      </p>
                    )}
                    {artifact.originalPhotoSource && (
                      <p className="border-t border-[#C5A46D]/10 pt-2">
                        {t(artifact.originalPhotoSource)}
                      </p>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="space-y-2">
                <h2
                  id="artifact-modal-title"
                  className="text-2xl font-semibold text-[#F5F1E8]"
                >
                  {t(artifact.title)}
                </h2>
                <p className="text-sm text-[#D8C8A8]/90 leading-relaxed">
                  {t(artifact.description)}
                </p>
              </div>

              <dl className="divide-y divide-[#C5A46D]/15 border-t border-b border-[#C5A46D]/15 text-sm">
                <div className="py-3 flex flex-col gap-1">
                  <dt className="text-xs text-[#9E9689]">
                    {artifact.recordKind === 'intangible'
                      ? isAr
                        ? 'الأدوات والعناصر المرتبطة بالممارسة'
                        : 'Practice Elements & Tools'
                      : isAr
                        ? 'المادة'
                        : 'Medium'}
                  </dt>
                  <dd className="text-[#F5F1E8]">{t(artifact.materialNote)}</dd>
                </div>
                {artifact.functionNote && (
                  <div className="py-3 flex flex-col gap-1">
                    <dt className="text-xs text-[#9E9689]">
                      {artifact.recordKind === 'intangible'
                        ? isAr
                          ? 'المجتمع الحامل والدور الثقافي'
                          : 'Community Bearers & Cultural Role'
                        : isAr
                          ? 'الوظيفة التاريخية'
                          : 'Function'}
                    </dt>
                    <dd className="text-[#F5F1E8] leading-relaxed">{t(artifact.functionNote)}</dd>
                  </div>
                )}
                {artifact.findspotNote && (
                  <div className="py-3 flex flex-col gap-1">
                    <dt className="text-xs text-[#9E9689]">
                      {artifact.recordKind === 'intangible'
                        ? isAr
                          ? 'النطاق الجغرافي والمجتمعي'
                          : 'Geographic & Community Context'
                        : isAr
                          ? 'مكان العثور / المنشأ'
                          : 'Findspot / Origin'}
                    </dt>
                    <dd className="text-[#F5F1E8]">{t(artifact.findspotNote)}</dd>
                  </div>
                )}
                {artifact.dateNote && (
                  <div className="py-3 flex flex-col gap-1">
                    <dt className="text-xs text-[#9E9689]">
                      {artifact.recordKind === 'intangible'
                        ? isAr
                          ? 'سنة الإدراج / الاستمرارية'
                          : 'Inscription / Continuity'
                        : isAr
                          ? 'التاريخ التقريبي'
                          : 'Approximate Date'}
                    </dt>
                    <dd className="text-[#C5A46D]">{t(artifact.dateNote)}</dd>
                  </div>
                )}
                <div className="py-3 flex flex-col gap-1">
                  <dt className="text-xs text-[#9E9689]">
                    {artifact.recordKind === 'intangible'
                      ? isAr
                        ? 'تصنيف القائمة الرسمية'
                        : 'Official List Classification'
                      : isAr
                        ? 'الأبعاد والقياسات'
                        : 'Dimensions'}
                  </dt>
                  <dd className="text-[#F5F1E8]">{t(artifact.dimensionsNote)}</dd>
                </div>
                <div className="py-3 flex flex-col gap-1">
                  <dt className="text-xs text-[#9E9689]">
                    {artifact.recordKind === 'intangible'
                      ? isAr
                        ? 'مرجع التسجيل وملاحظة التوثيق'
                        : 'Registration & Documentation Note'
                      : isAr
                        ? 'السياق والمحفوظات'
                        : 'Provenance & Collection'}
                  </dt>
                  <dd className="text-[#F5F1E8] leading-relaxed">{t(artifact.provenanceNote)}</dd>
                </div>
              </dl>

              {refs.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs text-[#C5A46D]">
                    {isAr ? 'المراجع المرتبطة بهذه القطعة' : 'Linked References'}
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#D8C8A8]">
                    {refs.map((ref) => (
                      <li key={ref.id} className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span>{t(ref.authorOrInstitution)}</span>
                        {ref.url && (
                          <a
                            href={ref.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#C5A46D] hover:text-[#F5F1E8] underline underline-offset-2"
                          >
                            <span>{isAr ? 'المصدر' : 'Source'}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              {hall && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate({ page: 'hall', slug: hall.id });
                  }}
                  className="px-5 py-2.5 bg-[#C5A46D] text-[#151515] font-semibold text-sm hover:bg-[#d4b886] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isAr ? `الدخول إلى ${t(hall.title)}` : `Visit ${t(hall.title)}`}
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 border border-[#C5A46D]/40 text-[#F5F1E8] text-sm hover:border-[#C5A46D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isAr ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
