# Design System & Fixed Tokens (`design.md`) — Pressly

## 1. Visual Direction & Hero Image Color Harmony
The Pressly visual system is calibrated around the golden-hour mustard field hero photography:
- **Upper Sky Negative Space:** Soft horizon azure blue (`#89B3D6` to `#C8DCEB`) where primary Hero typography sits.
- **Lower Foreground Field:** Sunlit mustard blossom gold (`#E6B81E`) grounded by deep field olive-green foliage (`#3D4A22`).

To guarantee effortless readability (**WCAG AAA / AA contrast**) directly over the pale sky negative space *and* across warm editorial sections below the fold:
- **Deep Field Forest / Charcoal (`#162214`)** acts as the primary ink and primary button surface—delivering **> 10:1 contrast** on the pale sky (`#B6D0E4`) and **> 14:1 contrast** on warm cream surfaces (`#FAF7F0`).
- **Warm Harvest Amber (`#C88A16`)** and **Pressed Mustard Gold (`#E5A91A`)** serve as rich, warm brand accents echoing the golden oil and mustard blooms.
- **Warm Linen / Cream (`#FAF7F0`)** provides a clean, organic editorial canvas below the hero without harsh stark-white glare.

---

## 2. Fixed CSS Custom Properties (`src/styles/tokens.css`)

All components and Tailwind utilities must reference these exact variables. Never hardcode arbitrary hex codes or pixel font sizes inside components.

```css
:root {
  /* =========================================================
     1. BRAND & SURFACE COLORS
     ========================================================= */
  --color-bg-primary: #FAF7F0;         /* Warm Linen Cream — main page background */
  --color-bg-secondary: #F2ECE0;       /* Harvest Parchment — alternating section & card tint */
  --color-bg-elevated: #FFFFFF;        /* Pure Crisp White — elevated product cards & modals */
  --color-bg-dark: #162214;            /* Deep Mustard Leaf — dark comparison / bulk banner */

  /* Brand Accents (Harmonized with Hero Field & Sky) */
  --color-brand-primary: #162214;      /* Deep Forest Ink — primary CTA fill & hero sky contrast */
  --color-brand-primary-hover: #243620;/* Deep Leaf Hover — interactive hover state */
  --color-brand-amber: #C88A16;        /* Cold-Pressed Amber — badges, active borders, eyebrows */
  --color-brand-gold: #E5A91A;         /* Sunlit Blossom Gold — subtle highlights on dark surfaces */
  --color-brand-sky-tint: #DCE9F2;     /* Horizon Sky Mist — subtle cool balance accents */

  /* Semantic & Conversion Colors */
  --color-whatsapp: #1F7A4C;           /* Deep Botanical Green — accessible WhatsApp CTA fill */
  --color-whatsapp-hover: #17613B;     /* Darker Botanical Green — WhatsApp hover state */
  --color-border-subtle: #E4DDD0;      /* Warm Stone Border — 1px structural dividers */
  --color-border-strong: #C9BFA9;      /* Harvest Clay Border — active pill & input outlines */

  /* =========================================================
     2. TEXT & CONTRAST COLORS
     ========================================================= */
  --color-text-primary: #162214;       /* Deep Forest Ink — main headings & hero text over sky (AAA) */
  --color-text-secondary: #434D3E;     /* Muted Olive Charcoal — subheadings & body paragraphs */
  --color-text-muted: #687062;         /* Warm Sage Grey — captions, size labels, metadata */
  --color-text-inverse: #FAF7F0;       /* Warm Cream Ink — text on dark forest/WhatsApp buttons */
  --color-text-accent: #9E690B;        /* Deep Ochre Text — high-contrast eyebrow & badge text */

  /* =========================================================
     3. TYPOGRAPHY FAMILIES
     ========================================================= */
  --font-display: 'Fraunces', Georgia, serif;
  --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;

  /* =========================================================
     4. FIXED TYPE SCALE (Fluid Clamp for Mobile -> Desktop)
     ========================================================= */
  /* Main Hero Heading (H1) */
  --text-h1-size: clamp(2.25rem, 4.5vw, 3.75rem);     /* 36px -> 60px */
  --text-h1-line: 1.08;
  --text-h1-tracking: -0.025em;
  --text-h1-weight: 600;

  /* Section Heading (H2) */
  --text-h2-size: clamp(1.75rem, 3.2vw, 2.625rem);    /* 28px -> 42px */
  --text-h2-line: 1.15;
  --text-h2-tracking: -0.02em;
  --text-h2-weight: 600;

  /* Card / Feature Heading (H3) */
  --text-h3-size: clamp(1.25rem, 1.8vw, 1.5rem);      /* 20px -> 24px */
  --text-h3-line: 1.25;
  --text-h3-tracking: -0.01em;
  --text-h3-weight: 600;

  /* Hero & Section Subheading */
  --text-subhead-size: clamp(1.0625rem, 1.4vw, 1.25rem); /* 17px -> 20px */
  --text-subhead-line: 1.55;
  --text-subhead-weight: 400;

  /* Standard Body Copy */
  --text-body-size: 1rem;                             /* 16px */
  --text-body-line: 1.65;
  --text-body-weight: 400;

  /* Eyebrow / Overline Label */
  --text-eyebrow-size: 0.75rem;                       /* 12px */
  --text-eyebrow-line: 1.2;
  --text-eyebrow-tracking: 0.12em;
  --text-eyebrow-weight: 700;

  /* Button & Interactive Pill Text */
  --text-button-size: 0.9375rem;                      /* 15px */
  --text-button-line: 1;
  --text-button-weight: 600;

  /* Small Caption / Badge Text */
  --text-caption-size: 0.8125rem;                     /* 13px */
  --text-caption-line: 1.4;
  --text-caption-weight: 500;

  /* =========================================================
     5. LAYOUT, SPACING, RADII & ELEVATION
     ========================================================= */
  --container-max: 1200px;
  --container-gutter: clamp(1.25rem, 4vw, 2.5rem);
  --section-py: clamp(4.5rem, 8vw, 7rem);

  --radius-sm: 0.5rem;      /* 8px — small tags & inputs */
  --radius-md: 0.875rem;    /* 14px — buttons & size toggles */
  --radius-lg: 1.25rem;     /* 20px — product cards & comparison table */
  --radius-full: 9999px;    /* Pill badges & floating WhatsApp CTA */

  --shadow-card: 0 4px 20px -2px rgba(22, 34, 20, 0.06);
  --shadow-card-hover: 0 12px 30px -4px rgba(22, 34, 20, 0.12);
  --shadow-float: 0 10px 25px -5px rgba(22, 34, 20, 0.22);
}
```

