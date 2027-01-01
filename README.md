# Shoply — Pastel Editorial E-Commerce Storefront & UX Case Study

A serene, design-led e-commerce web application built with a warm pastel interface (Alabaster, Soft Sage, Blush Peach, Lavender, Buttercream, and Powder Sky), complete shopping workflows, and an interactive UX Case Study view — crafted with zero-dependency HTML, CSS, and JavaScript.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-c26a55?style=flat-square&logo=github)](https://asmitaipper.github.io/E-Commerce-App-/)
[![License: MIT](https://img.shields.io/badge/License-MIT-847ab0?style=flat-square)](LICENSE)
[![Tech Stack](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20JavaScript-231f20?style=flat-square)]()

---

## Live Demo

**[Open Shoply Live →](https://asmitaipper.github.io/E-Commerce-App-/)**

---

## Highlights & Features

### Editorial Pastel Storefront
- **Warm Pastel Design System** — Alabaster cream canvas (`#faf7f2`), crisp white cards, soft sage primary actions, pastel studio product backdrops, **Fraunces** editorial serif display typography paired with **DM Sans**.
- **Custom Vector Product Artwork** — Bespoke minimal SVG illustrations for all 12 products (zero broken external images, crisp at every resolution, dynamically tinted when switching colorways).
- **12-Product Curated Catalog** — Across `Clothing`, `Electronics`, and `Home & Living` with ratings, review counts, discount badges, stock status, multiple color finishes, size variants, specs, and sample customer reviews.

### Complete E-Commerce Workflows
- **Multi-Facet Filtering & Search** — Instant category navigation (`Shop All`, `Clothing`, `Electronics`, `Home & Living`, `Sale`), keyboard search (`/` or `⌘K`), max price slider, delivery toggles (`Free shipping`, `Same-day delivery`, `On sale only`), minimum rating filter, sorting (`Featured`, `Price`, `Top Rated`, `Biggest Savings`), and removable active filter chips.
- **Quick-View Modal** — Interactive **colorway swatch switching** (tints the product artwork live!), size/variant selector, quantity stepper, specifications list, customer review snippet, wishlist toggle, and Add to Bag.
- **Slide-Over Shopping Bag** — Variant-aware cart items (`color` + `size`), `− / +` quantity steppers, item removal, **free-shipping progress bar** (free above ₹2,500), live subtotal/discount/tax/total calculations, and working promo codes.
- **Promo Codes** (click in footer to copy):
  - `PASTEL15` — 15% off order subtotal
  - `WELCOME200` — ₹200 off orders above ₹1,500
  - `FREESHIP` — Complimentary express shipping
- **3-Step Express Checkout & Order History** — Shipping details → simulated payment method (`UPI`, `Card`, `COD`) → confirmation receipt with generated order ID (`SHP-XXXXXX`), persisted in the **Order History** drawer.
- **Wishlist Drawer** — Save favorite items, inspect them quickly, or move directly to your bag in one click.

### Interactive UX Case Study View
Directly accessible from the top navigation (`UX Study`) or footer links:
- **User Personas** — 3 pastel persona cards with quotes, goals, and friction points.
- **Customer Journey Map** — 5-stage funnel from discovery to checkout confirmation.
- **Live A/B CTA Experiment Tracker** — Logs real local session clicks between Variant A (*Shop now*) and Variant B (*Start browsing*) with percentage meters and honest research disclaimers.
- **Usability Checklist** — Implemented improvements vs. planned moderated testing steps.

---

## Project Structure

```text
E-Commerce-App-/
├── index.html          # Semantic layout, header, drawers, modals & footer
├── assets/
│   └── favicon.svg     # Pastel sage brand favicon
├── css/
│   └── styles.css      # Pastel design tokens, editorial typography & responsive grid
├── js/
│   ├── icons.js        # Inline UI icons & custom color-tinted product SVG artwork
│   ├── data.js         # 12 products, promo codes & UX case study artifacts
│   ├── store.js        # Versioned localStorage state, promo engine, totals & orders
│   └── app.js          # Filters, quick view, bag, wishlist, checkout & UX study UI
├── LICENSE             # MIT License
└── README.md
```

---

## Running Locally

Open `index.html` directly in your browser, or run a lightweight local server:

```bash
git clone https://github.com/asmitaipper/E-Commerce-App-.git
cd E-Commerce-App-

# Option 1: Python
python3 -m http.server 8000

# Option 2: Node.js
npx serve .
```

Then visit `http://localhost:8000`.

---

## Deployment

Deployed live on **GitHub Pages** directly from the `main` branch:

- **Live URL:** `https://asmitaipper.github.io/E-Commerce-App-/`
- Zero build step or backend credentials required.

> **Demo note:** All cart items, favorites, A/B experiment counters, and completed checkout orders are stored locally in your browser via `localStorage`. Payments are simulated for demonstration.

---

## License

Released under the [MIT License](LICENSE) © [Asmita Ipper](https://github.com/asmitaipper).
