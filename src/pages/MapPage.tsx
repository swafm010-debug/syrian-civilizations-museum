import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Filter,
  MapPin,
} from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import { useMuseum } from '../context/MuseumContext';
import { useMuseumContent } from '../context/MuseumContentContext';
import type { HallSlug } from '../types/museum';
import { SyriaGeoMap } from '../components/SyriaSchematicMap';
import {
  PERIOD_FILTERS,
  SYRIA_GEO_SITES,
  type SyriaGeoSite,
  type SyriaPeriodFilter,
} from '../data/syriaGeoSites';

export function MapPage() {
  const { language, t, navigate, visitedHalls } = useMuseum();
  const { getHallBySlug, content } = useMuseumContent();
  const HALLS = content.halls;
  const [activePeriod, setActivePeriod] = useState<SyriaPeriodFilter>('all');
  const [selectedSiteId, setSelectedSiteId] = useState<string>('palmyra');
  const [selectionSource, setSelectionSource] = useState<
    'initial' | 'marker' | 'list' | 'filter'
  >('initial');
  const [selectionSeq, setSelectionSeq] = useState<number>(0);

  const isAr = language === 'ar';
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;

  const filteredSites = useMemo(() => {
    if (activePeriod === 'all') return SYRIA_GEO_SITES;
    return SYRIA_GEO_SITES.filter((site) => site.periodGroup === activePeriod);
  }, [activePeriod]);

  const selectedSite = useMemo(() => {
    return (
      filteredSites.find((s) => s.id === selectedSiteId) ??
      filteredSites[0] ??
      SYRIA_GEO_SITES[0]
    );
  }, [filteredSites, selectedSiteId]);

  const selectedHall = getHallBySlug(selectedSite.hallId) ?? HALLS[0];

  const handlePeriodChange = (period: SyriaPeriodFilter) => {
    setActivePeriod(period);
    const nextSites =
      period === 'all'
        ? SYRIA_GEO_SITES
        : SYRIA_GEO_SITES.filter((s) => s.periodGroup === period);
    if (!nextSites.some((s) => s.id === selectedSiteId) && nextSites[0]) {
      setSelectedSiteId(nextSites[0].id);
    }
    setSelectionSource('filter');
    setSelectionSeq((n) => n + 1);
  };

  const handleSelectSite = (
    site: SyriaGeoSite,
    source: 'marker' | 'list',
  ) => {
    setSelectedSiteId(site.id);
    setSelectionSource(source);
    setSelectionSeq((n) => n + 1);
  };

  const handleEnterHall = (slug: HallSlug) => {
    navigate({ page: 'hall', slug });
  };

  return (
    <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-14 md:py-20 space-y-10">
      <header className="max-w-3xl space-y-4 animate-museum-enter">
        <p className="text-xs text-[#C5A46D]">
          {isAr
            ? 'الأطلس الجغرافي التفاعلي'
            : 'Interactive Geographic Atlas'}
        </p>
        <h1
          className={`text-3xl md:text-5xl font-semibold text-[#F5F1E8] ${
            isAr ? '' : 'font-en-serif md:text-6xl'
          }`}
        >
          {isAr ? 'خريطة الحضارات السورية' : 'Map of Syrian Civilizations'}
        </h1>
        <p className="text-base text-[#D8C8A8]/85 leading-relaxed">
          {isAr
            ? 'استكشف المواقع الأثرية والتراثية على خريطة جغرافية حقيقية لسورية مع حدودها الموثقة، وصفّ المواقع حسب الحقبة التاريخية، وانقر على أي علامة لمعاينة الموقع والدخول مباشرة إلى قاعته داخل المتحف.'
            : 'Explore Syria’s archaeological and heritage sites on a real geographic map with verified borders, filter by historical period, and click any marker to inspect its dossier and enter its museum hall.'}
        </p>
      </header>

      {/* Historical Period Filter Bar */}
      <section
        aria-label={isAr ? 'تصفية حسب الحقبة' : 'Filter by historical period'}
        className="space-y-2.5"
      >
        <div className="flex items-center gap-2 text-xs text-[#9E9689]">
          <Filter className="w-3.5 h-3.5 text-[#C5A46D]" />
          <span>
            {isAr
              ? 'تصفية المواقع حسب الحقبة التاريخية والحضارية'
              : 'Filter sites by civilization and historical period'}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {PERIOD_FILTERS.map((period) => {
            const active = activePeriod === period.id;
            return (
              <button
                key={period.id}
                type="button"
                onClick={() => handlePeriodChange(period.id)}
                className={`px-3.5 py-2 text-xs transition-colors cursor-pointer border text-start ${
                  active
                    ? 'bg-[#C5A46D] text-[#151515] border-[#C5A46D] font-semibold'
                    : 'bg-[#252525] text-[#D8C8A8] border-[#C5A46D]/22 hover:border-[#C5A46D]/60'
                }`}
              >
                <span className="block">{t(period.label)}</span>
                <span
                  className={`block text-[10px] mt-0.5 ${
                    active ? 'text-[#151515]/80' : 'text-[#9E9689]'
                  }`}
                >
                  {t(period.eraHint)}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Interactive Geographic Map Canvas */}
        <div className="lg:col-span-7 space-y-5">
          <SyriaGeoMap
            halls={HALLS}
            sites={filteredSites}
            selectedSiteId={selectedSite.id}
            selectionSource={selectionSource}
            selectionSeq={selectionSeq}
            onSelectSite={handleSelectSite}
            onEnterHall={handleEnterHall}
          />

          {/* Horizontal site selector */}
          <div className="space-y-2">
            <p className="text-xs text-[#9E9689]">
              {isAr
                ? 'المواقع الأثرية والتراثية المعروضة (انقر للتركيز على الموقع):'
                : 'Displayed archaeological and heritage sites (click to focus on map):'}
            </p>
            <div className="flex flex-wrap gap-2">
              {filteredSites.map((site) => {
                const active = site.id === selectedSite.id;
                const parentHall = getHallBySlug(site.hallId);
                return (
                  <button
                    key={site.id}
                    type="button"
                    onClick={() => handleSelectSite(site, 'list')}
                    className={`px-3 py-2 text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                      active
                        ? 'bg-[#C5A46D] text-[#151515] border-[#C5A46D] font-semibold'
                        : 'bg-[#252525] text-[#D8C8A8] border-[#C5A46D]/20 hover:border-[#C5A46D]/60'
                    }`}
                  >
                    {parentHall ? `${parentHall.chapterNumber} · ` : ''}
                    {t(site.siteName)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Site & Hall Curatorial Dossier */}
        <aside className="lg:col-span-5 bg-[#252525] border border-[#C5A46D]/22 overflow-hidden museum-card-shadow">
          <div className="relative aspect-[16/10] w-full bg-[#1e1d1b]">
            <img
              src={selectedSite.photoPath}
              alt={t(selectedSite.siteName)}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#151515]/88 via-transparent to-transparent" />
            <span className="absolute bottom-3 start-4 text-xs text-[#C5A46D] tabular-nums">
              {isAr
                ? `القاعة ${selectedHall.chapterNumber} — ${t(selectedHall.title)}`
                : `Hall ${selectedHall.chapterNumber} — ${t(selectedHall.title)}`}
            </span>
          </div>

          <div className="p-6 md:p-7 space-y-5">
            <div className="space-y-2">
              <p className="inline-flex items-center gap-1.5 text-xs text-[#9E9689]">
                <MapPin className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
                <span>{t(selectedSite.regionLabel)}</span>
              </p>
              <h2
                className={`text-2xl font-semibold text-[#F5F1E8] ${
                  isAr ? '' : 'font-en-serif text-3xl'
                }`}
              >
                {t(selectedSite.siteName)}
              </h2>
              <p className="text-sm text-[#D8C8A8]/85 leading-relaxed">
                {t(selectedSite.brief)}
              </p>
            </div>

            {/* Verified geographic coordinates */}
            <div className="border-t border-[#C5A46D]/16 pt-4 space-y-1.5 text-xs">
              <p className="inline-flex items-center gap-1.5 text-[#9E9689]">
                <Compass className="w-3.5 h-3.5 text-[#C5A46D]" />
                <span>
                  {isAr ? 'الإحداثيات الجغرافية (WGS84)' : 'Geographic Coordinates (WGS84)'}
                </span>
              </p>
              <p
                dir="ltr"
                className={`text-[#F5F1E8] text-sm font-mono tabular-nums ${
                  isAr ? 'text-right' : 'text-left'
                }`}
              >
                {selectedSite.lat.toFixed(4)}° N, {selectedSite.lng.toFixed(4)}° E
              </p>
              <p className="text-[#9E9689]">
                {t(selectedSite.coordinateSource)}
              </p>
            </div>

            {/* Hall historical period */}
            <div className="border-t border-[#C5A46D]/16 pt-4 space-y-1 text-xs">
              <p className="text-[#9E9689]">
                {isAr ? 'الفترة التاريخية والقاعة المرتبطة' : 'Historical Period & Linked Hall'}
              </p>
              <p className="text-[#F5F1E8] text-sm">
                {t(selectedHall.periodCard.eraLabel)}
              </p>
              <p className="text-[#C5A46D]">
                {t(selectedHall.periodCard.dateStatusNote)}
              </p>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleEnterHall(selectedHall.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C5A46D] text-[#151515] font-semibold text-sm hover:bg-[#d4b886] transition-colors cursor-pointer"
              >
                <span>{isAr ? 'دخول القاعة' : 'Enter Hall'}</span>
                <ForwardArrow className="w-4 h-4" />
              </button>
              <span className="text-xs text-[#9E9689]">
                {visitedHalls.includes(selectedHall.id)
                  ? isAr
                    ? 'تمت زيارتها'
                    : 'Visited'
                  : isAr
                    ? 'لم تُزر بعد'
                    : 'Not visited yet'}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
