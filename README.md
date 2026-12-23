# DineshReddy&Co website

The public site at https://dineshreddyco.com. It is an [Astro](https://astro.build) site, server-rendered on Cloudflare Workers or Vercel, with its menus and service pages stored in Firestore.

## Setup

Requires Node.js 22.12 or later.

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
| `npm run build` | Build for production (Cloudflare, unless Vercel runs it) |
| `npm run preview` | Run the production build locally |
| `npm run deploy` | Build and deploy to Cloudflare |

## Deployment

`astro.config.mjs` picks the host at build time: Vercel when Vercel runs the build, Cloudflare everywhere else.

### Cloudflare Workers

1. In the Cloudflare dashboard, go to **Workers & Pages**, create an application and import this repository.
   Name it `drandco` to match `wrangler.jsonc`.
2. Set the build command to `npm run build` and the deploy command to `npx wrangler deploy`.
3. After the first deploy, open the Worker's **Settings > Variables and Secrets** and add these with the type
   **Secret**: `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL` and `FIREBASE_PRIVATE_KEY`.
   Plain text variables are removed by the next deploy; secrets are kept.
4. Check the site on its `workers.dev` address. The menu shows no services until the secrets are set.
5. Add `dineshreddyco.com` under **Settings > Domains & Routes** as a custom domain. The domain must use Cloudflare's nameservers.
6. `www` only redirects to the main address. It needs a proxied `CNAME` record from `www` to `dineshreddyco.com`, and a
   Redirect Rule from `https://www.*` to the main address.

For visitor statistics, turn on Web Analytics in the Cloudflare dashboard.

### Vercel

Vercel needs the same three variables, and deploys as before.

## Structure

```text
public/            Static files (favicon, robots.txt)
scripts/           One-off maintenance scripts
src/components/    Shared Astro components
src/data/          Contact details, and built-in text for service pages not yet written in Firestore
src/lib/           Firestore access and menu links
src/middleware.ts  Security headers for rendered pages
src/pages/         Routes
src/styles/        Global CSS
```

## Routes and content

There is no admin panel. Edit the home page in `src/components/HomePage.astro` and contact details in `src/data/site.ts`. Edit everything else in the Firebase console. Changes to menus and policies can take a minute or two to show.

| Route | Firestore source |
| :-- | :-- |
| `/` | None for the page itself. The header on every page uses `menus` and `policies` |
| `/p/[slug]` | Items of type `page` inside `menus`, or `src/data/service-pages.ts` while that content is empty or "coming soon" |
| `/policies/[slug]` | `policies` |
| `/docs/[slug]` | `docs` |
| `/sitemap.xml` | `policies`, `docs` and `menus` |
| `/torrentx-web` | None (static page) |
