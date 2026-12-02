import { useSearchParams } from 'react-router-dom';
import { EditorialPageHero, usePageMeta } from '../components/EditorialUI';
import { EditorialReveal } from '../components/MotionPrimitives';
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

      {/* Multi-Step Membership Registration Form — Charcoal Framing */}
      <section
        id="registration-form"
        className="border-t border-[var(--color-border)] bg-[var(--color-surface)] py-16 sm:py-24"
      >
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
