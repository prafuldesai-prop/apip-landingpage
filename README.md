# APIP landing page

Redesign of the APIP marketing landing page. All copy is taken word for word from the current site; this project changes the design, layout and motion only.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (design tokens in `src/app/globals.css`)
- Motion (`motion/react`) for animation, Phosphor icons
- `next/font` (Figtree, Geist Mono) and `next/image`

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
```

## Structure

```
src/
  app/            layout, page, globals.css (design tokens)
  content/        landing.ts - all page copy (verbatim source of truth)
  lib/            assets (image paths + sizes), motion tokens, cn helper
  components/
    ui/           reusable primitives (button, reveal, section heading, cards...)
    sections/     one file per page section
    film/         hero product film (player + storyboard in scenes.ts)
```

## Images

Product art is loaded from `https://stage.optq.ai/landing/` (allowed in `next.config.ts`).
To self-host, copy the files to `public/landing/` and set:

```
NEXT_PUBLIC_ASSET_BASE=/landing/
```

## Deploy

Import the repo in Vercel; the defaults for Next.js work as-is (no environment variables required).
