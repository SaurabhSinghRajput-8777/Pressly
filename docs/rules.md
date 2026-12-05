# Pressly Web Engineering & Design Rules (`rules.md`)

This document governs code generation, UI layout, animation, and deployment for the **Pressly** single-page storytelling website (Yellow Mustard Oil, Black Mustard Oil, Virgin Coconut Oil, Natural Jaggery) built with **Astro**, **React Islands**, **Tailwind CSS**, **Lenis**, **GSAP ScrollTrigger**, and **Cloudflare static hosting**.

---

## 1. Anti-AI-Slop & Aesthetic Guardrails

### Ban Generic AI Visual Clichés
* **No SaaS / Neon / Cyber Aesthetics:** Never use glowing neon borders, glassmorphism blur cards, purple-to-cyan gradients, 3D SaaS mockups, or floating abstract blobs.
* **No Generic Stock Cliché Copy:** Ban empty hype phrases like *"Elevate your wellness journey"*, *"Unleash the power of nature"*, *"Revolutionizing everyday living"*, or *"Next-generation purity"*. Write concrete, grounded copy tied to cold-pressing, seed/coconut/sugarcane origins, aroma, taste, and pack sizes.
* **No Emoji Spam in UI or Headings:** Never decorate headings, buttons, or badges with rows of emojis. Keep UI clean and editorial.
* **No Bloated Multi-Column Marketing Walls:** Keep sections focused, airy, and single-purpose. Avoid 10-card feature grids, fake urgency timers, or pop-up newsletter modals.

### Layout & Visual Discipline
* **Centered Single-Page Architecture:** Constrain main content inside a reusable `<Container>` (`max-w-[1200px] mx-auto px-6 sm:px-10`) with generous side margins and consistent vertical rhythm (`py-20 md:py-28`).
* **Color Restraint:** Stick to a cohesive, warm harvest palette—warm off-white/cream background, deep charcoal/espresso primary text, muted earth/olive secondary text, and one rich amber/ochre accent for primary CTAs and active states.
* **Typography Discipline:** Pair one expressive editorial display font with one clean, legible sans-serif body font. Maintain clear typographic hierarchy and comfortable line length (`max-w-2xl` for long prose).
* **Surface & Contrast:** Ensure high text-to-background contrast (`>= 4.5:1` for body copy) across all buttons, badges, and overlays over imagery.

---

## 2. Component Architecture & Reusability Rules

* **Single Source of Truth:** Store brand details, WhatsApp number, navigation items, story beats, comparison rows, and product SKUs in `src/data/` (`site.ts`, `products.ts`). Never hardcode duplicate product names, pack sizes, or raw `wa.me` strings inside section components.
* **Reusable Primitives First (`src/components/ui/`):** Build and reuse shared UI components instead of copy-pasting markup:
  * `Container.astro` — width constraint and horizontal padding.
  * `SectionHeader.astro` — eyebrow, title, and optional description alignment.
  * `Badge.astro` — consistent pill/tag styling for certifications and product highlights.
  * `TrustItem.astro` — icon + label + short note block for trust/purity items.
  * `WhatsAppButton.tsx` — unified WhatsApp CTA supporting variants (`primary`, `secondary`, `card`, `floating`) and context-aware message generation.
  * `ProductCard.tsx` — reusable card for each of the 4 products with size selection state and dynamic `WhatsAppButton`.
* **Islands Only When Interactive:** Keep `Navbar.astro`, `Hero.astro`, `Comparison.astro`, `BulkBanner.astro`, `Footer.astro`, and `WhatsAppFloat.astro` as zero-JS Astro components. Use React only in `ScrollStory.tsx` (`client:visible`) and `ProductGrid.tsx` (`client:visible`).
* **Small, Single-Responsibility Files:** Keep components modular and readable. Extract helper functions (such as WhatsApp URL encoding and canvas `object-cover` drawing math) into dedicated utilities rather than burying complex logic inside JSX.

---

## 3. Smooth Scrolling & Scroll-Scrubbed Canvas Rules

* **Lenis + GSAP Synchronization:** Initialize Lenis smoothly and connect it to `ScrollTrigger.update` via `gsap.ticker` so scroll position and scrubbed frames never drift out of sync.
* **No Scrubbing `<video>` Elements:** Never scrub an HTML5 `<video>` element on scroll. Render the extracted WebP frame sequence onto an HTML5 `<canvas>` driven by `ScrollTrigger` (`scrub: 0.5`).
* **Progressive Frame Loading:** Load initial frames immediately on mount so the canvas has a frame ready right away, and preload remaining frames in the background without blocking first paint.
* **Exact Aspect Framing:** Compute `object-cover` source/destination coordinates inside the canvas draw helper so images fill the canvas cleanly without stretching or distortion across viewports.
* **Reduced Motion Support:** Always check `prefers-reduced-motion: reduce`. When enabled, skip scroll pinning/scrubbing and display a clean static visual fallback.

---

## 4. Performance, Accessibility & Cloudflare Rules

* **Fast Initial Load:**
  * Mark only the Hero image with `loading="eager"` and `fetchpriority="high"`.
  * Lazy-load below-the-fold images and mount interactive islands with `client:visible`.
  * Explicitly set `width` and `height` (or aspect ratio) on images and containers to avoid layout shifts (`CLS = 0`).
* **Cloudflare Free Static Limits:**
  * Keep output static (`output: 'static'`) building to `dist/`.
  * Keep every asset well under **25 MiB** and total file count minimal (~75–90 compressed `.webp` frames under ~2 MB combined).
  * Configure long-lived immutable cache headers in `public/_headers` for `/frames/*` and `/_astro/*`.
* **Accessibility & Links:**
  * Use semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), descriptive `alt` text on every image, and visible keyboard focus rings.
  * Open external WhatsApp links (`https://wa.me/...`) with `target="_blank"` and `rel="noopener noreferrer"`.

---

## 5. Code Generation Checklist Before Finishing Any Edit

1. Does it reuse existing primitives (`Container`, `SectionHeader`, `Badge`, `TrustItem`, `WhatsAppButton`, `ProductCard`) and `src/data/*`?
2. Are all 4 Pressly products (`Yellow Mustard Oil`, `Black Mustard Oil`, `Virgin Coconut Oil`, `Natural Jaggery`) supported with working size toggles and pre-filled WhatsApp messages?
3. Is the layout centered (`max-w-[1200px]`), clean, high-contrast, and free of AI cliché copy or bloat?
4. Are scroll scrubbing, `prefers-reduced-motion`, image attributes, and Cloudflare static asset limits respected?