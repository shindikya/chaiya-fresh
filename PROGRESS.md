# Build Progress

Phased build checklist. Tick items as they're completed.

---

## Phase 1 — Setup & foundation

- [x] Initialise Next.js (App Router) with TypeScript and Tailwind — Next 16.2.4 + Tailwind v4
- [x] Configure Tailwind with brand colour palette (chaiya-green, chaiya-gold, ink scale) — in `app/globals.css` via `@theme` (Tailwind v4 CSS-first config)
- [x] Set up font loading via `next/font` — Playfair Display, Inter, Noto Sans Thai (CSS variables)
- [x] Add base global styles (resets, body font, focus ring colour, Thai locale font swap)
- [x] Configure path alias `@/*`
- [x] Configure ESLint and Prettier — `.prettierrc.json`, `.prettierignore`, `format` / `format:check` scripts
- [x] Set up i18n routing scaffold (`/` for EN, `/th` for TH) — `middleware.ts` injects `x-pathname`, root layout sets `<html lang>`
- [x] Add basic SEO metadata defaults in root layout (title template, description, OG, hreflang)
- [x] Add `.env.example` with required env var names (Resend API key, Sanity project id, site URL)
- [x] First commit + remote push verified — `0402ac2` initial commit on `origin/main` at https://github.com/shindikya/chaiya-fresh.git

### Phase 1 notes / follow-ups

- Next 16 deprecated `middleware.ts` in favour of `proxy.ts`. Build still works; rename in Phase 2 alongside the layout shell work.
- Tailwind v4 means there is **no `tailwind.config.ts`**. Brand tokens live in `app/globals.css` `@theme` block. DESIGN.md updated to reflect this.

## Phase 2 — Global components

- [ ] Layout shell (header + footer + main slot)
- [ ] Header: logo placeholder, nav, language toggle, "Request a Quote" CTA
- [ ] Mobile nav: hamburger + full-screen overlay
- [ ] Footer: brand block, link columns, social/contact stub, language toggle, legal line
- [ ] Button component (primary / secondary / ghost / on-dark variants)
- [ ] Card component (default + image variant)
- [ ] Section wrapper (consistent vertical rhythm + container)
- [ ] Eyebrow / heading / lead typography components
- [ ] CTA band component (deep-green block with heading + button)
- [ ] Form input + textarea + select with label, error, helper
- [ ] Country card component
- [ ] Product card component
- [ ] Service block component
- [ ] Team card component
- [ ] LanguageToggle component (EN / TH)

## Phase 3 — Page builds

- [ ] Home `/`
- [ ] About `/about`
- [ ] Divisions hub `/divisions`
- [ ] Chaiya Fresh `/divisions/chaiya-fresh`
- [ ] Chaiya Trading `/divisions/chaiya-trading`
- [ ] Products `/products` (grid + filter)
- [ ] Product detail `/products/[slug]`
- [ ] Services `/services`
- [ ] Global Network `/global-network`
- [ ] Team `/team`
- [ ] Contact `/contact` (form)
- [ ] 404 page
- [ ] Form-success state

## Phase 4 — Content & i18n

- [ ] Pour all EN copy from CONTENT.md into pages
- [ ] Set up Sanity project + schemas (page, division, product, country, teamMember, service)
- [ ] Wire products grid to Sanity
- [ ] Wire team page to Sanity
- [ ] Wire country profiles to Sanity
- [ ] Translate all static strings to TH (initial pass — client to review)
- [ ] Verify TH font swap (Noto Sans Thai applied site-wide on `/th`)
- [ ] Verify TH line-height utility on long body blocks
- [ ] Add `hreflang` and locale-aware metadata
- [ ] Confirm language toggle preserves current page across locales

## Phase 5 — Imagery

- [ ] Source Unsplash images per DESIGN.md mapping
- [ ] Optimise (WebP, multiple sizes) and place in `/public/images/`
- [ ] Apply images: Home hero, division split, USPs, network, CTA band
- [ ] Apply images: About hero + story
- [ ] Apply images: Divisions hub + Fresh + Trading heroes
- [ ] Apply images: Products grid placeholders + detail pages
- [ ] Apply images: Services hero + how-we-work
- [ ] Apply images: Global Network hero + country cards
- [ ] Apply images: Team page environment shots (placeholder until real photos)
- [ ] Apply images: Contact page
- [ ] Add Open Graph / Twitter card images per page

## Phase 6 — Technical & performance

- [ ] Wire Contact form to Resend (server action or API route)
- [ ] Add basic spam protection (honeypot + rate limit)
- [ ] Add form success / error states
- [ ] Sitemap.xml + robots.txt
- [ ] Per-page metadata (title, description, OG)
- [ ] Structured data (Organization schema)
- [ ] Image optimisation via `next/image` everywhere
- [ ] Lighthouse pass — target 90+ across Performance, Accessibility, Best Practices, SEO
- [ ] Keyboard nav and focus order pass
- [ ] Colour contrast pass (gold-on-white especially)
- [ ] 404 + error boundary tested
- [ ] Set up Vercel project, environment variables, preview deploys
- [ ] Configure custom domain once provided

## Phase 7 — Pre-launch handoff

- [ ] Replace all `[PLACEHOLDER: ...]` in copy with confirmed content
- [ ] Replace logo placeholder with final logo files
- [ ] Confirm all team bios and which names get published
- [ ] Confirm and add real contact email, phone, WhatsApp, address, LinkedIn
- [ ] Replace stock team photos with real photography (when available)
- [ ] Final EN copy review with client
- [ ] Final TH copy review with bilingual reviewer
- [ ] Final cross-browser pass (Chrome, Safari, Firefox, mobile Safari, Chrome Android)
- [ ] Form end-to-end test (real send to client inbox)
- [ ] Analytics installed (Plausible or GA4 — confirm preference)
- [ ] Privacy policy + terms pages published (if applicable)
- [ ] Sanity editor walkthrough for client team
- [ ] Launch checklist signed off

## Phase 8 — Post-launch (future)

- [ ] Add testimonials section once available
- [ ] Add press / industry features section once earned
- [ ] Add certifications and compliance badges once confirmed
- [ ] Add downloadable company profile / brochure
- [ ] Case studies module (per shipment / per partnership)
- [ ] Newsletter / supplier updates capture
- [ ] CRM integration (HubSpot or similar) when needed
- [ ] WhatsApp chat widget if it suits buyer behaviour
- [ ] Expand Global Network with new markets as they come online
- [ ] Add a "logistics tracker" portal if Chaiya productises shipment visibility
