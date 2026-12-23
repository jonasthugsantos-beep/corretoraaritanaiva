import React, { useEffect, useState } from 'react';
import { Building2 } from 'lucide-react';
import { getLocalFallbackImageUrl, normalizeAssetImageUrl } from '../data/seedData.ts';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export const SafeImage: React.FC<SafeImageProps> = React.memo(({
  src,
  alt,
  className = '',
  fallbackLabel,
  priority = false,
}) => {
  const primarySrc = normalizeAssetImageUrl(src);
  const [currentSrc, setCurrentSrc] = useState(primarySrc);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const next = normalizeAssetImageUrl(src);
    setCurrentSrc((prev) => (prev === next ? prev : next));
    setFailed(false);
  }, [src]);

  const handleError = () => {
    const localBackup = getLocalFallbackImageUrl(currentSrc);
    if (localBackup && currentSrc !== localBackup) {
      setCurrentSrc(localBackup);
      return;
    }
    setFailed(true);
  };

  if (!currentSrc || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#181E25] via-[#232B34] to-[#333D48] text-[#FAF9F6] p-6 text-center ${className}`}
      >
        <Building2 className="w-8 h-8 text-[#BE1E22] mb-2" strokeWidth={1.5} />
        <span className="font-serif text-sm text-[#FAF9F6]/90 max-w-[220px] leading-snug">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
    />
  );
});
