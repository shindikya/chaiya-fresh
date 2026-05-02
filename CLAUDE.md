# Chaiya Company Limited — Project Brief

> Master reference for any AI/dev session working on the Chaiya website. Read this first.

## Business overview

**Chaiya Company Limited** is an international trading house, founded 2025 in Bangkok, Thailand and built on more than 25 years of import-export experience. It operates two brands:

- **Chaiya Fresh** — agricultural products (fruits, vegetables, herbs)
- **Chaiya Trading** — industrial commodities (radiata pine logs and timber, steel rods, scrap metal)

The mission is to create efficient, transparent and reliable global trade connections across agricultural and industrial markets.

**Strictly B2B.** No retail, no consumer-facing storefront, no e-commerce checkout, no prices on the site.

## Trade footprint

Active in / shipping to & from: **Thailand** (operational base), **New Zealand**, **Netherlands**, **Kenya**, **Vietnam**, **India**.

- **Importing from:** New Zealand, Kenya, Netherlands, Vietnam, India
- **Exporting to:** Thailand (primary) and international markets per deal

## Products

| Division | Product | Source |
| --- | --- | --- |
| Chaiya Trading | Radiata pine — logs and timber | New Zealand |
| Chaiya Trading | Steel rods | International |
| Chaiya Trading | Scrap metal | International |
| Chaiya Fresh | Fruits, vegetables, herbs | Thailand & regional |

## Services

- Trade brokerage
- Supplier sourcing
- Buyer matching
- Contract structuring (FOB / CFR / CIF)
- Logistics coordination
- Market entry support

Minimums are container-based (FCL) or bulk/vessel-based for logs.

## Target audience

**Primary:** importers, trading houses, sawmills, manufacturers, distributors operating in Thailand and Southeast Asia, with international reach.

**Industries:** timber, construction materials, metals, agriculture.

**Pain points the site must speak to:**

- Difficulty accessing reliable international suppliers
- Inconsistent product quality
- Pricing inefficiencies
- Logistics and coordination challenges
- Limited direct sourcing channels

**Objections to defuse:**

- Trust and credibility — Chaiya is a young company; lean hard on the 25+ years of team experience
- Price competitiveness
- Supply consistency
- Payment security
- Delivery reliability

## Brand identity

| Token | Value |
| --- | --- |
| Primary — Deep green | `#1A4731` |
| Accent — Gold | `#C9A84C` |
| Base — White | `#FFFFFF` |

**Personality:** trustworthy, professional, international, reliable, relationship-driven.

**Tone:** measured, expert, confident — never salesy or retail. Treat readers as fellow professionals.

## Team

| Name | Role | Focus |
| --- | --- | --- |
| Michael Kaiya | Director | Strategy, partnerships, business development |
| Wanatee Bell | Director | Leadership, governance, strategy |
| Naan | Operations Manager | Operations, supplier coordination |
| Fai | Accounting Manager | Finance, compliance |
| Benji | Logistics Manager | Shipping, logistics coordination |

## Website goals

1. **Generate qualified leads** — buyer, supplier and partner enquiries via a quote/contact form.
2. **Establish credibility** — make a brand-new trading house look like a serious counterparty on first scroll.

Visitors are buyers, suppliers and trading partners — never end consumers.

## Recommended technical stack

- **Framework:** Next.js 14+ (App Router), TypeScript
- **Styling:** Tailwind CSS
- **CMS:** Sanity (so non-technical staff can edit content, especially product specs)
- **Hosting:** Vercel
- **Email / form delivery:** Resend (transactional sends from contact + quote forms)
- **i18n:** English (default) + Thai, route-based (e.g. `/`, `/th`)
- **Icons:** Lucide
- **Fonts:** Playfair Display (display), Inter (body), Noto Sans Thai (Thai locale)

## Design constraints

- **No retail / e-commerce affordances** — no "Add to cart", no prices, no SKUs.
- **No clutter** — generous whitespace, restrained palette, single CTA per section.
- **No overpromising** — no fake testimonials, no "world's best", no fabricated metrics.
- **Photography:** professional, international, industrial-and-agricultural — never stock-cliché office handshakes.
- **Bilingual from day one** — every page must work in EN and TH; designs must accommodate Thai line-height and slightly different word lengths.
- **Mobile-first** — buyers in Asia browse on phones; layouts must collapse cleanly.
- **Accessibility:** WCAG 2.1 AA targeted; mind contrast for gold-on-white.

## Reference docs in this repo

- [PAGES.md](./PAGES.md) — page-by-page spec
- [CONTENT.md](./CONTENT.md) — ready-to-use copy
- [DESIGN.md](./DESIGN.md) — design system spec
- [PROGRESS.md](./PROGRESS.md) — phased build checklist
- [content/](./content/) — original discovery brief (sections 1–8)
