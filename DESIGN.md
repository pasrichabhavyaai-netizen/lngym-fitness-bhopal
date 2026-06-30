# LN Gym — Design Principles

A short field guide for anyone touching this codebase. Read before editing components.

## 1. Vibe

A luxury watch, not a sports drink. The site should feel closer to the Equinox lobby than the gym floor. Quiet, deliberate, expensive. Discipline as an aesthetic.

Reference points (north stars):
- Equinox, Barry's, Third Space London
- Manual.co, studio.design
- Aesop product pages
- Luxury hotel websites (Soho House, Aman)

## 2. Color

Restrained dark palette. Gold is a watch-face accent, not paint.

| Token | Hex | Use |
|---|---|---|
| `obsidian` | `#0A0A0A` | Page background |
| `charcoal` | `#141414` | Section background variation |
| `graphite` | `#1F1F1F` | Card surfaces, dividers |
| `gold` | `#C9A961` | Champagne gold accent. CTAs, key underlines, brand marks |
| `gold-bright` | `#E5C57A` | Hover states only |
| `ivory` | `#F5F1E8` | Primary text on dark |
| `ash` | `#8B8680` | Muted text, captions |
| `ember` | `#B8341C` | Secondary accent. Used at most ONCE per page |

**Rules:**
- Gold appears on no more than 3 elements per viewport.
- Never gradient the gold. It is a flat, considered color.
- Ember is for energy moments only (the "Free Trial" pill, a single stat). Never for body or chrome.
- Pure black `#000` is banned. Always obsidian or charcoal.

## 3. Type

| Role | Font | Why |
|---|---|---|
| Display | `Cormorant Garamond` (placeholder for `PP Editorial New` / `Boska`) | Editorial serif, light weight, tight tracking |
| Impact | `Anton` | Bold condensed sans for numbers and short all-caps |
| Body | `Manrope` (placeholder for `Satoshi`) | Geometric modern sans, 400/500 |

**Scale (rem):** 6 / 4.5 / 3.5 / 2.5 / 1.75 / 1.125 / 1 / 0.875 / 0.75
**Leading:** Display `0.95-1.05`, body `1.6`

**Rules:**
- Display sizes get `tracking-tight` (-0.02em). No exceptions.
- Headlines mask-reveal on enter (word-by-word, 60ms stagger).
- Numbers always use `tabular-nums` for stat counters and prices.
- Italic descenders (`y g j p q`) need `leading-[1.1]` + `pb-1`.

## 4. Layout

12-column grid. Max content 1440px, inner 1280px. Mobile 24px gutters.

**Section padding:**
- Desktop: `py-32 lg:py-44` (128-176px)
- Mobile: `py-20 md:py-24` (80-96px)

**Rules:**
- Asymmetry over symmetry when it serves. Centered hero is banned (split or editorial only).
- Cards only when elevation = real hierarchy. Prefer hairlines (`border-t border-graphite`) and negative space.
- One radius scale: `rounded-none` for chrome, `rounded-sm` (4px) for inputs, `rounded-full` for pills/buttons. No 16px softness anywhere.

## 5. Motion

The motion budget is the difference between an expensive site and a cheap one. Every animation must justify itself.

**Library split:**
- `motion/react` (Framer Motion) — UI state, hover, scroll-reveal
- `GSAP + ScrollTrigger` — pinned sections, scrub timelines
- `Lenis` — global smooth scroll (one provider, top of tree)
- `@react-three/fiber` — hero 3D only, lazy-loaded, mobile-disabled

**Timing:**
- Micro (hover, focus): `150-220ms`, ease `[0.16, 1, 0.3, 1]`
- Reveal (scroll-into-view): `600-800ms`, stagger `40-60ms`
- Page transition: gold sweep `300ms in / 400ms out`

**Hard bans:**
- `window.addEventListener('scroll', ...)` — use `useScroll()` / ScrollTrigger / IntersectionObserver
- Animating `width`/`height`/`top`/`left` — `transform` and `opacity` only
- Infinite micro-loops on more than 2 elements per viewport
- Any motion without a `prefers-reduced-motion` fallback

## 6. Imagery

- All product / lifestyle imagery placeholder-sourced from Unsplash (documented in `content/site.json`).
- Hero supports either a slow-motion training loop or the 3D dumbbell. Default ships with the 3D piece.
- Trainer portraits: grayscale by default, transitions to full color on hover (300ms).
- Subtle film grain overlay (`fixed inset-0 z-[60] pointer-events-none opacity-[0.04]`) on hero and feature sections.

## 7. Voice

Short, certain, never hyped. Imperative verbs. The brand does not "elevate" or "unleash" anything. It trains people.

- ✅ "Train with intent."
- ❌ "Elevate your fitness journey to the next level."

## 8. Pre-flight (run before declaring done)

- [ ] Hero fits in viewport, CTA visible without scroll
- [ ] No em-dashes anywhere (use commas, periods, or hyphens)
- [ ] Gold count ≤ 3 per viewport
- [ ] Every motion has `useReducedMotion` fallback
- [ ] All `{{PLACEHOLDER}}` tokens listed in README
- [ ] Lighthouse: 90+ Performance, 100 A11y, 100 SEO
- [ ] Tested at 375px, 768px, 1280px, 1920px
