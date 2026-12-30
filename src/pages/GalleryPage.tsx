import { useMemo, useState } from 'react';
import { useMuseum } from '../context/MuseumContext';
import { useMuseum } from '../context/MuseumContext';
import { useMuseumContent } from '../context/MuseumContentContext';
import type { ArtifactRecord, HallSlug } from '../types/museum';
import {
  ArtifactDetailModal,
  ArtifactShowcaseCard,
} from '../components/ArtifactShowcaseCard';

export function GalleryPage() {
  const { language, t } = useMuseum();
  const { content } = useMuseumContent();
  const { halls: HALLS, artifacts: ARTIFACTS } = content;
  const [filterHall, setFilterHall] = useState<HallSlug | 'all'>('all');
  const [selectedArtifact, setSelectedArtifact] = useState<ArtifactRecord | null>(null);
  const isAr = language === 'ar';

  const filteredArtifacts = useMemo(() => {
    if (filterHall === 'all') return ARTIFACTS;
    return ARTIFACTS.filter((item) => item.hallId === filterHall);
  }, [filterHall]);

  return (
    <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-14 md:py-20 space-y-12">
      <header className="max-w-3xl space-y-4 animate-museum-enter">
        <p className="text-xs text-[#C5A46D]">
          {isAr ? 'كتالوج القطع والنماذج' : 'Catalog & Archival Slots'}
        </p>
        <h1
          className={`text-3xl md:text-5xl font-semibold text-[#F5F1E8] ${
            isAr ? '' : 'font-en-serif md:text-6xl'
          }`}
        >
          {isAr ? 'المعرض الأثري' : 'Archaeological Gallery'}
        </h1>
        <p className="text-base text-[#D8C8A8]/85 leading-relaxed">
          {isAr
            ? 'يستعرض هذا الجناح البنية المنظمة لبطاقات القطع الأثرية المربوطة بقاعات المتحف عبر بيانات JSON. تُستبدل الحقول التمهيدية بالصور والأبعاد والمصادر الموثقة في المرحلة القادمة.'
            : 'This gallery displays the structured catalog records linked to each museum hall via JSON data. Archival photography, verified dimensions, and citations will populate these slots in the next phase.'}
        </p>
      </header>

      {/* Interactive Filter Tabs */}
      <div
        className="flex flex-wrap items-center gap-2 border-b border-[#C5A46D]/16 pb-6"
        role="tablist"
        aria-label={isAr ? 'تصفية القطع حسب القاعة' : 'Filter artifacts by hall'}
      >
        <button
          type="button"
          role="tab"
          aria-selected={filterHall === 'all'}
          onClick={() => setFilterHall('all')}
          className={`px-4 py-2 text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
            filterHall === 'all'
              ? 'bg-[#C5A46D] text-[#151515] border-[#C5A46D] font-semibold'
              : 'bg-[#252525] text-[#D8C8A8] border-[#C5A46D]/18 hover:border-[#C5A46D]/60'
          }`}
        >
          {isAr ? `الكل (${ARTIFACTS.length})` : `All (${ARTIFACTS.length})`}
        </button>

        {HALLS.map((hall) => {
          const active = filterHall === hall.id;
          return (
            <button
              key={hall.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilterHall(hall.id)}
              className={`px-4 py-2 text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                active
                  ? 'bg-[#C5A46D] text-[#151515] border-[#C5A46D] font-semibold'
                  : 'bg-[#252525] text-[#D8C8A8] border-[#C5A46D]/18 hover:border-[#C5A46D]/60'
              }`}
            >
              {t(hall.title)}
            </button>
          );
        })}
      </div>

      {/* Artifacts Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArtifacts.map((artifact) => (
          <ArtifactShowcaseCard
            key={artifact.id}
            artifact={artifact}
            onSelect={setSelectedArtifact}
          />
        ))}
      </section>

      <ArtifactDetailModal
        artifact={selectedArtifact}
        onClose={() => setSelectedArtifact(null)}
      />
    </div>
  );
}
