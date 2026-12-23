import type { APIRoute } from 'astro';
import { db } from '../lib/firebase';
import { menuItemHref } from '../lib/menu';

const SITE_URL = 'https://www.dineshreddyco.com';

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
    
    // Fetch policies
    const policiesSnapshot = await db.collection('policies').get();
    policiesSnapshot.forEach((doc) => {
      urls.push(`${SITE_URL}/policies/${doc.id}`);
    });

    // Fetch docs
    const docsSnapshot = await db.collection('docs').get();
    docsSnapshot.forEach((doc) => {
      urls.push(`${SITE_URL}/docs/${doc.id}`);
    });

    // Fetch menus and recursively map items
    const menusSnapshot = await db.collection('menus').get();
    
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

    menusSnapshot.docs.forEach((doc) => {
      const data = doc.data();
      if (data.items) {
        parseItems(data.items);
      }
    });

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

