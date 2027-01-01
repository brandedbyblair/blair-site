// every visible Wix product, pulled once at build time, so each product page is baked as real html
// (crawlable, with its own title, description and price). services.js copy wins where it exists.
import { services, categories } from './services.js';

const strip = (h = '') => String(h).replace(/<(script|style|iframe)[\s\S]*?<\/\1>/gi, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const safeHtml = (h = '') => String(h).replace(/<(script|style|iframe)[\s\S]*?<\/\1>/gi, '').replace(/\son\w+="[^"]*"/gi, '');

const wixProducts = await (async () => {
  try {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 10000);
    const api = 'https://www.wixapis.com';
    const tok = await fetch(`${api}/oauth2/token`, { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ clientId: 'd308dd65-f458-425c-94c9-ef8e971f8b66', grantType: 'anonymous' }) }).then((r) => r.json());
    const { products = [] } = await fetch(`${api}/stores-reader/v1/products/query`, { method: 'POST', signal: ctl.signal, headers: { Authorization: tok.access_token, 'Content-Type': 'application/json' }, body: JSON.stringify({ query: { paging: { limit: 100 } } }) }).then((r) => r.json());
    clearTimeout(t);
    return products.filter((p) => p.visible !== false && p.slug);
  } catch (e) { return []; }
})();

const catFor = (p) => {
  if (p.productType === 'digital') return 'digital-goods';
  const ids = p.collectionIds || [];
  return Object.keys(categories).find((k) => ids.includes(categories[k].wix)) || null;
};

const known = new Set(services.map((s) => s.slug));
export const extraProducts = wixProducts
  .filter((p) => !known.has(p.slug))
  .map((p) => ({
    slug: p.slug, id: p.id, name: String(p.name || '').toLowerCase(),
    blurb: strip(p.description), html: safeHtml(p.description),
    from: Number(p.priceData?.discountedPrice ?? p.priceData?.price ?? 0),
    cat: catFor(p), digital: p.productType === 'digital', lists: [],
  }));

export const allProducts = [...services, ...extraProducts];

// wix product id -> page slug, so cart items can link back to their product page
const routable = new Set(allProducts.map((p) => p.slug));
export const slugById = Object.fromEntries(wixProducts.filter((p) => routable.has(p.slug)).map((p) => [p.id, p.slug]));
