# SLB Technologies website

Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Motion. A trading name of SL Brothers Ltd.

## Run locally

    pnpm install
    pnpm dev          # http://localhost:3000
    pnpm build        # production build (what Vercel runs)
    pnpm start        # serve the production build

## Edit

- All copy (text, services, FAQ, contact details): `src/lib/content.ts`
- Colours, spacing grid and animations: `src/app/globals.css`
- Hero image: `public/images/hero-glass.jpg` (falls back to Unsplash if missing)
- Fonts: self-hosted, subset files in `src/fonts` (Latin only, the weights the site uses)

## Deploy on Vercel

1. Push this folder to a GitHub repository (the `.gitignore` already excludes `node_modules`, `.next` and `.env.local`).
2. In Vercel: Add New > Project > import the repository. Vercel detects Next.js and pnpm automatically; keep the default build settings.
3. Optional, for the contact form to send email: in Project > Settings > Environment Variables add
   `RESEND_API_KEY`, `CONTACT_TO` (your inbox) and optionally `CONTACT_FROM`. See `.env.example`.
4. When you have your domain, set `site.url` in `src/lib/content.ts` so links and share previews use it.

## Performance notes

- Every looping animation changes only transform or opacity, and anything off screen is paused.
- No blur filters, blend modes or backdrop blur on moving elements.
- The hero entrance is pure CSS, so it plays before JavaScript loads.
- Smooth wheel scrolling is desktop-only; phones keep native touch scrolling.
