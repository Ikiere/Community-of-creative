import { useDeferredValue, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ActionLink, EditorialCtaBand, EditorialPageHero, usePageMeta } from '../components/EditorialUI';
import { EditorialReveal, ResponsivePhoto } from '../components/MotionPrimitives';
import {
  CREATIVES_CONTENT,
  CREATIVE_CATEGORIES,
  CREATIVE_PHOTOS,
  type CreativeCategory,
} from '../data/siteContent';

export function CreativesPage() {
  usePageMeta(
    'Our Creatives',
    'Explore all ten creative disciplines across visual arts, design, photography, film, writing, performing arts, music, fashion, media, crafts, and technology.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CreativeCategory | null>(() => {
    const paramId = searchParams.get('category');
    return CREATIVE_CATEGORIES.find((cat) => cat.id === paramId) ?? null;
  });

  const deferredSearch = useDeferredValue(searchTerm.trim().toLowerCase());
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!selectedCategory) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCategory(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedCategory]);

  const filteredCategories = deferredSearch
    ? CREATIVE_CATEGORIES.filter(
        (cat) =>
          cat.title.toLowerCase().includes(deferredSearch) ||
          cat.description.toLowerCase().includes(deferredSearch) ||
          cat.disciplines.some((d) => d.toLowerCase().includes(deferredSearch))
      )
    : CREATIVE_CATEGORIES;

  const openCategory = (category: CreativeCategory) => {
    setSelectedCategory(category);
    setSearchParams({ category: category.id }, { replace: true });
  };

  const closeCategory = () => {
    setSelectedCategory(null);
    if (searchParams.has('category')) {
      setSearchParams({}, { replace: true });
    }
  };

  return (
    <>
      <EditorialPageHero
        eyebrow={CREATIVES_CONTENT.title}
        headline={CREATIVES_CONTENT.heading}
        paragraphs={[CREATIVES_CONTENT.intro]}
        photo={CREATIVE_PHOTOS.painterStudio}
        theme="dark"
      />

      {/* Interactive Creative Directory — Warm Off-White Magazine Gallery */}
      <section className="bg-[var(--color-paper)] text-[var(--color-ink)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col gap-5 border-b border-[var(--color-paper-border)] pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-accent)]">
                Creative Directory
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
                Ten Creative Fields. One Community.
              </h2>
              <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                Showing {filteredCategories.length} of {CREATIVE_CATEGORIES.length} categories
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <label htmlFor="creatives-filter" className="sr-only">
                Filter creative categories or roles
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]"
                aria-hidden="true"
              />
              <input
                id="creatives-filter"
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search e.g. Photographers, DJs, Drone..."
                className="min-h-[44px] w-full rounded-full border border-[var(--color-paper-border)] bg-white py-2.5 pl-10 pr-9 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/60 focus:border-[var(--color-ink)]"
              />
              {searchTerm ? (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  aria-label="Clear search filter"
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          {filteredCategories.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-[var(--color-paper-border)] bg-white p-10 text-center">
              <p className="font-display text-xl font-bold text-[var(--color-ink)]">
                No matching category found for &ldquo;{searchTerm}&rdquo;
              </p>
              <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
                {CREATIVES_CONTENT.closing} You can choose &ldquo;Other&rdquo; when registering!
              </p>
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center rounded-full bg-[var(--color-ink)] px-6 py-2 text-sm font-semibold text-[var(--color-platinum)] hover:bg-[var(--color-accent)]"
              >
                Show All 10 Categories
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {filteredCategories.map((category, idx) => (
                <EditorialReveal key={category.id} delay={Math.min(idx * 0.04, 0.25)}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--color-paper-border)] bg-white transition-shadow duration-300 hover:shadow-xl">
                    <ResponsivePhoto
                      photo={category.photo}
                      sizes="(max-width: 768px) 100vw, 48vw"
                      aspectClassName="aspect-[16/10]"
                    />
                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-serif-editorial text-lg italic text-[var(--color-accent)]">
                            {category.number}
                          </span>
                          <span className="text-xs font-semibold tracking-wider uppercase text-[var(--color-ink-muted)]">
                            {category.disciplines.length} Disciplines
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-2xl font-bold text-[var(--color-ink)]">
                          {category.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
                          {category.description}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-[var(--color-paper-border)] pt-4">
                        <button
                          type="button"
                          onClick={() => openCategory(category)}
                          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]"
                        >
                          <span>Explore Category</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <ActionLink
                          to={`/join?category=${encodeURIComponent(category.description.replace(/\.$/, ''))}`}
                          variant="outline-dark"
                          className="!min-h-[38px] !px-4 !py-1.5 !text-xs"
                          showArrow={false}
                        >
                          Join This Field
                        </ActionLink>
                      </div>
                    </div>
                  </article>
                </EditorialReveal>
              ))}
            </div>
          )}

          <div className="mt-14 rounded-3xl bg-[var(--color-paper-warm)] px-6 py-10 text-center sm:px-10">
            <p className="font-serif-editorial text-2xl italic text-[var(--color-ink)] sm:text-3xl">
              {CREATIVES_CONTENT.closing}
            </p>
            <div className="mt-6">
              <ActionLink to="/join" variant="accent">
                JOIN OUR COMMUNITY
              </ActionLink>
            </div>
          </div>
        </div>
      </section>

      {/* Category Explorer Modal */}
      <AnimatePresence>
        {selectedCategory ? (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="category-modal-title"
            onClick={closeCategory}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[var(--color-paper-border)] bg-[var(--color-paper)] text-[var(--color-ink)] shadow-2xl"
            >
              <ResponsivePhoto
                photo={selectedCategory.photo}
                sizes="(max-width: 768px) 100vw, 672px"
                aspectClassName="aspect-[16/9]"
                priority
              />
              <button
                type="button"
                onClick={closeCategory}
                aria-label="Close category details"
                className="absolute right-4 top-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/75 text-[var(--color-platinum)] transition-colors hover:bg-[var(--color-accent)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="p-6 sm:p-8">
                <p className="font-serif-editorial text-base italic text-[var(--color-accent)]">
                  Category {selectedCategory.number}
                </p>
                <h3
                  id="category-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-[var(--color-ink)] sm:text-3xl"
                >
                  {selectedCategory.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
                  {selectedCategory.description}
                </p>

                <div className="mt-6">
                  <p className="text-xs font-bold tracking-[0.16em] uppercase text-[var(--color-ink-muted)]">
                    Included Disciplines
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedCategory.disciplines.map((d) => (
                      <span
                        key={d}
                        className="rounded-full border border-[var(--color-paper-border)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[var(--color-ink)]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--color-paper-border)] pt-6">
                  <ActionLink
                    to={`/join?category=${encodeURIComponent(selectedCategory.description.replace(/\.$/, ''))}`}
                    variant="accent"
                  >
                    Join Under This Category
                  </ActionLink>
                  <button
                    type="button"
                    onClick={closeCategory}
                    className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full px-4 py-2 text-sm font-semibold text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <EditorialCtaBand />
    </>
  );
}
