import { useEffect, useRef, useState } from 'react';
import { MUSEUM_IMAGES } from '../data/assets';
import type { MediaAssetKey } from '../types/museum';
import { HeritagePlateSvg } from './HeritagePlateSvg';

interface SafeImageProps {
  imageKey: MediaAssetKey;
  alt: string;
  className?: string;
  containerClassName?: string;
  eager?: boolean;
}

export function SafeImage({
  imageKey,
  alt,
  className = '',
  containerClassName = '',
  eager = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setHasError(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [imageKey]);

  if (imageKey === 'heritagePlate' || hasError) {
    return (
      <div className={`relative overflow-hidden ${containerClassName}`}>
        <HeritagePlateSvg />
      </div>
    );
  }

  const src = MUSEUM_IMAGES[imageKey];

  return (
    <div className={`relative overflow-hidden bg-[#1e1d1b] ${containerClassName}`}>
      {!loaded && (
        <div
          className="absolute inset-0 bg-[#22201d] animate-pulse"
          aria-hidden="true"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
