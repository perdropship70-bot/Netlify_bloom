# Project memory

## Product intent & audience

- Qurilish Do'koni: Uzbek construction/building-materials e-commerce (cement, paint, tile, brick, tools, insulation). Rebranded from "Bloom Store".
- Pitch sample evolving into real multi-role shop: three panels (client, admin, boss).
- Uzbek-speaking audience; site supports 4 languages: O'zbek, Русский, English, **Türkçe** (confirmed as 4th language). Prices in UZS (so'm).

## Brand personality & voice

- Modern, energetic, motion-driven feel shifted to construction: solid, industrial, trustworthy.
- Logo: construction helmet icon (Lucide) instead of flower; name "Qurilish Do'koni".

## Visual design & UX direction

- Design system and animations unchanged through the pivot: orange primary, cream/charcoal/deep-green plus construction tones (concrete gray, black metal, safety-yellow accents), scroll reveals, marquee, fly-to-cart, side cart drawer, Spotlight cards, category tabs.
- Header gets a language switcher; all copy moves into 4 translation files; choice persisted in browser; localized product names.

## Decisions, constraints & rationale

- Rebrand sequence: rebrand + products + so'm prices → i18n → Google auth → three panels → final build/verify. Base (Supabase) and translation files reportedly done; remaining: wire i18n site-wide, rebrand logo/title, Google sign-in, panels, end-to-end testing.
- Auth: Google sign-in via Supabase ("Continue with Google"); requires user-side Google Cloud Client ID setup (guided). No credentials stored in memory.
- Roles in DB: **client** (orders, cart, favorites, profile), **admin** (product CRUD, order status flow yangi → jarayonda → yuborildi → yetkazildi, customer list), **boss** (admin rights + sales stats, top products, daily reports, appoint/remove admins). **Boss = first registered user** (confirmed, configured in DB).
- Supabase supplies catalog (12 construction products seeded with 4-language names, so'm prices); RLS: clients see only own orders, only admin/boss modify products.
- Product fields (`soldCount`, `views`, `addedAt`) retained so auto Spotlight cards keep working and can map to Shopify metafields later; structure kept migration-friendly.

## Open questions & assumptions

- Logo wording: Uzbek-only vs bilingual — still unconfirmed.
- Assumption: Shopify migration goal may be softening now that Supabase backend + panels are planned; confirm whether Shopify pitch still matters.
- Google sign-in implementation pending; user must complete Client ID setup when prompted.