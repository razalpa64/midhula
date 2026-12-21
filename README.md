# Midhula Farm Hut — Homepage

Responsive Next.js (App Router), TypeScript, and Tailwind CSS homepage for **Midhula Farm Hut**, an ornamental and edible fish breeding farm in Nooluvally, Chembuchira, Thrissur, Kerala.

## Development & Production Commands

```bash
npm install
npm run dev
npm run build
npm run start
npm run lint
```

## Updating Fish Varieties, Links & Photos

All homepage copy, verified contact details, fish categories, YouTube guides, and social links live in:

- [`src/data/farmData.ts`](src/data/farmData.ts)

### Swapping in Raw Farm Photographs

The official circular brand logo is already placed in `public/images/brand/logo.png` and `logo-transparent.png`.
Representative preview visuals are stored in `public/images/previews/`. To swap any slot with authentic farm photography:

1. Place your `.jpg`, `.png`, or `.webp` photos inside `public/images/supplied/`.
2. Update the matching `imageSrc` path in `src/data/farmData.ts` (and set `isRepresentativeVisual: false`), or replace `/images/previews/hero-aquatic.jpg`, `farm-sanctuary.jpg`, and `oxygen-packing.jpg` in `HeroSection.tsx`, `FarmStorySection.tsx`, and `DeliverySection.tsx`.
