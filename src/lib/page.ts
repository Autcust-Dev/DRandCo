/**
 * True when saved HTML is a complete page design with its own header or sections,
 * rather than plain text. Those pages are shown edge to edge.
 */
export function isFullPage(html: unknown): boolean {
  return typeof html === 'string' && /<(!doctype|html|body|header|section)\b/i.test(html);
}

/** Removes the site header and footer built into a saved page, as every page gets the shared ones. */
export function withoutSiteChrome(html: string): string {
  return html
    .replace(/<header\b[\s\S]*?<\/header>/i, (header) => (header.includes('navbar') ? '' : header))
    .replace(/<footer\b[\s\S]*?<\/footer>/i, '');
}
