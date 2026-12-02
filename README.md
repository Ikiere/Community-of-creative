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

- `/` — Home (Editorial hero collage, What We Do, Explore Creative Fields, Our Purpose, Training & Empowerment, Opportunities, Events, Auto-Synced YouTube Videos, Membership CTA)
- `/about` — About Us (Who We Are, Our Vision, Our Mission, Our Core Values)
- `/creatives` — Our Creatives (Interactive 10-category directory with live filter and category detail modal)
- `/training` — Training and Empowerment
- `/opportunities` — Opportunities (7 opportunity streams + honest empty board state)
- `/events` — Events (7 event programme types + upcoming schedule empty state)
- `/join` — Join Our Community (Why Join Us + 4-step / 10-question Membership Registration Form with answer review)
- `/contact` — Contact Us (Email, click-to-call `08137124748`, WhatsApp, enquiry composer, configurable social channels)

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

## Configuring YouTube Auto-Sync, Social Links & Forms

Copy `.env.example` to `.env.local` locally or add the variables in **Vercel Project Settings -> Environment Variables**:

- **Social Media Channels**:
  - `VITE_SOCIAL_FACEBOOK` — Facebook page URL
  - `VITE_SOCIAL_TIKTOK` — TikTok profile URL
  - `VITE_SOCIAL_YOUTUBE` — YouTube channel URL
  - Optional: `VITE_SOCIAL_INSTAGRAM`, `VITE_SOCIAL_X`, `VITE_SOCIAL_LINKEDIN`
- **YouTube Video Auto-Sync (`/api/youtube`)**:
  - Set `VITE_SOCIAL_YOUTUBE` (or `VITE_YOUTUBE_CHANNEL_URL` / `YOUTUBE_CHANNEL_URL`) to your YouTube channel URL (e.g. `https://www.youtube.com/@YourHandle`, `/channel/UC...`, or playlist URL).
  - Whenever you publish a new video on YouTube, `/api/youtube` (handled by `api/youtube.js` on Vercel and Vite dev middleware locally) automatically resolves your channel and syncs your videos with zero API key needed via YouTube's official Atom feed.
  - Optional: Set `YOUTUBE_API_KEY` if you want paginated syncing beyond the latest 15 videos.
- **Membership Registration & Contact Forms (Frontend-Only by Default)**:
  - **Google Forms**: Set `VITE_REGISTRATION_MODE=google-forms`, `VITE_REGISTRATION_ENDPOINT=https://docs.google.com/forms/d/e/<FORM_ID>/formResponse`, and the `VITE_GF_ENTRY_*` field IDs documented in `src/config/integrations.ts`.
  - **Custom API / Webhook**: Set `VITE_REGISTRATION_MODE=json` and `VITE_REGISTRATION_ENDPOINT=<your endpoint>`, plus optionally `VITE_CONTACT_ENDPOINT=<your contact endpoint>`.

## Deploying to Vercel

This project includes `vercel.json` configured with Vite framework detection, `dist` output directory, `/api/*` serverless function routing (`api/youtube.js`), SPA fallback rewrites (`/(?!api/).* -> /index.html`), and security headers.

- Deploy preview via CLI:
  ```bash
  npx vercel
  ```
- Or push to GitHub and import the repository in the Vercel dashboard.
