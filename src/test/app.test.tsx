import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../App';

function renderAtRoute(initialEntry = '/') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <AppRoutes />
    </MemoryRouter>
  );
}

describe('Community of Creatives redesigned pages and routing', () => {
  it('renders the redesigned Home page with creative collage photography and editorial sections', async () => {
    renderAtRoute('/');
    expect(
      screen.getByRole('heading', { level: 1, name: /YOUR CREATIVITY HAS A PLACE HERE!/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Join Our Community and Let Your Creativity Make an Impact!/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/A COMMUNITY BUILT FOR CREATIVITY, CONNECTION AND GROWTH\./i)).toBeInTheDocument();
    expect(screen.getByText(/DIFFERENT TALENTS\. ONE COMMUNITY\./i)).toBeInTheDocument();
    expect(screen.getByText(/WE BELIEVE EVERY CREATIVE DESERVES A PLACE TO GROW\./i)).toBeInTheDocument();
    expect(screen.getByText(/YOUR TALENT HAS POTENTIAL\. LET'S DEVELOP IT\./i)).toBeInTheDocument();
    expect(screen.getByText(/YOUR NEXT OPPORTUNITY COULD START HERE\./i)).toBeInTheDocument();
    expect(screen.getByText(/WHERE CREATIVE MINDS COME TOGETHER\./i)).toBeInTheDocument();
    expect(screen.getByText(/WATCH OUR CREATIVES/i)).toBeInTheDocument();
    expect(screen.getAllByText('Facebook').length).toBeGreaterThan(0);
    expect(screen.getAllByText('TikTok').length).toBeGreaterThan(0);
    expect(screen.getAllByText('YouTube').length).toBeGreaterThan(0);
    expect(screen.queryByText(/Configure VITE_SOCIAL_FACEBOOK/i)).not.toBeInTheDocument();
    expect(await screen.findByText(/Connect Your YouTube Channel URL/i)).toBeInTheDocument();

    // Verify photography renders with descriptive alt attributes
    const images = screen.getAllByRole('img');
    expect(images.length).toBeGreaterThanOrEqual(8);

    // Verify real logo.png asset is rendered in header/footer/banner
    const logoImgs = Array.from(document.querySelectorAll('img')).filter((img) =>
      img.getAttribute('src')?.includes('logo')
    );
    expect(logoImgs.length).toBeGreaterThanOrEqual(2);
  });

  it('renders all 8 redesigned routes cleanly', () => {
    const routes: Array<{ path: string; heading: RegExp }> = [
      { path: '/', heading: /YOUR CREATIVITY HAS A PLACE HERE!/i },
      { path: '/about', heading: /^Who We Are$/i },
      { path: '/creatives', heading: /Discovering and Connecting Creative Talents/i },
      { path: '/training', heading: /Developing Skills\. Building Capacity\. Empowering Creatives\./i },
      { path: '/opportunities', heading: /Connecting Talent to Possibilities/i },
      { path: '/events', heading: /Bringing Creative Minds Together/i },
      { path: '/join', heading: /Become a Member of Community of Creatives!/i },
      { path: '/contact', heading: /Let's Connect!/i },
    ];

    for (const { path, heading } of routes) {
      const { unmount } = renderAtRoute(path);
      expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
      unmount();
    }
  });

  it('filters creative categories and opens the category explorer modal on Our Creatives', async () => {
    const user = userEvent.setup();
    renderAtRoute('/creatives');

    const filterInput = screen.getByLabelText(/Filter creative categories or roles/i);
    await user.type(filterInput, 'Drone');

    expect(screen.getByRole('heading', { name: /Photography and Film/i })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /Visual Arts/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Explore Category/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/Included Disciplines/i)).toBeInTheDocument();
  });

  it('toggles mobile navigation drawer cleanly', async () => {
    const user = userEvent.setup();
    renderAtRoute('/');

    const menuButton = screen.getByRole('button', { name: /Open navigation menu/i });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: /Mobile navigation/i })).toBeInTheDocument();
  });

  it('shows honest empty states on Opportunities and Events pages without invented listings', () => {
    const { unmount } = renderAtRoute('/opportunities');
    expect(screen.getByText(/No Active Listings Published Yet/i)).toBeInTheDocument();
    unmount();

    renderAtRoute('/events');
    expect(screen.getByText(/Upcoming Dates To Be Announced/i)).toBeInTheDocument();
  });

  it('renders Contact Us with email, click-to-call, WhatsApp, and enquiry composer', () => {
    renderAtRoute('/contact');
    expect(screen.getAllByText(/communityofcreatives1@gmail\.com/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/08137124748/).length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /Call Now/i })).toHaveAttribute('href', 'tel:08137124748');
    expect(screen.getByRole('link', { name: /WhatsApp Chat/i })).toBeInTheDocument();
  });

  it('renders the uploaded Minister GUC portrait on the Join Our Community page without Membership Benefits section', () => {
    renderAtRoute('/join');
    const portrait = screen.getByRole('img', { name: /Minister GUC/i });
    expect(portrait).toBeInTheDocument();
    expect(portrait.getAttribute('src')).toContain('guc-portrait');
    expect(screen.queryByText(/Membership Benefits/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /Why Join Us\?/i })).not.toBeInTheDocument();
  });

  it('renders NotFoundPage for unknown routes', () => {
    renderAtRoute('/unknown-route');
    expect(screen.getByRole('heading', { level: 1, name: /This Page Doesn/i })).toBeInTheDocument();
  });
});
