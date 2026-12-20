# Source Repository Inventory (`pigeon-guard-solutions`)

Generated during **Step 1 (Inventory & Clone)** for **Krithik Safety Nets & Invisible Grills**.
Source inspected read-only at `c:\Users\thepl\.gemini\antigravity\scratch\pigeon-guard-solutions`.

---

## 1. Confirmed Target Client Reference

- **Business Name**: Krithik Safety Nets & Invisible Grills
- **Domain**: `https://krithiksafetynets.in`
- **Phone & WhatsApp**: `8143503715` (`+91 81435 03715` | `tel:+918143503715` | `https://wa.me/918143503715`)
- **Email**: `krithiksafetynets26@gmail.com`
- **Office Locality**: Benz Circle, Vijayawada, Andhra Pradesh (full door no., PIN code, and GBP URL: `null` / `[CONFIRM WITH CLIENT]`)

---

## 2. Routes & Pages (`src/app/`)

### Core & System Files
- `src/app/layout.tsx` — Root layout, Google Fonts (`Inter`, `Geist`, `Geist_Mono`), Google Tag (`G-PIGEONGUARD`, `AW-18448257275`), GSC meta tag, `LocalBusiness` JSON-LD
- `src/app/globals.css` — Tailwind CSS v4 `@theme` tokens & custom button/card utilities
- `src/app/page.tsx` — Homepage (15 sections + `WebSite` `SearchAction` JSON-LD)
- `src/app/loading.tsx` — Loading UI
- `src/app/error.tsx` — Error boundary UI (contains `"captured it safely"`)
- `src/app/not-found.tsx` — 404 page
- `src/app/robots.ts` — Robots rules & sitemap URL
- `src/app/sitemap.ts` — Dynamic XML sitemap (static, category, 19 service keys / 18+ listed, 7 areas, service×area matrix, 3 projects, 4 blogs)
- App icons: `src/app/apple-icon.png`, `src/app/favicon.ico`, `src/app/icon.png`, `src/app/icon.svg`

### Static & Listing Pages
- `/about` -> `src/app/about/page.tsx`
- `/areas` -> `src/app/areas/page.tsx`
- `/blog` -> `src/app/blog/page.tsx` (+ `BlogFilterClient.tsx`)
- `/case-studies` -> `src/app/case-studies/page.tsx` (+ `CaseStudiesClient.tsx`)
- `/contact` -> `src/app/contact/page.tsx`
- `/gallery` -> `src/app/gallery/page.tsx` (+ `GalleryFilterClient.tsx`)
- `/pricing` -> `src/app/pricing/page.tsx`
- `/privacy-policy` -> `src/app/privacy-policy/page.tsx`
- `/projects` -> `src/app/projects/page.tsx` (+ `ProjectsFilterClient.tsx`)
- `/search` -> `src/app/search/page.tsx` (+ `SearchCoreClient.tsx`)
- `/services` -> `src/app/services/page.tsx`
- `/services/cloth-hangers` -> `src/app/services/cloth-hangers/page.tsx`
- `/services/invisible-grills` -> `src/app/services/invisible-grills/page.tsx`
- `/services/safety-nets` -> `src/app/services/safety-nets/page.tsx`
- `/terms-and-conditions` -> `src/app/terms-and-conditions/page.tsx`
- `/testimonials` -> `src/app/testimonials/page.tsx` (+ `TestimonialsClient.tsx`)
- `/thank-you` -> `src/app/thank-you/page.tsx`

### Dynamic Routes
- `/areas/[area]` -> `src/app/areas/[area]/page.tsx`
- `/areas/[area]/[service]` -> `src/app/areas/[area]/[service]/page.tsx`
- `/blog/[slug]` -> `src/app/blog/[slug]/page.tsx`
- `/projects/[project]` -> `src/app/projects/[project]/page.tsx`
- `/services/[service]` -> `src/app/services/[service]/page.tsx`
- `/services/[service]/[area]` -> `src/app/services/[service]/[area]/page.tsx`

### API Routes
- `/api/contact` -> `src/app/api/contact/route.ts` (Zod validation, XSS sanitization, in-memory IP rate limiting; logs submission, placeholder for email delivery)
- `/api/newsletter` -> `src/app/api/newsletter/route.ts` (Zod validation; logs subscriber)

---

## 3. Components (`src/components/`)

### `forms/`
- `src/components/forms/ContactForm.tsx`
- `src/components/forms/QuickLeadForm.tsx`

### `navigation/`
- `src/components/navigation/Footer.tsx`
- `src/components/navigation/Navbar.tsx`
- `src/components/navigation/SearchBar.tsx`

