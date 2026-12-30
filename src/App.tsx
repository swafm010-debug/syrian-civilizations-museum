import { Suspense, lazy } from 'react';
import { MuseumProvider, useMuseum } from './context/MuseumContext';
import {
  MuseumContentProvider,
  useMuseumContent,
} from './context/MuseumContentContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';

const LobbyPage = lazy(() =>
  import('./pages/LobbyPage').then((mod) => ({ default: mod.LobbyPage }))
);
const HallPage = lazy(() =>
  import('./pages/HallPage').then((mod) => ({ default: mod.HallPage }))
);
const MapPage = lazy(() =>
  import('./pages/MapPage').then((mod) => ({ default: mod.MapPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((mod) => ({ default: mod.GalleryPage }))
);
const TimelinePage = lazy(() =>
  import('./pages/TimelinePage').then((mod) => ({ default: mod.TimelinePage }))
);
const CharactersPage = lazy(() =>
  import('./pages/CharactersPage').then((mod) => ({ default: mod.CharactersPage }))
);
const ChallengePage = lazy(() =>
  import('./pages/ChallengePage').then((mod) => ({ default: mod.ChallengePage }))
);
const LibraryPage = lazy(() =>
  import('./pages/LibraryPage').then((mod) => ({ default: mod.LibraryPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((mod) => ({ default: mod.AboutPage }))
);

function RouteLoadingFallback() {
  const { language } = useMuseum();
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#151515] px-5">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="w-6 h-6 border-2 border-[#C5A46D]/30 border-t-[#C5A46D] rounded-full animate-spin" />
        <p className="text-xs text-[#D8C8A8]/80">
          {language === 'ar' ? 'جاري فتح القاعة...' : 'Opening gallery wing...'}
        </p>
      </div>
    </div>
  );
}

function ContentGate({ children }: { children: React.ReactNode }) {
  const { status } = useMuseumContent();

  if (status === 'loading') {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#151515] px-5">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="w-6 h-6 border-2 border-[#C5A46D]/30 border-t-[#C5A46D] rounded-full animate-spin" />
          <p className="text-xs text-[#D8C8A8]/80">
            جاري تحميل محتوى المتحف... / Loading museum content...
          </p>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#151515] px-5">
        <div className="max-w-md text-center space-y-4">
          <p className="text-lg font-semibold text-[#F5F1E8]">
            تعذر تحميل محتوى المتحف
          </p>
          <p className="text-sm text-[#D8C8A8]/85">
            Museum content could not be loaded. Check your connection and try again.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-[#C5A46D] text-[#151515] font-semibold text-sm hover:bg-[#d4b886] transition-colors cursor-pointer"
          >
            إعادة المحاولة / Retry
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

function MuseumRouter() {
  const { route } = useMuseum();

  switch (route.page) {
    case 'home':
      return <HomePage />;
    case 'lobby':
      return <LobbyPage />;
    case 'hall':
      return <HallPage slug={route.slug} />;
    case 'map':
      return <MapPage />;
    case 'gallery':
      return <GalleryPage />;
    case 'timeline':
      return <TimelinePage />;
    case 'characters':
      return <CharactersPage />;
    case 'challenge':
      return <ChallengePage />;
    case 'library':
      return <LibraryPage />;
    case 'about':
      return <AboutPage />;
  }
}

export default function App() {
  return (
    <MuseumContentProvider>
      <MuseumProvider>
        <Layout>
          <ContentGate>
            <Suspense fallback={<RouteLoadingFallback />}>
              <MuseumRouter />
            </Suspense>
          </ContentGate>
        </Layout>
      </MuseumProvider>
    </MuseumContentProvider>
  );
}
