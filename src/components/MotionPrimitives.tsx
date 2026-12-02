import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  buildUnsplashSrc,
  buildUnsplashSrcSet,
  type PhotoAsset,
} from '../data/siteContent';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  yOffset = 22,
}: EditorialRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

export function ParallaxFrame({
  children,
  className = '',
  offset = 24,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      {prefersReduced ? (
        children
      ) : (
        <motion.div style={{ y }} className="h-full w-full">
          {children}
        </motion.div>
      )}
    </div>
  );
}

interface ResponsivePhotoProps {
  photo: PhotoAsset;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  showCaption?: boolean;
  captionText?: string;
}

export function ResponsivePhoto({
  photo,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  priority = false,
  className = '',
  imgClassName = '',
  aspectClassName = 'aspect-[4/3]',
  showCaption = false,
  captionText,
}: ResponsivePhotoProps) {
  const resolvedSrc = photo.localSrc ?? buildUnsplashSrc(photo.baseUrl, priority ? 1200 : 900);
  const resolvedSrcSet = photo.localSrc ? undefined : buildUnsplashSrcSet(photo.baseUrl);
  const positionClass = photo.objectPosition === 'top' ? 'object-top' : 'object-center';

  return (
    <figure className={`group relative overflow-hidden bg-[var(--color-surface)] ${aspectClassName} ${className}`}>
      <img
        src={resolvedSrc}
        srcSet={resolvedSrcSet}
        sizes={resolvedSrcSet ? sizes : undefined}
        alt={photo.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={`h-full w-full object-cover ${positionClass} transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${imgClassName}`}
      />
      {showCaption ? (
        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 pb-3 pt-10">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--color-platinum)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
            <span>{captionText ?? photo.disciplineLabel}</span>
          </span>
        </figcaption>
      ) : null}
    </figure>
  );
}