### `sections/`
- `src/components/sections/BeforeAfter.tsx`
- `src/components/sections/ContactForm.tsx`
- `src/components/sections/CostCalculator.tsx`
- `src/components/sections/CustomerReviews.tsx`
- `src/components/sections/FAQAccordion.tsx`
- `src/components/sections/FeaturedServices.tsx`
- `src/components/sections/HeroCarousel.tsx`
- `src/components/sections/InstallationProcess.tsx`
- `src/components/sections/MarqueeTicker.tsx`
- `src/components/sections/Materials.tsx`
- `src/components/sections/NewsletterSignup.tsx`
- `src/components/sections/ServiceAreas.tsx`
- `src/components/sections/ServiceCategories.tsx`
- `src/components/sections/Stats.tsx`
- `src/components/sections/Team.tsx`
- `src/components/sections/WhyChooseUs.tsx`

### `sections/service-page/`
- `src/components/sections/service-page/ServiceContent.tsx`
- `src/components/sections/service-page/ServiceHero.tsx`
- `src/components/sections/service-page/ServiceProcess.tsx`

### `shared/`
- `src/components/shared/CookieConsent.tsx`
- `src/components/shared/FloatingCTA.tsx`

### `ui/`
- `src/components/ui/before-after-slider.tsx`
- `src/components/ui/lightbox-gallery.tsx`
- `src/components/ui/Logo.tsx`
- `src/components/ui/map-frame.tsx`
- `src/components/ui/masonry-grid.tsx`
- `src/components/ui/ShareButtons.tsx`

---

## 4. Data & Utility Files (`src/utils/`, `src/sanity/`)

- `src/utils/analytics.ts` — `dataLayer` & Clarity event helpers (`pigeon_guard_*` event names)
- `src/utils/areasData.ts` — 7 Andhra Pradesh city records (`vijayawada`, `guntur`, `ongole`, `nellore`, `tirupathi`, `visakhapatnam`, `rajahmundry`)
- `src/utils/blogData.ts` — 4 blog posts (`invisible-grill-cost-andhra-pradesh`, `balcony-safety-net-price-guide`, `child-safety-for-apartments`, `pigeon-net-installation-guide`)
- `src/utils/projectsData.ts` — 3 project case studies (`balcony-safety-nets-vijayawada`, `invisible-grills-visakhapatnam`, `ceiling-hangers-guntur`)
- `src/utils/relatedContent.ts` — Related services/blogs/projects helper
- `src/utils/schema.ts` — JSON-LD builders (`Organization`, `LocalBusiness`, `Product`/`AggregateRating`, `WebSite`, `BreadcrumbList`, `Service`, `FAQPage`, `Article`)
- `src/utils/servicesData.ts` — 19 service entries (`balcony-safety-nets`, `children-safety-nets`, `pet-safety-nets`, `pigeon-safety-nets`, `sports-nets`, `construction-safety-nets`, `duct-area-safety-nets`, `monkey-safety-nets`, `cricket-practice-nets`, `mosquito-safety-nets`, `anti-bird-spikes`, `balcony-invisible-grills`, `children-invisible-grills`, `pet-invisible-grills`, `window-invisible-grills`, `staircase-invisible-grills`, `commercial-invisible-grills`, `ceiling-cloth-hangers`, `balcony-cloth-hangers`)
- `src/sanity/client.ts` — Mock/Sanity content fetcher + `fetchSiteSettings()` fallback with old brand/contact details
- `src/sanity/schemas/index.ts` — Sanity CMS schemas

---

## 5. Public Assets & Image Folders (`public/`)

### Root `public/` files
- Favicons & icons: `apple-touch-icon.png`, `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png`, `favicon.ico`, `favicon.png`, `icon-192.png`, `icon-512.png`, `icon.svg`
- Default SVGs: `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`
- Manifests & AI index: `manifest.json`, `site.webmanifest`, `llms.txt` (note: `llms.txt` still contains Bengaluru areas like Koramangala, Indiranagar, Whitefield, HSR Layout, Electronic City)
- **Old GSC verification HTML (to delete in clone)**: `public/google07031acdda4a6a7f.html`

### `public/images/` Folders
- `public/images/og-image.webp` (root OG image)
- `public/images/gallery/` (4 files: `after_balcony.png`, `after_window.png`, `before_balcony.png`, `before_window.png`)
- `public/images/hero/` (32 files — note legacy filenames `hero_pigeon_net.png`, `pigeonnet.jpg`)
- `public/images/logo/` (23 files — inherited old client logos: `aegis-*`, `pigeon-guard-*`, `rk-reddy-*`, `shyam-*` — **removed in clone**)
- `public/images/main-images/` (4 files — note legacy filenames `Bird-spikes-pigeon-guard.jpg`, `cricketpracticenet-Pigeon-Guard.jpg`, `Monkey-Safety-Nets-pigeonguard.jpg`)
- `public/images/materials/` (12 files — note legacy filenames `aegis-material1..4.jpg`)
- `public/images/services/` (18 files — note legacy filenames `Shayamstaircase-grills.jpg`, `shyambalconygrills.jpg`, `shyamchildreninvisiblegrills.jpg`, `shyampetinvisiblegrills.jpg`, `service_pigeon_net.png`)
- `public/images/team/` (4 files: `team_final_check.png`, `team_grill_install.png`, `team_hanger_install.png`, `team_net_install.png`)

