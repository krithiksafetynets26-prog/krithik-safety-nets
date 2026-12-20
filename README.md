# Krithik Safety Nets & Invisible Grills

Website for **Krithik Safety Nets & Invisible Grills** (Benz Circle, Vijayawada, Andhra Pradesh), built with Next.js App Router, Tailwind CSS v4, TypeScript, Manrope + Source Sans 3 typography (`next/font/google`), and environment-gated analytics and lead delivery.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
node scripts/similarity-check.js
```

See `docs/LEAD-DELIVERY.md`, `docs/TRACKING.md`, and `docs/IMAGES-TO-REPLACE.md` for deployment and asset replacement instructions.
