import { useState } from 'react';
import { BriefcaseBusiness, Sparkles } from 'lucide-react';
import { ActionLink, EditorialCtaBand, EditorialPageHero, usePageMeta } from '../components/EditorialUI';
import { EditorialReveal, ResponsivePhoto } from '../components/MotionPrimitives';
import { CREATIVE_PHOTOS, OPPORTUNITIES_CONTENT } from '../data/siteContent';

export function OpportunitiesPage() {
  usePageMeta(
    'Opportunities',
    'Connecting creative talent to jobs, freelance projects, collaborations, scholarships, showcases, mentorship, and partnerships.'
  );

  const [selectedTitle, setSelectedTitle] = useState<string>(OPPORTUNITIES_CONTENT.items[0].title);

  return (
    <>
      <EditorialPageHero
        eyebrow={OPPORTUNITIES_CONTENT.title}
        headline={OPPORTUNITIES_CONTENT.heading}
        paragraphs={OPPORTUNITIES_CONTENT.intro}
        photo={CREATIVE_PHOTOS.studioCollaboration}
        theme="dark"
        actions={
          <>
            <ActionLink to="/join" variant="accent">
              Register as a Member
            </ActionLink>
            <ActionLink to="/contact" variant="outline-light">
              Share an Opportunity
            </ActionLink>
          </>
        }
      />

      {/* Opportunity Categories — Warm Paper */}
      <section className="bg-[var(--color-paper)] text-[var(--color-ink)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <EditorialReveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-accent)]">
                  Pathways to Growth
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
                  {OPPORTUNITIES_CONTENT.categoriesTitle}
                </h2>
              </div>
              <p className="max-w-md text-sm text-[var(--color-ink-muted)]">
                {OPPORTUNITIES_CONTENT.closing}
              </p>
            </div>
          </EditorialReveal>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="divide-y divide-[var(--color-paper-border)] border-y border-[var(--color-paper-border)]">
                {OPPORTUNITIES_CONTENT.items.map((item, idx) => {
                  const isActive = item.title === selectedTitle;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setSelectedTitle(item.title)}
                      className={`group flex w-full cursor-pointer flex-col gap-2 py-5 text-left transition-colors sm:flex-row sm:items-baseline sm:gap-6 ${
                        isActive ? 'text-[var(--color-ink)]' : 'text-[var(--color-ink-muted)]'
                      }`}
                    >
                      <span className="font-serif-editorial text-xl italic text-[var(--color-accent)] sm:w-10">
                        0{idx + 1}
                      </span>
                      <div className="flex-1">
                        <span
                          className={`block font-display text-xl font-bold transition-colors ${
                            isActive
                              ? 'text-[var(--color-accent)]'
                              : 'text-[var(--color-ink)] group-hover:text-[var(--color-accent)]'
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-[var(--color-ink-muted)]">
                          {item.detail}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="sticky top-24 space-y-6">
                <ResponsivePhoto
                  photo={CREATIVE_PHOTOS.fashionDesigner}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  aspectClassName="aspect-[4/3] rounded-2xl"
                  showCaption
                  captionText={selectedTitle}
                />

                {/* Honest Empty State — No Invented Listings */}
                <div className="rounded-2xl border border-[var(--color-paper-border)] bg-white p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-paper-warm)] text-[var(--color-accent)]">
                      <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-[0.16em] uppercase text-[var(--color-accent)]">
                        Opportunities Board
                      </p>
                      <h3 className="font-display text-lg font-bold text-[var(--color-ink)]">
                        No Active Listings Published Yet
                      </h3>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {OPPORTUNITIES_CONTENT.emptyBoardNote}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <ActionLink to="/join" variant="accent" className="!min-h-[40px] !px-4 !py-2 !text-xs">
                      Register for Alerts
                    </ActionLink>
                    <ActionLink
                      to="/contact"
                      variant="outline-dark"
                      className="!min-h-[40px] !px-4 !py-2 !text-xs"
                      showArrow={false}
                    >
                      Submit an Opportunity
                    </ActionLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Dark Statement */}
      <section className="bg-[var(--color-surface)] text-[var(--color-platinum)]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Sparkles className="h-6 w-6 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
            <p className="font-display text-lg font-semibold sm:text-xl">
              Have a project, role, or creative grant for our members? Let&rsquo;s collaborate.
            </p>
          </div>
          <ActionLink to="/contact" variant="outline-light">
            Partner With Us
          </ActionLink>
        </div>
      </section>

      <EditorialCtaBand />
    </>
  );
}
