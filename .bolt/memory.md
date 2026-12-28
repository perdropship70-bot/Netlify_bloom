# Project memory

## Product intent & audience

- **Bloom Store** — animated e-commerce showcase site for a real Shopify shop (Home & Gadgets), built as a pitch sample for external Shopify theme implementation.
- Primary audience: Uzbek-speaking shoppers; owner needs a polished, production-worthy showcase.
- Checkout is demo-mode only — order flow ends with a success message, no real payments.

## Brand personality & voice

- Modern, energetic, premium-but-friendly retail feel; motion-driven "wow factor" is a core brand trait since the site doubles as a pitch sample.
- Site copy is **Uzbek**; demo product names/titles are in **English** (mixed-language catalog data is accepted).

## Visual design & UX direction

- Palette: **orange primary** + warm cream backgrounds + near-black charcoal + **deep green accent** (resolved choice over teal).
- Logo: text "Bloom Store" with flower icon (Lucide); lucide-react for all icons.
- Motion patterns (implemented): hero with orange gradient, floating product imagery, letter-by-letter headline reveal, running marquee strip; scroll-triggered fade-in/slide-up sections; product card hover lift + image zoom; fly-to-cart animation; slide-in side cart drawer; header entrance + shrink/pin on scroll.
- Layout: catalog with category filter tabs ("Barchasi / Uy jihozlari / Gadjetlar") and smooth transitions; product page with image gallery, color picker, countdown deal block, related products; testimonials, newsletter signup, footer.
- Homepage has 3 auto-computed **Spotlight cards**: Bestseller (max sold count), Trending now (max views), Just landed (latest `addedAt`). Section hides gracefully if catalog is empty; cards update automatically as product data changes — no manual selection.
- Fully responsive, mobile-first feel. Product imagery from Pexels (home goods & gadgets).

## Decisions, constraints & rationale

- Vite + React + JSX + Tailwind; `@/` path alias; lucide-react only — no extra UI/icon packages (per `.bolt/prompt`; not restated further).
- Structure/markup kept clean and theme-portable for the external Shopify migration.
- Catalog restocked with **10 English demo products** (espresso machine, robot vacuum, earbuds, smart watch, etc.), prices in **USD**. Each product carries `soldCount`, `views`, `addedAt` — chosen so Spotlight cards can be derived and these fields map naturally to Shopify metafields on migration.
- Cart/checkout is frontend demo state; discount code wired in demo (stored as feature, value omitted).
- Product data: hardcoded demo list (resolved over Supabase).
- Build succeeds; full flow (add to cart, filtering, checkout, Spotlight cards) works.

## Open questions & assumptions

- All prior open questions resolved (demo data, Uzbek UI language, English product names, flower logo, deep green accent).
- Assumption: Shopify theme adaptation will be done externally by Claude; keep components migration-friendly and data fields Shopify-mappable.
- Pending: user to verify preview — especially the new Spotlight cards, restocked catalog, filters, and cart/checkout flow.