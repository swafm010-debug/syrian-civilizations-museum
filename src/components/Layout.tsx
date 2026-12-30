import React, { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import type { RouteState } from '../types/museum';

interface NavLinkItem {
  labelAr: string;
  labelEn: string;
  route: RouteState;
  matchPages: RouteState['page'][];
}

const PRIMARY_NAV: NavLinkItem[] = [
  { labelAr: 'الرئيسية', labelEn: 'Home', route: { page: 'home' }, matchPages: ['home'] },
  { labelAr: 'البهو', labelEn: 'Lobby', route: { page: 'lobby' }, matchPages: ['lobby', 'hall'] },
  { labelAr: 'الخريطة', labelEn: 'Map', route: { page: 'map' }, matchPages: ['map'] },
  { labelAr: 'المعرض', labelEn: 'Gallery', route: { page: 'gallery' }, matchPages: ['gallery'] },
  { labelAr: 'عن المشروع', labelEn: 'About', route: { page: 'about' }, matchPages: ['about'] },
];

const ALL_NAV_LINKS: NavLinkItem[] = [
  ...PRIMARY_NAV.slice(0, 4),
  { labelAr: 'إعادة الزمن', labelEn: 'Timeline', route: { page: 'timeline' }, matchPages: ['timeline'] },
  { labelAr: 'الشخصيات التاريخية', labelEn: 'Figures', route: { page: 'characters' }, matchPages: ['characters'] },
  { labelAr: 'تحدي عالم الآثار', labelEn: 'Challenge', route: { page: 'challenge' }, matchPages: ['challenge'] },
  { labelAr: 'مكتبة المعرفة', labelEn: 'Library', route: { page: 'library' }, matchPages: ['library'] },
  { labelAr: 'عن المشروع', labelEn: 'About', route: { page: 'about' }, matchPages: ['about'] },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { language, toggleLanguage, route, navigate } = useMuseum();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isAr = language === 'ar';

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (next: RouteState) => {
    setMobileMenuOpen(false);
    navigate(next);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#151515] text-[#F5F1E8]">
      {/* Strict 3-zone top bar: Wordmark — 5 single-line links — 1 primary language switch */}
      <header className="sticky top-0 z-40 h-16 md:h-[72px] bg-[#151515]/92 backdrop-blur-md border-b border-[#C5A46D]/18">
        <div className="max-w-[1280px] h-full mx-auto px-4 sm:px-5 md:px-8 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
          {/* Zone 1: Single-line wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick({ page: 'home' })}
            className={`min-w-0 truncate text-start font-semibold text-[#F5F1E8] hover:text-[#C5A46D] transition-colors cursor-pointer ${
              isAr
                ? 'text-[15px] sm:text-base md:text-lg'
                : 'font-en-serif text-[15px] sm:text-lg md:text-xl tracking-normal md:tracking-wide'
            }`}
          >
            {isAr ? 'متحف الحضارات السورية' : 'Syrian Civilizations Museum'}
          </button>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm"
            aria-label={isAr ? 'التنقل الرئيسي' : 'Primary Navigation'}
          >
            {PRIMARY_NAV.map((item) => {
              const active = item.matchPages.includes(route.page);
              return (
                <button
                  key={item.labelEn}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active ? 'text-[#C5A46D]' : 'text-[#D8C8A8] hover:text-[#F5F1E8]'
                  }`}
                >
                  {isAr ? item.labelAr : item.labelEn}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[2px] h-[1px] bg-[#C5A46D]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single header action (language toggle) + mobile drawer trigger */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-xs font-semibold text-[#F5F1E8] border border-[#C5A46D]/45 hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] sm:min-h-[38px]"
              aria-label={isAr ? 'Switch language to English' : 'تغيير اللغة إلى العربية'}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{isAr ? 'EN' : 'عربي'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="md:hidden p-2 text-[#F5F1E8] hover:text-[#C5A46D] transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label={isAr ? 'القائمة' : 'Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile full navigation drawer covering all 10 pages */}
        {mobileMenuOpen && (
          <nav
            className="md:hidden bg-[#1a1917] border-b border-[#C5A46D]/25 px-5 py-4 max-h-[calc(100vh-4rem)] overflow-y-auto"
            aria-label={isAr ? 'قائمة الصفحات' : 'Mobile Navigation'}
          >
            <div className="grid grid-cols-1 divide-y divide-[#C5A46D]/12">
              {ALL_NAV_LINKS.map((item) => {
                const active = item.matchPages.includes(route.page);
                return (
                  <button
                    key={item.labelEn}
                    type="button"
                    onClick={() => handleNavClick(item.route)}
                    className={`py-3 text-start text-sm transition-colors cursor-pointer ${
                      active ? 'text-[#C5A46D] font-semibold' : 'text-[#D8C8A8]'
                    }`}
                  >
                    {isAr ? item.labelAr : item.labelEn}
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1 w-full">{children}</main>

      {/* Institutional museum footer */}
      <footer className="bg-[#121211] border-t border-[#C5A46D]/18 mt-20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#C5A46D]/14">
            <div className="md:col-span-5 space-y-3">
              <p
                className={`text-xl font-semibold text-[#F5F1E8] ${
                  isAr ? '' : 'font-en-serif text-2xl'
                }`}
              >
                {isAr
                  ? 'متحف الحضارات السورية الافتراضي'
                  : 'Syrian Civilizations Virtual Museum'}
              </p>
              <p className="text-sm text-[#D8C8A8]/80 leading-relaxed max-w-md">
                {isAr
                  ? 'مشروع ثقافي ورقمي مقدم ضمن مسابقة الأسبوع البرمجي العربي — موضوع السياحة العربية، يمثل مدارس البيان النموذجية.'
                  : 'A digital cultural heritage project submitted to the Arab Code Week competition — Arab Tourism theme, representing Al-Bayan Model Schools.'}
              </p>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="text-xs text-[#C5A46D]">
                {isAr ? 'أجنحة المتحف' : 'Museum Wings'}
              </p>
              <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
                {[
                  { ar: 'البهو الرئيسي', en: 'Grand Lobby', r: { page: 'lobby' } as RouteState },
                  { ar: 'خريطة الحضارات', en: 'Civilizations Map', r: { page: 'map' } as RouteState },
                  { ar: 'المعرض الأثري', en: 'Artifact Gallery', r: { page: 'gallery' } as RouteState },
                  { ar: 'إعادة الزمن', en: 'Timeline', r: { page: 'timeline' } as RouteState },
                  { ar: 'الشخصيات التاريخية', en: 'Historical Figures', r: { page: 'characters' } as RouteState },
                  { ar: 'تحدي عالم الآثار', en: 'Challenge', r: { page: 'challenge' } as RouteState },
                ].map((link) => (
                  <button
                    key={link.en}
                    type="button"
                    onClick={() => handleNavClick(link.r)}
                    className="text-start text-[#D8C8A8]/85 hover:text-[#C5A46D] transition-colors cursor-pointer"
                  >
                    {isAr ? link.ar : link.en}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs text-[#C5A46D]">
                {isAr ? 'المعرفة والتعريف' : 'Documentation'}
              </p>
              <div className="flex flex-col gap-2 text-sm">
                <button
                  type="button"
                  onClick={() => handleNavClick({ page: 'library' })}
                  className="text-start text-[#D8C8A8]/85 hover:text-[#C5A46D] transition-colors cursor-pointer"
                >
                  {isAr ? 'مكتبة المعرفة والمراجع' : 'Knowledge Library'}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick({ page: 'about' })}
                  className="text-start text-[#D8C8A8]/85 hover:text-[#C5A46D] transition-colors cursor-pointer"
                >
                  {isAr ? 'عن المشروع والفريق الطلابي' : 'About Project & Team'}
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#9E9689]">
            <p>
              {isAr
                ? 'مدارس البيان النموذجية · مسابقة الأسبوع البرمجي العربي (السياحة العربية)'
                : 'Al-Bayan Model Schools · Arab Code Week (Arab Tourism)'}
            </p>
            <p>
              {isAr
                ? 'المرحلة الأولى — واجهة متحف تفاعلية قابلة للاستضافة على GitHub Pages'
                : 'Phase 1 — Interactive Museum Interface'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
