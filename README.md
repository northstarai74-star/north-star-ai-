# North Star AI — Landing Page

A high-converting landing page for North Star AI, an AI voice receptionist
(Maya) for UK dental clinics. Built with Next.js 14 (App Router), Tailwind CSS,
and Framer Motion.

The page has two calls to action, both pointing to external booking pages — no
payment processing runs on the site itself:

- **Get Priority Access — £100** → Cal.com booking page
- **Book a free demo** → Tally form

## Getting started

```bash
npm install
npm run dev
```

The site runs at [http://localhost:3000](http://localhost:3000). No environment
variables are required.

## Changing the booking links

Both links live in one file — [lib/links.ts](lib/links.ts):

```ts
export const PRIORITY_ACCESS_URL = "https://cal.com/tania-lakhanpal-5zxh3g/priority-meet";
export const FREE_DEMO_URL = "https://tally.so/r/q4NaRd";
```

Update these and every CTA across the page (hero, priority section, sticky bar,
final CTA) updates automatically.

The X / social link in the hero card currently points to `https://x.com` — set
it to your real profile in [components/Hero.tsx](components/Hero.tsx).

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com/), click **New Project**, and import your repo.
3. Deploy — no environment variables needed. Vercel rebuilds on every push.

## Project notes

- Headlines use the **Instrument Serif** Google font; body copy uses **Inter**.
- All animations respect `prefers-reduced-motion`; tilt, magnetic button, and
  social-proof toasts are disabled on mobile.
