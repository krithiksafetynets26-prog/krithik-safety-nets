# Client Details & Confirmations Status

Items below reflect confirmed details vs. remaining `[CONFIRM WITH CLIENT]` / `[VERIFY]` items for **Krithik Safety Nets & Invisible Grills**.

## 1. Business Identity & Location

| Item | Current Code State | Status / Action |
| :--- | :--- | :--- |
| Business Name | `Krithik Safety Nets & Invisible Grills` | Confirmed |
| Base Locality (Only Office) | `Benz Circle, Vijayawada, Andhra Pradesh` | Confirmed (matches GBP locality) |
| Opening Hours | `Open 24 Hours` (`siteConfig.hours`) | Confirmed (live in Contact, Footer & SSR JSON-LD) |
| Full street/door number near Benz Circle | `streetAddress: null` (`[CONFIRM WITH CLIENT]`) | Populate `streetAddress` in `src/lib/data/site.ts` and JSON-LD if added to GBP |
| PIN code | `postalCode: null` (`[CONFIRM WITH CLIENT]`) | Populate `postalCode` in `src/lib/data/site.ts` and JSON-LD once confirmed |
| Google Business Profile URL | `gbpUrl: null` (`[CONFIRM WITH CLIENT]`) | Populate `siteConfig.gbpUrl` and `sameAs` in `src/utils/schema.ts` |
| Proprietor / owner name | `proprietorName: null` (`[CONFIRM WITH CLIENT]`) | Update `siteConfig.proprietorName` and About page if desired |
| GSTIN / Udyam registration number | `gstin: null`, `udyam: null` (`[CONFIRM WITH CLIENT]`) | Populate `site.ts` and Footer/Legal section if public display wanted |

## 2. Services & AP Coverage Scope (`20` Confirmed Locations)

- **Head Office (Only Office)**: `vijayawada` (`Benz Circle, Vijayawada, Andhra Pradesh`) — `serviceConfirmed: true, indexable: true`.
- **Confirmed AP Service Areas (19 Cities Served from Vijayawada)**: `guntur`, `mangalagiri`, `tenali`, `eluru`, `machilipatnam`, `rajahmundry`, `kakinada`, `visakhapatnam`, `ongole`, `nellore`, `tirupati`, `kurnool`, `anantapur`, `kadapa`, `vizianagaram`, `srikakulam`, `bhimavaram`, `chittoor`, and `nandyal` — all set to `serviceConfirmed: true, indexable: true`.
- **Confirmed Services (6)**: Balcony Safety Nets, Children Safety Nets, Pet Safety Nets, Pigeon Safety Nets, Balcony Invisible Grills, Window Invisible Grills. Cloth hangers and other non-core nets remain excluded unless explicitly requested.

## 3. Guarantees, Offers & Local Verification (`[CONFIRM WITH CLIENT]` / `[VERIFY]`)

- **Warranty & Experience**: Confirmed by client as **10 Years Warranty** (`claimsConfig.warrantyYears = 10`, `warrantyTermsConfirmed = true`) and **10+ Years Experience** (`claimsConfig.yearsExperience = "10+ Years"`). Ensure printed customer receipts/invoices match exact material and workmanship coverage terms.
- **Promotional offers**: `offers.active` is `false`. Provide exact title, dates, and conditions if any offer should be enabled.
- **Prioritized neighborhoods & trip batching (`[VERIFY]`)**: Confirm specific prioritized residential neighborhoods/societies and regional crew routing noted inside `verifyNotes[]` across the 20 confirmed locations in `src/lib/data/areas.ts`.

## 4. Brand Assets, Photography & Infrastructure

- **Original Logo & Icons**: Official brand logo `public/images/logo/krithin-safety-nets-logo.webp` (`2172x724`, 3:1 WebP) is active in Navbar, Footer, and JSON-LD schema. Temporary `K` monogram favicons/app icons (`public/favicon*`, `public/icon*`, `public/apple-touch-icon.png`) can be refreshed anytime if desired.
- **Site Photography & OG Banner**: The `19` owner `krithik-ap-*.webp` images (`1200x800` WebP, EXIF stripped) are active in `public/images/` per `docs/IMAGES-TO-REPLACE.md`; replace `public/images/krithik-og-image.webp` if branded social banner artwork is updated later. Keep `hasVerifiedProjects: false` unless curated project galleries are added.
- **Tracking & Verification Env Vars**: Obtain client IDs and configure `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_ADS_ID`, and `NEXT_PUBLIC_GSC_VERIFICATION` in deployment environment variables (`.env.local` for local testing).
- **Live Lead Email Delivery**: Set up `RESEND_API_KEY` and `LEAD_FROM_EMAIL` (with SPF/DKIM/DMARC records on `krithiksafetynets.in`) pointing to `krithiksafetynets26@gmail.com`. Currently `/api/lead` intentionally returns HTTP `503` without credentials.
