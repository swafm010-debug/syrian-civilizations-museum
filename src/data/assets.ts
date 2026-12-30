import heroImg from '../assets/images/hero_syrian_heritage_1798437848476.jpg';
import eblaImg from '../assets/images/hall_ebla_tablets_1798437847862.jpg';
import ugaritImg from '../assets/images/hall_ugarit_coastal_1798437848758.jpg';
import mariImg from '../assets/images/hall_mari_temple_1798437849432.jpg';
import romanByzantineImg from '../assets/images/hall_roman_byzantine_1798437849219.jpg';
import islamicImg from '../assets/images/hall_islamic_heritage_1798437849383.jpg';
import type { MediaAssetKey } from '../types/museum';

/**
 * Bundled visual assets imported via ES modules so Vite rewrites paths cleanly
 * for both root hosting and GitHub Pages subpaths.
 */
export const MUSEUM_IMAGES: Record<Exclude<MediaAssetKey, 'heritagePlate'>, string> = {
  hero: heroImg,
  ebla: eblaImg,
  ugarit: ugaritImg,
  mari: mariImg,
  palmyra: heroImg,
  romanByzantine: romanByzantineImg,
  islamic: islamicImg,
};
