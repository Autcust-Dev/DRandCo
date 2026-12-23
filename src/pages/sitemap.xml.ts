import type { APIRoute } from 'astro';
import { getCollection } from '../lib/firebase';
import { menuItemHref } from '../lib/menu';

// The `site` value in astro.config.mjs, without its trailing slash
const SITE_URL = import.meta.env.SITE.replace(/\/$/, '');

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = async () => {
  try {
    const urls: string[] = [];
    
    // Add static pages
    urls.push(`${SITE_URL}/`);
    
    // Fetch policies, docs and menus
    const [policies, docs, menus] = await Promise.all([
      getCollection('policies'),
      getCollection('docs'),
      getCollection('menus'),
    ]);
    policies.forEach((doc) => {
      urls.push(`${SITE_URL}/policies/${doc.id}`);
    });

    docs.forEach((doc) => {
      urls.push(`${SITE_URL}/docs/${doc.id}`);
    });

    // Recursively map menu items
    const parseItems = (items: any[]) => {
      if (!Array.isArray(items)) return;
      
      items.forEach(item => {
        if ((item.type === 'page' && item.slug) || (item.type === 'link' && item.url)) {
          const path = menuItemHref(item, SITE_URL).split('#')[0];
          if (path.startsWith('/')) urls.push(`${SITE_URL}${path}`);
        } else if (item.type === 'submenu' && item.items) {
          parseItems(item.items); // Recursive call for grandchildren
        }
      });
    };

    menus.forEach((menu) => parseItems(menu.items));

    const uniqueUrls = [...new Set(urls)];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${uniqueUrls.map((url) => `
  <url>
    <loc>${escapeXml(url)}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>`).join('')}
</urlset>`;

    return new Response(sitemap.trim(), {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600'
      },
    });
  } catch (error) {
    console.error('Error generating sitemap:', error);
    return new Response('Error generating sitemap', { status: 500 });
  }
};

