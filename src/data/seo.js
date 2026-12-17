// search + share copy for every page. titles stay under ~60 characters, descriptions under ~160.
// `og` is the share image in /public/og (shown when a link is posted in texts, dms, slack etc).
// pages not listed here fall back to the title/description the page passes to <Base>.

export const SITE = 'https://brandedbyblair.com';
export const NOINDEX = ['/thank-you', '/bon-voyage', '/404', '/product-page/live'];

export const seo = {
  '/': {
    title: 'Branded by Blair | branding + websites for beauty brands',
    description: 'a creative studio for lash, hair and beauty brands that refuse to blend in. logo suites, shopify websites, packaging and launch content that look like you.',
    og: 'home',
  },
  '/services': {
    title: 'services: branding, websites + packaging | Branded by Blair',
    description: 'every way to work with me in one place: brand packages, shopify websites, logo suites, packaging, creative direction, monthly graphics and the girls\' trip.',
    og: 'services',
  },
  '/packages': {
    title: 'brand packages for lash + hair brands | Branded by Blair',
    description: 'logo, website, packaging and launch pieces bundled into one package, so your lash, hair or beauty brand matches everywhere from day one. payment plans available.',
    og: 'packages',
  },
  '/websites': {
    title: 'shopify websites for beauty brands | Branded by Blair',
    description: 'custom shopify builds and revamps for lash, hair and beauty product brands, plus acuity revamps for service providers. you stay in control of your store.',
    og: 'websites',
  },
  '/logo-design': {
    title: 'logo suites for beauty brands | Branded by Blair',
    description: 'a full logo suite for your lash, hair or beauty brand: main logo, alternate, submark, colors, fonts and every file you\'ll need, plus brand guidelines if you want them.',
    og: 'logo-design',
  },
  '/branding': {
    title: 'packaging + print design for beauty brands | Branded by Blair',
    description: 'lash trays, mailer boxes, product labels, thank you cards, hang tags, flyers, email campaigns and e-books. branded pieces for beauty brands, booked one at a time.',
    og: 'branding',
  },
  '/digital-goods': {
    title: 'digital goods for designers + brand owners | Branded by Blair',
    description: 'playbooks, design tutorials, font guides, planners and content guides from my desk to yours, for designers leveling up and beauty brands doing it themselves for now.',
    og: 'digital-goods',
  },
  '/creative-direction': {
    title: 'photoshoot creative direction | Branded by Blair',
    description: 'a plan for your brand shoot so every photo has a job: concept, styling, poses and shot flow for lash, hair and beauty brands launching something new.',
    og: 'creative-direction',
  },
  '/the-clique': {
    title: 'the clique: monthly graphics retainer | Branded by Blair',
    description: 'fresh, on-brand graphics every month: flyers, reel covers, email designs, website banners and labels. a monthly design retainer for beauty brands, approval required.',
    og: 'the-clique',
  },
  '/the-girls-trip': {
    title: 'the girls\' trip: a 12-week rebrand | Branded by Blair',
    description: 'a full rebrand and relaunch for beauty brands ready for a real moment, from a brand-new identity to launch content. application only, 2 seats a quarter.',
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
    title: 'portfolio: beauty brands i\'ve built | Branded by Blair',
    description: 'my VIBs, very important brands: branding, websites, packaging and creative direction for lash, hair and beauty brands, plus tour merch for Mariah the Scientist.',
    og: 'portfolio',
  },
  '/about': {
    title: 'about hannah | Branded by Blair',
    description: 'meet hannah, the creative behind Branded by Blair: 10+ years of designing and a studio built for beauty brands that refuse to blend in.',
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
    og: 'home',
  },
  '/faq': {
    title: 'faqs | Branded by Blair',
    description: 'how booking, payment plans, revisions, turnaround and rush orders work at Branded by Blair. everything to know before you book, in one place.',
    og: 'home',
  },
  '/policies': {
    title: 'policies | Branded by Blair',
    description: 'booking, payment, revision, rush, refund and file delivery policies for Branded by Blair services, written in plain words.',
    og: 'home',
  },
  '/privacy': {
    title: 'privacy policy | Branded by Blair',
    description: 'what information Branded by Blair collects when you join a list or book a service, why, and how to update or remove it.',
    og: 'home',
  },
  '/terms': {
    title: 'terms + conditions | Branded by Blair',
    description: 'the terms for using brandedbyblair.com and buying services or digital goods from the studio.',
    og: 'home',
  },
  '/bff-quiz': {
    title: 'the bff test: which service fits your brand? | Branded by Blair',
    description: '6 questions, 1 minute tops. find out whether your brand should start with a logo suite, a website, packaging or the whole package.',
    og: 'services',
  },
};

// share image for pages that aren't in the list above
export const ogFor = (path) => {
  if (path.startsWith('/product-page/')) return null; // set by the product page itself
  return 'home';
};

// trims a long blurb into a search description without cutting a word in half
export const clip = (t = '', n = 158) => {
  const s = String(t).replace(/\s+/g, ' ').trim();
  if (s.length <= n) return s;
  const cut = s.slice(0, n - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:\s]+$/, '') + '…';
};
