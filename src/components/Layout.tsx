import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Mail, Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'motion/react';
import { INTEGRATION_CONFIG } from '../config/integrations';
import { CREATIVE_CATEGORIES, NAV_ITEMS, SITE_META } from '../data/siteContent';
import { BrandMark } from './BrandMark';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      setScrolled(latest > 24);
    });
    return () => unsubscribe();
  }, [scrollY]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const configuredSocials = INTEGRATION_CONFIG.socialLinks.filter((item) => Boolean(item.url));

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-background)] text-[var(--color-text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--color-accent)] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[var(--color-platinum)]"
      >
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[var(--color-border)] bg-[var(--color-primary)]/95 shadow-lg shadow-black/30 backdrop-blur-md'
            : 'border-b border-[var(--color-border)]/70 bg-[var(--color-primary)]/85 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[70px] sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg pr-2 transition-opacity duration-200 hover:opacity-90"
          >
            <BrandMark className="h-10 w-10 sm:h-11 sm:w-11" />
            <div className="leading-none">
              <span className="block font-display text-sm font-bold tracking-tight text-[var(--color-platinum)] sm:text-base">
                {SITE_META.name}
              </span>
              <span className="mt-1 hidden text-[10px] font-semibold tracking-[0.18em] uppercase text-[var(--color-silver)] sm:block">
                {SITE_META.tagline}
              </span>
            </div>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative inline-flex min-h-[40px] cursor-pointer items-center whitespace-nowrap rounded-full px-3 py-2 text-xs font-medium tracking-wide transition-colors duration-200 xl:px-3.5 xl:text-sm ${
                    isActive
                      ? 'text-[var(--color-platinum)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-platinum)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.shortLabel ?? item.label}</span>
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 left-3 right-3 h-0.5 rounded-full bg-[var(--color-accent)]"
                      />
                    ) : null}
                  </>
                )}
              </NavLink>
            ))}

            <NavLink
              to="/join"
              className={({ isActive }) =>
                `ml-3 inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-200 xl:px-5 xl:text-sm ${
                  isActive
                    ? 'bg-[var(--color-accent-hover)] text-[var(--color-platinum)] ring-1 ring-[var(--color-platinum)]/40'
                    : 'bg-[var(--color-accent)] text-[var(--color-platinum)] hover:bg-[var(--color-accent-hover)]'
                }`
              }
            >
              <span>Join Our Community</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </NavLink>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/join"
              className="hidden min-h-[40px] cursor-pointer items-center rounded-full bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-[var(--color-platinum)] hover:bg-[var(--color-accent-hover)] sm:inline-flex"
            >
              Join Community
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-platinum)] transition-colors duration-200 hover:border-[var(--color-silver)]"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen ? (
            <motion.div
              id="mobile-navigation-drawer"
              initial={prefersReduced ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-surface)] lg:hidden"
            >
              <nav
                aria-label="Mobile navigation"
                className="mx-auto max-w-7xl divide-y divide-[var(--color-border)]/70 px-4 py-3 sm:px-6"
              >
                {NAV_ITEMS.map((item, idx) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex min-h-[48px] cursor-pointer items-center justify-between py-2.5 text-base font-medium transition-colors duration-200 ${
                        isActive
                          ? 'text-[var(--color-platinum)]'
                          : 'text-[var(--color-text-secondary)] hover:text-[var(--color-platinum)]'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="flex items-center gap-3">
                          <span className="font-display text-xs text-[var(--color-bronze)]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        {isActive ? (
                          <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
                        ) : null}
                      </>
                    )}
                  </NavLink>
                ))}
                <div className="pt-4 pb-2">
                  <NavLink
                    to="/join"
                    className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-[var(--color-platinum)] hover:bg-[var(--color-accent-hover)]"
                  >
                    <span>Join Our Community</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </NavLink>
                </div>
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-[var(--color-border)] bg-[var(--color-primary)] text-[var(--color-text-primary)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-12 border-b border-[var(--color-border)] pb-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Link to="/" className="inline-flex cursor-pointer items-center gap-3">
                <BrandMark className="h-14 w-14" />
                <div>
                  <span className="block font-display text-lg font-bold text-[var(--color-platinum)]">
                    {SITE_META.name}
                  </span>
                  <span className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--color-silver)]">
                    {SITE_META.tagline}
                  </span>
                </div>
              </Link>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--color-text-secondary)]">
                A home for artists, designers, musicians, photographers, filmmakers, writers,
                performers, fashion creatives, content creators, and creative technologists.
              </p>
              <div className="mt-6">
                <Link
                  to="/join"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-platinum)] transition-colors duration-200 hover:bg-[var(--color-accent-hover)]"
                >
                  <span>Join Our Community</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h2 className="font-display text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-silver)]">
                Navigation
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[...NAV_ITEMS.slice(0, 6), { label: 'Join Our Community', to: '/join' }, NAV_ITEMS[6]].map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-flex min-h-[30px] cursor-pointer items-center text-[var(--color-text-secondary)] transition-colors duration-200 hover:text-[var(--color-platinum)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h2 className="font-display text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-silver)]">
                Creative Categories
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-2 text-sm">
                {CREATIVE_CATEGORIES.slice(0, 6).map((cat) => (
                  <li key={cat.id}>
                    <Link
                      to={`/creatives?category=${cat.id}`}
                      className="inline-flex min-h-[28px] cursor-pointer items-center text-[var(--color-text-secondary)] transition-colors duration-200 hover:text-[var(--color-platinum)]"
                    >
                      {cat.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/creatives"
                    className="inline-flex items-center gap-1 pt-1 text-xs font-semibold tracking-wider uppercase text-[var(--color-silver)] hover:text-[var(--color-accent)]"
                  >
                    <span>Explore All 10 Fields</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h2 className="font-display text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-silver)]">
                Contact &amp; Socials
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="flex items-center gap-2.5 break-all text-[var(--color-silver)] transition-colors duration-200 hover:text-[var(--color-platinum)]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                  <span>{SITE_META.email}</span>
                </a>
                <a
                  href={SITE_META.phoneHref}
                  className="flex items-center gap-2.5 text-[var(--color-silver)] transition-colors duration-200 hover:text-[var(--color-platinum)]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                  <span>{SITE_META.phoneDisplay} (Phone / WhatsApp)</span>
                </a>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-bronze)]">
                  Social Channels
                </p>
                {configuredSocials.length > 0 ? (
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {configuredSocials.map((social) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-full border border-[var(--color-border)] px-3.5 py-1.5 text-xs font-medium text-[var(--color-silver)] hover:border-[var(--color-silver)] hover:text-[var(--color-platinum)]"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-xs text-[var(--color-text-secondary)]">
                    Social links are configurable via <code className="text-[var(--color-silver)]">VITE_SOCIAL_*</code>. Reach us directly via{' '}
                    <Link to="/contact" className="underline underline-offset-4 hover:text-[var(--color-platinum)]">
                      Contact Us
                    </Link>
                    .
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 text-xs text-[var(--color-text-secondary)] sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {new Date().getFullYear()} {SITE_META.name}. All rights reserved.
            </p>
            <p className="font-serif-editorial text-sm italic text-[var(--color-silver)]">
              {SITE_META.footerMotto} &mdash;{' '}
              <span className="not-italic font-display font-semibold text-[var(--color-platinum)]">
                Your Creativity Has a Place Here!
              </span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