---

## 3. Hero Overlay Contrast Rules (Specific to Hero Image)

Because the hero photograph features a bright pale-blue sky in the upper ~42% and saturated yellow mustard flowers below:
1. **Top Sky Safe Zone:** Place the `H1` main heading, subheading, and primary CTAs inside the upper sky zone using `--color-text-primary` (`#162214`) and `--color-text-secondary` (`#2B3828` or `#434D3E`) for crisp legibility without needing heavy dark boxes over the sky.
2. **Subtle Top Scrim (Optional Safeguard):** If viewport aspect ratios push text near the horizon, apply a minimal top-down gradient (`linear-gradient(180deg, rgba(235, 244, 250, 0.55) 0%, rgba(235, 244, 250, 0) 48%)`) so the sky keeps its natural luminosity while guaranteeing text contrast on every screen size.

---

## 4. Tailwind CSS Variable Mapping (`tailwind.config.mjs`)

Map the CSS variables directly in `tailwind.config.mjs` so utility classes stay standardized across all Astro and React components:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: 'var(--color-bg-primary)',
          secondary: 'var(--color-bg-secondary)',
          elevated: 'var(--color-bg-elevated)',
          dark: 'var(--color-bg-dark)',
        },
        brand: {
          primary: 'var(--color-brand-primary)',
          hover: 'var(--color-brand-primary-hover)',
          amber: 'var(--color-brand-amber)',
          gold: 'var(--color-brand-gold)',
          sky: 'var(--color-brand-sky-tint)',
        },
        whatsapp: {
          DEFAULT: 'var(--color-whatsapp)',
          hover: 'var(--color-whatsapp-hover)',
        },
        ink: {
          primary: 'var(--color-text-primary)',
          secondary: 'var(--color-text-secondary)',
          muted: 'var(--color-text-muted)',
          inverse: 'var(--color-text-inverse)',
          accent: 'var(--color-text-accent)',
        },
        line: {
          subtle: 'var(--color-border-subtle)',
          strong: 'var(--color-border-strong)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)'],
        sans: ['var(--font-sans)'],
      },
      maxWidth: {
        container: 'var(--container-max)',
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        pill: 'var(--radius-full)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
        float: 'var(--shadow-float)',
      },
    },
  },
  plugins: [],
};
```

---

## 5. Typography Usage Matrix

| Role | Token Set | Tailwind / CSS Usage | Example Use Case |
| :--- | :--- | :--- | :--- |
| **Main Heading (`H1`)** | `--font-display`, `--text-h1-*` | `font-display text-ink-primary` | Hero headline positioned in the sky safe zone |
| **Section Heading (`H2`)** | `--font-display`, `--text-h2-*` | `font-display text-ink-primary` | *"Our Cold-Pressed Process"*, *"Pure Kitchen Staples"* |
| **Card Title (`H3`)** | `--font-display`, `--text-h3-*` | `font-display text-ink-primary` | *"Black Mustard Oil"*, *"Natural Jaggery"* |
| **Subheading** | `--font-sans`, `--text-subhead-*` | `font-sans text-ink-secondary` | Supporting 1–2 line narrative beneath H1 and H2 |
| **Eyebrow Label** | `--font-sans`, `--text-eyebrow-*` | `font-sans uppercase text-ink-accent` | `COLD-PRESSED IN SMALL BATCHES` |
| **Body Copy** | `--font-sans`, `--text-body-*` | `font-sans text-ink-secondary` | Product benefits, comparison details, story beats |
| **Primary CTA Button** | `--font-sans`, `--text-button-*` | `bg-brand-primary text-ink-inverse rounded-md` | *"Explore the Harvest"* |
| **WhatsApp CTA Button** | `--font-sans`, `--text-button-*` | `bg-whatsapp hover:bg-whatsapp-hover text-ink-inverse rounded-md` | *"Enquire on WhatsApp"* |