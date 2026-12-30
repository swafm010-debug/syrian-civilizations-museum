import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Compass, Globe, LocateFixed, WifiOff } from 'lucide-react';
import syriaBoundary from '../data/syriaBoundary.geo.json';
import { useMuseum } from '../context/MuseumContext';
import type { HallData, HallSlug } from '../types/museum';
import {
  GEOGRAPHIC_DATA_SOURCES,
  type SyriaGeoSite,
} from '../data/syriaGeoSites';

export interface SyriaGeoMapProps {
  halls: HallData[];
  sites: SyriaGeoSite[];
  selectedSiteId: string;
  selectionSource: 'initial' | 'marker' | 'list' | 'filter';
  selectionSeq: number;
  onSelectSite: (site: SyriaGeoSite, source: 'marker' | 'list') => void;
  onEnterHall: (slug: HallSlug) => void;
}

function formatCoords(lat: number, lng: number): string {
  return `${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E`;
}

/**
 * Builds a clean, XSS-safe DOM element for each site's Leaflet popup.
 */
function buildSitePopupElement(
  site: SyriaGeoSite,
  hall: HallData | undefined,
  isAr: boolean,
  onEnterHall: (slug: HallSlug) => void,
  onZoomToSite: (site: SyriaGeoSite) => void,
): HTMLElement {
  const root = document.createElement('div');
  root.setAttribute('dir', isAr ? 'rtl' : 'ltr');
  root.className = 'w-[224px] sm:w-[268px] text-[#F5F1E8] overflow-hidden';

  const mediaWrap = document.createElement('div');
  mediaWrap.className = 'relative h-20 sm:h-28 w-full bg-[#151515] overflow-hidden';

  const img = document.createElement('img');
  img.src = site.photoPath;
  img.alt = isAr ? site.siteName.ar : site.siteName.en;
  img.className = 'w-full h-full object-cover';
  mediaWrap.appendChild(img);

  const grad = document.createElement('div');
  grad.className =
    'absolute inset-0 bg-gradient-to-t from-[#151515]/90 via-transparent to-transparent';
  mediaWrap.appendChild(grad);

  if (hall) {
    const badge = document.createElement('span');
    badge.className =
      'absolute bottom-2 start-3 text-[11px] font-semibold text-[#C5A46D] tabular-nums';
    badge.textContent = isAr
      ? `القاعة ${hall.chapterNumber}`
      : `Hall ${hall.chapterNumber}`;
    mediaWrap.appendChild(badge);
  }

  root.appendChild(mediaWrap);

  const body = document.createElement('div');
  body.className = 'p-2.5 sm:p-3.5 space-y-2';

  const titleEl = document.createElement('h3');
  titleEl.className =
    'text-sm font-semibold text-[#F5F1E8] leading-snug';
  titleEl.textContent = isAr ? site.siteName.ar : site.siteName.en;
  body.appendChild(titleEl);

  const coordsEl = document.createElement('p');
  coordsEl.className =
    'text-[11px] text-[#C5A46D] tabular-nums font-mono';
  coordsEl.setAttribute('dir', 'ltr');
  coordsEl.style.textAlign = isAr ? 'right' : 'left';
  coordsEl.textContent = formatCoords(site.lat, site.lng);
  body.appendChild(coordsEl);

  const briefEl = document.createElement('p');
  briefEl.className = 'text-xs text-[#D8C8A8]/90 leading-relaxed';
  briefEl.textContent = isAr ? site.brief.ar : site.brief.en;
  body.appendChild(briefEl);

  const actions = document.createElement('div');
  actions.className = 'pt-1 flex items-center gap-2';

  const enterBtn = document.createElement('button');
  enterBtn.type = 'button';
  enterBtn.className =
    'flex-1 px-3 py-1.5 bg-[#C5A46D] text-[#151515] font-semibold text-xs hover:bg-[#d4b886] transition-colors cursor-pointer';
  enterBtn.textContent = isAr ? 'دخول القاعة' : 'Enter Hall';
  enterBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    onEnterHall(site.hallId);
  });
  actions.appendChild(enterBtn);

  const zoomBtn = document.createElement('button');
  zoomBtn.type = 'button';
  zoomBtn.className =
    'px-2.5 py-1.5 bg-[#252525] text-[#D8C8A8] border border-[#C5A46D]/30 hover:border-[#C5A46D] text-xs transition-colors cursor-pointer';
  zoomBtn.textContent = isAr ? 'تقريب' : 'Zoom';
  zoomBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    onZoomToSite(site);
  });
  actions.appendChild(zoomBtn);

  body.appendChild(actions);
  root.appendChild(body);

  return root;
}

/**
 * Interactive real geographic map of Syria built with Leaflet, OpenStreetMap tiles,
 * and verified geoBoundaries (SYR ADM0) borders.
 */
