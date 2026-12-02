import { ActionLink, EditorialCtaBand, EditorialPageHero, usePageMeta } from '../components/EditorialUI';
import { EditorialReveal, ResponsivePhoto } from '../components/MotionPrimitives';
import { CREATIVE_PHOTOS, TRAINING_CONTENT } from '../data/siteContent';

export function TrainingPage() {
  usePageMeta(
    'Training and Empowerment',
    'Developing skills, building capacity, and empowering creatives through practical workshops, mentorship, digital skills, and entrepreneurship.'
  );

  return (
    <>
      <EditorialPageHero
        eyebrow={TRAINING_CONTENT.title}
        headline={TRAINING_CONTENT.heading}
        paragraphs={TRAINING_CONTENT.intro}
        photo={CREATIVE_PHOTOS.creativeWorkshop}
        theme="dark"
        actions={
          <ActionLink to="/join" variant="accent">
            Apply for Membership
          </ActionLink>
        }
      />

      {/* Areas of Focus — Warm Off-White Magazine Feature */}
      <section className="bg-[var(--color-paper)] text-[var(--color-ink)]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-5">
            <EditorialReveal>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-accent)]">
                Capacity Building
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
                {TRAINING_CONTENT.focusTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)]">
                {TRAINING_CONTENT.closing}
              </p>
              <div className="mt-8">
                <ResponsivePhoto
                  photo={CREATIVE_PHOTOS.productDesign}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  aspectClassName="aspect-[4/3] rounded-2xl"
                  showCaption
                  captionText="Hands-on Practice & Mentorship"
                />
              </div>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-7">
            <EditorialReveal delay={0.1}>
              <ol className="divide-y divide-[var(--color-paper-border)] border-y border-[var(--color-paper-border)]">
                {TRAINING_CONTENT.focusAreas.map((area, idx) => (
                  <li key={area} className="flex items-baseline gap-6 py-6">
                    <span className="font-serif-editorial text-2xl italic text-[var(--color-accent)]">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-xl font-bold text-[var(--color-ink)] sm:text-2xl">
                      {area}
                    </span>
                  </li>
                ))}
              </ol>
            </EditorialReveal>
          </div>
        </div>
      </section>

      <EditorialCtaBand
        headline="Ready to Sharpen Your Craft?"
        supporting="Register with Community of Creatives and select Creative Training and Empowerment to receive workshop and mentorship updates."
        primaryTo="/join"
        primaryLabel="JOIN OUR COMMUNITY"
        secondaryTo="/opportunities"
        secondaryLabel="Explore Opportunities"
      />
    </>
  );
}
