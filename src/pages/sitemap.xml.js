import { allProducts } from '../data/catalog.js';
import { live as vibs } from '../data/vibs.js';
import { seo, SITE, NOINDEX } from '../data/seo.js';

const pages = import.meta.glob('./*.astro');

export function GET() {
  const statics = Object.keys(pages)
    .map((f) => f.replace('./', '/').replace('.astro', '').replace(/^\/index$/, '/'))
    .filter((p) => !p.includes('[') && !p.includes('sitemap') && !NOINDEX.includes(p));
  const paths = [...new Set([...statics, ...Object.keys(seo)])].filter((p) => !NOINDEX.includes(p))
    .concat(allProducts.map((s) => `/product-page/${s.slug}`))
    .concat(vibs.map((v) => `/${v.slug}`));
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${SITE}${p}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
