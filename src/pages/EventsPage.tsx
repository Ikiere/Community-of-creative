import { Calendar } from 'lucide-react';
import { ActionLink, EditorialCtaBand, EditorialPageHero, usePageMeta } from '../components/EditorialUI';
import { EditorialReveal, ResponsivePhoto } from '../components/MotionPrimitives';
import { CREATIVE_PHOTOS, EVENTS_CONTENT } from '../data/siteContent';

export function EventsPage() {
  usePageMeta(
    'Events',
    'Bringing creative minds together through conferences, summits, workshops, masterclasses, exhibitions, showcases, competitions, and community hangouts.'
  );

  return (
    <>
      <EditorialPageHero
        eyebrow={EVENTS_CONTENT.title}
        headline={EVENTS_CONTENT.heading}
        paragraphs={[EVENTS_CONTENT.intro]}
        photo={CREATIVE_PHOTOS.stageTheatre}
        theme="dark"
        actions={
          <>
            <ActionLink to="/join" variant="accent">
              Get Event Invitations
            </ActionLink>
            <ActionLink to="/contact" variant="outline-light">
              Host With Us
            </ActionLink>
          </>
        }
      />

      {/* Event Programmes Photographic Gallery — Warm Paper */}
      <section className="bg-[var(--color-paper)] text-[var(--color-ink)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <EditorialReveal>
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-accent)]">
                Programmes &amp; Experiences
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
                {EVENTS_CONTENT.listTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
                {EVENTS_CONTENT.closing}
              </p>
            </div>
          </EditorialReveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {EVENTS_CONTENT.items.map((item, idx) => (
              <EditorialReveal
                key={item.title}
                delay={Math.min(idx * 0.05, 0.25)}
                className={idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--color-paper-border)] bg-white">
                  <ResponsivePhoto
                    photo={item.photo}
                    sizes={
                      idx === 0
                        ? '(max-width: 1024px) 100vw, 60vw'
                        : '(max-width: 768px) 100vw, 32vw'
                    }
                    aspectClassName={idx === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                  />
                  <div className="p-6">
                    <span className="font-serif-editorial text-lg italic text-[var(--color-accent)]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-[var(--color-ink)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {item.description}
                    </p>
                  </div>
                </article>
              </EditorialReveal>
            ))}
          </div>

          {/* Honest Empty State for Scheduled Calendar */}
          <EditorialReveal delay={0.1}>
            <div className="mt-14 rounded-3xl border border-[var(--color-paper-border)] bg-[var(--color-paper-warm)] p-8 sm:p-10">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-ink)] text-[var(--color-platinum)]">
                    <Calendar className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--color-accent)]">
                      {EVENTS_CONTENT.emptyScheduleTitle}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[var(--color-ink)] sm:text-2xl">
                      Upcoming Dates To Be Announced
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
                      {EVENTS_CONTENT.emptyScheduleBody}
                    </p>
                  </div>
                </div>
                <ActionLink to="/join" variant="accent" className="shrink-0">
                  Register for Updates
                </ActionLink>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      <EditorialCtaBand />
    </>
  );
}
