import { ActionLink, usePageMeta } from '../components/EditorialUI';

export function NotFoundPage() {
  usePageMeta('Page Not Found', 'Return to Community of Creatives.');

  return (
    <section className="bg-[var(--color-paper)] px-4 py-24 text-center text-[var(--color-ink)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-accent)]">
          404 — Page Not Found
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
          This Page Doesn&rsquo;t Exist Yet
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)]">
          Your creativity has a place here, even if this link wandered off. Explore our editorial
          pages or join our growing community.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ActionLink to="/" variant="accent">
            Back to Home
          </ActionLink>
          <ActionLink to="/join" variant="outline-dark" showArrow={false}>
            Join Our Community
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
