# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Health-Conscious Families:** Households replacing refined, solvent-extracted cooking oils and white sugar with traditional, nutrient-rich staples.
- **Culinary Enthusiasts & Home Cooks:** Buyers seeking authentic aroma, pungency (Black Mustard Oil), and purity for everyday Indian cooking and pickling.
- **Bulk, Festive & Gifting Buyers:** Small restaurants, boutique grocers, and families purchasing 5L/5kg packs or curated gift hampers.

## Product Purpose

Pressly is a farm-to-kitchen brand offering pure, cold-pressed oils and unrefined natural jaggery. The digital storefront builds immediate brand trust through a scroll-driven harvest-to-bottle narrative and converts visitor interest directly into high-intent **WhatsApp enquiries** without checkout friction.

## Positioning

- **Low-Temperature Cold Extraction (`<45°C`):** Locks in natural essential fatty acids, vitamins, and authentic aroma, contrasted against high-heat (`>200°C`), hexane-extracted, bleached supermarket oils.
- **Four Core Unrefined SKUs:**
  - `yellow-mustard` — **Yellow Mustard Oil** (`500ml`, `1L`, `5L`)
  - `black-mustard` — **Black Mustard Oil** (`500ml`, `1L`, `5L`)
  - `virgin-coconut` — **Virgin Coconut Oil** (`250ml`, `500ml`, `1L`)
  - `natural-jaggery` — **Natural Jaggery** (`500g`, `1kg`, `5kg`)
- **Zero-Friction Lead-Gen:** Interactive pack-size selection dynamically pre-fills a context-aware WhatsApp enquiry message (`wa.me`).

## Operating Context

- Visitors browse on mobile and desktop, explore the 3-beat harvest-to-bottle story, compare Pressly's cold-pressed standard against refined oils, select a product pack size, and tap through to WhatsApp to enquire about pricing and delivery.
- **Out of Scope (v1.0):** Online payment gateways, automated shipping calculators, user accounts/order tracking, and multi-language localization (English only in v1.0).

## Capabilities and Constraints

- **Static Hosting:** Deployed on Cloudflare Free Tier (`output: 'static'` to `dist/`), with individual assets well under 25 MiB and immutable cache headers for `/_astro/*` and `/frames/*`.
- **Performance & Motion:** Target Lighthouse Performance ≥ 95, FCP < 1.0s, `CLS = 0`, and 60 FPS inertial scrolling via Lenis + GSAP ScrollTrigger `<canvas>` scrubbing (60–90 compressed `.webp` frames).
- **Open / Placeholder Facts:** Actual WhatsApp business number (`91XXXXXXXXXX`), FSSAI license number, and manufacturing/farm origin address are currently placeholders and must not be fabricated.

## Brand Commitments

- **Brand Name:** Pressly
- **Voice:** Concrete, grounded, editorial copy tied to cold-pressing, seed/coconut/sugarcane origins, aroma, taste, and pack sizes—no generic wellness clichés or emoji spam.

## Evidence on Hand

- Product, technical, design, and engineering specifications in `docs/PRD.md`, `docs/TRD.md`, `docs/design.md.md`, and `docs/rules.md`.
- Raw media archive at `assets/background.zip` (~83 MB).
- **Absences (do not fabricate):** Customer testimonials, lab-test PDFs, real pricing, and verified FSSAI/contact details.

## Product Principles

1. **Trust Before Transaction:** Lead with transparent extraction and sourcing proof before asking for an enquiry.
2. **Zero-Friction Conversion:** Every product card, hero, bulk banner, and floating CTA routes cleanly to a pre-filled WhatsApp message.
3. **Calm Editorial Restraint:** Keep sections focused, airy, and legible; avoid marketing bloat, fake urgency, or clutter.
4. **Performance & Accessibility First:** Respect `prefers-reduced-motion`, `CLS = 0`, and fast static edge delivery.

## Accessibility & Inclusion

- WCAG AA/AAA text contrast (`>= 4.5:1` for body copy), semantic HTML landmarks, descriptive `alt` text, visible keyboard focus rings, and static fallback when `prefers-reduced-motion: reduce` is enabled.
