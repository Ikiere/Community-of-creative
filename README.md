# Community of Creatives

**Different Talents. One Vision.**  
**Your Creativity Has a Place Here!**

Community of Creatives is a platform established to discover, connect, develop and empower creative individuals. We bring creatives together to share ideas, showcase their talents, build meaningful relationships and access opportunities that support their personal and professional growth.

## Architecture & Tech Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **Motion for React (`motion/react`)** with `MotionConfig reducedMotion="user"`
- **React Router DOM v7**
- **Lucide React**
- **Vitest** + **React Testing Library**

## Pages

- `/` — Home (Editorial hero collage, What We Do, Explore Creative Fields, Our Purpose, Training & Empowerment, Opportunities, Events, Membership CTA)
- `/about` — About Us (Who We Are, Our Vision, Our Mission, Our Core Values)
- `/creatives` — Our Creatives (Interactive 10-category directory with live filter and category detail modal)
- `/training` — Training and Empowerment
- `/opportunities` — Opportunities (7 opportunity streams + honest empty board state)
- `/events` — Events (7 event programme types + upcoming schedule empty state)
- `/join` — Join Our Community (Why Join Us + 4-step / 10-question Membership Registration Form with answer review)
- `/contact` — Contact Us (Email, click-to-call `08137124748`, WhatsApp, enquiry composer, configurable social links)

## How to Start the App Locally

1. Install dependencies (if not already installed):
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the local URL printed in the terminal (default `http://localhost:5173`).

## Useful Commands

- `npm run typecheck` — Type-check TypeScript (`tsc -b --noEmit`)
- `npm test` — Run all Vitest unit and integration tests
- `npm run build` — Type-check and build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally

## Configuring Forms & Social Links (Frontend-Only Mode by Default)

This project is frontend-only and does not invent or fake backend persistence. Copy `.env.example` to `.env.local` (or set variables in Vercel Project Settings) to wire up external integrations:

- **Google Forms Integration**: Set `VITE_REGISTRATION_MODE=google-forms`, `VITE_REGISTRATION_ENDPOINT=https://docs.google.com/forms/d/e/<FORM_ID>/formResponse`, and the `VITE_GF_ENTRY_*` field IDs documented in `src/config/integrations.ts`.
- **Custom API / Webhook**: Set `VITE_REGISTRATION_MODE=json` and `VITE_REGISTRATION_ENDPOINT=<your endpoint>`, plus optionally `VITE_CONTACT_ENDPOINT=<your contact endpoint>`.
- **Social Media Links**: Set `VITE_SOCIAL_INSTAGRAM`, `VITE_SOCIAL_X`, `VITE_SOCIAL_YOUTUBE`, and `VITE_SOCIAL_LINKEDIN` in `.env.local` or Vercel environment variables.

## Deploying to Vercel

This project includes `vercel.json` configured with Vite framework detection, `dist` output directory, SPA fallback rewrites (`/(.*) -> /index.html`), and security headers.

- Deploy preview via CLI:
  ```bash
  npx vercel
  ```
- Or push to GitHub and import the repository in the Vercel dashboard.
