<div align="center">

# ⌚ SwatchVintage — *Used Swatches*

**A pixel-faithful recreation of the `swatchvintage.nl/pages/used-swatches` landing page.**

Built with **Next.js 16** · **React 19** · **Tailwind CSS v4** · TypeScript

</div>

---

## 📖 Overview

A single-page, fully responsive storefront for pre-loved and vintage Swatch watches — recreating the reference design section by section, from typography and spacing down to card geometry, hover states and breakpoints.

The page is composed of **eight sections**, each implemented as its own component with its own scoped CSS prefix:

| # | Section | Component | Prefix |
|---|---------|-----------|--------|
| 1 | Header — logo, nav, search, wishlist/cart/account, New/Used switcher | `Header.tsx` | `.svh-` / `.svm-` |
| 2 | *Used Swatch* hero banner | `Hero.tsx` | `.usc-` |
| 3 | Find Your Swatch Mood — Classic / Bold / Funky / Sporty | `MoodSection.tsx` | `.ucf-` |
| 4 | Discover By Color — 6 color cards + *View All* | `ColorSection.tsx` | `.vc-` |
| 5 | Swatch Finder — production-year filter + product grid | `YearFinder.tsx` | `.syf-` |
| 6 | Product cards (image · name · price) | *(inside Swatch Finder)* | `.syf-card` |
| 7 | Used Swatch Collection | *(footer column)* | `.svf-col--store` |
| 8 | Footer — navigation, newsletter, payments | `Footer.tsx` | `.svf-` |

---

## ✨ Features

- **Sticky desktop header** that collapses its top row on scroll-down and restores it on scroll-up — no layout jump, pure `max-height` transition
- **Slide-down mobile menu** (≤1023px) with a burger toggle, in-page anchors and the New/Used switcher
- **Swatch Finder year filter** — 19 production years (1988 → 2017), a horizontally scrolling year strip with static prev/next arrow buttons, live `edges` detection to disable arrows at either end, and a status line that updates per selected year
- **65 real products** with reference imagery, titles, prices (`Tk`) and outbound product URLs
- **Working newsletter form** — validates the email and swaps in a success message
- **Clickable everything** — mood cards, color cards, product cards, nav links, socials
- **Responsive at every breakpoint** — 7→4→3→2 column color grid, 4→2 column product grid, stacked footer accordions (≤767px)
- **Subtle hover only** — no gratuitous animation or gradients beyond what the reference uses

---

## 🚀 Getting Started

```bash
npm install     # install dependencies
npm run dev     # start dev server → http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint (0 errors / 0 warnings)
```

### Requirements

- **Node.js** 18.18+ (20+ recommended)
- No environment variables, database or API keys required

---

## 🗂 Project Structure

```
swatchvintage/
├─ next.config.mjs          # remote image patterns, Tailwind v4 loader, React Compiler
├─ tsconfig.json            # "@/*" → "./src/*"
├─ eslint.config.mjs
└─ src/
   ├─ app/
   │  ├─ layout.js          # Poppins + Montserrat (next/font), metadata
   │  ├─ page.js            # composes the 8 sections
   │  ├─ not-found.js       # branded 404 safety net
   │  └─ globals.css        # all design tokens + section styles (~2300 lines)
   ├─ components/
   │  ├─ Header.js          # sticky header + mobile nav      (client)
   │  ├─ Hero.js
   │  ├─ MoodSection.js
   │  ├─ ColorSection.js
   │  ├─ YearFinder.js      # interactive year filter          (client)
   │  └─ Footer.js          # footer + newsletter + accordions (client)
   └─ data/
      ├─ products.js        # 65 products + exported `years`
      └─ payments.js        # 16 payment brand SVGs (inline markup)
```

---

## 🎨 Design System

### Typography

Loaded via `next/font/google` and exposed as CSS variables:

| Variable | Family | Used for |
|----------|--------|----------|
| `--font-heading` | **Montserrat** (700) | `h1`–`h6` |
| `--font-text` | **Poppins** | `p`, `a`, `input`, `label`, `button`, `select`, `small` |

### Colour tokens (core)

| Token | Hex | Role |
|-------|-----|------|
| Accent red | `#ef231e` / `#e01009` | CTA, active states |
| Ink | `#090909 → #151515` | nav bar gradient |
| Paper | `#f8f4ec` | section / card background |
| Border | `#d8ccba` | card outlines |
| Gold | `#b08d57` | inset card rings |
| Highlight | `#fff8d8` | Funky card tint |

### Conventions

- **Scoped CSS prefixes** keep every section's styles isolated (`.svh-`, `.usc-`, `.ucf-`, `.vc-`, `.syf-`, `.svf-`, `.nf-`) — no global class collisions. Tailwind is available for the odd utility, but the page itself is styled with hand-authored CSS.
- **`.container-fluid`** is the single shared horizontal-padding primitive.
- Breakpoints mirror the reference: **1450 / 1360 / 1100 / 1024 / 990 / 989 / 767 / 749 / 459px**.
- Plain `<img>` is used where intrinsic aspect ratio is unknown (logos, hero `<picture>`); `next/image` is used for mood and product grids with `remotePatterns` allow-listing `swatchvintage.nl/cdn/shop/**`.
- Icons are **hand-written inline SVGs** — no icon library dependency.

---

## 🔗 Link Policy

Internal routes that don't exist in this app are pointed at the **live reference site** so nothing dead-ends:

| Link type | Resolves to |
|-----------|-------------|
| In-page anchors (`#colors`, `#finder`) | same page |
| Home `/` | this app |
| Blogs, Contact, policies, wishlist, cart, account | `https://swatchvintage.nl/...` |
| Mood / color / collection / archive links | `https://swatchvintage.nl/...` |
| Product cards, socials | `https://swatchvintage.nl/...` |

Anything else falls through to **`src/app/not-found.js`** — a styled 404 with *Back to home* and *Visit our full catalog* actions.

---

## 📦 Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js **16.5.1** (App Router, Turbopack) |
| UI | React **19.3.1** |
| Styling | Tailwind CSS **4.3.3** + hand-authored design-system CSS |
| Compiler | `babel-plugin-react-compiler` (enabled) |
| Fonts | `next/font/google` — Poppins, Montserrat |
| Linting | ESLint 10 + `eslint-config-next` |
| Language | TypeScript — typed React components and data models |

---

## 📄 Notes

- Product data, imagery and copy are sourced from the reference page for demonstration purposes; all product links lead back to the original store.
- Prices are shown in **Tk** exactly as the reference does.
- Changes are uncommitted; the AGENTS.md blocks inside it are re-added automatically by `next dev` / `next build`.

---

<div align="center">

**Made with care for pixel-level accuracy** · *Run `npm run dev` and open [localhost:3000](http://localhost:3000)*

</div>
