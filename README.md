# NESTA — Sofa Shop

Persian (RTL) sofa e-commerce front-end built with **Next.js 16 (App Router)**,
**React 19**, **TypeScript**, **MUI 7 + Emotion (RTL cache)**, **Swiper.js** for
sliders and **framer-motion** for animations. Structure follows the
`alto-agency` repo conventions.

## Run it

```bash
npm install     # or: yarn install
npm run dev     # http://localhost:8083
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`, `npm run ts`.

## Important: add the Peyda font

The design uses the **Peyda** font. Drop your licensed woff2 files into
`public/fonts/peyda/` with these exact names (see the README in that folder):

- `Peyda-Regular.woff2`, `Peyda-Medium.woff2`, `Peyda-Bold.woff2`, `Peyda-ExtraBold.woff2`

Without them the site falls back to Tahoma/system fonts and still runs.

## What's inside (phase 1)

- **Foundation**: RTL MUI theme (cream / walnut / terracotta / sage), Peyda
  typography, header with announcement bar + mobile drawer, footer, mobile
  bottom navigation, shared components (image, label, iconify, blog-card,
  product-card, section-heading, animate variants).
- **Blog list** (`/blog`): hero, live search, category filters, featured
  article, article grid, pagination, newsletter band.
- **Blog details** (`/blog/[slug]`): breadcrumb, author/meta/share header,
  hero image, structured article blocks (paragraph, heading, quote,
  comparison table with ratings, checklist, image, tip box, FAQ accordion),
  sticky sidebar (table of contents, author, newsletter, most-viewed),
  tags, like/save, prev/next, related products, author bio, related articles
  Swiper slider, comments with a working local form, mobile sticky action bar.
- **Landing** (`/`): hero with floating product card, shop-by-style categories,
  best sellers, why-NESTA band, testimonials Swiper slider, blog teaser,
  newsletter band.
- **Shop** (`/shop`): product grid with category filters + sorting
  (`/shop?category=مدرن` deep-links a category).
- **Product details** (`/product/[slug]`, SSG for all products): Swiper gallery
  with thumbnails, color/size/quantity selectors, add-to-cart + buy-now,
  tabs (description / specs table / reviews), related products Swiper slider,
  mobile sticky add-to-cart bar.
- **Cart** (`/cart`): cart context persisted to localStorage, header + mobile
  bottom-nav badges, quantity steppers, remove/clear, discount code
  (**demo code: `NESTA10` = 10% off**), order summary. Checkout/payment is
  not wired yet — the pay button shows a dialog.
- Data is placeholder content in `src/data/blog.ts` and `src/data/products.ts`
  (types in `src/types/`).

## Images: local files only

Every image is a local file in `public/` — **no external image links**.
All image places currently use the single placeholder
`public/assets/images/placeholder.webp`. To use real photos, drop them into
`public/assets/images/` and update the paths in `src/data/`. Do not use
image URLs from the internet.

## Structure

```
src/
  app/         thin route files only (page.tsx renders a section view)
  sections/    page content grouped by feature (home, blog, shop, product, cart)
  contexts/    cart context (localStorage-persisted)
  components/  reusable UI, one kebab-case folder per component + barrel index
  layouts/     main layout: header, footer, bottom navigation
  theme/       palette, typography, RTL emotion cache, MUI overrides
  routes/      paths.ts — all URLs in one place
  data/        blog posts + products (placeholder data)
  types/       blog.ts, product.ts
  hooks/ utils/
```

Imports use `src/...` (tsconfig `baseUrl: "."`), files are kebab-case,
components PascalCase — same as alto-agency.

## Next phases

- Checkout + payment gateway, account pages
- Real product/blog photos in `public/assets/images/` (replace placeholder)
- Connect data to a real backend/CMS
