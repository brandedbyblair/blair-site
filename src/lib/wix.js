// Wix Headless connection (store + checkout live on the existing Branded by Blair 2 site)
const CLIENT_ID = 'd308dd65-f458-425c-94c9-ef8e971f8b66';
const STORES_APP_ID = '215238eb-22a5-4c36-9e7b-e7c08025e04e';
const API = 'https://www.wixapis.com';
const KEY = 'blair-wix-token';

// one visitor session per browser: the refresh token keeps the same cart across visits
let tokenPromise;
async function getToken() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
  if (saved?.access && saved.expires > Date.now() + 60_000) return saved.access;
  tokenPromise ||= (async () => {
    const ask = (body) => fetch(`${API}/oauth2/token`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ clientId: CLIENT_ID, ...body }) }).then((r) => (r.ok ? r.json() : Promise.reject(r)));
    let t;
    if (saved?.refresh) { try { t = await ask({ grantType: 'refresh_token', refresh_token: saved.refresh }); } catch (e) {} }
    if (!t) t = await ask({ grantType: 'anonymous' });
    const token = { access: t.access_token, refresh: t.refresh_token || saved?.refresh, expires: Date.now() + (t.expires_in || 3600) * 1000 };
    try { localStorage.setItem(KEY, JSON.stringify(token)); } catch (e) {}
    tokenPromise = null;
    return token.access;
  })();
  return tokenPromise;
}

async function wix(path, body, method = 'POST') {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: { Authorization: await getToken(), 'Content-Type': 'application/json' },
    body: method === 'GET' ? undefined : JSON.stringify(body || {}),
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
    type: p.productType,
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
    slug: p.slug,
    name: p.name,
    description: p.description || '',
    digital: p.productType === 'digital',
    price: p.priceData?.discountedPrice ?? p.priceData?.price,
    images: (p.media?.items || []).filter((m) => m.mediaType !== 'video' && m.image?.url).map((m) => ({ url: m.image.url, alt: m.title || m.image.altText || '' })),
    options: (p.productOptions || []).map((o) => ({ name: o.name, choices: o.choices.filter((c) => c.visible !== false && c.inStock !== false).map((c) => c.description) })),
    variants: (p.variants || []).map((v) => ({ id: v.id, choices: v.choices || {}, price: v.variant?.priceData?.discountedPrice ?? v.variant?.priceData?.price, visible: v.variant?.visible !== false })),

    visible: p.visible !== false,
    stock: { tracked: !!p.stock?.trackInventory, qty: p.stock?.quantity ?? null, inStock: p.stock?.inStock !== false && p.stock?.inventoryStatus !== 'OUT_OF_STOCK' },
  };
}

// every visible product, fetched once per page
let allPromise;
export function getAllProducts() {
  allPromise ||= getProducts({ limit: 100 }).then((list) => {
    try {
      const m = {};
      for (const p of list) { const id = (String(p.image || '').match(/media\/([^/?#]+)/) || [])[1]; if (id) m[p.slug] = id; }
      sessionStorage.setItem('blair-img', JSON.stringify(m));
    } catch (e) {}
    return list;
  });
  return allPromise;
}

// the live product list behind a site category: a Wix collection id, or 'digital' for every digital product
export async function getCategory(key) {
  const all = await getAllProducts();
  return key === 'digital' ? all.filter((p) => p.type === 'digital') : all.filter((p) => p.collections.includes(key));
}

// a Wix image url at card size (4:5)
export const wixCover = (u, w = 600) => {
  const id = (String(u || '').match(/media\/([^/?#]+)/) || [])[1];
  return id ? `https://static.wixstatic.com/media/${id}/v1/fill/w_${w},h_${Math.round(w * 1.25)},al_t,q_85,enc_auto/${id}` : '';
};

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
  const { checkout } = await wix('/ecom/v1/checkouts', {
    lineItems: [{ quantity, catalogReference: { catalogItemId: productId, appId: STORES_APP_ID, ...(variantId ? { options: { variantId } } : {}) } }],
    channelType: 'WEB',
  });
  await toCheckout(checkout.id);
}

// ---- cart (wix current cart, tied to this browser's visitor session) ----
const catRef = (productId, variantId) => {
  const r = { catalogItemId: productId, appId: STORES_APP_ID };
  if (variantId) r.options = { variantId };
  return r;
};
const wixImg = (u, w = 160) => {
  if (!u) return '';
  const m = String(u).match(/^wix:image:\/\/v1\/([^/#]+)/);
  const id = m ? m[1] : (String(u).match(/media\/([^/?#]+)/) || [])[1];
  return id ? `https://static.wixstatic.com/media/${id}/v1/fill/w_${w},h_${Math.round(w * 1.25)},al_c,q_85/${id}` : u;
};
const shape = (cart) => {
  const items = (cart?.lineItems || []).map((li) => ({
    id: li.id,
    name: li.productName?.translated || li.productName?.original || 'item',
    qty: li.quantity,
    price: Number(li.price?.amount ?? 0),
    options: (li.descriptionLines || []).map((d) => `${(d.name?.translated || d.name?.original || '').replace(/\?$/, '').toLowerCase()}: ${(d.plainText?.translated || d.plainText?.original || d.colorInfo?.translated || d.colorInfo?.original || '').toLowerCase()}`).filter((t) => !t.endsWith(': ')),
    image: wixImg(li.image?.url || li.image),
    slug: li.url?.relativePath?.split('/').pop() || li.productSlug || '',
    productId: li.catalogReference?.catalogItemId || '',
  }));
  const subtotal = cart?.subtotal?.amount != null ? Number(cart.subtotal.amount) : items.reduce((n, i) => n + i.price * i.qty, 0);
  return { items, subtotal, count: items.reduce((n, i) => n + i.qty, 0) };
};
const emit = (c) => { window.dispatchEvent(new CustomEvent('cart:change', { detail: c })); return c; };

export async function getCart() {
  try { const { cart } = await wix('/ecom/v1/carts/current', null, 'GET'); return emit(shape(cart)); }
  catch (e) { if (String(e.message).includes(' 404')) return emit(shape(null)); throw e; }
}
export async function addToCart(productId, variantId, quantity = 1) {
  const { cart } = await wix('/ecom/v1/carts/current/add-to-cart', { lineItems: [{ quantity, catalogReference: catRef(productId, variantId) }] });
  return emit(shape(cart));
}
export async function setQty(lineItemId, quantity) {
  if (quantity < 1) return removeItem(lineItemId);
  const { cart } = await wix('/ecom/v1/carts/current/update-line-items-quantity', { lineItems: [{ id: lineItemId, quantity }] });
  return emit(shape(cart));
}
export async function removeItem(lineItemId) {
  const { cart } = await wix('/ecom/v1/carts/current/remove-line-items', { lineItemIds: [lineItemId] });
  return emit(shape(cart));
}
async function toCheckout(checkoutId) {
  const { redirectSession } = await wix('/redirect-session/v1/redirect-session', {
    ecomCheckout: { checkoutId },
    callbacks: { postFlowUrl: window.location.origin, thankYouPageUrl: `${window.location.origin}/thank-you`, cartPageUrl: window.location.origin + '/?cart=1' },
  });
  window.location.href = redirectSession.fullUrl;
}
export async function checkoutCart() {
  const { checkoutId } = await wix('/ecom/v1/carts/current/create-checkout', { channelType: 'WEB' });
  await toCheckout(checkoutId);
}
