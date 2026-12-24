import { useState, type CSSProperties } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  style?: CSSProperties;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  style,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-surface-tint text-ink-muted p-6 text-center ${className}`}
        style={style}
      >
        <ImageOff className="w-8 h-8 mb-3 opacity-60" strokeWidth={1.5} />
        <p className="text-sm font-medium leading-relaxed max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      style={style}
    />
  );
}
