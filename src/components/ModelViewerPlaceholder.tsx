import { Suspense, lazy } from 'react';
import { Box, Compass, Layers, Loader2 } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import type { HallData } from '../types/museum';

const MuseumModelViewer = lazy(() =>
  import('./MuseumModelViewer').then((mod) => ({ default: mod.MuseumModelViewer }))
);

interface ModelViewerPlaceholderProps {
  hall: HallData;
}

/**
 * Dispatches to the live Three.js GLB viewer when a local model path is configured,
 * or renders an honest architectural notice when a hall does not yet have a GLB file.
 */
export function ModelViewerPlaceholder({ hall }: ModelViewerPlaceholderProps) {
  const { language, t } = useMuseum();
  const isAr = language === 'ar';

  if (hall.modelSlot.glbPath) {
    return (
      <Suspense
        fallback={
          <section
            aria-label={isAr ? 'جاري تهيئة عارض النموذج ثلاثي الأبعاد' : 'Preparing 3D Model Viewer'}
            className="bg-[#1b1a18] border border-[#C5A46D]/24 h-[360px] sm:h-[420px] lg:h-[460px] flex flex-col items-center justify-center gap-3 text-center p-6"
          >
            <Loader2 className="w-7 h-7 text-[#C5A46D] animate-spin" />
            <p className="text-sm text-[#D8C8A8]">
              {isAr ? 'جاري تهيئة منصة العرض ثلاثي الأبعاد...' : 'Preparing 3D showcase...'}
            </p>
          </section>
        }
      >
        <MuseumModelViewer hall={hall} />
      </Suspense>
    );
  }

  return (
    <section
      aria-label={isAr ? 'مساحة العرض ثلاثي الأبعاد' : '3D Model Showcase Slot'}
      className="relative bg-[#1b1a18] border border-[#C5A46D]/20 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(197,164,109,0.11) 0%, rgba(21,21,21,0) 68%)',
        }}
      />

      <div className="relative z-10 p-6 md:p-8 flex flex-col lg:flex-row lg:items-center gap-8">
        {/* Prepared Isometric Wireframe Stage */}
        <div className="relative w-full lg:w-[44%] aspect-[4/3] bg-[#151515] border border-[#C5A46D]/18 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-24 h-24 md:w-28 md:h-28 flex items-center justify-center mb-5 relative">
            <svg
              viewBox="0 0 120 120"
              className="w-full h-full text-[#C5A46D]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <polygon
                points="60,12 104,36 104,84 60,108 16,84 16,36"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              <polyline
                points="16,36 60,60 104,36"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              <line
                x1="60"
                y1="60"
                x2="60"
                y2="108"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              <polygon
                points="60,26 88,42 88,74 60,90 32,74 32,42"
                stroke="#D8C8A8"
                strokeOpacity="0.22"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
            </svg>
            <Box className="w-6 h-6 text-[#C5A46D]/80 absolute" />
          </div>

          <p className="text-xs text-[#C5A46D] tracking-wide mb-1.5">
            {isAr ? 'مكون جاهز لمحرك Three.js' : 'Prepared for Three.js'}
          </p>
          <p className="text-sm text-[#D8C8A8] max-w-xs leading-relaxed">
            {isAr
              ? 'مساحة محجوزة لملف النموذج ثلاثي الأبعاد — لم يُفعّل العرض الفعلي في المرحلة الأولى.'
              : 'Slot reserved for a local 3D model — live WebGL rendering is deferred to a later phase.'}
          </p>
        </div>

        {/* Technical readiness contract */}
        <div className="flex-1 space-y-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#C5A46D]">
              <span>{isAr ? 'منصة العرض ثلاثي الأبعاد' : '3D Viewer Slot'}</span>
              <span aria-hidden="true">·</span>
              <span>{hall.modelSlot.expectedFormat}</span>
            </div>
            <h3 className="text-xl md:text-2xl font-semibold text-[#F5F1E8]">
              {t(hall.modelSlot.plannedSubject)}
            </h3>
            <p className="text-sm md:text-base text-[#D8C8A8]/85 leading-relaxed max-w-2xl">
              {isAr
                ? 'تم تجهيز هذا المكون المستقل لربط نموذج GLB محلي داخل القاعة لاحقاً دون الحاجة إلى أي خدمات سحابية أو مفاتيح API، مع المحافظة على سرعة التصفح في المرحلة الأولى.'
                : 'This standalone component is architected to load a local GLB model in a subsequent phase without cloud services or API keys, keeping Phase 1 fast and honest.'}
            </p>
          </div>

          <div className="border-t border-[#C5A46D]/15 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="flex items-start gap-3">
              <Layers className="w-4 h-4 text-[#C5A46D] shrink-0 mt-1" />
              <div>
                <p className="text-xs text-[#9E9689]">
                  {isAr ? 'المسار المخطط للنموذج' : 'Planned Local Path'}
                </p>
                <p className="text-[#F5F1E8] text-xs font-mono mt-0.5 tabular-nums" dir="ltr">
                  {hall.modelSlot.glbPathPlaceholder}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Compass className="w-4 h-4 text-[#C5A46D] shrink-0 mt-1" />
              <div>
                <p className="text-xs text-[#9E9689]">
                  {isAr ? 'حالة التنفيذ' : 'Implementation Stage'}
                </p>
                <p className="text-[#D8C8A8] mt-0.5">
                  {isAr ? 'مهيأ بنيوياً — مؤجل للمراحل القادمة' : 'Scaffolded — deferred to upcoming phase'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
