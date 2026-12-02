import logoSrc from '../logo.png';

interface BrandMarkProps {
  className?: string;
  alt?: string;
}

export function BrandMark({ className = 'h-10 w-10', alt = '' }: BrandMarkProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--color-primary)] ring-1 ring-[var(--color-border)] shadow-sm ${className}`}
      aria-hidden={alt === '' ? true : undefined}
    >
      <img
        src={logoSrc}
        alt={alt}
        decoding="async"
        className="h-full w-full rounded-full object-cover"
      />
    </span>
  );
}
