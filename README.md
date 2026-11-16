# ADSBYNJ — The Independent Creative Company

Production website for ADSBYNJ. Next.js 16 (App Router) · React 19 · Tailwind v4 · GSAP + ScrollTrigger · Lenis · Three.js (museum only).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build && npm start   # production build
```

Deploys to Vercel with zero configuration (`next build`). No environment variables are required for the frontend demo.

## Structure

```
src/app/                 routes (App Router)
  page.tsx               home — hero, ticker, selected work, industries, services, studio, approach, testimonials, CTA
  work/ [slug]           portfolio index (filters + search) and case studies
  services/ [slug]       services landing + 9 division pages
  industries/ [slug]     industries landing + 14 industry pages
  studio/ careers/       studio, philosophy, approach, careers
  insights/ [slug]       articles with category filter
  contact/               enquiry form with validation + confirmation state
  privacy/ terms/        legal templates
src/components/          design system & motion (nav, cursor, page-transition, stroke, reveal, ticker, cards…)
src/data/                all content: projects, services, industries, insights, process, site config
public/images/           original generated campaign assets (SEXSEA, VÉRAN, ÉLAN, NOVA, ROOTED, studio)
public/museum/           the 3D walk-through museum (static Three.js, served at /museum)
```

## Design system

- Colours: cream `#F3EEE3`, ink `#171717`, signal red `#E00000`; secondary lime `#D8FF42`, lilac `#BDA6F5`, orange `#F47B51`.
- Type: Archivo Black (display), Instrument Serif italic (editorial), Inter (body/UI), Caveat (handwritten accents). Loaded with `next/font`.
- Signature stroke: `components/stroke.tsx` — the red hand-drawn flourish that draws itself; used under headlines, in CTAs, 404 and confirmations.
- Motion language: masked line reveals, clip-path image wipes, scroll drift on portfolio imagery, magnetic CTAs, difference-blend cursor with red label state, ink-wipe page transitions, ticker that slows on hover. `prefers-reduced-motion` disables everything non-essential.

## Content rules baked in

- Portfolio brands are **speculative concept projects** and are labelled as such on every case study and in the footer.
- No invented metrics, awards, client logos or testimonials. Testimonials are attributed by role only.
- Studio email is `hello@adsbynj.com` in `src/data/site.ts` — change it there once.

## What needs production integration

| Area | Today | To do |
|---|---|---|
| Contact form | Validates client-side, shows confirmation | POST to a route handler → Resend / Formspree / HubSpot |
| Analytics | None | Add Vercel Analytics or Plausible in `layout.tsx` |
| CMS | Content in `src/data/*.ts` | Optional: move to Sanity; the data shapes map 1:1 to schemas |
| Showreel | Links to the SEXSEA case study | Drop an MP4 at `public/video/showreel.mp4` and wire the play button |
| Social URLs | Placeholders in `site.ts` | Replace with live handles |
