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

// sends the visitor to Wix's secure checkout for one product
export async function buyNow(productId, quantity = 1) {
  const { checkout } = await wix('/ecom/v1/checkouts', {
    lineItems: [{ quantity, catalogReference: { catalogItemId: productId, appId: STORES_APP_ID } }],
    channelType: 'WEB',
  });
  const { redirectSession } = await wix('/redirect-session/v1/redirect-session', {
    ecomCheckout: { checkoutId: checkout.id },
    callbacks: { postFlowUrl: window.location.origin, thankYouPageUrl: `${window.location.origin}/thank-you` },
  });
  window.location.href = redirectSession.fullUrl;
}
