/**
 * True when saved HTML is a complete page design with its own header or sections,
 * rather than plain text. Those pages are shown edge to edge.
 */
export function isFullPage(html: unknown): boolean {
  return typeof html === 'string' && /<(!doctype|html|body|header|section)\b/i.test(html);
}
