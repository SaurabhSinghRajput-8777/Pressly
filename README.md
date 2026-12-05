# Pressly — Natural & Unrefined

Marketing and product showcase website for **Pressly**, offering small-batch, zero-heat, cold-pressed oils (Yellow Mustard Oil, Black Mustard Oil, Virgin Coconut Oil) and chemical-free Natural Jaggery, with direct WhatsApp ordering and bulk/gifting enquiries.

---

## Tech Stack

- **Framework:** [Astro](https://astro.build/) (`^7.4.1`) with static output
- **UI Islands:** [React 19](https://react.dev/) (`@astrojs/react`)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **Animations & Smooth Scroll:** [GSAP](https://gsap.com/) (`ScrollTrigger`) + [Lenis](https://lenis.darkroom.engineering/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Language:** TypeScript / JavaScript

---

## Key Features

- **Preloader & Navbar Docking Transition (`Preloader.tsx` + `TechText.jsx`):** Interactive canvas-based wordmark preloader that docks smoothly into the navbar logo (`#navbar-logo`), with letter-by-letter outline reveal, pixel specks, and click-kick physics.
- **Interactive Scroll Story (`ScrollStory.tsx`):** Full-viewport (`100dvh`) 230-frame PNG canvas sequence (`/frames-pouring/frame_*.png`) controlled via GSAP + wheel/touch navigation.
- **Products Showcase (`ProductGrid.tsx`):** Responsive 4-SKU showcase (`2×2` on mobile/tablet, `4` columns on desktop) with GSAP scroll-reveal animation.
- **The Pressly Standard (`SocialProof.astro`):** Full-height split layout pairing mill photography with 4 key purity metrics over an interactive `LightTunnel` canvas background.
- **Cold-Pressed vs. Refined Comparison (`Comparison.astro`):** Side-by-side comparison over an animated `LineWaves` background.
- **Interactive Testimonials (`Testimonials.tsx`):** Stacked card deck with custom cursor navigation on desktop and tap-to-advance on touch devices.
- **FAQ & Curved Marquee (`FAQ.astro` + `TextLoop.jsx`):** Smooth `<details>` accordion paired with a curved SVG `TextLoop` ribbon.
- **WhatsApp Conversion Flow & Mobile Navigation:** Responsive mobile/tablet drawer menu, sticky back-to-top control, and pre-filled WhatsApp enquiry links.

---

## Project Structure

```text
├── public/
│   ├── favicon.svg              # Custom dashed-P selection favicon
│   ├── frames-pouring/          # 230 PNG frames for the ScrollStory canvas
│   └── images/                  # Product, hero, and section imagery
├── src/
│   ├── components/
│   │   ├── islands/             # Interactive React islands (ScrollStory, TechText, Preloader, etc.)
│   │   ├── sections/            # Astro page sections (Navbar, SocialProof, Comparison, FAQ, Footer)
│   │   └── ui/                  # Reusable Astro UI primitives
│   ├── data/
│   │   ├── products.ts          # Product catalog & WhatsApp URL helper
│   │   └── site.ts              # Site copy, navigation links, comparison rows, FAQs
│   ├── layouts/
│   │   └── Layout.astro         # Base HTML head, fonts, Lenis/GSAP setup, Preloader
│   ├── pages/
│   │   └── index.astro          # Landing page composition
│   ├── styles/
│   │   └── global.css           # Theme tokens and Tailwind CSS v4 configuration
│   └── utils/
│       └── canvasCover.ts       # Canvas object-cover image helper
├── astro.config.mjs
└── package.json
```

---

## Local Development

### Prerequisites

- Node.js (LTS recommended)
- npm

### Commands

```bash
# Install dependencies
npm install

# Start the local dev server (http://localhost:4321)
npm run dev

# Build static production output to ./dist
npm run build

# Preview the production build locally
npm run preview
```

---

## Deployment (Cloudflare Pages)

1. Connect the GitHub repository (`SaurabhSinghRajput-8777/Pressly`) in **Cloudflare Dashboard → Workers & Pages → Create → Pages**.
2. Configure the build settings:
   - **Production branch:** `main`
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Click **Save and Deploy**. Every push to `main` automatically triggers a new build and deployment.
