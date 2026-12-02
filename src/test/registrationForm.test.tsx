import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { RegistrationForm } from '../components/RegistrationForm';

describe('Membership Registration Form (Multi-step + All Questions Mode)', () => {
  it('validates step 1 required fields before advancing', async () => {
    const user = userEvent.setup();
    render(<RegistrationForm />);

    await user.click(screen.getByRole('button', { name: /Continue/i }));

    const alert = screen.getByRole('alert');
    expect(within(alert).getByText(/Please enter your full name\./i)).toBeInTheDocument();
    expect(
      within(alert).getByText(/Please enter your phone number or WhatsApp number\./i)
    ).toBeInTheDocument();
    expect(within(alert).getByText(/Please enter your email address\./i)).toBeInTheDocument();
    expect(
      within(alert).getByText(/Please enter the city and state you are based in\./i)
    ).toBeInTheDocument();
  });

  it('walks through all 3 steps, reviews answers, and displays confirmation message', async () => {
    const user = userEvent.setup();
    render(<RegistrationForm />);

    // Step 1: About You
    await user.click(screen.getByLabelText(/1\. What is your full name\?/i));
    await user.paste('Ada Creative');
    await user.click(
      screen.getByLabelText(/2\. What is your phone number\/WhatsApp number\?/i)
    );
    await user.paste('08137124748');
    await user.click(screen.getByLabelText(/3\. What is your email address\?/i));
    await user.paste('ada@example.com');
    await user.click(
      screen.getByLabelText(/4\. What city and state are you based in\?/i)
    );
    await user.paste('Lagos, Lagos State');
    await user.click(screen.getByRole('button', { name: /Continue/i }));

    // Step 2: Creative Practice
    const categorySelect = screen.getByLabelText(/5\. What is your Creative Category\?/i);
    expect(categorySelect).toBeInTheDocument();
    expect(categorySelect.tagName).toBe('SELECT');
    await user.click(screen.getByRole('button', { name: /Continue/i }));
    expect(
      within(screen.getByRole('alert')).getByText(/Please select your creative category\./i)
    ).toBeInTheDocument();

    await user.selectOptions(categorySelect, 'Product Designer');
    await user.click(screen.getByLabelText(/Membership and Registration/i));
    await user.click(screen.getByRole('button', { name: /Continue/i }));

    // Step 3: Your Story
    await user.click(screen.getByRole('button', { name: /Review Answers/i }));
    expect(
      within(screen.getByRole('alert')).getByText(
        /Please select why you would like to join Community of Creatives\./i
      )
    ).toBeInTheDocument();

    await user.click(screen.getByRole('radio', { name: /Discover and connect creative talents\./i }));
    const portfolioInput = screen.getByLabelText(
      /9\. Please share a link to your portfolio or social media page/i
    );
    await user.click(portfolioInput);
    await user.paste('javascript:alert(1)');
    await user.click(screen.getByRole('button', { name: /Review Answers/i }));

    const alert = screen.getByRole('alert');
    expect(
      within(alert).getByText(/Please enter a valid URL starting with https:\/\/ or http:\/\/\./i)
    ).toBeInTheDocument();

    await user.clear(portfolioInput);
    await user.click(portfolioInput);
    await user.paste('https://ada.design');
    await user.click(screen.getByRole('button', { name: /Review Answers/i }));

    // Step 4: Review Screen
    expect(screen.getByRole('heading', { name: /Review Your Answers/i })).toBeInTheDocument();
    expect(screen.getByText('Ada Creative')).toBeInTheDocument();
    expect(screen.getByText('Product Designer')).toBeInTheDocument();
    expect(screen.getByText('Discover and connect creative talents.')).toBeInTheDocument();
    expect(screen.getByText('https://ada.design')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Submit Registration/i }));

    expect(
      screen.getByRole('heading', {
        name: /Thank you for registering with Community of Creatives!/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/We have received your details and are excited to connect with you\./i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Frontend-Only Notice/i)).toBeInTheDocument();
  });

  it('supports switching to View All 10 Questions mode', async () => {
    const user = userEvent.setup();
    render(<RegistrationForm />);

    await user.click(screen.getByRole('button', { name: /View All 10 Questions/i }));

    expect(screen.getByLabelText(/1\. What is your full name\?/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/5\. What is your Creative Category\?/i).tagName).toBe('SELECT');
    expect(
      screen.getByRole('group', { name: /8\. Why would you like to join Community of Creatives\?/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('radio', {
        name: /06.*Organise creative programmes, events and initiatives\./i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText(/10\. Briefly tell us about yourself and your creative experience\./i)
    ).toBeInTheDocument();
  });
});