export function SyriaGeoMap({
  halls,
  sites,
  selectedSiteId,
  selectionSource,
  selectionSeq,
  onSelectSite,
  onEnterHall,
}: SyriaGeoMapProps) {
  const { language } = useMuseum();
  const isAr = language === 'ar';

  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const syriaLayerRef = useRef<L.GeoJSON | null>(null);
  const markerByIdRef = useRef<Map<string, L.Marker>>(new Map());

  const onSelectSiteRef = useRef(onSelectSite);
  onSelectSiteRef.current = onSelectSite;

  const onEnterHallRef = useRef(onEnterHall);
  onEnterHallRef.current = onEnterHall;

  const [tilesUnavailable, setTilesUnavailable] = useState(false);

  // Initialize Leaflet map once
  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      center: [34.81, 38.9],
      zoom: 6.5,
      zoomSnap: 0.25,
      zoomDelta: 0.5,
      minZoom: 5,
      maxZoom: 16,
      zoomControl: true,
      scrollWheelZoom: true,
      attributionControl: true,
      maxBounds: L.latLngBounds([27.5, 30.0], [41.5, 47.5]),
      maxBoundsViscosity: 0.75,
    });

    const tileLayer = L.tileLayer(
      'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
      },
    );

    let loadedAnyTile = false;
    tileLayer.on('tileload', () => {
      loadedAnyTile = true;
      setTilesUnavailable(false);
    });
    tileLayer.on('tileerror', () => {
      if (!loadedAnyTile) {
        setTilesUnavailable(true);
      }
    });
    tileLayer.addTo(map);

    // Verified national boundary of the Syrian Arab Republic (geoBoundaries SYR ADM0)
    const syriaLayer = L.geoJSON(
      syriaBoundary as Parameters<typeof L.geoJSON>[0],
      {
        interactive: false,
        style: {
          color: '#C5A46D',
          weight: 2.2,
          opacity: 0.92,
          fillColor: '#C5A46D',
          fillOpacity: 0.08,
        },
      },
    ).addTo(map);

    const markersLayer = L.layerGroup().addTo(map);

    mapRef.current = map;
    syriaLayerRef.current = syriaLayer;
    markersLayerRef.current = markersLayer;

    const bounds = syriaLayer.getBounds();
    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [22, 22] });
    }

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    resizeObserver.observe(el);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      syriaLayerRef.current = null;
      markersLayerRef.current = null;
      markerByIdRef.current.clear();
    };
  }, []);

  // Keep marker pins, tooltips, and popups synchronized with sites, language, and selection
  useEffect(() => {
    const map = mapRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !markersLayer) return;

    markersLayer.clearLayers();
    markerByIdRef.current.clear();

    const hallById = new Map<HallSlug, HallData>(
      halls.map((h) => [h.id, h]),
    );

    const zoomToSite = (target: SyriaGeoSite) => {
      map.flyTo([target.lat, target.lng], Math.max(map.getZoom(), 13), {
        duration: 0.6,
      });
    };

    sites.forEach((site) => {
      const isSelected = site.id === selectedSiteId;
      const hall = hallById.get(site.hallId);
      const siteLabel = isAr ? site.siteName.ar : site.siteName.en;

      const icon = L.divIcon({
        className: 'syria-leaflet-divicon',
        html: `<div class="syria-marker-wrap ${
          isSelected ? 'is-selected' : ''
        }">${
          isSelected ? '<span class="syria-marker-halo"></span>' : ''
        }<span class="syria-marker-dot"></span></div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -14],
      });

      const marker = L.marker([site.lat, site.lng], {
        icon,
        zIndexOffset: isSelected ? 900 : 100,
        title: siteLabel,
      });

      marker.bindTooltip(siteLabel, {
        direction: 'top',
        offset: [0, -12],
        className: 'syria-marker-tooltip',
      });

      const popupContent = buildSitePopupElement(
        site,
        hall,
        isAr,
        (slug) => onEnterHallRef.current(slug),
        zoomToSite,
      );

      marker.bindPopup(popupContent, {
        maxWidth: 276,
        minWidth: 220,
        autoPanPaddingTopLeft: [16, 48],
        autoPanPaddingBottomRight: [16, 16],
      });

      marker.on('click', () => {
        onSelectSiteRef.current(site, 'marker');
      });

      marker.addTo(markersLayer);
      markerByIdRef.current.set(site.id, marker);
    });
  }, [sites, selectedSiteId, isAr, halls]);

  // Smoothly focus/open popup when user selects a site from marker, site selector list, or period filter
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (selectionSource === 'filter') {
      if (sites.length === 1) {
        map.flyTo([sites[0].lat, sites[0].lng], 8, { duration: 0.55 });
      } else if (sites.length > 1) {
        const bounds = L.latLngBounds(sites.map((s) => [s.lat, s.lng]));
        if (bounds.isValid()) {
          map.fitBounds(bounds, { padding: [46, 46], maxZoom: 9 });
        }
      }
      return;
    }

    if (selectionSource === 'initial') {
      return;
    }

    const marker = markerByIdRef.current.get(selectedSiteId);
    const activeSite = sites.find((s) => s.id === selectedSiteId);
    if (!marker || !activeSite) return;

    if (selectionSource === 'list') {
      containerRef.current
        ?.closest('.museum-leaflet-map')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // Zoom close enough so nearby Damascus sites (Umayyad / Azem) are distinct when chosen from list
      const targetZoom =
        activeSite.id === 'umayyad' || activeSite.id === 'azm'
          ? Math.max(map.getZoom(), 14)
          : Math.max(map.getZoom(), 7.25);

      let opened = false;
      const openAfterMove = () => {
        if (opened) return;
        opened = true;
        marker.openPopup();
      };
      map.once('moveend', openAfterMove);
      map.flyTo([activeSite.lat, activeSite.lng], targetZoom, {
        duration: 0.35,
      });
      const fallbackTimer = window.setTimeout(openAfterMove, 450);

      return () => {
        map.off('moveend', openAfterMove);
        window.clearTimeout(fallbackTimer);
      };
    }

    // Open popup cleanly after marker layer rebuild when clicked directly on map
    const timer = window.setTimeout(() => {
      marker.openPopup();
    }, 60);

    return () => window.clearTimeout(timer);
  }, [selectedSiteId, selectionSource, selectionSeq, sites]);

  const handleResetSyriaBounds = () => {
    const map = mapRef.current;
    const syriaLayer = syriaLayerRef.current;
    if (!map || !syriaLayer) return;
    map.closePopup();
    const bounds = syriaLayer.getBounds();
    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [22, 22] });
    }
  };

  return (
    <div className="museum-leaflet-map scroll-mt-24 w-full bg-[#191816] border border-[#C5A46D]/22 overflow-hidden">
      {/* Compact top control bar */}
      <div className="px-3.5 py-2.5 bg-[#151515] border-b border-[#C5A46D]/18 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="inline-flex items-center gap-2 text-[#D8C8A8]">
          <Globe className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
          <span>
            {isAr
              ? 'خريطة جغرافية حقيقية لسورية (Leaflet + OpenStreetMap)'
              : 'Real Geographic Map of Syria (Leaflet + OpenStreetMap)'}
          </span>
        </div>
        <button
          type="button"
          onClick={handleResetSyriaBounds}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#252525] text-[#F5F1E8] border border-[#C5A46D]/30 hover:border-[#C5A46D] transition-colors cursor-pointer"
        >
          <LocateFixed className="w-3.5 h-3.5 text-[#C5A46D]" />
          <span>{isAr ? 'حدود سورية الكاملة' : 'Reset Syria View'}</span>
        </button>
      </div>

      {/* Interactive Map Canvas */}
      <div className="relative w-full h-[360px] sm:h-[440px] lg:h-[520px]">
        <div
          ref={containerRef}
          className="w-full h-full"
          role="region"
          aria-label={
            isAr
              ? 'خريطة جغرافية تفاعلية لمواقع الحضارات السورية'
              : 'Interactive geographic map of Syrian archaeological sites'
          }
        />

        {tilesUnavailable && (
          <div className="pointer-events-none absolute top-3 inset-x-12 z-[450] flex justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#151515]/95 border border-[#C5A46D]/45 text-[11px] text-[#F5F1E8] shadow-lg">
              <WifiOff className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
              <span>
                {isAr
                  ? 'تعذّر تحميل خرائط OpenStreetMap حالياً (تتطلب اتصالاً بالإنترنت). حدود سورية والمواقع الأثرية ما زالت ظاهرة.'
                  : 'OpenStreetMap tiles are unavailable right now (internet required). Syria’s borders and sites remain visible.'}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Transparent Data Sources & Connectivity Notice */}
      <div className="px-4 py-3 bg-[#151515] border-t border-[#C5A46D]/16 space-y-1.5 text-[11px] text-[#9E9689] leading-relaxed">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[#D8C8A8]">
          <span className="inline-flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
            <span>
              {isAr
                ? GEOGRAPHIC_DATA_SOURCES.connectivityNote.ar
                : GEOGRAPHIC_DATA_SOURCES.connectivityNote.en}
            </span>
          </span>
        </div>
        <p>
          {isAr
            ? `${GEOGRAPHIC_DATA_SOURCES.baseTiles.ar} ${GEOGRAPHIC_DATA_SOURCES.boundaryLayer.ar}`
            : `${GEOGRAPHIC_DATA_SOURCES.baseTiles.en} ${GEOGRAPHIC_DATA_SOURCES.boundaryLayer.en}`}
        </p>
      </div>
    </div>
  );
}

// Keep backward-compatible export alias
export { SyriaGeoMap as SyriaSchematicMap };
