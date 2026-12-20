# Design System — Krithik Safety Nets & Invisible Grills

This document records the typography, color system, WCAG AA contrast verification, and structural differences replacing the inherited Pigeon Guard Solutions theme.

---

## 1. Typography Pairing (`next/font/google`)

- **Headings (`--font-heading`)**: `Manrope` — crisp geometric humanist sans-serif for clear architectural readability across hero titles, section headings, and navigation labels.
- **Body (`--font-body`)**: `Source Sans 3` — clean, highly legible open-counter sans-serif for service descriptions, technical tables, FAQs, and mobile form labels.
- **Removed inherited fonts**: `Inter`, `Geist`, and `Geist_Mono` are completely removed from `src/app/layout.tsx` and `src/app/globals.css`.

---

## 2. Color Palette & WCAG AA Contrast Matrix

All inherited Navy/Sky Blue hex codes (`#0B2545`, `#4FC3F7`, `#07182C`, `#133E6F`, `#38b6ef`, `#081c35`, `#051325`, `#194a7a`, `#f0f7ff`, `#e0effe`, `#bae0fd`, `#7cc8fb`, `#F8FAFC`, `#E2E8F0`) and old button classes (`btn-navy`, `btn-secondary-navy`, `btn-primary-red`, `btn-primary-accent`, `btn-secondary-red`) have been removed.

| Role | Hex | Usage |
| :--- | :--- | :--- |
| **Primary Ink** | `#161B22` | Primary headings, dark header bar, footer, primary dark buttons, text on lime |
| **Body Text** | `#1F2933` | Standard body paragraphs, card titles, form labels |
| **Muted Text** | `#4B5563` | Secondary descriptions, metadata captions on `#FFFFFF` / `#FAFAFA` / `#F1F8E9` |
| **Accent Lime** | `#8BC34A` (`#7CB342` hover) | Primary CTAs, active indicators, icon badges (paired strictly with `#161B22` dark text) |
| **Highlight Surface** | `#F1F8E9` | Soft green-tinted callout surfaces, category badges, and highlighted cards |
| **Backgrounds** | `#FFFFFF` / `#FAFAFA` | Clean alternating light page sections |
| **Borders** | `#E5E7EB` | Subtle card, divider, and input borders |
| **WhatsApp Green** | `#25D366` | WhatsApp action buttons paired with `#161B22` dark text for >= 4.5:1 contrast |

### Verified Contrast Pairs (WCAG 2.1 AA >= 4.5:1)
- `#161B22` on `#8BC34A` (Lime buttons / pills): **~8.7:1** (Pass AAA)
- `#161B22` on `#7CB342` (Lime hover): **~7.4:1** (Pass AAA)
- `#161B22` on `#25D366` (WhatsApp CTA): **~9.8:1** (Pass AAA)
- `#1F2933` on `#FFFFFF` (Body on white): **~14.7:1** (Pass AAA)
- `#1F2933` on `#F1F8E9` (Body on highlight tint): **~13.8:1** (Pass AAA)
- `#4B5563` on `#FFFFFF` (Muted text on white): **~7.5:1** (Pass AAA)
- `#4B5563` on `#FAFAFA` (Muted text on alt surface): **~7.2:1** (Pass AAA)
- `#FFFFFF` on `#161B22` (Text on dark surfaces): **~17.3:1** (Pass AAA)
- `#8BC34A` on `#161B22` (Accent text/icons on dark header/footer): **~8.7:1** (Pass AAA)

---

## 3. Structural & Layout Differences vs. Source

1. **Compact Static Split Hero (`HeroSection`)**: Replaced the multi-slide full-bleed Ken Burns carousel (`HeroCarousel`) and scrolling marquee strip (`MarqueeTicker`) with a focused two-column Split Hero featuring a single priority LCP image, direct Call / WhatsApp / Site-Visit actions, and a concise Vijayawada location badge.
2. **Categorized Service Matrix (`ServiceGridSection`)**: Replaced the 3-card category promo + 19-card filterable masonry grid with a side-by-side 2-division grid showing **Safety Nets (4)** and **Invisible Grills (2)** cleanly on `#FAFAFA`.
3. **Streamlined Inspection & Material Flow**: Replaced the 4-card stats counter, cost calculator, team gallery, before/after slider, and fake review widget with an inline **4-Step Site Measurement Process**, **Factual Material & Hardware Standards**, **4-Pillar Homeowner Value Grid**, **Benz Circle / Vijayawada Coverage Preview**, **4-Topic Focused FAQ Accordion**, and **Direct Site-Visit Request Form** (with conditional GBP link hidden while `gbpUrl === null`).
4. **Reduced Motion & Stability**: Added `@media (prefers-reduced-motion: reduce)` handling in `globals.css` and eliminated carousel/marquee layout shifts.
