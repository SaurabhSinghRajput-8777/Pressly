# Technical Requirements Document (TRD): Pressly Storytelling & Lead-Gen Website

## 1. Document Control

* **Project Name:** Pressly Digital Storefront & Brand Narrative

* **Version:** 1.1

* **Companion Document:** `prd.md`

* **Target Deployment:** Cloudflare (Free Tier Static Hosting via Workers Static Assets / Pages)

* **Architecture Style:** Static Site Generation (SSG) with Modular, Reusable UI Primitives & Selective Client Islands

## 2. System Architecture & Tech Stack

The application is engineered as a static-first web site with zero server runtime overhead, maximizing initial load speed, SEO, and edge cacheability while delivering smooth 60 FPS scroll-scrubbing and interactive WhatsApp enquiry links through strictly reusable components.

| Layer | Technology / Tool | Role & Rationale | 
| ----- | ----- | ----- | 
| **Core Framework** | **Astro** (`output: 'static'`) | Ships zero JS by default; composes reusable `.astro` UI primitives at build time and hydrates interactive React islands only where needed. | 
| **Interactive Islands** | **React** (`.tsx` islands) | Powers interactive state (pack-size toggles in `ProductGrid.tsx` and `<canvas>` scrubbing in `ScrollStory.tsx`). | 
| **Styling** | **Tailwind CSS** | Utility-first styling paired with reusable layout primitives (`Container`, `SectionHeader`, `Button`, `Badge`). | 
| **Smooth Scrolling** | **Lenis** (`lenis`) | Lightweight smooth-scrolling library providing consistent inertial scroll physics across desktop and mobile. | 
| **Scroll Scrubbing** | **GSAP** + **ScrollTrigger** | Scrubs HTML5 `<canvas>` frames smoothly along scroll progress and synchronizes with Lenis. | 
| **Image Optimization** | `astro:assets` + **WebP / AVIF** | Generates optimized image formats and prevents Cumulative Layout Shift (`CLS = 0`) with explicit dimensions. | 
| **Hosting & CDN** | **Cloudflare** (Free Tier) | Global static asset delivery, free SSL, and automated GitHub CI/CD builds at zero hosting cost. | 

## 3. Modular & Reusable Component Architecture

To avoid code duplication and enforce visual consistency across every section, the codebase is split into **UI Primitives** (`src/components/ui/`), **Section Modules** (`src/components/sections/`), and **Interactive Islands** (`src/components/islands/`).

```
pressly-web/
├── public/
│   ├── _headers                      # Cache-Control headers for immutable static/frame assets
│   ├── frames/                       # Scroll sequence frames (e.g., frame_001.webp ... frame_080.webp)
│   └── images/                       # Hero, comparison, and product photography (WebP/AVIF)
├── src/
│   ├── components/
│   │   ├── ui/                       # Reusable Atomic UI Primitives (zero duplicated styling)
│   │   │   ├── Container.astro       # Standardized max-w-[1200px] centered wrapper with responsive gutters
│   │   │   ├── SectionHeader.astro   # Reusable eyebrow, H2 title, and subtitle block
│   │   │   ├── WhatsAppButton.tsx    # Shared WhatsApp CTA button (works in both .astro & .tsx)
│   │   │   ├── Badge.astro           # Reusable purity/trust pill badge (FSSAI, Cold-Pressed, etc.)
│   │   │   └── TrustItem.astro       # Reusable icon + label card for trust & comparison highlights
│   │   ├── islands/                  # Interactive React Client Islands
│   │   │   ├── ScrollStory.tsx       # GSAP ScrollTrigger + <canvas> frame scrubber
│   │   │   ├── ProductGrid.tsx       # Maps ProductCard instances in a responsive grid
│   │   │   └── ProductCard.tsx       # Reusable product card with size pills & WhatsAppButton
│   │   └── sections/                 # Page-level static Astro sections composed from UI primitives
│   │       ├── Navbar.astro          # Sticky navigation bar using Container + WhatsAppButton
│   │       ├── Hero.astro            # Hero section using Container, Badge & WhatsAppButton
│   │       ├── Comparison.astro      # Purity matrix using Container, SectionHeader & TrustItem
│   │       ├── BulkBanner.astro      # Wholesale/gifting banner using Container & WhatsAppButton
│   │       ├── WhatsAppFloat.astro   # Persistent floating WhatsApp action button
│   │       └── Footer.astro          # Footer using Container & centralized site config
│   ├── data/
│   │   ├── site.ts                   # Centralized brand metadata, nav links, trust badges & WhatsApp config
│   │   └── products.ts               # Product catalog types, SKUs, sizes, and WhatsApp URL helper
│   ├── layouts/
│   │   └── Layout.astro              # HTML document shell, fonts, meta tags, and Lenis initialization
│   └── pages/
│       └── index.astro               # Clean single-page composition assembling sections
├── astro.config.mjs
├── tailwind.config.mjs
└── package.json

```

### Reusable Component Contracts (`src/components/ui/` & `islands/`)

1. **`Container.astro`:**

   * **Props:** `as?: 'div' | 'section' | 'header' | 'footer'`, `id?: string`, `class?: string`.

   * **Responsibility:** Enforces the centered `max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8` layout constraint across all sections.

2. **`SectionHeader.astro`:**

   * **Props:** `eyebrow?: string`, `title: string`, `subtitle?: string`, `align?: 'left' | 'center'`.

   * **Responsibility:** Renders consistent editorial headings across `ScrollStory`, `ProductGrid`, and `Comparison`.

