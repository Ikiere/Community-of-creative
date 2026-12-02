import logoSrc from '../logo.png';

interface BrandMarkProps {
  className?: string;
  alt?: string;
}

export function BrandMark({ className = 'h-10 w-10', alt = '' }: BrandMarkProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--color-platinum)] p-0.5 ring-1 ring-[var(--color-silver)]/40 shadow-sm ${className}`}
      aria-hidden={alt === '' ? true : undefined}
    >
      <img
        src={logoSrc}
        alt={alt}
        decoding="async"
        className="h-full w-full rounded-full object-contain"
      />
    </span>
  );
}
