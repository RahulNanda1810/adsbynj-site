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
- Studio email is `hello@adsbynj.in` in `src/data/site.ts` — change it there once.

## What needs production integration

| Area | Today | To do |
|---|---|---|
| Contact form | Posts to `/api/enquiry`, which appends a row to a private Google Sheet | Set `SHEETS_WEBHOOK_URL` in Vercel (see below) |
| Analytics | None | Add Vercel Analytics or Plausible in `layout.tsx` |
| CMS | Content in `src/data/*.ts` | Optional: move to Sanity; the data shapes map 1:1 to schemas |
| Showreel | Links to the SEXSEA case study | Drop an MP4 at `public/video/showreel.mp4` and wire the play button |
| Social URLs | Placeholders in `site.ts` | Replace with live handles |

## Contact-form enquiries → Google Sheet

1. Create a blank Google Sheet (e.g. "ADSBYNJ Enquiries").
2. Extensions → Apps Script → replace the code with `google-apps-script/enquiries.gs` → Save.
3. Deploy → New deployment → type **Web app** → Execute as **Me**, Who has access **Anyone** → Deploy → authorise.
4. Copy the Web app URL and add it in Vercel → Project → Settings → Environment Variables as `SHEETS_WEBHOOK_URL`, then redeploy.

The sheet stays private to your Google account; the web app can only append rows. Locally, put the same value in `.env.local`.

## Auto-reply + studio notice emails

After an enquiry is saved, the site emails the sender a thank-you from hello@adsbynj.in and sends a copy to the studio inbox.
Add in Vercel → Settings → Environment Variables, then redeploy:

- `SMTP_USER` = `hello@adsbynj.in`
- `SMTP_PASS` = the mailbox password (from Hostinger → Emails)
- optional: `SMTP_HOST` (default `smtp.hostinger.com`), `SMTP_PORT` (default `465`)

If these aren't set, enquiries are still saved to the sheet; no emails are sent.

The enquiry form also collects a phone number, preferred contact method and reference URL. These are appended as three new
columns at the end of the sheet (`Phone`, `Preferred contact`, `Reference URL`). After pulling this change, paste the updated
`google-apps-script/enquiries.gs` into Apps Script and **Deploy → Manage deployments → Edit → New version**, and type those
three headers into the next empty header cells if your sheet already has a header row.

## WhatsApp, discovery calls, analytics and Search Console

All optional; each feature switches on when its variable is set (Vercel → Settings → Environment Variables, then redeploy):

| Variable | What it does |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp Business number, digits with country code (e.g. `919876543210`). Shows the "WhatsApp us" button on the contact page, landing pages and enquiry confirmation. |
| `NEXT_PUBLIC_BOOKING_URL` | Calendly / Cal.com / Google booking link for "Book a discovery call". Without it the button opens a pre-filled email. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID (`G-XXXXXXX`). Loads GA4 and tracks `generate_lead` (form sent), `whatsapp_click`, `discovery_call_click`, `case_study_visit_live` and `case_study_live_preview`. Mark `generate_lead` as a key event in GA4. |
| `NEXT_PUBLIC_GSC_VERIFICATION` | The token from Search Console's "HTML tag" verification method. Then submit `https://www.adsbynj.in/sitemap.xml` in Search Console. |

## 3D museum (`/museum`)

The museum is a standalone Three.js page served from `public/museum` (every "Enter the museum" link points to `/museum`).
Its source lives in `museum/`:

- `museum/src/` — page, scene code, Guest Wall enquiry logic and optimised textures (`img/`)
- `museum/vendor/` — Three.js r180 and `Reflector` (MIT, see `LICENSE`)
- `npm run build:museum` — bundles and minifies into `public/museum` (commit the output; Vercel serves it as-is)
- `npm run test:museum` — checks the tour path, exhibit placement and the enquiry payload

### "Your brand next?" enquiry (Guest Wall)

`museum/src/exhibit/` is the museum's enquiry experience: a private, temporary live brand preview (Three.js) next
to a two-step enquiry form. It never publishes anything in the museum.

- **Brand detection** — `POST /api/brand-preview { url }` (`src/app/api/brand-preview/route.ts`) fetches the visitor's
  homepage server-side and reads Open Graph tags, JSON-LD Organization data, logo/icon links, theme colours and
  social links (`src/lib/brand-extract.ts`). Images come back as data URLs after their bytes are checked; SVGs are
  made inert. Colours not declared by the site are read from the logo's pixels in the browser. Nothing is stored.
- **Security** — `src/lib/safe-fetch.ts`: http/https on standard ports only, no credentials, blocks localhost,
  private/link-local/CGNAT/metadata addresses (checked on every DNS answer at connect time and on every redirect,
  max 4), 8 s page / 5–6 s image timeouts, 1.5 MB page and 0.6–0.9 MB image caps; 12 lookups/min per IP.
- **Enquiries** go to `/api/enquiry` with `source: "museum"`: same Google Sheet (new **Source** and **Brand details**
  columns), studio notice to hello@adsbynj.in with every detail and a timestamp, confirmation email to the visitor.
  The endpoint also rate-limits (6 per 10 min per IP), ignores instant bot submissions and drops duplicates.
- **Screenshots (optional)** — set `BRAND_SCREENSHOT_PROVIDER=microlink` to add a homepage screenshot to the preview
  via Microlink's free API (no key; about 50 requests/day; the visitor's website address is sent to Microlink).
  Without it, the site's own social image is used in the floating browser when there is one.

After pulling this change, update the Apps Script (`google-apps-script/enquiries.gs`) as a new deployment version and
add **Source** and **Brand details** headers to the next empty columns of the sheet.
