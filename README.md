# DineshReddy&Co website

The public site at https://www.dineshreddyco.com. It is an [Astro](https://astro.build) site, server-rendered on Vercel, with its content stored in Firestore.

## Setup

Requires Node.js 22.12 or later (Vercel runs it on Node 24).

```sh
npm install
cp .env.example .env   # then fill in the Firebase values
npm run dev            # http://localhost:4321
```

## Commands

| Command | Action |
| :-- | :-- |
| `npm run dev` | Start the local dev server |
| `npm run check` | Type-check the project |
| `npm run build` | Build for production |

## Structure

```text
public/            Static files (favicon, robots.txt)
scripts/           One-off maintenance scripts
src/components/    Shared Astro components
src/data/          Built-in text for service pages not yet written in Firestore
src/lib/           Firebase setup
src/pages/         Routes
src/styles/        Global CSS
```

## Routes and content

There is no admin panel. Edit content directly in the Firebase console.

| Route | Firestore source |
| :-- | :-- |
| `/` | `site_content/home`, plus `menus` and `policies` for navigation |
| `/p/[slug]` | Items of type `page` inside `menus`, or `src/data/service-pages.ts` while that content is empty or "coming soon" |
| `/policies/[slug]` | `policies` |
| `/docs/[slug]` | `docs` |
| `/sitemap.xml` | `policies`, `docs` and `menus` |
| `/torrentx-web` | None (static page) |
