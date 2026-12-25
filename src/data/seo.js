// search + share copy for every page. titles stay under ~60 characters, descriptions under ~160.
// `og` is the share image in /public/og (shown when a link is posted in texts, dms, slack etc).
// pages not listed here fall back to the title/description the page passes to <Base>.

export const SITE = 'https://www.brandedbyblair.com';
export const PROD_HOST = 'www.brandedbyblair.com';
export const NOINDEX = ['/thank-you', '/bon-voyage', '/404', '/product-page/live'];

// breadcrumb parents for the service pages (home > services > page)
export const UNDER_SERVICES = ['/packages', '/websites', '/logo-design', '/branding', '/creative-direction', '/the-clique', '/the-girls-trip'];

export const seo = {
  '/': {
    title: 'Branded by Blair | branding, websites + packaging design',
    description: 'a creative studio for women-led brands that refuse to blend in. brand identity design, custom websites, packaging and creative direction with personality.',
    og: 'home',
  },
  '/services': {
    title: 'services: branding, websites + packaging | Branded by Blair',
    description: 'every way to work with the studio: brand identity packages, shopify websites, logo suites, packaging, creative direction, monthly graphics and the girls\' trip.',
    og: 'services',
  },
  '/packages': {
    title: 'brand identity packages | Branded by Blair',
    description: 'logo, website, packaging and launch pieces in one package, so your brand matches everywhere from day one. options for product brands and service providers.',
    og: 'packages',
  },
  '/websites': {
    title: 'custom shopify website design | Branded by Blair',
    description: 'custom shopify builds and revamps for product-based brands, plus acuity revamps for service providers. designed around your brand, built so you stay in control.',
    og: 'websites',
  },
  '/logo-design': {
    title: 'logo design + brand identity suites | Branded by Blair',
    description: 'a full logo suite for your brand: main logo, alternate logo, submark, colors, fonts and every file you need, plus brand guidelines if you want them.',
    og: 'logo-design',
  },
  '/branding': {
    title: 'packaging + print design | Branded by Blair',
    description: 'mailer boxes, product labels, lash trays, hang tags, thank you cards, flyers, email campaigns and e-books. branded pieces for product brands, booked one by one.',
    og: 'branding',
  },
  '/digital-goods': {
    title: 'digital goods for designers + brand owners | Branded by Blair',
    description: 'playbooks, design tutorials, font guides, planners and content guides from the studio, for designers leveling up and brand owners doing it themselves for now.',
    og: 'general',
  },
  '/creative-direction': {
    title: 'photoshoot creative direction | Branded by Blair',
    description: 'a plan for your brand shoot so every photo has a job: concept, styling, poses and shot flow for brands launching something new.',
    og: 'creative-direction',
  },
  '/the-clique': {
    title: 'the clique: monthly design retainer | Branded by Blair',
    description: 'fresh, on-brand graphics every month: flyers, reel covers, email designs, website banners and labels. a monthly design retainer for growing brands, by approval.',
    og: 'the-clique',
  },
  '/the-girls-trip': {
    title: 'the girls\' trip: a 12-week rebrand | Branded by Blair',
    description: 'a full rebrand and relaunch for brands ready for a real moment, from a brand-new identity to launch content. application only, 2 seats a quarter.',
    og: 'the-girls-trip',
  },
  '/mentorship': {
    title: 'Booked & Branded mentorship for designers | Branded by Blair',
    description: 'a 6-week group mentorship for graphic designers who are good at design and ready to get good at business. live classes, real feedback and only 10 spots a round.',
    og: 'mentorship',
  },
  '/waitlist': {
    title: 'Booked & Branded waitlist | Branded by Blair',
    description: 'join the Booked & Branded waitlist and hear first every time a round of the mentorship opens. the waitlist gets early access before spots open to everyone.',
    og: 'mentorship',
  },
  '/portfolio': {
    title: 'portfolio: branding + website case studies | Branded by Blair',
    description: 'my VIBs, very important brands: branding, websites, packaging and creative direction for hair, lash and beauty brands, plus merch for Mariah the Scientist.',
    og: 'portfolio',
  },
  '/about': {
    title: 'about hannah | Branded by Blair',
    description: 'meet hannah, the designer behind Branded by Blair: 10+ years of creative experience and a studio for women-led brands that refuse to blend in.',
    og: 'about',
  },
  '/book-a-call': {
    title: 'book a discovery or consultation call | Branded by Blair',
    description: 'not sure what to book, or need real feedback on your brand? book a 15-minute discovery call or a consultation call, credited toward your service if you book.',
    og: 'services',
  },
  '/contact': {
    title: 'contact | Branded by Blair',
    description: 'questions, collabs or press? email the studio at info@brandedbyblair.com and you\'ll hear back within 1 to 2 business days.',
    og: 'general',
  },
  '/faq': {
    title: 'faqs | Branded by Blair',
    description: 'how booking, payment plans, revisions, turnaround and rush orders work at Branded by Blair. everything to know before you book, in one place.',
    og: 'general',
  },
  '/policies': {
    title: 'policies | Branded by Blair',
    description: 'booking, payment, revision, rush, refund and file delivery policies for Branded by Blair services, written in plain words.',
    og: 'general',
  },
  '/privacy': {
    title: 'privacy policy | Branded by Blair',
    description: 'what information Branded by Blair collects when you join a list or book a service, why, and how to update or remove it.',
    og: 'general',
  },
  '/terms': {
    title: 'terms + conditions | Branded by Blair',
    description: 'the terms for using brandedbyblair.com and buying services or digital goods from the studio.',
    og: 'general',
  },
  '/bff-quiz': {
    title: 'the bff test: which service fits you? | Branded by Blair',
    description: '6 questions, 1 minute tops. find out whether your brand should start with a logo suite, a website, packaging or the whole package.',
    og: 'general',
  },
};

// share image for pages that aren't in the list above
export const ogFor = (path) => {
  if (path.startsWith('/product-page/')) return null; // set by the product page itself
  return 'general';
};

// trims a long blurb into a search description without cutting a word in half
export const clip = (t = '', n = 158) => {
  const s = String(t).replace(/\s+/g, ' ').trim();
  if (s.length <= n) return s;
  const cut = s.slice(0, n - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:\s]+$/, '') + '…';
};
