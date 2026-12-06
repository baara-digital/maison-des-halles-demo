import { useState } from 'react';
import type { PhotoAsset } from '../data/restaurantData';

interface CroppedPhotoProps {
  photo: PhotoAsset;
  className?: string;
  hoverZoom?: boolean;
  kenBurns?: boolean;
  loading?: 'eager' | 'lazy';
}

/**
 * Renders only the clean [topPct, bottomPct] sub-band of a 9:20 mobile screenshot
 * so that Google Maps bars, review overlays, and margins can never appear on any
 * viewport aspect ratio (portrait mobile or widescreen desktop).
 */
export function CroppedPhoto({
  photo,
  className = '',
  hoverZoom = false,
  kenBurns = false,
  loading = 'lazy',
}: CroppedPhotoProps) {
  const [hasError, setHasError] = useState(false);

  const [topPct, bottomPct] = photo.cropBand ?? [26, 66];
  const bandHeightRatio = (bottomPct - topPct) / 100;
  // Source screenshots are ~9:20 (aspect = 0.45)
  const cleanAspect = 0.45 / bandHeightRatio;
  const imgHeightPercent = (1 / bandHeightRatio) * 100;
  const imgTopPercent = -(topPct / (bottomPct - topPct)) * 100;

  return (
    <div
      style={{ containerType: 'size' }}
      className={`relative overflow-hidden bg-[#141210] ${className}`}
    >
      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#141210] border border-[#C9A25E]/25">
          <span className="font-serif text-lg text-[#C9A25E]">{photo.alt}</span>
          <span className="mt-2 text-xs tracking-widest uppercase text-[#F5F0E8]/70">
            La Maison des Halles · Tours
          </span>
        </div>
      ) : (
        <div
          style={{
            width: `max(100cqw, calc(100cqh * ${cleanAspect.toFixed(4)}))`,
            height: `max(100cqh, calc(100cqw / ${cleanAspect.toFixed(4)}))`,
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden"
        >
          <div
            className={`relative w-full h-full ${
              hoverZoom
                ? 'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]'
                : ''
            }`}
          >
            <div className={`relative w-full h-full ${kenBurns ? 'animate-ken-burns' : ''}`}>
            <img
              src={photo.src}
              alt={photo.alt}
              loading={loading}
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              style={{
                height: `${imgHeightPercent.toFixed(2)}%`,
                top: `${imgTopPercent.toFixed(2)}%`,
              }}
              className="absolute left-0 w-full max-w-none select-none pointer-events-none"
            />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
