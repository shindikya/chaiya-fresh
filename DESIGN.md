# Design System

The visual language for the Chaiya website. Anything not specified here should be inherited from Tailwind defaults.

---

## Colour palette

### Brand

| Token | Hex | Tailwind alias | Use |
| --- | --- | --- | --- |
| `brand.green` | `#1A4731` | `chaiya-green-700` | Primary brand surface, primary buttons, footer, headings on light bg |
| `brand.green.dark` | `#123320` | `chaiya-green-800` | Hover for primary, deepest section bg |
| `brand.green.light` | `#2A6044` | `chaiya-green-600` | Subtle bg blocks, secondary surfaces |
| `brand.gold` | `#C9A84C` | `chaiya-gold-500` | Accent: CTAs, underlines, decorative rules, key callouts |
| `brand.gold.dark` | `#A98A2E` | `chaiya-gold-600` | Hover for gold elements |
| `brand.white` | `#FFFFFF` | `white` | Page bg, button text on green |

### Neutrals

| Token | Hex | Use |
| --- | --- | --- |
| `ink-900` | `#111714` | Primary body text |
| `ink-700` | `#3A4540` | Secondary text |
| `ink-500` | `#6B7873` | Muted text, captions |
| `ink-200` | `#D8DEDB` | Borders, dividers |
| `ink-50` | `#F5F7F6` | Section bg alternates |

### Tailwind v4 theme (in `app/globals.css`)

This project uses Tailwind v4, which configures the design tokens in CSS via `@theme` rather than a `tailwind.config.ts` file. Custom-property names map directly to utility names — `--color-chaiya-green-700` becomes `bg-chaiya-green-700`, `text-chaiya-green-700`, etc.

```css
@import "tailwindcss";

@theme {
  --color-chaiya-green-600: #2a6044;
  --color-chaiya-green-700: #1a4731;
  --color-chaiya-green-800: #123320;

  --color-chaiya-gold-500: #c9a84c;
  --color-chaiya-gold-600: #a98a2e;

  --color-ink-50: #f5f7f6;
  --color-ink-200: #d8dedb;
  --color-ink-500: #6b7873;
  --color-ink-700: #3a4540;
  --color-ink-900: #111714;
}

@theme inline {
  --font-sans: var(--font-body);
  --font-display: var(--font-display);
  --font-thai: var(--font-thai);
}
```

---

## Typography

### Font stack

| Role | Family | Notes |
| --- | --- | --- |
| Headings (EN) | **Playfair Display** | 600/700 weights, serif, used for H1–H3 |
| Body (EN) | **Inter** | 400/500/600 — body, labels, UI |
| All Thai text | **Noto Sans Thai** | 400/500/600 — used for both headings and body in TH locale (Playfair has no Thai glyphs) |

### Loading

Use `next/font/google` for all three. Define CSS variables `--font-display` (Playfair), `--font-body` (Inter), `--font-thai` (Noto Sans Thai). Toggle root font-family on `<html lang="th">` so Thai pages get Noto Sans Thai for both headings and body.

### Type scale (desktop → mobile)

| Token | Desktop | Mobile | Family | Tracking |
| --- | --- | --- | --- | --- |
| `display` | 64 / 72 | 40 / 48 | Playfair | -0.02em |
| `h1` | 48 / 56 | 32 / 40 | Playfair | -0.01em |
| `h2` | 36 / 44 | 28 / 36 | Playfair | -0.01em |
| `h3` | 24 / 32 | 22 / 30 | Playfair | 0 |
| `lead` | 20 / 32 | 18 / 28 | Inter | 0 |
| `body` | 16 / 26 | 16 / 26 | Inter | 0 |
| `small` | 14 / 22 | 14 / 22 | Inter | 0 |
| `eyebrow` | 12 / 16 | 12 / 16 | Inter, uppercase, 600, +0.12em tracking | wide |

(Format: font-size / line-height in px.)

### Thai adjustments

- Add ~4px to line-height for any Thai block (Thai glyphs need more vertical space).
- Slightly reduce display sizes (prefer H1 over display) — Thai serif headings don't render at huge sizes.
- Avoid italic — Thai has no italic convention.

---

## Layout

- **Container:** max-width `1200px`, horizontal padding `24px` (mobile) → `32px` (md) → `48px` (lg).
- **Section vertical rhythm:** `py-16` mobile, `py-24` md, `py-32` lg for hero/feature sections; `py-12 / py-16 / py-20` for utility sections.
- **Grid:** 12-col with 24px gutter on desktop, single column on mobile, 2-col on md.
- **Border radius:** `rounded-md` (6px) for inputs/buttons, `rounded-xl` (12px) for cards, `rounded-2xl` (16px) for hero/feature blocks.
- **Shadow:** restrained — `shadow-sm` for resting cards, `shadow-md` on hover. No glow, no neon.

---

## Buttons

### Primary
- Bg: `chaiya-green-700` · Text: white · Border: none.
- Hover: bg `chaiya-green-800`.
- Padding: `px-6 py-3` (default), `px-5 py-2.5` (compact).
- Font: Inter 600, 16px.
- Border-radius: `rounded-md`.

### Secondary (gold)
- Bg: `chaiya-gold-500` · Text: `chaiya-green-800` · Border: none.
- Hover: bg `chaiya-gold-600`.
- Same sizing as primary.
- Use sparingly — reserved for highest-priority CTA (e.g. final CTA band).

### Ghost
- Bg: transparent · Text: `chaiya-green-700` · Border: 1px `chaiya-green-700`.
- Hover: bg `chaiya-green-700/5`.

