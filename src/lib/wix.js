// Wix Headless connection (store + checkout live on the existing Branded by Blair 2 site)
const CLIENT_ID = 'd308dd65-f458-425c-94c9-ef8e971f8b66';
const STORES_APP_ID = '215238eb-22a5-4c36-9e7b-e7c08025e04e';
const API = 'https://www.wixapis.com';
const KEY = 'blair-wix-token';

async function getToken() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && saved.expires > Date.now() + 60_000) return saved.access;
  } catch (e) {}
  const res = await fetch(`${API}/oauth2/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ clientId: CLIENT_ID, grantType: 'anonymous' }),
  });
  const t = await res.json();
  const token = { access: t.access_token, expires: Date.now() + (t.expires_in || 3600) * 1000 };
  try { localStorage.setItem(KEY, JSON.stringify(token)); } catch (e) {}
  return token.access;
}

async function wix(path, body) {
  const res = await fetch(`${API}${path}`, {
    method: 'POST',
    headers: { Authorization: await getToken(), 'Content-Type': 'application/json' },
    body: JSON.stringify(body || {}),
  });
  if (!res.ok) throw new Error(`wix ${path} ${res.status}`);
  return res.json();
}

export async function getProducts({ collectionId, limit = 100 } = {}) {
  const query = { paging: { limit } };
  if (collectionId) query.filter = JSON.stringify({ collections: { $hasSome: [collectionId] } });
  const { products = [] } = await wix('/stores-reader/v1/products/query', { query, includeVariants: false });
  return products.filter((p) => p.visible !== false).map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    price: p.priceData?.formatted?.discountedPrice || p.priceData?.formatted?.price,
    image: p.media?.mainMedia?.image?.url,
    ribbon: p.ribbon,
    description: p.description,
    collections: p.collectionIds || [],
  }));
}

export async function getCollections() {
  const { collections = [] } = await wix('/stores-reader/v1/collections/query', { query: { paging: { limit: 50 } } });
  return collections.map((c) => ({ id: c.id, name: c.name, slug: c.slug }));
}

// one product with its options + variant prices (for product pages)
export async function getProduct(slug) {
  const { products = [] } = await wix('/stores-reader/v1/products/query', {
    query: { filter: JSON.stringify({ slug }) }, includeVariants: true,
  });
  const p = products[0];
  if (!p) return null;
  return {
    id: p.id,
    price: p.priceData?.discountedPrice ?? p.priceData?.price,
    options: (p.productOptions || []).map((o) => ({ name: o.name, choices: o.choices.filter((c) => c.visible !== false && c.inStock !== false).map((c) => c.description) })),
    variants: (p.variants || []).map((v) => ({ id: v.id, choices: v.choices || {}, price: v.variant?.priceData?.discountedPrice ?? v.variant?.priceData?.price, visible: v.variant?.visible !== false })),
  };
}

// lowest live price per product id (for "from $x" labels)
let pricePromise;
export function getPrices() {
  pricePromise ||= wix('/stores-reader/v1/products/query', { query: { paging: { limit: 100 } }, includeVariants: true }).then(({ products = [] }) => {
    const out = {};
    for (const p of products) {
      const vs = (p.variants || []).map((v) => v.variant?.priceData?.discountedPrice ?? v.variant?.priceData?.price).filter((n) => n != null);
      out[p.id] = out[p.slug] = vs.length ? Math.min(...vs) : (p.priceData?.discountedPrice ?? p.priceData?.price);
    }
    return out;
  });
  return pricePromise;
}

export const money = (n) => Number(n) === 0 ? 'free' : '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

// swaps every [data-price-id] label for the live Wix price
export async function hydratePrices(root = document) {
  const els = root.querySelectorAll('[data-price-id],[data-price-slug]');
  if (!els.length) return;
  try {
    const prices = await getPrices();
    els.forEach((el) => { const n = prices[el.dataset.priceSlug] ?? prices[el.dataset.priceId]; if (n != null) el.textContent = (n > 0 ? el.dataset.prefix || '' : '') + money(n) + (n > 0 ? el.dataset.suffix || '' : ''); });
  } catch (e) {}
}

// sends the visitor to Wix's secure checkout for one product (variantId when it has options)
export async function buyNow(productId, variantId, quantity = 1) {
  const catalogReference = { catalogItemId: productId, appId: STORES_APP_ID };
  if (variantId) catalogReference.options = { variantId };
  const { checkout } = await wix('/ecom/v1/checkouts', {
    lineItems: [{ quantity, catalogReference }],
    channelType: 'WEB',
  });
  const { redirectSession } = await wix('/redirect-session/v1/redirect-session', {
    ecomCheckout: { checkoutId: checkout.id },
    callbacks: { postFlowUrl: window.location.origin, thankYouPageUrl: `${window.location.origin}/thank-you` },
  });
  window.location.href = redirectSession.fullUrl;
}
