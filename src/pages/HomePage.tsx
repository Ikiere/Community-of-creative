import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ActionLink, EditorialCtaBand, usePageMeta } from '../components/EditorialUI';
import { EditorialReveal, ParallaxFrame, ResponsivePhoto } from '../components/MotionPrimitives';
import { YouTubeShowcase } from '../components/YouTubeShowcase';
import {
  CREATIVE_CATEGORIES,
  CREATIVE_PHOTOS,
  EVENTS_CONTENT,
  HERO_COLLAGE_PHOTOS,
  HOME_CONTENT,
  OPPORTUNITIES_CONTENT,
  TRAINING_CONTENT,
} from '../data/siteContent';

export function HomePage() {
  usePageMeta(
    'Community of Creatives — Your Creativity Has a Place Here!',
    'Community of Creatives brings painters, designers, photographers, filmmakers, writers, musicians, performers, fashion creatives, and technologists together.'
  );

  const prefersReduced = useReducedMotion();

  return (
    <>
      {/* 1. ARTISTIC MAGAZINE HERO (Obsidian + Multi-Discipline Photography Collage) */}
      <section className="relative overflow-hidden bg-[var(--color-background)] text-[var(--color-platinum)]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--color-silver)]">
                  {HOME_CONTENT.eyebrow}
                </span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.03] tracking-tight text-[var(--color-platinum)] sm:text-5xl xl:text-6xl">
                YOUR CREATIVITY{' '}
                <span className="font-serif-editorial font-medium italic text-[var(--color-silver)]">
                  HAS A PLACE
                </span>{' '}
                <span className="text-[var(--color-accent)]">HERE!</span>
              </h1>

              <div className="mt-7 max-w-xl space-y-4 text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
                {HOME_CONTENT.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <ActionLink to="/join" variant="accent">
                  Join Our Community
                </ActionLink>
                <ActionLink to="/creatives" variant="outline-light">
                  Explore Our Creatives
                </ActionLink>
              </div>
            </motion.div>
          </div>

          {/* 6-Discipline Overlapping Artistic Photography Collage */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-xl lg:max-w-none"
            >
              {/* Crimson editorial accent ribbon */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-4 hidden h-28 w-28 rounded-full border-2 border-[var(--color-accent)]/60 sm:block"
              />

              <div className="grid grid-cols-12 gap-3 sm:gap-4">
                {/* Painter on canvas */}
                <div className="col-span-7">
                  <ResponsivePhoto
                    photo={HERO_COLLAGE_PHOTOS[0]}
                    priority
                    sizes="(max-width: 768px) 60vw, 28vw"
                    aspectClassName="aspect-[4/5] rounded-2xl shadow-2xl"
                    showCaption
                    captionText="Painting & Fine Art"
                  />
                </div>

                {/* Stacked Fashion + Photographer */}
                <div className="col-span-5 flex flex-col gap-3 pt-4 sm:gap-4 sm:pt-8">
                  <ResponsivePhoto
                    photo={HERO_COLLAGE_PHOTOS[1]}
                    priority
                    sizes="(max-width: 768px) 40vw, 18vw"
                    aspectClassName="aspect-[4/3] rounded-2xl shadow-xl"
                    showCaption
                    captionText="Fashion Design"
                  />
                  <ResponsivePhoto
                    photo={HERO_COLLAGE_PHOTOS[2]}
                    priority
                    sizes="(max-width: 768px) 40vw, 18vw"
                    aspectClassName="aspect-[1/1] rounded-2xl shadow-xl"
                    showCaption
                    captionText="Photography"
                  />
                </div>

                {/* Overlapping Musician + Graphic Designer + Filmmaker */}
                <div className="col-span-4 -mt-3 sm:-mt-6">
                  <ResponsivePhoto
                    photo={HERO_COLLAGE_PHOTOS[3]}
                    priority
                    sizes="(max-width: 768px) 33vw, 15vw"
                    aspectClassName="aspect-[3/4] rounded-2xl ring-4 ring-[var(--color-background)] shadow-2xl"
                    showCaption
                    captionText="Music & Stage"
                  />
                </div>
                <div className="col-span-4 pt-2">
                  <ResponsivePhoto
                    photo={HERO_COLLAGE_PHOTOS[4]}
                    priority
                    sizes="(max-width: 768px) 33vw, 15vw"
                    aspectClassName="aspect-[4/3] rounded-2xl shadow-xl"
                    showCaption
                    captionText="Graphic Design"
                  />
                </div>
                <div className="col-span-4 -mt-2 sm:-mt-4">
                  <ResponsivePhoto
                    photo={HERO_COLLAGE_PHOTOS[5]}
                    priority
                    sizes="(max-width: 768px) 33vw, 15vw"
                    aspectClassName="aspect-[3/4] rounded-2xl ring-4 ring-[var(--color-background)] shadow-2xl"
                    showCaption
                    captionText="Filmmaking"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. WHAT WE DO — Warm Editorial Paper Contrast Band */}
      <section className="bg-[var(--color-paper)] text-[var(--color-ink)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <EditorialReveal>
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-accent)]">
                  {HOME_CONTENT.whatWeDoHeading}
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] text-[var(--color-ink)] sm:text-4xl">
                  {HOME_CONTENT.whatWeDoSubheading}
                </h2>
                <div className="mt-8">
                  <ParallaxFrame className="rounded-2xl" offset={16}>
                    <ResponsivePhoto
                      photo={CREATIVE_PHOTOS.artistWorkbench}
                      sizes="(max-width: 1024px) 100vw, 38vw"
                      aspectClassName="aspect-[4/3] rounded-2xl"
                      showCaption
                      captionText="Studio & Craft"
                    />
                  </ParallaxFrame>
                </div>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-7">
              <EditorialReveal delay={0.1}>
                <ol className="divide-y divide-[var(--color-paper-border)] border-y border-[var(--color-paper-border)]">
                  {HOME_CONTENT.whatWeDoItems.map((item, idx) => (
                    <li
                      key={item.title}
                      className="group flex flex-col gap-2 py-6 transition-colors sm:flex-row sm:items-baseline sm:gap-6"
                    >
                      <span className="font-serif-editorial text-2xl font-medium italic text-[var(--color-accent)] sm:w-12 sm:shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="flex-1">
                        <h3 className="font-display text-xl font-bold text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)] sm:text-2xl">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPLORE CREATIVE FIELDS — Obsidian Photographic Gallery */}
      <section className="bg-[var(--color-surface)] text-[var(--color-platinum)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <EditorialReveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-silver)]">
                  Explore Creative Fields
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] sm:text-5xl">
                  {HOME_CONTENT.exploreFieldsHeading}
                </h2>
              </div>
              <ActionLink to="/creatives" variant="outline-light">
                Open Creative Directory
              </ActionLink>
            </div>
          </EditorialReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CREATIVE_CATEGORIES.map((category, idx) => (
              <EditorialReveal
                key={category.id}
                delay={Math.min(idx * 0.04, 0.25)}
                className={idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''}
              >
                <Link
                  to={`/creatives?category=${category.id}`}
                  className="group relative block h-full overflow-hidden rounded-2xl bg-[var(--color-primary)]"
                >
                  <ResponsivePhoto
                    photo={category.photo}
                    sizes={
                      idx === 0
                        ? '(max-width: 1024px) 100vw, 60vw'
                        : '(max-width: 768px) 100vw, 32vw'
                    }
                    aspectClassName={idx === 0 ? 'aspect-[16/10] sm:aspect-[16/9]' : 'aspect-[4/3]'}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/10 transition-opacity duration-300" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--color-accent)]">
                        {category.number}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[var(--color-platinum)] backdrop-blur-sm transition-colors duration-200 group-hover:bg-[var(--color-accent)]">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-[var(--color-platinum)] sm:text-2xl">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-silver)]">
                      {category.shortDescription}
                    </p>
                  </div>
                </Link>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR PURPOSE — Warm Cream Split Storytelling */}
      <section className="bg-[var(--color-paper-warm)] text-[var(--color-ink)]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-8">
          <div className="lg:col-span-6">
            <EditorialReveal>
              <ResponsivePhoto
                photo={CREATIVE_PHOTOS.danceSpotlight}
                sizes="(max-width: 1024px) 100vw, 48vw"
                aspectClassName="aspect-[4/5] rounded-3xl shadow-xl"
                showCaption
                captionText="Expression & Growth"
              />
            </EditorialReveal>
          </div>
          <div className="lg:col-span-6">
            <EditorialReveal delay={0.1}>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-accent)]">
                Our Purpose
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] text-[var(--color-ink)] sm:text-5xl">
                {HOME_CONTENT.ourPurposeHeading}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
                {HOME_CONTENT.ourPurposeText.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <ActionLink to="/about" variant="dark">
                  Read Our Story
                </ActionLink>
                <ActionLink to="/join" variant="outline-dark" showArrow={false}>
                  Join Us
                </ActionLink>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* 5. TRAINING AND EMPOWERMENT — Deep Charcoal Editorial Spread */}
      <section className="bg-[var(--color-primary)] text-[var(--color-platinum)]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-8">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <EditorialReveal>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-accent)]">
                Training &amp; Empowerment
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] sm:text-5xl">
                {HOME_CONTENT.trainingHeading}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
                {HOME_CONTENT.trainingSummary}
              </p>
              <ul className="mt-7 grid grid-cols-1 gap-3 border-t border-[var(--color-border)] pt-6 text-sm text-[var(--color-silver)] sm:grid-cols-2">
                {TRAINING_CONTENT.focusAreas.slice(0, 6).map((area) => (
                  <li key={area} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ActionLink to="/training" variant="accent">
                  Explore Training Opportunities
                </ActionLink>
              </div>
            </EditorialReveal>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-6">
            <EditorialReveal delay={0.1}>
              <ResponsivePhoto
                photo={CREATIVE_PHOTOS.creativeWorkshop}
                sizes="(max-width: 1024px) 100vw, 48vw"
                aspectClassName="aspect-[4/3] rounded-3xl"
                showCaption
                captionText="Workshops & Mentorship"
              />
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* 6. OPPORTUNITIES — Warm Off-White Editorial Feature */}
      <section className="bg-[var(--color-paper)] text-[var(--color-ink)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <EditorialReveal>
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-accent)]">
                  Opportunities
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] text-[var(--color-ink)] sm:text-4xl">
                  {HOME_CONTENT.opportunitiesHeading}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)]">
                  {OPPORTUNITIES_CONTENT.closing}
                </p>
                <div className="mt-8">
                  <ResponsivePhoto
                    photo={CREATIVE_PHOTOS.studioCollaboration}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    aspectClassName="aspect-[4/3] rounded-2xl"
                    showCaption
                    captionText="Collaborations & Careers"
                  />
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <ActionLink to="/opportunities" variant="dark">
                    Explore Opportunities
                  </ActionLink>
                </div>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-7">
              <EditorialReveal delay={0.1}>
                <div className="divide-y divide-[var(--color-paper-border)] border-y border-[var(--color-paper-border)]">
                  {OPPORTUNITIES_CONTENT.items.map((opp, idx) => (
                    <div
                      key={opp.title}
                      className="flex flex-col gap-1.5 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-serif-editorial text-lg italic text-[var(--color-accent)]">
                          0{idx + 1}
                        </span>
                        <h3 className="font-display text-lg font-bold text-[var(--color-ink)] sm:text-xl">
                          {opp.title}
                        </h3>
                      </div>
                      <p className="text-sm text-[var(--color-ink-muted)] sm:max-w-xs sm:text-right">
                        {opp.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 7. EVENTS — Gallery Triptych */}
      <section className="bg-[var(--color-surface)] text-[var(--color-platinum)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <EditorialReveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-silver)]">
                  Events &amp; Gatherings
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] sm:text-5xl">
                  {HOME_CONTENT.eventsHeading}
                </h2>
              </div>
              <ActionLink to="/events" variant="outline-light">
                Explore Events
              </ActionLink>
            </div>
          </EditorialReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="md:col-span-7">
              <EditorialReveal>
                <Link to="/events" className="group block overflow-hidden rounded-2xl">
                  <ResponsivePhoto
                    photo={CREATIVE_PHOTOS.stageTheatre}
                    sizes="(max-width: 768px) 100vw, 55vw"
                    aspectClassName="aspect-[16/10] rounded-2xl"
                    showCaption
                    captionText="Exhibitions, Showcases & Performances"
                  />
                </Link>
              </EditorialReveal>
            </div>
            <div className="md:col-span-5">
              <EditorialReveal delay={0.08}>
                <Link to="/events" className="group block overflow-hidden rounded-2xl">
                  <ResponsivePhoto
                    photo={CREATIVE_PHOTOS.musicianConcert}
                    sizes="(max-width: 768px) 100vw, 38vw"
                    aspectClassName="aspect-[16/10] md:aspect-[4/3.45] rounded-2xl"
                    showCaption
                    captionText="Conferences, Competitions & Live Sessions"
                  />
                </Link>
              </EditorialReveal>
            </div>
          </div>

          <EditorialReveal delay={0.12}>
            <div className="mt-10 flex flex-wrap gap-3">
              {EVENTS_CONTENT.items.map((eventItem) => (
                <Link
                  key={eventItem.title}
                  to="/events"
                  className="inline-flex min-h-[42px] cursor-pointer items-center rounded-full border border-[var(--color-border)] bg-[var(--color-primary)] px-4 py-2 text-xs font-medium text-[var(--color-silver)] transition-colors duration-200 hover:border-[var(--color-accent)] hover:text-[var(--color-platinum)] sm:text-sm"
                >
                  {eventItem.title}
                </Link>
              ))}
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* 8. YOUTUBE VIDEOS — Auto-Synced Channel Showcase */}
      <YouTubeShowcase />

      {/* 9. JOIN THE COMMUNITY */}
      <EditorialCtaBand headline={HOME_CONTENT.closingCallout} />
    </>
  );
}
