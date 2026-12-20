# Images & Brand Assets Inventory (`krithik-ap-*`)

All owner photos have been cropped to landscape `1200x800` WebP (with EXIF metadata stripped) and moved into structured folders under `public/images/` using neutral `krithik-ap-*` filenames. Temporary placeholder logo and K-monogram icons remain ready for in-place replacement with final client brand artwork.

---

## 1. Logo & Open Graph Assets

| File Path | Where Used | Dimensions / Format | Replacement Notes |
| :--- | :--- | :--- | :--- |
| `public/images/logo/krithik-logo-PLACEHOLDER.svg` | Navbar (`src/components/ui/Logo.tsx`), Footer (`src/components/ui/Logo.tsx`), JSON-LD `logo` | Vector SVG (`260x52`, 5:1) | Replace in-place with final Krithik vector logo SVG (`#161B22` wordmark + `#8BC34A` mark). |
| `public/images/krithik-og-image.webp` | Social Open Graph & Twitter preview cards, JSON-LD `image` | `1200x630` WebP (1.91:1) | Replace in-place if updated branded OG card artwork is desired. |

---

## 2. Hero & Material Photos (`1200x800`, EXIF-Stripped WebP)

| File Path | Where Used | Dimensions | Notes |
| :--- | :--- | :--- | :--- |
| `public/images/hero/krithik-ap-hero-balcony-net.webp` | Homepage `HeroCarousel` Slide 1 (LCP image) & Pigeon Net detail collage | `1200x800` WebP | Balcony safety net photo optimized under ~110 KB for mobile LCP. |
| `public/images/hero/krithik-ap-hero-invisible-grill.webp` | Homepage `HeroCarousel` Slide 2 | `1200x800` WebP | Balcony invisible grill carousel photo. |
| `public/images/hero/krithik-ap-hero-children-net.webp` | Homepage `HeroCarousel` Slide 3 | `1200x800` WebP | Children safety net carousel photo. |
| `public/images/hero/krithik-ap-hero-pigeon-net.webp` | Homepage `HeroCarousel` Slide 4 | `1200x800` WebP | Pigeon safety net carousel photo. |
| `public/images/hero/krithik-ap-hero-window-grill.webp` | Homepage `HeroCarousel` Slide 5 | `1200x800` WebP | Window invisible grill carousel photo. |
| `public/images/materials/krithik-ap-hdpe-netting.webp` | Homepage `Materials` & Service detail collages | `1200x800` WebP | UV-stabilized HDPE safety netting photo. |
| `public/images/materials/krithik-ap-ss316-cable.webp` | Homepage `Materials` & Invisible Grill collages | `1200x800` WebP | SS316 invisible grill cable span photo. |
| `public/images/materials/krithik-ap-aluminium-track.webp` | Homepage `Materials` & Balcony Grill collage | `1200x800` WebP | Invisible grill aluminium mounting channel photo. |

---

## 3. Core 6 Service Photos (`1200x800`, EXIF-Stripped WebP)

| File Path | Service / Pages Used | Dimensions | Notes |
| :--- | :--- | :--- | :--- |
| `public/images/services/krithik-ap-balcony-safety-net.webp` | `balcony-safety-nets`, `ServiceCategories`, `FeaturedServices`, `/services`, `/services/safety-nets`, Blog | `1200x800` WebP | Primary balcony safety net photo. |
| `public/images/services/krithik-ap-children-safety-net.webp` | `children-safety-nets`, `FeaturedServices`, `/services`, `/services/safety-nets`, Blog | `1200x800` WebP | Primary children safety net photo. |
| `public/images/services/krithik-ap-pet-safety-net.webp` | `pet-safety-nets`, `FeaturedServices`, `/services`, `/services/safety-nets` | `1200x800` WebP | Primary pet safety net enclosure photo. |
| `public/images/services/krithik-ap-pigeon-safety-net.webp` | `pigeon-safety-nets`, `FeaturedServices`, `/services`, `/services/safety-nets`, Blog | `1200x800` WebP | Primary pigeon safety net photo. |
| `public/images/services/krithik-ap-balcony-invisible-grill.webp` | `balcony-invisible-grills`, `ServiceCategories`, `FeaturedServices`, `WhyChooseUs`, `/services`, `/services/invisible-grills`, Blog | `1200x800` WebP | Primary balcony SS316 invisible grill photo. |
| `public/images/services/krithik-ap-window-invisible-grill.webp` | `window-invisible-grills`, `FeaturedServices`, `WhyChooseUs`, `/services`, `/services/invisible-grills` | `1200x800` WebP | Primary window SS316 invisible grill photo. |

---

## 4. Supporting Service Detail Collage Photos (`1200x800`, EXIF-Stripped WebP)

| File Path | Where Used | Dimensions |
| :--- | :--- | :--- |
| `public/images/services/krithik-ap-balcony-net-detail.webp` | `balcony-safety-nets` & `children-safety-nets` detail pages | `1200x800` WebP |
| `public/images/services/krithik-ap-children-net-detail.webp` | `children-safety-nets` detail page | `1200x800` WebP |
| `public/images/services/krithik-ap-pet-net-detail.webp` | `pet-safety-nets` detail page | `1200x800` WebP |
| `public/images/services/krithik-ap-pigeon-net-detail.webp` | `pigeon-safety-nets` detail page | `1200x800` WebP |
| `public/images/services/krithik-ap-balcony-grill-detail.webp` | `balcony-invisible-grills` detail page | `1200x800` WebP |
| `public/images/services/krithik-ap-window-grill-detail.webp` | `window-invisible-grills` detail page | `1200x800` WebP |
| `public/images/services/krithik-ap-net-install-detail.webp` | Safety net detail pages (anchoring/fitting photo) | `1200x800` WebP |
| `public/images/services/krithik-ap-grill-install-detail.webp` | Invisible grill detail pages (cable/track fitting photo) | `1200x800` WebP |
| `public/images/services/krithik-ap-anchor-check-detail.webp` | Service detail pages (perimeter tension/check photo) | `1200x800` WebP |

---

## 5. Favicons & App Icons (K-Monogram Set)

Generated in `#161B22` Ink and `#8BC34A` Lime:
- `public/icon.svg` & `src/app/icon.svg` (Vector SVG)
- `public/favicon.ico` & `src/app/favicon.ico` (`16x16`, `32x32`, `48x48` multi-size ICO)
- `public/favicon-16x16.png` (`16x16` PNG)
- `public/favicon-32x32.png` & `src/app/icon.png` (`32x32` PNG)
- `public/apple-touch-icon.png` & `src/app/apple-icon.png` (`180x180` PNG)
- `public/icon-192.png` (`192x192` PNG)
- `public/icon-512.png` (`512x512` PNG)
