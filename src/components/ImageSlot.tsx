import type { ReactNode } from 'react';

export interface ImageSlotProps {
  src?: string;
  alt: string;
  gradientClass: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  children?: ReactNode;
}

/**
 * Reusable image container that renders a palette gradient when no photo src is provided,
 * allowing real photography to be dropped in later without layout changes.
 */
export function ImageSlot({
  src,
  alt,
  gradientClass,
  className = '',
  imgClassName = 'object-center',
  loading = 'lazy',
  children,
}: ImageSlotProps) {
  return (
    <div
      className={`relative overflow-hidden ${src ? 'bg-blush' : gradientClass} ${className}`.trim()}
      role={src ? undefined : 'img'}
      aria-label={src ? undefined : alt}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className={`h-full w-full object-cover ${imgClassName}`.trim()}
          loading={loading}
        />
      ) : null}
      {children}
    </div>
  );
}
