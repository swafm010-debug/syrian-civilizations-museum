import { Headphones, Film, Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import { formatAudioTime, HALL_SOUNDTRACKS } from '../data/hallAudio';
import type { HallData } from '../types/museum';

interface LocalMediaPlayerProps {
  hall: HallData;
}

/**
 * Local audio and video wing ready for offline/GitHub Pages media files.
 * Connects the hall's original musical score to the single shared museum audio controller,
 * while preserving dedicated slots for spoken audio guides and documentary video.
 */
export function LocalMediaPlayer({ hall }: LocalMediaPlayerProps) {
  const {
    language,
    t,
    musicPlaying,
    musicMuted,
    musicVolume,
    musicCurrentTime,
    musicDuration,
    toggleHallMusic,
    pauseHallMusic,
    toggleMusicMute,
    setMusicVolume,
  } = useMuseum();
  const isAr = language === 'ar';

  const hasAudio = Boolean(hall.mediaSlot.localAudioPath);
  const hasVideo = Boolean(hall.mediaSlot.localVideoPath);
  const soundtrack = HALL_SOUNDTRACKS[hall.id];
  const displayDuration = musicDuration > 0 ? musicDuration : soundtrack.expectedSeconds;
  const effectiveVolumePercent = musicMuted ? 0 : Math.round(musicVolume * 100);

  return (
    <div className="space-y-6">
      {/* Hall Original Musical Score */}
      <div className="bg-[#252525] border border-[#C5A46D]/22 p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-2 min-w-0">
          <div className="flex items-center gap-2 text-xs text-[#C5A46D]">
            <Music className="w-4 h-4 shrink-0" />
            <span>{isAr ? 'الموسيقى الخلفية الأصلية للقاعة' : 'Hall Original Musical Score'}</span>
          </div>
          <h4 className="text-lg font-semibold text-[#F5F1E8]">
            {t(soundtrack.title)}
          </h4>
          <p className="text-xs text-[#D8C8A8]/80 leading-relaxed">
            {t(soundtrack.instruments)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleHallMusic}
            aria-pressed={musicPlaying}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border transition-colors cursor-pointer ${
              musicPlaying
                ? 'bg-[#C5A46D] border-[#C5A46D] text-[#151515]'
                : 'bg-[#1b1a18] border-[#C5A46D]/45 text-[#F5F1E8] hover:border-[#C5A46D]'
            }`}
          >
            {musicPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>
              {musicPlaying
                ? isAr
                  ? 'إيقاف مؤقت'
                  : 'Pause'
                : isAr
                  ? 'تشغيل المقطوعة'
                  : 'Play Score'}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleMusicMute}
            aria-pressed={musicMuted}
            aria-label={isAr ? 'كتم أو إلغاء كتم الصوت' : 'Toggle mute'}
            className="w-10 h-10 flex items-center justify-center border border-[#C5A46D]/30 bg-[#1b1a18] text-[#D8C8A8] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer"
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
            aria-label={isAr ? 'مستوى الصوت' : 'Volume'}
            className="w-24 accent-[#C5A46D] cursor-pointer"
          />

          <span className="text-xs text-[#9E9689] tabular-nums" dir="ltr">
            {formatAudioTime(musicCurrentTime)} / {formatAudioTime(displayDuration)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Local Audio Guide */}
        <div className="bg-[#252525] border border-[#C5A46D]/18 p-6 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#C5A46D]">
              <Headphones className="w-4 h-4" />
              <span>{isAr ? 'مشغل صوت محلي' : 'Local Audio Guide'}</span>
            </div>
            <h4 className="text-lg font-semibold text-[#F5F1E8]">
              {t(hall.mediaSlot.audioTitle)}
            </h4>
          </div>

          {hasAudio && hall.mediaSlot.localAudioPath ? (
            <audio
              controls
              preload="none"
              className="w-full"
              onPlay={pauseHallMusic}
            >
              <source src={hall.mediaSlot.localAudioPath} />
            </audio>
          ) : (
            <div className="bg-[#1b1a18] border border-dashed border-[#C5A46D]/25 p-4 text-sm text-[#D8C8A8]/85 leading-relaxed">
              {isAr
                ? 'لم يُضف ملف صوتي محلي لهذه القاعة بعد. سيُفعّل المشغل تلقائياً فور وضع التسجيل الصوتي الموثق داخل مجلد الوسائط.'
                : 'No local audio file is bound to this hall yet. The native player activates automatically once a verified narration file is added.'}
            </div>
          )}
        </div>

        {/* Local Video Brief */}
        <div className="bg-[#252525] border border-[#C5A46D]/18 p-6 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#C5A46D]">
              <Film className="w-4 h-4" />
              <span>{isAr ? 'مشغل فيديو محلي' : 'Local Video Brief'}</span>
            </div>
            <h4 className="text-lg font-semibold text-[#F5F1E8]">
              {t(hall.mediaSlot.videoTitle)}
            </h4>
          </div>

          {hasVideo && hall.mediaSlot.localVideoPath ? (
            <video
              controls
              preload="none"
              className="w-full aspect-video bg-black"
              onPlay={pauseHallMusic}
            >
              <source src={hall.mediaSlot.localVideoPath} />
            </video>
          ) : (
            <div className="bg-[#1b1a18] border border-dashed border-[#C5A46D]/25 p-4 text-sm text-[#D8C8A8]/85 leading-relaxed">
              {isAr
                ? 'لم يُضف مقطع مرئي محلي لهذه القاعة بعد. المساحة مهيأة لعرض فيديو تعليمي عالي الدقة دون الاعتماد على منصات خارجية.'
                : 'No local video file is attached to this hall yet. This frame is prepared for an offline educational film without external embeds.'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
