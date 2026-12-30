import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { HallSlug, Language, LocalizedText, RouteState } from '../types/museum';
import { useMuseumContent } from './MuseumContentContext';
import { HALL_SOUNDTRACKS, type HallSoundtrackMeta } from '../data/hallAudio';
import { recordHallVisit } from '../lib/museumWrites';

const STORAGE_KEY_VISITED = 'scvm_visited_halls_v1';
const STORAGE_KEY_LANG = 'scvm_language_v1';
const STORAGE_KEY_MUSIC_VOL = 'scvm_music_volume_v1';
const STORAGE_KEY_MUSIC_MUTED = 'scvm_music_muted_v1';
const DEFAULT_MUSIC_VOLUME = 0.25;

const VALID_HALL_SLUGS = new Set<string>(FALLBACK_HALL_IDS);

function parseHashToRoute(hash: string): RouteState {
  const withoutHash = hash.replace(/^#\/?/, '').split('?')[0].trim();
  const clean = withoutHash.replace(/\/+$/, '').toLowerCase();
  if (!clean || clean === 'home') return { page: 'home' };
  if (clean === 'lobby') return { page: 'lobby' };
  if (clean === 'map') return { page: 'map' };
  if (clean === 'gallery') return { page: 'gallery' };
  if (clean === 'timeline') return { page: 'timeline' };
  if (clean === 'characters') return { page: 'characters' };
  if (clean === 'challenge') return { page: 'challenge' };
  if (clean === 'library') return { page: 'library' };
  if (clean === 'about') return { page: 'about' };
  if (clean.startsWith('halls/')) {
    const slug = clean.slice('halls/'.length);
    if (VALID_HALL_SLUGS.has(slug)) {
      return { page: 'hall', slug: slug as HallSlug };
    }
  }
  return { page: 'home' };
}

const FALLBACK_HALL_IDS = [
  'ebla',
  'ugarit',
  'mari',
  'palmyra',
  'roman-byzantine',
  'islamic',
  'heritage',
];

export function routeToHash(route: RouteState): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'lobby':
      return '#/lobby';
    case 'hall':
      return `#/halls/${route.slug}`;
    case 'map':
      return '#/map';
    case 'gallery':
      return '#/gallery';
    case 'timeline':
      return '#/timeline';
    case 'characters':
      return '#/characters';
    case 'challenge':
      return '#/challenge';
    case 'library':
      return '#/library';
    case 'about':
      return '#/about';
  }
}

interface MuseumContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (text: LocalizedText) => string;
  route: RouteState;
  navigate: (nextRoute: RouteState) => void;
  visitedHalls: HallSlug[];
  markHallVisited: (slug: HallSlug) => void;
  resetProgress: () => void;
  progressPercent: number;
  activeHallMusic: HallSoundtrackMeta | null;
  musicPlaying: boolean;
  musicMuted: boolean;
  musicVolume: number;
  musicCurrentTime: number;
  musicDuration: number;
  toggleHallMusic: () => void;
  pauseHallMusic: () => void;
  toggleMusicMute: () => void;
  setMusicVolume: (volume: number) => void;
}

const MuseumContext = createContext<MuseumContextValue | null>(null);

function loadInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY_LANG);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    // Ignore storage unavailability
  }
  return 'ar';
}

function loadInitialVisitedHalls(): HallSlug[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_VISITED);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const valid = parsed.filter(
        (item): item is HallSlug =>
          typeof item === 'string' && VALID_HALL_SLUGS.has(item)
      );
      return Array.from(new Set(valid));
    }
  } catch {
    // Ignore malformed storage
  }
  return [];
}

function loadInitialMusicVolume(): number {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_MUSIC_VOL);
    if (raw !== null) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage unavailability
  }
  return DEFAULT_MUSIC_VOLUME;
}

function loadInitialMusicMuted(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY_MUSIC_MUTED) === 'true';
  } catch {
    return false;
  }
}

