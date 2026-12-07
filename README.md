# Riddhi Sarkar · Portfolio

Personal portfolio of Riddhi Sarkar, MBA candidate at IIT Delhi with 5 years in data migration and ETL.

Built with **Next.js (App Router) + TypeScript + React**, ready for zero-config deployment on **Vercel**.

## Features

- Interactive SQL console hero, animated stat counters and a clickable "data pipeline" of her TCS impact
- Filterable career timeline, skills with evidence on click, filterable certifications
- Light / dark theme (remembers the visitor's choice), scroll progress, section-aware navigation
- Respects reduced-motion settings, keyboard accessible, mobile responsive
- SEO: metadata, `sitemap.xml`, `robots.txt`, JSON-LD person schema and an auto-generated social preview image (`/opengraph-image`)
- Fonts are self-hosted via Fontsource (no external font requests)

## Editing content

All text lives in **`src/data/profile.ts`**. Components only read from it, so updating the CV means editing that one file.

### Adding the photo
1. Put the image in `public/` (for example `public/riddhi.jpg`, portrait, roughly 4:5).
2. In `src/data/profile.ts`, set `photo: "/riddhi.jpg"`.

### Adding a downloadable CV
1. Put the PDF in `public/` (for example `public/Riddhi_Sarkar_CV.pdf`).
2. Set `cvUrl: "/Riddhi_Sarkar_CV.pdf"`. The "Download CV" button appears automatically.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck  # TypeScript check
```

Requires Node.js 20.9 or newer.

## Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import this GitHub repository.
2. Vercel detects Next.js automatically. Keep the default settings and click **Deploy**.
3. Optional: add a custom domain, then set the environment variable `NEXT_PUBLIC_SITE_URL` to it (for example `https://riddhisarkar.com`) so the sitemap and social previews use that domain. Without it, the Vercel production URL is used.

Every push to `main` redeploys the site automatically.

## Project structure

```
src/
  app/
    layout.tsx            fonts, metadata, theme boot script
    page.tsx              page sections
    globals.css           design system and styles
    opengraph-image.tsx   generated social preview
    sitemap.ts, robots.ts, icon.svg
  components/             interactive pieces (Header, SqlConsole, Stats, Pipeline, Timeline, Skills, Certifications, Contact, Reveal)
  data/profile.ts         all content, typed
  lib/                    hooks and site URL helper
public/                   photo and CV go here
```
