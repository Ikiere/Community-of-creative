import { useSearchParams } from 'react-router-dom';
import { EditorialPageHero, usePageMeta } from '../components/EditorialUI';
import { EditorialReveal, ResponsivePhoto } from '../components/MotionPrimitives';
import { RegistrationForm } from '../components/RegistrationForm';
import {
  CREATIVE_PHOTOS,
  JOIN_CONTENT,
  REGISTRATION_FORM_CONTENT,
} from '../data/siteContent';

export function JoinPage() {
  usePageMeta(
    'Join Our Community',
    'Become a member of Community of Creatives! Complete the 10-question membership registration form and connect with creative minds.'
  );

  const [searchParams] = useSearchParams();
  const requestedCategory = searchParams.get('category');
  const matchedCategory = requestedCategory
    ? REGISTRATION_FORM_CONTENT.creativeCategoryOptions.find((opt) => {
        const requested = requestedCategory.toLowerCase();
        const candidate = opt.toLowerCase();
        if (requested === candidate || requested.includes(candidate)) {
          return true;
        }
        return candidate.split('/').some((part) => requested.includes(part.trim()));
      })
    : undefined;

  return (
    <>
      <EditorialPageHero
        eyebrow={JOIN_CONTENT.title}
        headline={JOIN_CONTENT.heading}
        paragraphs={JOIN_CONTENT.intro}
        photo={CREATIVE_PHOTOS.gucPortrait}
        theme="dark"
      />

      {/* Why Join Us + Registration Experience — Warm Paper */}
      <section className="bg-[var(--color-paper-warm)] text-[var(--color-ink)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <EditorialReveal>
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-accent)]">
                  Membership Benefits
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
                  {JOIN_CONTENT.whyJoinTitle}
                </h2>
                <ol className="mt-8 divide-y divide-[var(--color-paper-border)] border-y border-[var(--color-paper-border)]">
                  {JOIN_CONTENT.whyJoinItems.map((item, idx) => (
                    <li key={item} className="flex items-baseline gap-5 py-4">
                      <span className="font-serif-editorial text-xl italic text-[var(--color-accent)]">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-lg font-semibold text-[var(--color-ink)]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ol>
              </EditorialReveal>
            </div>
            <div className="lg:col-span-5">
              <EditorialReveal delay={0.1}>
                <ResponsivePhoto
                  photo={CREATIVE_PHOTOS.graphicDesigner}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  aspectClassName="aspect-[4/5] rounded-3xl shadow-xl"
                  showCaption
                  captionText="Create, Connect & Grow"
                />
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Step Membership Registration Form — Charcoal Framing */}
      <section id="registration-form" className="bg-[var(--color-surface)] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <EditorialReveal>
            <div className="mb-10 text-center">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--color-silver)]">
                Membership Registration
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[var(--color-platinum)] sm:text-4xl">
                {JOIN_CONTENT.nextStepTitle}
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--color-text-secondary)]">
                {JOIN_CONTENT.nextStepBody}
              </p>
            </div>
          </EditorialReveal>

          <RegistrationForm initialCategory={matchedCategory ?? ''} />
        </div>
      </section>
    </>
  );
}
