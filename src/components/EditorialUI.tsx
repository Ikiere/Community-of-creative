import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { HOME_CONTENT, type PhotoAsset } from '../data/siteContent';
import { BrandMark } from './BrandMark';
import { EditorialReveal, ResponsivePhoto } from './MotionPrimitives';

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} | Community of Creatives`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
  }, [title, description]);
}

interface ActionLinkProps {
  to: string;
  children: ReactNode;
  variant?: 'accent' | 'dark' | 'light' | 'outline-dark' | 'outline-light';
  className?: string;
  showArrow?: boolean;
}

export function ActionLink({
  to,
  children,
  variant = 'accent',
  className = '',
  showArrow = true,
}: ActionLinkProps) {
  const prefersReduced = useReducedMotion();
  const styles =
    variant === 'accent'
      ? 'bg-[var(--color-accent)] text-[var(--color-platinum)] border border-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] hover:border-[var(--color-accent-hover)]'
      : variant === 'dark'
        ? 'bg-[var(--color-primary)] text-[var(--color-platinum)] border border-[var(--color-primary)] hover:bg-[var(--color-surface-elevated)]'
        : variant === 'light'
          ? 'bg-[var(--color-platinum)] text-[var(--color-primary)] border border-[var(--color-platinum)] hover:bg-[var(--color-silver)]'
          : variant === 'outline-dark'
            ? 'bg-transparent text-[var(--color-ink)] border border-[var(--color-ink)]/30 hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-platinum)]'
            : 'bg-transparent text-[var(--color-platinum)] border border-[var(--color-silver)]/35 hover:border-[var(--color-platinum)] hover:bg-[var(--color-platinum)] hover:text-[var(--color-primary)]';

  return (
    <motion.div
      whileHover={prefersReduced ? undefined : { y: -1 }}
      whileTap={prefersReduced ? undefined : { scale: 0.985 }}
      className="inline-block"
    >
      <Link
        to={to}
        className={`group inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-200 ${styles} ${className}`}
      >
        <span>{children}</span>
        {showArrow ? (
          <ArrowUpRight
            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        ) : null}
      </Link>
    </motion.div>
  );
}

interface EditorialPageHeroProps {
  eyebrow: string;
  headline: string;
  italicEmphasis?: string;
  paragraphs: readonly string[];
  photo: PhotoAsset;
  theme?: 'dark' | 'light';
  actions?: ReactNode;
}

export function EditorialPageHero({
  eyebrow,
  headline,
  italicEmphasis,
  paragraphs,
  photo,
  theme = 'dark',
  actions,
}: EditorialPageHeroProps) {
  const isLight = theme === 'light';
  const bgClass = isLight
    ? 'bg-[var(--color-paper)] text-[var(--color-ink)] border-[var(--color-paper-border)]'
    : 'bg-[var(--color-background)] text-[var(--color-platinum)] border-[var(--color-border)]';
  const bodyColor = isLight ? 'text-[var(--color-ink-muted)]' : 'text-[var(--color-text-secondary)]';

  return (
    <section className={`border-b ${bgClass}`}>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:py-20">
        <div className="lg:col-span-7">
          <EditorialReveal>
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase">
              <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
              <span className={isLight ? 'text-[var(--color-ink-muted)]' : 'text-[var(--color-silver)]'}>
                {eyebrow}
              </span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-bold leading-[1.06] sm:text-5xl lg:text-6xl">
              {headline}
              {italicEmphasis ? (
                <>
                  {' '}
                  <span className="font-serif-editorial font-medium italic text-[var(--color-accent)]">
                    {italicEmphasis}
                  </span>
                </>
              ) : null}
            </h1>
            <div className={`mt-6 max-w-2xl space-y-4 text-base leading-relaxed sm:text-lg ${bodyColor}`}>
              {paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {actions ? <div className="mt-8 flex flex-wrap items-center gap-4">{actions}</div> : null}
          </EditorialReveal>
        </div>

        <div className="lg:col-span-5">
          <EditorialReveal delay={0.12}>
            <div className="relative">
              <ResponsivePhoto
                photo={photo}
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                aspectClassName="aspect-[4/5] rounded-2xl"
                showCaption
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -left-3 -z-10 h-24 w-24 rounded-full border border-[var(--color-accent)]/50"
              />
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}

interface EditorialCtaBandProps {
  headline?: string;
  supporting?: string;
  primaryTo?: string;
  primaryLabel?: string;
  secondaryTo?: string;
  secondaryLabel?: string;
}

export function EditorialCtaBand({
  headline = HOME_CONTENT.joinBannerHeadline,
  supporting = HOME_CONTENT.joinBannerSupporting,
  primaryTo = '/join',
  primaryLabel = 'BECOME A MEMBER',
  secondaryTo = '/contact',
  secondaryLabel = "Let's Connect",
}: EditorialCtaBandProps) {
  return (
    <section className="bg-[var(--color-primary)] text-[var(--color-platinum)]">
      <div className="editorial-divider h-px w-full opacity-60" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <EditorialReveal>
          <div className="relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-bl-full bg-[var(--color-accent)] opacity-15"
            />
            <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3.5">
                  <BrandMark className="h-12 w-12" />
                  <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] uppercase text-[var(--color-silver)]">
                    <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
                    <span>Different Talents. One Vision.</span>
                  </p>
                </div>
                <h2 className="mt-4 font-display text-3xl font-bold leading-[1.06] text-[var(--color-platinum)] sm:text-5xl">
                  {headline}
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
                  {supporting}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-end">
                <ActionLink to={primaryTo} variant="accent">
                  {primaryLabel}
                </ActionLink>
                {secondaryTo && secondaryLabel ? (
                  <ActionLink to={secondaryTo} variant="outline-light" showArrow={false}>
                    {secondaryLabel}
                  </ActionLink>
                ) : null}
              </div>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
