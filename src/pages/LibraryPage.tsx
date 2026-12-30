import { useMemo, useState } from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import { useMuseum } from '../context/MuseumContext';
import { useMuseumContent } from '../context/MuseumContentContext';
import type { ReferenceRecord } from '../types/museum';

type CategoryFilter = 'all' | ReferenceRecord['category'];

const CATEGORY_LABELS: Record<CategoryFilter, { ar: string; en: string }> = {
  all: { ar: 'جميع التصنيفات', en: 'All Categories' },
  archaeology: { ar: 'الآثار والتنقيب', en: 'Archaeology' },
  academic: { ar: 'الدراسات الأكاديمية', en: 'Academic Studies' },
  heritage: { ar: 'التراث والعمارة', en: 'Heritage & Architecture' },
  digital: { ar: 'التوثيق الرقمي', en: 'Digital Documentation' },
};

export function LibraryPage() {
  const { language, t, navigate } = useMuseum();
  const { getHallBySlug, content } = useMuseumContent();
  const REFERENCES = content.references;
  const [category, setCategory] = useState<CategoryFilter>('all');
  const isAr = language === 'ar';

  const filtered = useMemo(() => {
    if (category === 'all') return REFERENCES;
    return REFERENCES.filter((ref) => ref.category === category);
  }, [category]);

  return (
    <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-14 md:py-20 space-y-12">
      <header className="max-w-3xl space-y-4 animate-museum-enter">
        <p className="text-xs text-[#C5A46D]">
          {isAr ? 'التوثيق والمصادر' : 'Documentation & Citations'}
        </p>
        <h1
          className={`text-3xl md:text-5xl font-semibold text-[#F5F1E8] ${
            isAr ? '' : 'font-en-serif md:text-6xl'
          }`}
        >
          {isAr ? 'مكتبة المعرفة والمراجع' : 'Knowledge Library & References'}
        </h1>
        <p className="text-base text-[#D8C8A8]/85 leading-relaxed">
          {isAr
            ? 'هيكل منظم يجمع المراجع التاريخية والأثرية المعتمدة بصيغة JSON، وتظهر فيه الآن مراجع قاعة مملكة إيبلا الموثقة بمصادر مؤسسية حقيقية، مع إبقاء بقية القاعات لمرحلة التوثيق التالية.'
            : 'An organized JSON-driven directory of verified academic references, now populated with institutional sources for Ebla Hall while other halls remain queued for documentation.'}
        </p>
      </header>

      {/* Filter Controls */}
      <div
        className="flex flex-wrap items-center gap-2 border-b border-[#C5A46D]/16 pb-6"
        role="tablist"
        aria-label={isAr ? 'تصفية المراجع' : 'Filter references'}
      >
        {(Object.keys(CATEGORY_LABELS) as CategoryFilter[]).map((key) => {
          const active = category === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCategory(key)}
              className={`px-4 py-2 text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                active
                  ? 'bg-[#C5A46D] text-[#151515] border-[#C5A46D] font-semibold'
                  : 'bg-[#252525] text-[#D8C8A8] border-[#C5A46D]/18 hover:border-[#C5A46D]/60'
              }`}
            >
              {t(CATEGORY_LABELS[key])}
            </button>
          );
        })}
      </div>

      {/* Reference Directory List */}
      <section className="divide-y divide-[#C5A46D]/16 border-t border-b border-[#C5A46D]/16">
        {filtered.map((ref) => {
          const linkedHall = ref.hallId ? getHallBySlug(ref.hallId) : undefined;
          return (
            <article
              key={ref.id}
              className="py-7 flex flex-col md:flex-row md:items-start justify-between gap-6"
            >
              <div className="flex items-start gap-4 max-w-3xl">
                <div className="w-10 h-10 bg-[#252525] border border-[#C5A46D]/22 flex items-center justify-center shrink-0 mt-0.5">
                  <BookOpen className="w-4 h-4 text-[#C5A46D]" />
                </div>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#C5A46D]">
                    <span>{t(CATEGORY_LABELS[ref.category])}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t(ref.sourceType)}</span>
                    {ref.yearNote && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{t(ref.yearNote)}</span>
                      </>
                    )}
                  </div>
                  <h2 className="text-lg md:text-xl font-semibold text-[#F5F1E8]">
                    {t(ref.title)}
                  </h2>
                  <p className="text-sm text-[#F5F1E8]/90">
                    {t(ref.authorOrInstitution)}
                  </p>
                  <p className="text-sm text-[#D8C8A8]/80">{t(ref.authorNote)}</p>
                  <p className="text-xs text-[#9E9689] leading-relaxed">
                    {t(ref.verificationNote)}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start md:items-end gap-2.5 shrink-0">
                {ref.url && (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#C5A46D] hover:text-[#F5F1E8] underline underline-offset-4 transition-colors whitespace-nowrap"
                  >
                    <span>{isAr ? 'فتح المرجع الرسمي' : 'Open Official Source'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {linkedHall && (
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'hall', slug: linkedHall.id })}
                    className="text-sm text-[#D8C8A8] hover:text-[#C5A46D] underline underline-offset-4 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {isAr ? `قاعة: ${t(linkedHall.title)}` : `Hall: ${t(linkedHall.title)}`}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