### On-dark variant
- When sitting on a `chaiya-green-700` band: use solid gold (Secondary) or a white outlined ghost.

---

## Cards

- Bg: white · Border: 1px `ink-200` · Radius: `rounded-xl` · Padding: `p-6` md, `p-8` lg.
- Hover: lift via `shadow-md`, no scale.
- Image cards: 16:9 image at top, content below; image has no border-radius bleed (clip with `overflow-hidden`).
- Country / product cards: include a small gold rule (2px tall, 32px wide) above the heading as a brand cue.

---

## Navigation

- **Top bar:** white bg, `h-20` desktop / `h-16` mobile. Logo left, nav centre-right, language toggle + "Request a Quote" button right.
- **Nav items:** Inter 500, 15px, `chaiya-green-800`. Active page underlined with gold 2px rule.
- **Sticky:** sticks on scroll, with `shadow-sm` after 24px scroll.
- **Mobile:** hamburger → full-screen overlay, deep-green bg, white nav text, gold CTAs.
- **Language toggle:** EN / TH text toggle, small caps Inter 600, separator `|`.

---

## Hero

- Full-bleed image bg with deep-green `mix-blend-multiply` overlay at 60% opacity for legibility.
- Content max-width 720px, left-aligned.
- Eyebrow (gold, uppercase, 12px) → H1 display (white, Playfair) → lead (white, Inter, 80% opacity) → CTA pair.
- Min-height: `min-h-[640px]` desktop, `min-h-[520px]` mobile.

---

## Forms

- Inputs: white bg, 1px `ink-200` border, `rounded-md`, `px-4 py-3`, Inter 16px.
- Focus: 2px `chaiya-gold-500` ring, no border colour change (so colourblind users still see the focus).
- Labels: Inter 500, 14px, `ink-700`, sit above input.
- Error: 1px red `#B42318` border + small red text below.
- Submit: primary green button, full-width on mobile.

---

## Iconography

- Use **Lucide** for all UI and service icons.
- Stroke 1.75px, 24px default, `chaiya-green-700` on light, `chaiya-gold-500` on dark.
- No emoji in body copy.

---

## Photography direction

**Universal rules:**

- Real over staged. No conference-room handshakes, no laughing-in-suits stock.
- Wide, calm, cinematic — golden-hour or overcast light preferred.
- Industrial and agricultural subjects shot with respect for the work, not as backdrop.
- No people on Home / Divisions hero — let the trade speak. People appear on Team and parts of About.

**Section-by-section Unsplash search terms:**

| Use | Search terms |
| --- | --- |
| Home hero | `cargo ship aerial`, `port containers sunset`, `bulk carrier sea` |
| Home division split – Fresh | `thai fruit market crate`, `tropical produce export`, `harvest farm thailand` |
| Home division split – Trading | `radiata pine logs`, `steel rebar warehouse`, `lumber yard stack` |
| About story | `bangkok skyline river`, `shipping office paperwork`, `commodity trader desk` |
| Divisions / Fresh hero | `mango crate harvest`, `durian market thailand`, `green herbs farm` |
| Divisions / Trading hero | `pine forest new zealand`, `timber stack mill`, `scrap metal yard industrial` |
| Products – Fruits | `tropical fruit harvest`, `mango durian longan` |
| Products – Vegetables | `fresh vegetables crate market`, `baby corn farm` |
| Products – Herbs | `thai basil lemongrass`, `herb harvest tropical` |
| Products – Timber | `radiata pine log`, `timber sawmill stack` |
| Products – Steel rods | `steel rebar warehouse`, `construction steel rods` |
| Products – Scrap metal | `scrap metal industrial yard`, `metal recycling baled` |
| Services | `commodity trader meeting`, `shipping documentation`, `port logistics dock` |
| Global network | `world map vintage trade`, `globe shipping routes`, `port world map` |
| Country – Thailand | `bangkok port aerial`, `thailand harvest farm` |
| Country – New Zealand | `new zealand pine forest`, `new zealand port log` |
| Country – Netherlands | `rotterdam port containers`, `dutch shipping canal` |
| Country – Kenya | `kenya farm produce`, `mombasa port` |
| Country – Vietnam | `vietnam port haiphong`, `vietnam farm fields` |
| Country – India | `india port mumbai`, `indian steel mill` |
| Team | placeholder until real photography commissioned — neutral office or warehouse environments, no stock people |
| Contact | `world map flat`, `bangkok port aerial`, `cargo ship sunset` |

All Unsplash images: download licence-permitted, store locally in `/public/images/`, never hot-link.

---

## Bilingual (EN / TH) implementation notes

- **Routing:** App Router i18n with EN at `/` and TH at `/th`. Every page must exist in both locales.
- **Content source:** Sanity CMS, with each translatable string stored as a localised object (`{ en: '...', th: '...' }`). Designs must not hard-code copy lengths.
- **Font swap:** in TH locale, set root `font-family` to `Noto Sans Thai` for both headings and body. Playfair Display does not support Thai glyphs.
- **Line-height:** Thai blocks add ~4px to line-height; build into utility classes (`leading-th`).
- **Word-break:** Thai has no spaces between words. Use `word-break: break-word; line-break: loose;` on long text blocks.
- **Toggle:** persistent EN/TH switcher in nav and footer. Selection saved in cookie and respected on next visit.
- **Forms:** labels and validation messages must be translated. Error responses from the API include locale.
- **SEO:** `<html lang="...">` per locale, `hreflang` tags on every page pointing to the other locale, locale-aware `<title>` and `<meta description>`.
- **Numbers and dates:** use `Intl.NumberFormat` and `Intl.DateTimeFormat` with the active locale.
