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
    title: "Branded by Blair | Branding, Websites + Packaging Design",
    description: "a creative studio for women-led brands that refuse to blend in. specializing in brand identity, custom websites, packaging and creative direction.",
    og: 'home',
  },
  '/services': {
    title: "Creative Design Services | Branded by Blair",
    description: "explore branding packages, logo suites, custom websites, packaging, creative direction and ongoing design services at Branded by Blair.",
    og: 'services',
  },
  '/packages': {
    title: "Branding Packages | Branded by Blair",
    description: "branding packages for product-based businesses and service providers, with custom logos, websites, packaging and launch graphics.",
    og: 'packages',
  },
  '/websites': {
    title: "Custom Website Design | Branded by Blair",
    description: "custom shopify website design and revamps for product-based brands, plus acuity scheduling page revamps for service providers.",
    og: 'websites',
  },
  '/logo-design': {
    title: "Logo Design + Brand Identity | Branded by Blair",
    description: "custom logo suites complete with primary and alternate logos, submarks, color palettes, typography, brand files and optional brand guidelines.",
    og: 'logo-design',
  },
  '/branding': {
    title: "Branding Services + Graphic Design | Branded by Blair",
    description: "custom packaging, product labels, flyers, social media graphics, email designs, e-books and e-book covers, all designed for your brand.",
    og: 'branding',
  },
  '/digital-goods': {
    title: "Digital Resources for Designers + Founders | Branded by Blair",
    description: "design tutorials, playbooks, font guides, planners and digital resources for graphic designers and business owners.",
    og: 'general',
  },
  '/creative-direction': {
    title: "Photoshoot Creative Direction | Branded by Blair",
    description: "creative direction for brand photoshoots, including concept development, styling, moodboards, poses and shot planning.",
    og: 'creative-direction',
  },
  '/the-clique': {
    title: "The Clique: Monthly Design Retainer | Branded by Blair",
    description: "a monthly graphic design retainer for growing brands. get custom flyers, email graphics, website banners and more without booking every time.",
    og: 'the-clique',
  },
  '/the-girls-trip': {
    title: "The Girls’ Trip: 12-Week Rebrand | Branded by Blair",
    description: "a 12-week rebrand and relaunch experience covering brand identity, creative direction and launch content. application only, two seats per quarter.",
    og: 'the-girls-trip',
  },
  '/mentorship': {
    title: "Booked & Branded: Mentorship for Designers | Branded by Blair",
    description: "a 6-week business mentorship for graphic designers looking to grow their creative businesses, with live classes, personalized feedback and support.",
    og: 'mentorship',
  },
  '/waitlist': {
    title: "Booked & Branded Waitlist | Branded by Blair",
    description: "join the Booked & Branded mentorship waitlist for early access to enrollment, upcoming cohort dates and program announcements.",
    og: 'mentorship',
  },
  '/portfolio': {
    title: "Branding + Website Design Portfolio | Branded by Blair",
    description: "explore my VIBs (very important brands), a collection of brand identities, websites, packaging, creative direction and merch design.",
    og: 'portfolio',
  },
  '/about': {
    title: "About Hannah | Branded by Blair",
    description: "meet hannah, the founder and designer behind Branded by Blair, with over a decade of design experience and a soft spot for brands with personality.",
    og: 'about',
  },
  '/book-a-call': {
    title: "Book a Discovery or Consultation Call | Branded by Blair",
    description: "need help choosing a design service or figuring out what's next for your brand? book a discovery or consultation call with hannah.",
    og: 'services',
  },
  '/contact': {
    title: "Contact | Branded by Blair",
    description: "get in touch with Branded by Blair for design inquiries, collaborations and press. email info@brandedbyblair.com.",
    og: 'general',
  },
  '/faq': {
    title: "FAQs | Branded by Blair",
    description: "answers to frequently asked questions about booking, payment plans, revisions, turnaround times and rush services at Branded by Blair.",
    og: 'general',
  },
  '/policies': {
    title: "Policies | Branded by Blair",
    description: "review the booking, payment, revision, cancellation, refund and file delivery policies for Branded by Blair.",
    og: 'general',
  },
  '/privacy': {
    title: "Privacy Policy | Branded by Blair",
    description: "learn how Branded by Blair collects, uses and protects your personal information.",
    og: 'general',
  },
  '/terms': {
    title: "Terms + Conditions | Branded by Blair",
    description: "review the terms and conditions for using the Branded by Blair website and purchasing creative services or digital goods.",
    og: 'general',
  },
  '/bff-quiz': {
    title: "The BFF Test: Find Your Design Service | Branded by Blair",
    description: "not sure what your brand needs? take the 6-question BFF test to find the Branded by Blair design service that fits your business.",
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