3. **`WhatsAppButton.tsx` (Cross-Compatible Primitive):**

   * **Props:** `label: string`, `productName?: string`, `size?: string`, `mode?: 'general' | 'product' | 'bulk'`, `variant?: 'primary' | 'secondary' | 'outline'`, `fullWidth?: boolean`.

   * **Responsibility:** Single reusable CTA component used inside static `.astro` sections (`Navbar`, `Hero`, `BulkBanner`) and interactive `.tsx` islands (`ProductCard`), automatically generating safe `wa.me` URLs with `target="_blank" rel="noopener noreferrer"`.

4. **`ProductCard.tsx`:**

   * **Props:** `product: Product`.

   * **Responsibility:** Encapsulates pack-size selection state (`useState(product.defaultSize)`), studio image display, `Badge` rendering, and embeds `WhatsAppButton` bound to the active pack size.

5. **`Badge.astro` & `TrustItem.astro`:**

   * **Responsibility:** Eliminates repeated pill/icon markup across Hero callouts, Product cards, and the Purity Comparison section.

## 4. Data Model & WhatsApp URL Specification

All site copy, navigation links, and product data live in `src/data/site.ts` and `src/data/products.ts` so components remain purely presentational and data-driven.

```
// src/data/products.ts
export type PackSize = string;

export interface Product {
  id: string;
  name: string;
  badge: string;
  description: string;
  image: string;
  imageAlt: string;
  sizes: PackSize[];
  defaultSize: PackSize;
}

// Format: Country code + number without '+' or spaces (e.g., "919876543210")
export const WHATSAPP_NUMBER = "91XXXXXXXXXX";

export function createWhatsAppUrl(options?: {
  productName?: string;
  size?: string;
  mode?: "general" | "product" | "bulk";
}): string {
  const mode = options?.mode ?? "general";

  let text =
    "Hi Pressly! I would like to enquire about your cold-pressed oils and natural jaggery.";

  if (mode === "bulk") {
    text =
      "Hi Pressly! I would like to enquire about bulk, wholesale, or gifting pricing.";
  } else if (mode === "product" && options?.productName && options?.size) {
    text = `Hi Pressly! I would like to enquire about ${options.productName} (${options.size}). Please share price and delivery details.`;
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

```

## 5. Key Module Specifications

### 5.1 Smooth Scroll & GSAP Synchronization (`Layout.astro` + `ScrollStory.tsx`)

* Initialize a single **Lenis** instance on the client and hook Lenis's `scroll` event into `ScrollTrigger.update`.

* Add `lenis.raf(time * 1000)` to `gsap.ticker` and set `gsap.ticker.lagSmoothing(0)` so scroll scrubbing stays locked to frame updates without drift.

* Ensure anchor link clicks (`#process`, `#products`, `#why-pressly`) scroll smoothly via Lenis (`lenis.scrollTo(target)`).

### 5.2 Scroll-Scrubbed Canvas Engine (`ScrollStory.tsx`)

* **Frame Budget:** Target **60–90 compressed `.webp` frames** (`1280x720` or matching aspect ratio, quality `~75–80`, `~15–25 KB` per frame) totaling roughly `1.2–2.2 MB` across the entire sequence.

* **Progressive Loading Strategy:**

  1. Eagerly load the first `10–15` frames on mount so frame `0` renders promptly when scrolled into view.

  2. Preload remaining frames in small batches or via `requestIdleCallback` / `setTimeout` after initial mount so initial page load is not blocked.

* **Canvas Rendering:**

  * Size `<canvas>` backing resolution using `window.devicePixelRatio` (capped at `2` to protect mobile GPUs) while keeping CSS dimensions responsive.

  * Implement an `object-cover` aspect-ratio drawing helper so frames fill the container cleanly without distortion.

  * Map `ScrollTrigger` progress (`0` to `1`) to frame index `0` to `frames.length - 1` (`scrub: 0.5`).

* **Reduced Motion (`prefers-reduced-motion: reduce`):**

  * Skip `ScrollTrigger` pin/scrub setup and render a representative static frame/image with story stages displayed cleanly.

### 5.3 Above-the-Fold & Media Performance

* Set `loading="eager"` and `fetchpriority="high"` on the primary hero visual; set `loading="lazy"` and `decoding="async"` on below-the-fold images.

* Always provide explicit `width` and `height` (or aspect-ratio containers) on images and icons to guarantee `CLS = 0`.

## 6. Cloudflare Free Tier Constraints & Edge Caching

### 6.1 Platform Limits to Respect

* **Max File Size:** Individual static files must stay well below Cloudflare's **25 MiB** per-asset limit.

* **File Count:** Keep total site files modest (typically `< 150` files including WebP frames), far below the static asset count limit.

* **Build Output:** Static directory (`dist`) with zero server-side functions required.

### 6.2 Cache Headers (`public/_headers`)

```
/frames/*
  Cache-Control: public, max-age=31536000, immutable

/_astro/*
  Cache-Control: public, max-age=31536000, immutable

```

## 7. Build, Verification & Deployment Workflow

1. **Local Development:** Run `npm run dev` to verify layout, responsive breakpoints, size toggles, and WhatsApp URL parameters.

2. **Production Build & Preview:** Run `npm run build && npm run preview` to confirm static output in `dist/` and test production asset paths.

3. **Performance Audit:** Run Lighthouse (Mobile & Desktop) checking Performance (`>= 95`), FCP (`< 1.0s` target), and CLS (`0`).

4. **Cloudflare Deployment:**

   * Push code to GitHub (`main` branch).

   * Connect repository in Cloudflare (Workers Static Assets / Pages) with framework preset **Astro**, build command `npm run build`, and output directory `dist`.