# LN Gym & Fitness Center — Website

A cinematic, premium website for **LN Gym & Fitness Center** in Saket Nagar, Bhopal. Built to feel like the Equinox lobby, not a sports drink ad.

> Reference quality: Equinox · Barry's · Third Space London · Aman Hotels · studio.design

---

## Stack

- **Next.js 14** (App Router, TypeScript, RSC by default)
- **Tailwind CSS 3.4** with a custom token layer (`obsidian / charcoal / graphite / gold / ivory / ash / ember`)
- **Motion** (formerly Framer Motion) for UI state and scroll-reveal
- **GSAP** + ScrollTrigger (installed, ready for pinned/scrub scenes)
- **Lenis** for site-wide smooth scroll (auto-disabled under `prefers-reduced-motion`)
- **React Three Fiber + Drei** for the 3D dumbbell hero (lazy-loaded, mobile fallback ships a static gradient)
- **Phosphor Icons** (single icon family, no emojis)
- **next/font** for self-hosted Google Fonts with `display: swap`

---

## Quick start

```bash
cd ln-gym
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production build

```bash
npm run build
npm run start
```

---

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel, **Add New → Project → Import** the repo.
3. Framework preset: **Next.js**. No environment variables required for the default build.
4. Deploy. The default domain is `<project>.vercel.app`; map your custom domain in **Settings → Domains**.

The site is fully static apart from the Maps iframe on `/contact`; expect a Lighthouse Performance score above 90.

---

## Project structure

```
ln-gym/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout + JSON-LD + smooth scroll + cursor + grain
│   ├── page.tsx            # Home — long-scroll landing
│   ├── programs/page.tsx
│   ├── membership/page.tsx
│   ├── contact/page.tsx
│   ├── fonts.ts            # next/font setup
│   ├── globals.css         # Tailwind layers + base CSS + Lenis hooks
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── 3d/                 # React Three Fiber dumbbell scene
│   ├── animations/         # RevealText, ImageReveal, Parallax
│   ├── layout/             # Navigation, Footer, SmoothScroll, Cursor, Grain, PageTransition
│   ├── sections/           # Page-level building blocks
│   └── ui/                 # MagneticButton, GoldButton, Counter, IntensityMeter
├── content/                # JSON copy — edit here, no component changes needed
│   ├── site.json
│   ├── programs.json
│   ├── trainers.json
│   ├── testimonials.json
│   └── membership.json
├── lib/
│   ├── motion.ts           # Shared variants and easings
│   └── seo.ts              # LocalBusiness / Gym JSON-LD
├── public/
├── DESIGN.md               # Design principles — read before editing components
├── README.md
├── tailwind.config.ts
├── postcss.config.mjs
├── next.config.mjs
└── tsconfig.json
```

---

## Editing copy without touching components

All editable copy lives in `/content/*.json`. Examples:

| Want to change... | Edit... |
|---|---|
| Phone, address, rating, Instagram handle | `content/site.json` |
| Program names, durations, descriptions | `content/programs.json` |
| Trainer names, bios, photos, IG links | `content/trainers.json` |
| Member quotes | `content/testimonials.json` |
| Pricing tiers, comparison rows, FAQ | `content/membership.json` |

Restart `npm run dev` after editing JSON.

---

## Placeholders to replace before launch

The owner is expected to replace every `{{PLACEHOLDER}}` token. Search the codebase for `{{` to find them all. The current list:

### Copy / data (`/content`)
| Token | Where | What it is |
|---|---|---|
| `{{EMAIL_PLACEHOLDER}}` | `site.json` | Business email shown in footer / contact |
| `{{HOURS_WEEKDAY_PLACEHOLDER}}` | `site.json` | e.g. `05:30 – 22:00` |
| `{{HOURS_SATURDAY_PLACEHOLDER}}` | `site.json` | e.g. `06:00 – 21:00` |
| `{{HOURS_SUNDAY_PLACEHOLDER}}` | `site.json` | e.g. `07:00 – 13:00` |
| `{{TRAINER_1_NAME}}` … `{{TRAINER_4_NAME}}` | `trainers.json` | Coach names |
| `{{TRAINER_1_BIO}}` … `{{TRAINER_4_BIO}}` | `trainers.json` | Coach bios (1–2 sentences) |
| `{{PRICE_MONTHLY_PLACEHOLDER}}` | `membership.json` | e.g. `₹2,500` |
| `{{PRICE_QUARTERLY_PLACEHOLDER}}` | `membership.json` | e.g. `₹6,500` |
| `{{PRICE_ANNUAL_PLACEHOLDER}}` | `membership.json` | e.g. `₹22,000` |
| `{{FOUNDER_NAME_PLACEHOLDER}}` | `components/sections/Identity.tsx` | Founder name on the manifesto |
| `{{FOUNDER_ROLE_PLACEHOLDER}}` | `components/sections/Identity.tsx` | e.g. `Founder & Head Coach` |

### Imagery
All photos currently point to Unsplash so the design reads as finished. To swap in your own:

1. Drop final images into `/public/images/` (recommended `2400×1500` for heroes, `1200×1500` for portraits).
2. Update the URLs in `content/site.json` under `imagery.*` and `content/programs.json` / `trainers.json` under `image`.
3. Use AVIF/WebP if possible — `next/image` handles delivery.

### Logo
Replace the `LN` mark in [components/layout/Navigation.tsx](components/layout/Navigation.tsx) and [components/layout/Footer.tsx](components/layout/Footer.tsx). If you have an SVG logomark, drop it into `/public/` and swap the `<span>LN</span>` for an `<Image>` tag.

### Fonts (optional upgrade)
The build ships with free Google Fonts that match the intended feel:

| Role | Free font shipped | Licensed equivalent (recommended) |
|---|---|---|
| Display | Cormorant Garamond | **PP Editorial New** (Pangram Pangram) or **Boska** (Indian Type Foundry) |
| Body | Manrope | **Satoshi** (Indian Type Foundry) |
| Impact | Anton | (keep — already premium and free) |

To upgrade:

1. Buy / license the font.
2. Drop `.woff2` files into `/public/fonts/`.
3. Replace the imports in [app/fonts.ts](app/fonts.ts) with `next/font/local`:
   ```ts
   import localFont from 'next/font/local';
   export const displayFont = localFont({
     src: '../public/fonts/PPEditorialNew-Regular.woff2',
     variable: '--font-display',
     display: 'swap',
   });
   ```

### Contact form
The contact form currently shows a thank-you state on submit but is not wired to a backend. To capture submissions, replace the `onSubmit` handler in [components/sections/ContactForm.tsx](components/sections/ContactForm.tsx) with a call to your service of choice:

- **Formspree** — easiest, no backend needed
- **Resend** — send the submission as an email via a Next.js Route Handler
- **Notion / Airtable / Google Sheets** — via their respective APIs in a Route Handler

### Domain in metadata
Update the canonical domain in two places before launch:
- [app/layout.tsx](app/layout.tsx) → `metadataBase`
- [lib/seo.ts](lib/seo.ts) → `url` in `localBusinessJsonLd()`
- [app/sitemap.ts](app/sitemap.ts) → `base`
- [app/robots.ts](app/robots.ts) → `sitemap`

---

## Design system

The full design rationale, color tokens, typography, motion principles, and pre-flight checklist live in **[DESIGN.md](DESIGN.md)**. Read it before adding new sections.

The short version:

- **One palette per page.** Obsidian backgrounds, champagne gold accent, ivory text, ash for muted.
- **Gold is rationed.** Maximum three gold elements per viewport. Treat it like a luxury watch brand.
- **Editorial asymmetry.** No centered hero. 12-column grid, fractional widths.
- **Motion has intent.** Every animation justifies itself. Every animation degrades under `prefers-reduced-motion`.
- **Generous whitespace.** Section padding 120–180px desktop. Trust the empty space.

---

## Performance budget

| Metric | Target | Notes |
|---|---|---|
| LCP | < 2.0s on 4G mobile | Hero image / 3D scene are deferred under the fold of the headline reveal |
| INP | < 200ms | Motion is GPU-only (`transform` / `opacity`) |
| CLS | < 0.1 | All images use `next/image` with sizes; fonts use `display: swap` |
| First-load JS | < 200KB gzipped | Three.js lazy-loaded, only on desktop |
| 3D scene | < 800KB total | Brushed-gold dumbbell + studio HDRI environment |

The 3D hero falls back to a static gradient orb on touch devices (no Three.js loaded). Reduced motion users get a fully static hero.

---

## Accessibility

- Semantic landmarks (`<header>`, `<main>`, `<footer>`)
- Skip-link via the keyboard tab-order onto `#main`
- Visible focus rings on every interactive element (gold, 2px, 3px offset)
- All motion respects `prefers-reduced-motion`
- `aria-label` on every icon-only button
- WCAG AA contrast verified for `ivory` and `gold` on `obsidian` backgrounds
- Form fields use floating labels with persistent visible label

---

## License

This site is built for LN Gym & Fitness Center, Bhopal. The codebase is private to the business.

---

**Questions?** Read [DESIGN.md](DESIGN.md) first, then the inline comments in `app/layout.tsx`.
