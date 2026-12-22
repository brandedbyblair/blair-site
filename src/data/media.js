// product cover graphics hosted by Wix (from each product's main media)
const M = {
  'consultation-call': 'd9b440_a0229ddea8ee4ade93523eca6768f2de~mv2.png',
  'discovery-call': 'd9b440_f6321571a59443a18a5cf46c701480a6~mv2.png',
  'full-e-book-design': 'd9b440_2e2691ef52e34c26a3132c9f1a88861d~mv2.png',
  'e-book-cover-design': 'd9b440_e3e105c3f500443ba75169affd40a935~mv2.png',
  'email-campaign': 'd9b440_37578f7ef4f14bbebf792b027e344307~mv2.png',
  'content-kit': 'd9b440_c479cb93e06f4850834d85e1518b4c14~mv2.png',
  'social-media-e-flyer': 'd9b440_d2b784b5ed6f497fb254e285c6113375~mv2.png',
  'product-mockup': 'd9b440_e2eb94847a534b6593ac437b094b63ff~mv2.png',
  'shopping-bag-design': 'd9b440_03d073140e1e4ae9be839756e8db2458~mv2.png',
  'polymailer-design': 'd9b440_c0cd922afb134803899d052328ab5427~mv2.png',
  'mailer-box-design': 'd9b440_e5add0752f5846eb91b35bf376dc9b78~mv2.png',
  'product-box-design': 'd9b440_240c677422864619abde8385682c38e1~mv2.png',
  'lash-tweezer-box-design': 'd9b440_6b2d5b5468ab49968543253aceb9d095~mv2.png',
  'lash-tray-design': 'd9b440_180213855c8b4a71b5fdf8ba70d4c7e2~mv2.png',
  'hang-tag-design': 'd9b440_09a1fdd6dbde4ea3a12a1625c2672f18~mv2.png',
  'product-label-design': 'd9b440_8d1355f2e4d4437291d35a74ec51fe71~mv2.png',
  'aftercare-card-design': 'd9b440_2735941e1b384aadb8503d9296deb718~mv2.png',
  'loyalty-card-design': 'd9b440_bdb7ecc269874aa08fe01f72f75d3229~mv2.png',
  'thank-you-mailer-card-design': 'd9b440_e0ffcf9eea2540a98f85bed95615e1c9~mv2.png',
  'business-card-design': 'd9b440_e1486fee2b9e45a087e374cb40839ac8~mv2.png',
  'logo-branding-suite': 'd9b440_0d9bba7cf04644f9ba539291820dbdcf~mv2.jpg',
  'acuity-website-revamp': 'd9b440_3c95706a03b2471f9f8572654ed8226e~mv2.png',
  'shopify-website-revamp': 'd9b440_2100c5f1ffbc4f3db7229570087d69b6~mv2.png',
  'shopify-website-design-new-build': 'd9b440_c73b6c04bbf647d68a4818b60748496a~mv2.png',
  'branded-bae-package': 'd9b440_c121c481f5714099add51cde8ed9a550~mv2.png',
  'lash-bae-package': 'd9b440_5e65bee8cee44a868e0fb685e3cd1d0d~mv2.png',
  'hair-bae-package': 'd9b440_8af8d73bd8f24ee6a591e2ea77287f25~mv2.png',
  'revamp-bae-package': 'd9b440_2f4d783b2f784be797c1d5aa427a9eee~mv2.png',
  'beauty-bae-package': 'd9b440_2f0da0ffde5b4c51a838960dc66ffb10~mv2.png',
  'booked-branded-mentorship': 'd9b440_3a90a834df324627b21af6012042a5d1~mv2.png',
  'client-attraction-checklist': 'd9b440_0374e1a66cd94496bcf7b2a484084a37~mv2.png',
  'content-coach-hair-edition': 'd9b440_2b741894331f403d9be776fa8dc1f579~mv2.png',
  'content-coach-lash-tech-edition': 'd9b440_c600c696f05d460bb4f3282b875bd0d9~mv2.png',
  'pretty-girls-love-fonts-20': 'd9b440_1209b3e2de464edeaf349cac757aa01b~mv2.png',
  'pretty-girls-love-fonts-the-ultimate-font-guide': 'd9b440_1a419d67a3714faea41c01b65f556845~mv2.png',
  'wix-website-design-tutorial': 'd9b440_9062c72b50c64793a82255a6130a9081~mv2.png',
  'design-tutorial-6-pack-content': 'd9b440_59056ae4536d4d9db820f99d89c79db6~mv2.png',
  'the-marketing-playbook-mastering-social-media': 'd9b440_0185e4a1d2d14fbeba22640aa579d378~mv2.png',
  'im-just-a-girl-business-lifestyle-planner': 'd9b440_a3012659d94a499080653e04e80f2eeb~mv2.png',
  'the-designers-playbook': 'd9b440_5f9cf50f873f4632a64eef3921e97d4b~mv2.png',
};
// at build time, pull each product's current main image from Wix so the baked page already
// shows the latest photo (no old-photo flash). falls back to the list above if Wix can't be reached.
const live = await (async () => {
  try {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 8000);
    const api = 'https://www.wixapis.com';
    const tok = await fetch(`${api}/oauth2/token`, { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ clientId: 'd308dd65-f458-425c-94c9-ef8e971f8b66', grantType: 'anonymous' }) }).then((r) => r.json());
    const { products = [] } = await fetch(`${api}/stores-reader/v1/products/query`, { method: 'POST', signal: ctl.signal, headers: { Authorization: tok.access_token, 'Content-Type': 'application/json' }, body: JSON.stringify({ query: { paging: { limit: 100 } } }) }).then((r) => r.json());
    clearTimeout(t);
    const out = {};
    for (const p of products) { const id = (String(p.media?.mainMedia?.image?.url || '').match(/media\/([^/?#]+)/) || [])[1]; if (id && p.slug) out[p.slug] = id; }
    return out;
  } catch (e) { return {}; }
})();
const id = (slug) => live[slug] || M[slug];
// card cover (4:5, top-aligned): same url the live grid script builds, so nothing swaps
export const cover = (slug, w = 600) => id(slug) ? `https://static.wixstatic.com/media/${id(slug)}/v1/fill/w_${w},h_${Math.round(w * 1.25)},al_t,q_85,enc_auto/${id(slug)}` : null;
// product page main image (4:5, centered): same url the product page gallery builds
export const ppCover = (slug, w = 1000) => id(slug) ? `https://static.wixstatic.com/media/${id(slug)}/v1/fill/w_${w},h_${Math.round(w * 1.25)},al_c,q_85/${id(slug)}` : null;
