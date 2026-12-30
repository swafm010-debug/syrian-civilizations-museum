import type { HallSlug, LocalizedText } from '../types/museum';

export interface HallSoundtrackMeta {
  hallId: HallSlug;
  audioPath: string;
  title: LocalizedText;
  instruments: LocalizedText;
  expectedSeconds: number;
}

export const HALL_SOUNDTRACKS: Record<HallSlug, HallSoundtrackMeta> = {
  ebla: {
    hallId: 'ebla',
    audioPath: './assets/audio/hall-ebla.mp3',
    title: {
      ar: 'مقطوعة قاعة إيبلا الأصلية',
      en: 'Kingdom of Ebla Original Score',
    },
    instruments: {
      ar: 'قصة البلاط والكتابة المسمارية — ألحان وترية وهوائية قديمة',
      en: 'Royal archives & cuneiform court — ancient strings and woodwinds',
    },
    expectedSeconds: 65,
  },
  ugarit: {
    hallId: 'ugarit',
    audioPath: './assets/audio/hall-ugarit.mp3',
    title: {
      ar: 'مقطوعة قاعة أوغاريت الأصلية',
      en: 'Kingdom of Ugarit Original Score',
    },
    instruments: {
      ar: 'نسيم المتوسط والأبجدية الأولى — قيثارة وأصداء متوسطية',
      en: 'Mediterranean coast & first alphabet — lyre and maritime resonance',
    },
    expectedSeconds: 65,
  },
  mari: {
    hallId: 'mari',
    audioPath: './assets/audio/hall-mari.mp3',
    title: {
      ar: 'مقطوعة قاعة ماري الأصلية',
      en: 'Kingdom of Mari Original Score',
    },
    instruments: {
      ar: 'ضفاف الفرات والقصر الملكي — ناي دافئ ووتريات رخيمة',
      en: 'Euphrates riverbanks & royal palace — warm reeds and strings',
    },
    expectedSeconds: 64,
  },
  palmyra: {
    hallId: 'palmyra',
    audioPath: './assets/audio/hall-palmyra.mp3',
    title: {
      ar: 'مقطوعة قاعة تدمر الأصلية',
      en: 'Palmyra Ancient Cities Original Score',
    },
    instruments: {
      ar: 'قوافل البادية والأعمدة الخالدة — إيقاعات شرقية وأوتار صحراوية',
      en: 'Desert caravans & grand colonnade — eastern strings and ambience',
    },
    expectedSeconds: 62,
  },
  'roman-byzantine': {
    hallId: 'roman-byzantine',
    audioPath: './assets/audio/hall-roman-byzantine.mp3',
    title: {
      ar: 'مقطوعة قاعة سورية الرومانية والبيزنطية',
      en: 'Roman & Byzantine Syria Original Score',
    },
    instruments: {
      ar: 'قيثارة عتيقة، ناي دافئ، وتريات كلاسيكية وإيقاع تاريخي خفيف',
      en: 'Ancient lyre, warm woodwind flute, classic strings & gentle frame percussion',
    },
    expectedSeconds: 65,
  },
  islamic: {
    hallId: 'islamic',
    audioPath: './assets/audio/hall-islamic.mp3',
    title: {
      ar: 'مقطوعة قاعة سورية في العصور الإسلامية',
      en: 'Islamic-Era Syria Original Score',
    },
    instruments: {
      ar: 'عود عربي أصيل، قانون رقيق، ناي تعبيري وإيقاع تراثي ناعم',
      en: 'Authentic Arabic oud, delicate qanun, expressive ney & soft frame drum',
    },
    expectedSeconds: 65,
  },
  heritage: {
    hallId: 'heritage',
    audioPath: './assets/audio/hall-syrian-heritage.mp3',
    title: {
      ar: 'مقطوعة قاعة التراث السوري عبر العصور',
      en: 'Syrian Heritage Original Score',
    },
    instruments: {
      ar: 'عود دافئ وبزق، ناي، قانون مزخرف وإيقاع شامي تراثي',
      en: 'Warm oud and buzuq, ney flute, qanun ornaments & Levantine percussion',
    },
    expectedSeconds: 65,
  },
};

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
