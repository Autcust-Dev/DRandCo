interface MenuItem {
  type?: string;
  slug?: string;
  url?: string;
}

/**
 * Link for a menu item stored in Firestore.
 *
 * Page slugs are expected to be plain names, but some entries hold a full URL
 * or an old `index.html` address, so those are turned into working links.
 */
export function menuItemHref(item: MenuItem, siteUrl: string): string {
  const value = (item.type === 'page' ? item.slug : item.url)?.trim();
  if (!value) return '/';

  const isAddress = /^https?:\/\//i.test(value);
  if (item.type === 'page' && !isAddress) return `/p/${encodeURIComponent(value)}`;
  if (!isAddress || !URL.canParse(value)) return value;

  const url = new URL(value);
  const bareHost = (host: string) => host.replace(/^www\./, '');
  if (bareHost(url.host) !== bareHost(new URL(siteUrl).host)) return value;

  const path = /^(\/p)?\/index\.html$/.test(url.pathname) ? '/' : url.pathname;
  return `${path}${url.search}${url.hash}`;
}
