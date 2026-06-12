# Anastasia Prozorovska — Architecture Portfolio

Portfolio website with five selected projects designed at TU Wien (2022–2026).
Bilingual (DE/EN), fully static, built from the original InDesign portfolio PDF.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, SSG)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Motion](https://motion.dev) for animations
- Fonts: Instrument Serif · Archivo · IBM Plex Mono

## Development

```bash
npm install
npm run dev      # http://localhost:3000 → redirects to /de
npm run build    # production build (all routes prerendered)
```

## Structure

- `app/[lang]/` — locale-aware routes (`/de`, `/en`)
- `app/[lang]/projects/[slug]/` — project pages
- `lib/projects.ts` — project data and texts (DE/EN)
- `lib/dictionaries.ts` — UI strings and contact details
- `public/projects/` — images extracted from the portfolio PDF
- `public/portfolio.pdf` — the original portfolio for download

## Deploy on Vercel

1. Open [vercel.com/new](https://vercel.com/new) and import this repository.
2. Framework preset **Next.js** is detected automatically — no configuration needed.
3. Click **Deploy**.

After the first deploy, update `metadataBase` in `app/[lang]/layout.tsx`
if you attach a custom domain.
