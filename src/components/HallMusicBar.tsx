import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import { formatAudioTime } from '../data/hallAudio';

/**
 * Refined, subtle hall soundtrack strip placed inside HallPage.
 * Controls the single global museum audio controller without cluttering navigation.
 */
export function HallMusicBar() {
  const {
    language,
    t,
    activeHallMusic,
    musicPlaying,
    musicMuted,
    musicVolume,
    musicCurrentTime,
    musicDuration,
    toggleHallMusic,
    toggleMusicMute,
    setMusicVolume,
  } = useMuseum();

  if (!activeHallMusic) return null;

  const isAr = language === 'ar';
  const displayDuration = musicDuration > 0 ? musicDuration : activeHallMusic.expectedSeconds;
  const effectiveVolumePercent = musicMuted ? 0 : Math.round(musicVolume * 100);

  return (
    <div
      className="bg-[#191816] border-b border-[#C5A46D]/16"
      role="region"
      aria-label={isAr ? 'موسيقى القاعة الخلفية' : 'Hall Ambient Music'}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={toggleHallMusic}
            data-testid="hall-music-toggle"
            aria-pressed={musicPlaying}
            aria-label={
              musicPlaying
                ? isAr
                  ? 'إيقاف موسيقى القاعة مؤقتاً'
                  : 'Pause hall music'
                : isAr
                  ? 'تشغيل موسيقى القاعة'
                  : 'Play hall music'
            }
            className={`w-9 h-9 shrink-0 flex items-center justify-center border transition-colors cursor-pointer ${
              musicPlaying
                ? 'bg-[#C5A46D] border-[#C5A46D] text-[#151515]'
                : 'bg-[#252525] border-[#C5A46D]/45 text-[#C5A46D] hover:border-[#C5A46D]'
            }`}
          >
            {musicPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] text-[#C5A46D]">
              <Music className="w-3 h-3 shrink-0" />
              <span className="truncate">
                {isAr ? 'الموسيقى المرافقة للقاعة' : 'Hall Ambient Score'}
              </span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-[#F5F1E8] truncate">
              {t(activeHallMusic.title)}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
          <span
            className="text-[11px] text-[#9E9689] tabular-nums"
            dir="ltr"
            data-testid="hall-music-time"
          >
            {formatAudioTime(musicCurrentTime)} / {formatAudioTime(displayDuration)}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMusicMute}
              data-testid="hall-music-mute"
              aria-pressed={musicMuted}
              aria-label={
                musicMuted
                  ? isAr
                    ? 'إلغاء كتم الصوت'
                    : 'Unmute hall music'
                  : isAr
                    ? 'كتم الصوت'
                    : 'Mute hall music'
              }
              className="w-8 h-8 flex items-center justify-center border border-[#C5A46D]/28 text-[#D8C8A8] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer"
            >
              {musicMuted || musicVolume === 0 ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>

            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={effectiveVolumePercent}
              onChange={(e) => setMusicVolume(Number(e.target.value) / 100)}
              data-testid="hall-music-volume"
              aria-label={isAr ? 'مستوى صوت الموسيقى' : 'Music volume'}
              className="w-24 sm:w-28 accent-[#C5A46D] cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
