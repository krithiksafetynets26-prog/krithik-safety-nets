# Analytics, Conversion Events & Attribution Guide

All third-party measurement tags are gated behind environment variables so local builds and unconfigured previews never emit hardcoded IDs from another account.

## 1. Environment Variables (`.env.local` / Hosting Provider)

| Variable | Purpose | Behavior when unset |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Canonical apex origin (`https://krithiksafetynets.in`) | Falls back to `https://krithiksafetynets.in` in `src/lib/data/site.ts` |
| `NEXT_PUBLIC_GTM_ID` | Google Tag / GTM container ID (`GTM-K3D3HRZG`) | Defaults to `GTM-K3D3HRZG` in `src/app/layout.tsx` |
| `NEXT_PUBLIC_GA4_ID` | Google Analytics 4 measurement ID (`G-...`) | Optional extra `gtag('config', ...)` |
| `NEXT_PUBLIC_ADS_ID` | Google Ads conversion tag (`AW-...`) | Optional extra `gtag('config', ...)` |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Google Search Console HTML `<meta>` token | Defaults to `lRiYboKmzentXgCtDOfEubJRZAe61WLdZLtu0KU4f8A` |

All measurement IDs support environment-variable overrides (`src/app/layout.tsx`, `src/utils/analytics.ts`), with Krithik's active `GTM-K3D3HRZG` tag and Search Console verification token set as defaults for Vercel deployments.

## 2. Tracked Events (`src/utils/analytics.ts`)

Events push to `window.dataLayer` and fire `window.gtag('event', ...)` when `window.gtag` is loaded (`NEXT_PUBLIC_GTM_ID` / `GTM-K3D3HRZG`, `NEXT_PUBLIC_GA4_ID`, or `NEXT_PUBLIC_ADS_ID`):

1. `phone_click`
   - **Parameters**: `event_category: "engagement"`, `event_label: <location>`, `phone_number: "+91 81435 03715"`, plus stored UTM/`gclid` attribution parameters.
   - **Triggers**: Header top bar, desktop & mobile navbar CTAs, mobile sticky bottom bar (`mobile_sticky_bar`), desktop floating CTA, homepage/service/area hero buttons, footer link, and form error fallback buttons.
2. `whatsapp_click`
   - **Parameters**: `event_category: "engagement"`, `event_label: <location>`, plus stored attribution parameters.
   - **Triggers**: Mobile & desktop navbar WhatsApp buttons, mobile sticky bar, floating CTA, hero WhatsApp buttons, form success/fallback WhatsApp links.
3. `form_submit`
   - **Parameters**: `event_category: "lead"`, `event_label: "<service> | <area>"`, `service_name`, `area_name`, plus stored attribution parameters.
   - **Trigger Rule**: Fired **ONLY** when `POST /api/lead` returns HTTP `200 OK`. Never fires on validation errors (`400`), rate limiting (`429`), or missing provider errors (`503`).

## 3. UTM & `gclid` Persistence (`AttributionTracker`)

`src/components/shared/AttributionTracker.tsx` mounts in the root layout and calls `captureAttributionParams()` on mount and route changes.

Captured query keys:
- `utm_source`
- `utm_medium`
- `utm_campaign`
- `utm_term`
- `utm_content`
- `gclid`
- `landingPage` (first visited pathname)

Storage mechanism:
- Persisted in `sessionStorage` (`krithik_attribution`) and mirrored to a first-party cookie (`krithik_attribution`, 30-day `max-age`, `SameSite=Lax`).
- Attached automatically to `POST /api/lead` submissions (`attribution` payload field) and outbound conversion events (`gtag` / `dataLayer`).
