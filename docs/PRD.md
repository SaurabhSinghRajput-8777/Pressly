# Product Requirements Document (PRD): Pressly Storytelling & Lead-Gen Website

## 1. Document Control
* **Project Name:** Pressly Digital Storefront & Brand Narrative
* **Version:** 1.0
* **Status:** Approved for Development
* **Target Deployment:** Cloudflare (Free Tier Static Hosting)
* **Primary Framework:** Astro + Tailwind CSS + React Islands

---

## 2. Executive Summary & Vision
**Pressly** is a farm-to-kitchen brand offering pure, cold-pressed oils and unrefined natural jaggery. The objective of this website is to build immediate brand trust through an immersive, scroll-driven visual story—taking visitors from golden harvest fields to low-heat extraction and pure glass-bottle packaging—and convert that interest directly into high-intent **WhatsApp enquiries** without checkout friction.

---

## 3. Target Audience
1. **Health-Conscious Families:** Households replacing refined, solvent-extracted cooking oils and white sugar with traditional, nutrient-rich staples.
2. **Culinary Enthusiasts & Home Cooks:** Buyers seeking authentic aroma, pungency (Black Mustard Oil), and purity for everyday Indian cooking and pickling.
3. **Bulk, Festive & Gifting Buyers:** Small restaurants, boutique grocers, and families purchasing 5L/5kg packs or curated gift hampers.

---

## 4. Product Catalog (SKUs)
The website will showcase four core products, each featuring interactive pack-size toggles that dynamically customize the WhatsApp enquiry message:

| SKU ID | Product Name | Pack Sizes | Key Value Proposition / Conversion Hook |
| :--- | :--- | :--- | :--- |
| `yellow-mustard` | **Yellow Mustard Oil** | `500ml`, `1L`, `5L` | Mild, golden, heart-healthy oil ideal for everyday sautéing and frying. |
| `black-mustard` | **Black Mustard Oil** | `500ml`, `1L`, `5L` | Bold, authentic pungency and high natural antioxidants for tadka, curries, and pickles. |
| `virgin-coconut` | **Virgin Coconut Oil** | `250ml`, `500ml`, `1L` | 100% raw, unrefined, cold-extracted from fresh coconut milk; multi-purpose for cooking, skin, and hair. |
| `natural-jaggery` | **Natural Jaggery** | `500g`, `1kg`, `5kg` | Chemical-free, sulphur-free, iron-rich traditional sweetener crafted from pure sugarcane juice. |

---

## 5. User Journey & Functional Requirements

### 5.1 Sticky Minimal Navigation (`Navbar`)
* **Elements:**
  * Left: **Pressly** brand wordmark/logo.
  * Center: Smooth-scroll anchor links (`Our Process`, `Products`, `Why Cold-Pressed`).
  * Right: High-contrast primary CTA button (**"Enquire Now"**) linking to WhatsApp.
* **Behavior:** Remains fixed at the top with a subtle backdrop blur on scroll; collapses cleanly into a minimal mobile header without clutter.

### 5.2 Hero Section (`Hero`)
* **Visual Composition:** Full-bleed golden-hour mustard field photography framed inside a centered, balanced container (`max-w-[1200px]`), utilizing ~40% clean sky negative space at the top for high-contrast typography.
* **Content:**
  * **Headline:** *"Pure, Cold-Pressed Staples. Straight From the Harvest."*
  * **Subheadline:** *"Zero heat. Zero chemical solvents. 100% unrefined oils and natural jaggery crafted in small batches."*
  * **Primary CTA:** *"Explore the Harvest"* (smooth-scrolls to the storytelling section).
  * **Secondary CTA:** *"Enquire on WhatsApp"* (opens pre-filled general WhatsApp chat).

