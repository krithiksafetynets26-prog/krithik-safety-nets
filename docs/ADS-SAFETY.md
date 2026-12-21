# Pre-Launch Google Ads, GBP & Compliance Checklist

Use this checklist before launching Search Ads or Local Campaigns for **Krithik Safety Nets & Invisible Grills**.

## 1. Website & Business Alignment
- [ ] Single brand identity across `<title>`, Footer, JSON-LD, Legal pages, and Contact section: **Krithik Safety Nets & Invisible Grills**.
- [ ] Single phone/WhatsApp number displayed consistently: **+91 81435 03715** (`tel:+918143503715`, `https://wa.me/918143503715`).
- [ ] Email matches business inbox: `krithiksafetynets26@gmail.com`.
- [ ] Street door number & PIN code near Benz Circle, Vijayawada added to `src/lib/data/site.ts` and matching Google Business Profile (GBP) verbatim before submission.
- [ ] Opening hours confirmed and added to `siteConfig.hours`.

## 2. Claim & Offer Guardrails (Misrepresentation Avoidance)
- [ ] **Only confirmed claims live**: Warranty (`10 Years Warranty`) and experience (`10+ Years Experience`) are enabled per client confirmation — make sure invoice/receipt wording matches ad copy cleanly, and do not add unapproved installation counts, star ratings, customer testimonials, discounts (`offers.active = false`), or certifications unless written documentation exists.
- [ ] **No fake pricing or calculators**: Keep written-quote-after-measurement messaging consistent between ads and landing pages (`pricing.ts` stays disabled unless standard rate cards are confirmed).
- [ ] **6 Confirmed Services only**: Ad groups must target only the 6 active pages:
  - `/services/balcony-safety-nets`
  - `/services/children-safety-nets`
  - `/services/pet-safety-nets`
  - `/services/pigeon-safety-nets`
  - `/services/balcony-invisible-grills`
  - `/services/window-invisible-grills`
- [ ] **Confirmed geography only**: Target **Vijayawada** (`/areas/vijayawada` and `/services/[service]/vijayawada`). Never run ads to unconfirmed candidate cities (`serviceConfirmed: false`, `noindex`) until service delivery in those towns is confirmed by the client.

## 3. Ad-to-Landing-Page & Conversion Hygiene
- [ ] Ad headlines mention the exact service + `Vijayawada` matching the landing page `<h1>`.
- [ ] Live email provider (`RESEND_API_KEY` + `LEAD_FROM_EMAIL` with SPF/DKIM/DMARC passing) tested with a real submission before sending paid clicks to any landing page form.
- [ ] Call clicks (`phone_click`), WhatsApp clicks (`whatsapp_click`), and HTTP-200 lead submissions (`form_submit`) mapped cleanly inside GA4 / Google Ads (`NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_ADS_ID`).

## 4. Google Ads Advertiser & Payments Profile Proof Folder
Prepare a private local folder (never committed to Git) holding clear scans/documents matching the website and GBP details verbatim:
1. Business registration proof (GST certificate and/or Udyam MSME certificate matching proprietor and trade name).
2. Physical address proof matching the confirmed Benz Circle, Vijayawada street address (utility bill / rental agreement / bank statement).
3. Proprietor government photo ID (PAN / Aadhaar / Passport matching payments profile legal entity).
4. Original unedited installation site photos & material sample photos replacing temporary `.webp` assets.
5. Sample printed/PDF customer invoice & measurement sheet bearing `Krithik Safety Nets & Invisible Grills` and `+91 81435 03715`.
6. Domain registrar ownership screenshot for `krithiksafetynets.in`.
