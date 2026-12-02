import { ActionLink, EditorialCtaBand, EditorialPageHero, usePageMeta } from '../components/EditorialUI';
import { EditorialReveal, ResponsivePhoto } from '../components/MotionPrimitives';
import { ABOUT_CONTENT, CREATIVE_PHOTOS } from '../data/siteContent';

export function AboutPage() {
  usePageMeta(
    'About Us',
    'Learn who we are, our vision, our mission, and the six core values uniting Community of Creatives.'
  );

  return (
    <>
      <EditorialPageHero
        eyebrow={ABOUT_CONTENT.title}
        headline={ABOUT_CONTENT.subtitle}
        italicEmphasis="Together."
        paragraphs={ABOUT_CONTENT.whoWeAre}
        photo={CREATIVE_PHOTOS.tailoringStudio}
        theme="dark"
        actions={
          <>
            <ActionLink to="/join" variant="accent">
              Become a Member
            </ActionLink>
            <ActionLink to="/creatives" variant="outline-light">
              Explore Our Creatives
            </ActionLink>
          </>
        }
      />

      {/* Vision & Mission Editorial Spread — Warm Off-White */}
      <section className="bg-[var(--color-paper)] text-[var(--color-ink)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <EditorialReveal>
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-accent)]">
                  Direction &amp; Purpose
                </p>
                <div className="mt-6 space-y-10">
                  <article className="border-l-2 border-[var(--color-accent)] pl-6">
                    <h2 className="font-display text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
                      {ABOUT_CONTENT.visionTitle}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
                      {ABOUT_CONTENT.vision}
                    </p>
                  </article>

                  <article className="border-l-2 border-[var(--color-ink)] pl-6">
                    <h2 className="font-display text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
                      {ABOUT_CONTENT.missionTitle}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
                      {ABOUT_CONTENT.mission}
                    </p>
                  </article>
                </div>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-6">
              <EditorialReveal delay={0.1}>
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-7">
                    <ResponsivePhoto
                      photo={CREATIVE_PHOTOS.writerManuscript}
                      sizes="(max-width: 1024px) 60vw, 28vw"
                      aspectClassName="aspect-[4/5] rounded-2xl shadow-lg"
                      showCaption
                      captionText="Stories & Ideas"
                    />
                  </div>
                  <div className="col-span-5 pt-10">
                    <ResponsivePhoto
                      photo={CREATIVE_PHOTOS.digitalCanvasArtist}
                      sizes="(max-width: 1024px) 40vw, 20vw"
                      aspectClassName="aspect-[3/4] rounded-2xl shadow-lg"
                      showCaption
                      captionText="Studio Practice"
                    />
                  </div>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values — Charcoal Editorial Manifesto */}
      <section className="bg-[var(--color-surface)] text-[var(--color-platinum)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <EditorialReveal>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-accent)]">
              What Guides Us
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              {ABOUT_CONTENT.coreValuesTitle}
            </h2>
          </EditorialReveal>

          <ol className="mt-10 grid grid-cols-1 gap-x-10 gap-y-2 border-t border-[var(--color-border)] sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT_CONTENT.coreValues.map((value, idx) => (
              <li
                key={value}
                className="flex items-baseline gap-4 border-b border-[var(--color-border)] py-6"
              >
                <span className="font-serif-editorial text-2xl italic text-[var(--color-accent)]">
                  0{idx + 1}
                </span>
                <span className="font-display text-lg font-semibold text-[var(--color-platinum)]">
                  {value}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <EditorialCtaBand />
    </>
  );
}