---

## 6. Inherited Identifiers, Branding & Claims to Clean/Replace

### Old Brand Names & Inherited Client Identifiers
- `"Pigeon Guard"`, `"Pigeon Guard Solutions"`, `"pigeonguard"`, `"pigeon_guard"`, `"PIGEONGUARD"` (widespread across pages, components, utils, manifests, `llms.txt`, image filenames, analytics event names)
- `"Aegis"` (found in `public/images/logo/aegis-*` and `public/images/materials/aegis-material1..4.jpg`)
- `"Shyam"` / `"Shayam"` (found in `public/images/logo/shyam-*`, `public/images/services/shyam*.jpg`, `Shayamstaircase-grills.jpg`, and referenced in `HeroCarousel.tsx`, `Team.tsx`, `WhyChooseUs.tsx`, `projectsData.ts`, `servicesData.ts`)
- `"RK Reddy"` / `"rk-reddy"` (found in `public/images/logo/rk-reddy-*`)
- `"JSA"` (tracked in forbidden list to guard against inherited template strings)

### Old Phone Numbers
- `+91 93912 03122` / `+919391203122` / `919391203122` / `93912 03122` / `9391203122`
- `+91 81435 13322` / `+918143513322` / `918143513322` / `81435 13322` / `8143513322`

### Old Email & Domain
- Email: `info.pigeonguardsolutions@gmail.com`
- Domain: `pigeonguardsolutions.com`, `www.pigeonguardsolutions.com`, `https://pigeonguardsolutions.com`, `https://www.pigeonguardsolutions.com`
- Social handles in `src/sanity/client.ts`: `facebook.com/pigeonguardsolutions`, `instagram.com/pigeonguardsolutions`, `linkedin.com/company/pigeonguardsolutions`, `youtube.com/pigeonguardsolutions`

### Old Tracking IDs & GSC Verification
- Google Ads ID: `AW-18448257275` (`src/app/layout.tsx`)
- GA Measurement ID: `G-PIGEONGUARD` via `NEXT_PUBLIC_GA_ID` fallback (`src/app/layout.tsx`)
- GSC Meta Verification Token: `sxBWfisev7KdCvC-tTgSvXcK8pizCa5U-tnWHB-SUhE` (`src/app/layout.tsx`)
- GSC Verification HTML File: `public/google07031acdda4a6a7f.html`

### Old Hex Palette
- `#0B2545`, `#4FC3F7`, `#07182C`, `#133E6F`, `#38b6ef`, `#081c35`, `#051325`, `#194a7a`, `#f0f7ff`, `#e0effe`, `#bae0fd`, `#7cc8fb`, `#F8FAFC`, `#E2E8F0`
- Found in `src/app/globals.css`, `public/manifest.json`, `public/site.webmanifest`, and hardcoded inline Tailwind classes across `src/app/` and `src/components/`.

### Old Fonts
- `Inter` (`--font-inter`)
- `Geist` (`--font-geist-sans`)
- `Geist_Mono` (`--font-geist-mono`)
- Loaded in `src/app/layout.tsx` and mapped in `src/app/globals.css`.

### Leftover Claims, Stats, Ratings, Testimonials & Typos
- **Unverified Warranties**: `"3-5 year written warranty"`, `"3 to 5 Year Warranty"`, `"3-to-5 year manufacturer warranty certificates"`, `"5 Years Manufacturer Warranty"`, `"10 Years"` (in `CostCalculator.tsx`), `"10+ Years"` durability claims (`areasData.ts`, `servicesData.ts`).
- **Unverified Stats**: `"5,000+"` projects, `"4,800+"` happy homes, `"12+ Years"` industry experience (`Stats.tsx`, `about/page.tsx`).
- **Unverified Ratings & Reviews**: `"4.9"`, `"5.0"`, `"150"` reviewCount in `schema.ts`, `"500+ Reviews"` / `"500+ Verified Homeowners"` (`Stats.tsx`, `CustomerReviews.tsx`, `TestimonialsClient.tsx`), and fabricated/inherited review entries in `TestimonialsClient.tsx`, `CaseStudiesClient.tsx`, and `areasData.ts`.
- **Unverified Certifications / Claims**: `"ISO"`, `"ISO 9001"`, `"ISO-certified"`, `"certified"`, `"verified"`, `"authorised"` / `"authorized"`, `"10-Year"`, `"20%"`, `"No.1"`.
- **"Safely" phrasing / typo checks**: `"captured it safely"` (`src/app/error.tsx`), `"play safely"` (`CaseStudiesClient.tsx`), `"shaft area safely"` (`areasData.ts`).
- **Bengaluru / Non-AP Leftovers**: `Koramangala`, `Indiranagar`, `Whitefield`, `HSR Layout`, `Electronic City` in `public/llms.txt`.