### 5.3 Scroll-Scrubbed Storytelling Sequence (`ScrollStory`)
* **Concept:** A pinned, scroll-driven visual transition powered by an HTML5 `<canvas>` sequence that illustrates the transformation from raw crop to pure bottle as the user scrolls.
* **Story Beats:**
  * **Beat 1 (0% – 33% Scroll):** *The Harvest* — Sun-ripened yellow and black mustard seeds, fresh coconuts, and farm-fresh sugarcane sourced directly from partner growers.
  * **Beat 2 (34% – 66% Scroll):** *The Cold Extraction* — Slow, low-temperature pressing below $45^\circ\text{C}$ to lock in natural essential fatty acids, vitamins, and authentic aroma.
  * **Beat 3 (67% – 100% Scroll):** *The Pure Pour* — Unfiltered, lab-tested golden oil pouring into clean, food-grade glass bottles with zero preservatives or argemone adulteration.
* **Accessibility:** If a user has `prefers-reduced-motion` enabled, the scroll pinning disables gracefully and displays a crisp static visual with all three story cards readable in sequence.

### 5.4 Interactive 4-Product Showcase (`ProductGrid`)
* **Layout:** Responsive 2x2 grid on desktop, single-column stacked cards on mobile.
* **Card Anatomy:**
  * High-resolution studio product visual with subtle hover elevation.
  * Purity badge (e.g., *100% Cold-Pressed*, *Sulphur-Free*).
  * Product title and concise 2-line culinary/health benefit summary.
  * **Interactive Size Pills:** Clicking `500ml`, `1L`, or `5L` highlights the active size and updates the card's WhatsApp link state in real time.
  * **Conversion CTA:** Full-width **"Enquire on WhatsApp"** button.
* **Dynamic WhatsApp Pre-fill Logic:**
  * Clicking **Enquire on WhatsApp** opens `https://wa.me/<NUMBER>?text=<ENCODED_MESSAGE>`.
  * *Example Output:* `"Hi Pressly! I would like to enquire about Black Mustard Oil (1L). Please share pricing and delivery details."`

### 5.5 The "Pressly Standard" Comparison & Trust (`Comparison`)
* **Purpose:** Overcome buyer skepticism regarding price and purity compared to mass-market supermarket brands.
* **Comparison Matrix:**
  * **Extraction Method:** Cold-Pressed ($<45^\circ\text{C}$) vs. High-Heat Expeller ($>200^\circ\text{C}$)
  * **Chemical Solvents:** Zero Hexane / Zero Refining vs. Hexane-Extracted & Bleached
  * **Natural Aroma & Nutrients:** 100% Retained vs. Stripped & Deodorized
  * **Batch Testing:** Lab-Tested Every Batch vs. Mass Blended
* **Trust Badges:** FSSAI Certified, 100% Lab-Tested, Zero Preservatives, Farm-Direct Sourcing.

### 5.6 Bulk, Wholesale & Festive Gifting Banner (`BulkBanner`)
* **Content:** Dedicated callout banner targeting families ordering monthly rations, restaurants, and corporate/festive gift buyers.
* **CTA:** **"Request Bulk / Gifting Quote"** button pre-filling WhatsApp with: *"Hi Pressly! I am interested in bulk / gifting pricing for your cold-pressed oils and jaggery."*

### 5.7 Floating WhatsApp Action Button (`WhatsAppFloat`)
* **Behavior:** Subtle floating pill/icon anchored to the bottom-right viewport (`z-50`), ensuring a 1-tap enquiry path is always accessible regardless of scroll position.

### 5.8 Footer (`Footer`)
* **Content:** Brand summary, quick anchor links, FSSAI license placeholder, manufacturing/farm origin location, contact WhatsApp number, and social links.

---

## 6. Non-Functional Requirements & Success Metrics
* **Page Load Speed:** Lighthouse Performance score **≥ 95**; First Contentful Paint (FCP) **< 1.0 second** on 4G mobile networks.
* **Scroll Frame Rate:** Smooth **60 FPS** inertial scrolling (via Lenis) with zero layout shift (`CLS = 0`).
* **Hosting Cost:** **₹0 / month** running purely as static edge assets on Cloudflare.
* **Primary Conversion Metric:** Click-through rate (CTR) on **"Enquire on WhatsApp"** buttons across Product Cards, Hero, and Floating CTA.

---

## 7. Out of Scope (v1.0)
* Online payment gateway integration (Razorpay/Stripe) and automated shipping calculators.
* User account registration, login dashboards, or order tracking portals.
* Multi-language localization (English only for v1.0; Hindi support planned for v1.1).