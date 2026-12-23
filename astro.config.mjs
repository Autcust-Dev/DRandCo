// @ts-check
import { defineConfig, envField, sessionDrivers } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import vercel from '@astrojs/vercel';

// Vercel sets VERCEL=1 during its builds. Everywhere else the site targets Cloudflare.
const isVercel = Boolean(process.env.VERCEL);

const secret = () => envField.string({ context: 'server', access: 'secret', optional: true });

// https://astro.build/config
export default defineConfig({
  site: 'https://www.dineshreddyco.com',
  output: 'server',
  // Images are served as they are, so no Cloudflare Images binding is needed
  adapter: isVercel ? vercel() : cloudflare({ imageService: 'passthrough' }),
  // The site does not use sessions. Naming a driver stops the Cloudflare adapter
  // from creating a KV namespace for them.
  session: isVercel ? undefined : { driver: sessionDrivers.lruCache() },
  env: {
    schema: {
      FIREBASE_PROJECT_ID: secret(),
      FIREBASE_CLIENT_EMAIL: secret(),
      FIREBASE_PRIVATE_KEY: secret(),
      PUBLIC_FIREBASE_PROJECT_ID: secret()
    }
  },
  vite: {
    define: {
      'import.meta.env.DEPLOY_TARGET': JSON.stringify(isVercel ? 'vercel' : 'cloudflare')
    }
  },
  // Older service pages in Firestore link to index.html
  redirects: {
    '/index.html': '/',
    '/p/index.html': '/'
  }
});
