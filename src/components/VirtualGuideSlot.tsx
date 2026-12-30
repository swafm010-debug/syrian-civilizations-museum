import { User } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import type { HistoricalFigureSlot } from '../types/museum';

interface VirtualGuideSlotProps {
  figure: HistoricalFigureSlot;
}

/**
 * Prepared component shell for future virtual historical characters.
 * Clearly communicates deferred status without simulating fake live dialogue.
 */
export function VirtualGuideSlot({ figure }: VirtualGuideSlotProps) {
  const { language, t, navigate } = useMuseum();
  const isAr = language === 'ar';

  return (
    <article className="bg-[#252525] border border-[#C5A46D]/18 p-6 flex flex-col justify-between gap-6">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="w-12 h-12 bg-[#1a1917] border border-[#C5A46D]/30 flex items-center justify-center shrink-0">
            <User className="w-5 h-5 text-[#C5A46D]" />
          </div>
          <span className="text-xs text-[#9E9689] text-end">
            {t(figure.implementationStage)}
          </span>
        </div>

        <div className="space-y-2">
          <p className="text-xs text-[#C5A46D]">{t(figure.eraContext)}</p>
          <h3 className="text-lg font-semibold text-[#F5F1E8]">
            {t(figure.roleTitle)}
          </h3>
          <p className="text-sm text-[#D8C8A8]/85 leading-relaxed">
            {t(figure.narrativeFocus)}
          </p>
        </div>
      </div>

      <div className="pt-4 border-t border-[#C5A46D]/14 flex items-center justify-between gap-3">
        <span className="text-xs text-[#9E9689]">
          {isAr ? 'مكون شخصيات مهيأ' : 'Character slot ready'}
        </span>
        <button
          type="button"
          onClick={() => navigate({ page: 'hall', slug: figure.hallId })}
          className="text-sm text-[#C5A46D] hover:text-[#F5F1E8] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isAr ? 'استعراض القاعة' : 'Open Hall'}
        </button>
      </div>
    </article>
  );
}
