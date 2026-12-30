# Project memory

## Product intent & audience

- Pivot: store rebranded from "Bloom Store" to **"Qurilish Do'koni"** — a construction/building-materials e-commerce site (cement, paint, tile, brick, power & hand tools, insulation, etc.).
- Distinguishable as a pitch sample evolving into a real multi-role shop: three user panels (client, admin, boss) with Google sign-in registration.
- Audience: Uzbek-speaking shoppers; site now **4 languages** with prices in **UZS (so'm)** instead of USD.

## Brand personality & voice

- Keeps the modern, energetic, motion-driven feel; theme shifted to construction: solid, industrial, trustworthy.
- Construction icon (Lucide `HardHat`/`Hammer`/`Building2`) replaces the flower logo icon; name "Qurilish Do'koni" (exact logo wording — Uzbek only vs bilingual — still unconfirmed).

## Visual design & UX direction

- Design system and animations intentionally **unchanged** through the pivot: orange primary, scroll reveals, marquee, fly-to-cart, side cart drawer, Spotlight cards, category tabs.
- Palette extends toward construction tones: to'q kulrang/siment (concrete gray), black metal, safety-yellow accents alongside existing orange/cream/charcoal/deep-green.
- Header gains a language switcher (flag/code, e.g. O'zbek / Русский / English / +1 TBD); all copy moves into translation files; language choice persisted in browser.
- Product data carries localized names (up to 4 languages) where feasible.

## Decisions, constraints & rationale

- Rebrand sequence agreed: rebrand + products + so'm prices → i18n (4 langs) → Google auth → Supabase schema → three panels → build/verify.
- Auth: Google sign-in via Supabase ("Continue with Google" button); requires user-side Google Cloud Client ID setup (guided). No credentials stored in memory.
- Roles stored in DB: **client** (orders, cart, favorites, profile), **admin** (product CRUD, order status flow: yangi → yuboriladi → yetkazildi, customer list), **boss** (admin rights + sales stats, top products, daily reports, appoint/remove admins). Boss determination method not yet decided.
- Supabase replaces hardcoded demo product list; catalog reads from DB. Row-level security: clients see only own orders; only admin/boss can modify products.
- Existing product fields (`soldCount`, `views`, `addedAt`) retained so auto Spotlight cards keep working and map to Shopify metafields later.
- Structure kept migration-friendly for the external Shopify adaptation.

## Open questions & assumptions

- Which 4th language (Qoraqalpoq, Tojik, Turk, or other) — awaiting user choice alongside O'zbek/Russian/English.
- How the Boss is designated: pinned owner email (preferred, safer) vs first registrant — unresolved.
- Logo naming: "Qurilish Do'koni", "Construction Store", or bilingual combination — unresolved.
- Assumption: Shopify migration goal may be softening now that Supabase backend + panels are planned; confirm whether Shopify pitch still matters.
- Pending implementation of all six plan stages; nothing built yet for the pivot.