export function MuseumProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(loadInitialLanguage);
  const [visitedHalls, setVisitedHalls] = useState<HallSlug[]>(loadInitialVisitedHalls);
  const [route, setRoute] = useState<RouteState>(() => parseHashToRoute(window.location.hash));

  const [musicVolume, setMusicVolumeState] = useState<number>(loadInitialMusicVolume);
  const [musicMuted, setMusicMutedState] = useState<boolean>(loadInitialMusicMuted);
  const [musicPlaying, setMusicPlaying] = useState<boolean>(false);
  const [musicCurrentTime, setMusicCurrentTime] = useState<number>(0);
  const [musicDuration, setMusicDuration] = useState<number>(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const activeHallSlugRef = useRef<HallSlug | null>(null);
  const { content } = useMuseumContent();
  const halls = content.halls;

  const activeHallSlug: HallSlug | null = route.page === 'hall' ? route.slug : null;
  const activeHallMusic = useMemo<HallSoundtrackMeta | null>(
    () => (activeHallSlug ? HALL_SOUNDTRACKS[activeHallSlug] : null),
    [activeHallSlug]
  );

  // Create and manage strictly one HTMLAudioElement instance for hall ambient scores
  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = loadInitialMusicVolume();
    audio.muted = loadInitialMusicMuted();
    audioRef.current = audio;

    const handlePlay = () => setMusicPlaying(true);
    const handlePause = () => setMusicPlaying(false);
    const handleEnded = () => setMusicPlaying(false);
    const handleTimeUpdate = () => setMusicCurrentTime(audio.currentTime || 0);
    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration)) {
        setMusicDuration(audio.duration);
      }
    };
    const handleError = () => {
      setMusicPlaying(false);
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('error', handleError);

    return () => {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('error', handleError);
      audioRef.current = null;
    };
  }, []);

  // Switch or stop track ONLY when activeHallSlug changes (language toggles or re-renders never restart playback)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (activeHallSlugRef.current === activeHallSlug) return;

    activeHallSlugRef.current = activeHallSlug;
    audio.pause();
    audio.currentTime = 0;
    setMusicPlaying(false);
    setMusicCurrentTime(0);
    setMusicDuration(0);

    if (activeHallSlug) {
      const track = HALL_SOUNDTRACKS[activeHallSlug];
      audio.preload = 'metadata';
      audio.src = track.audioPath;
      audio.load();
    } else {
      audio.preload = 'none';
      audio.removeAttribute('src');
      audio.load();
    }
  }, [activeHallSlug]);

  // Keep audio element volume/mute in sync and persist visitor preferences
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = musicVolume;
      audio.muted = musicMuted;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY_MUSIC_VOL, String(musicVolume));
      window.localStorage.setItem(STORAGE_KEY_MUSIC_MUTED, String(musicMuted));
    } catch {
      // Ignore storage write errors
    }
  }, [musicVolume, musicMuted]);

  const toggleHallMusic = useCallback(() => {
    const audio = audioRef.current;
    const slug = activeHallSlugRef.current;
    if (!audio || !slug) return;

    const track = HALL_SOUNDTRACKS[slug];
    if (!audio.getAttribute('src')) {
      audio.preload = 'metadata';
      audio.src = track.audioPath;
      audio.load();
    }

    if (audio.paused) {
      audio.volume = musicVolume;
      audio.muted = musicMuted;
      audio.play().catch(() => {
        setMusicPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [musicMuted, musicVolume]);

  const pauseHallMusic = useCallback(() => {
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
    }
  }, []);

  const toggleMusicMute = useCallback(() => {
    setMusicMutedState((prev) => !prev);
  }, []);

  const setMusicVolume = useCallback((nextVolume: number) => {
    const clamped = Math.max(0, Math.min(1, nextVolume));
    setMusicVolumeState(clamped);
    if (clamped > 0) {
      setMusicMutedState(false);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title =
      language === 'ar'
        ? 'متحف الحضارات السورية الافتراضي | Syrian Civilizations Virtual Museum'
        : 'Syrian Civilizations Virtual Museum | متحف الحضارات السورية الافتراضي';
    try {
      window.localStorage.setItem(STORAGE_KEY_LANG, language);
    } catch {
      // Ignore storage write errors
    }
  }, [language]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashToRoute(window.location.hash);
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  const t = useCallback((text: LocalizedText) => text[language], [language]);

  const navigate = useCallback((nextRoute: RouteState) => {
    const targetHash = routeToHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const markHallVisited = useCallback((slug: HallSlug) => {
    setVisitedHalls((prev) => {
      if (prev.includes(slug)) return prev;
      const updated = [...prev, slug];
      try {
        window.localStorage.setItem(STORAGE_KEY_VISITED, JSON.stringify(updated));
      } catch {
        // Ignore storage write errors
      }
      return updated;
    });
    void recordHallVisit(slug);
  }, []);

  const resetProgress = useCallback(() => {
    setVisitedHalls([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY_VISITED);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const progressPercent = useMemo(() => {
    if (halls.length === 0) return 0;
    return Math.round((visitedHalls.length / halls.length) * 100);
  }, [visitedHalls.length, halls.length]);

  const value = useMemo<MuseumContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t,
      route,
      navigate,
      visitedHalls,
      markHallVisited,
      resetProgress,
      progressPercent,
      activeHallMusic,
      musicPlaying,
      musicMuted,
      musicVolume,
      musicCurrentTime,
      musicDuration,
      toggleHallMusic,
      pauseHallMusic,
      toggleMusicMute,
      setMusicVolume,
    }),
    [
      language,
      setLanguage,
      toggleLanguage,
      t,
      route,
      navigate,
      visitedHalls,
      markHallVisited,
      resetProgress,
      progressPercent,
      activeHallMusic,
      musicPlaying,
      musicMuted,
      musicVolume,
      musicCurrentTime,
      musicDuration,
      toggleHallMusic,
      pauseHallMusic,
      toggleMusicMute,
      setMusicVolume,
    ]
  );

  return <MuseumContext.Provider value={value}>{children}</MuseumContext.Provider>;
}

export function useMuseum() {
  const ctx = useContext(MuseumContext);
  if (!ctx) {
    throw new Error('useMuseum must be used within MuseumProvider');
  }
  return ctx;
}
