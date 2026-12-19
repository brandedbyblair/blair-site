// service menu copy (rebrand 2027, final v3). prices are NOT written here on purpose:
// every price on the site is read live from the Wix store, so Wix stays the single source of truth.
// `from` is only a fallback shown until the live price loads.

export const categories = {
  packages: {
    wix: 'c68a7c79-f784-4f46-b31b-905ab60e376e',
    title: 'packages',
    pop: 'packages',
    color: 'var(--pink)',
    path: '/packages',
    lead: "the whole look in one go. logo, website, packaging and launch pieces, bundled and built together so everything matches from day one.",
    blurb: 'logo, website, packaging and launch pieces, bundled and built together.',
  },
  websites: {
    wix: '6955b8e7-26fa-4252-8af4-0cf2a6950d80',
    title: 'websites',
    pop: 'websites',
    color: 'var(--cyan)',
    path: '/websites',
    lead: "shopify builds and revamps for product brands, plus acuity revamps for the service girls. i never need your passwords or payment info: you add me as a collaborator and stay in control.",
    blurb: 'shopify builds and revamps for product brands, plus acuity revamps for service girls.',
  },
  'logo-design': {
    wix: '10784ec9-0dc6-403d-a156-8d3769f9ad23',
    title: 'logo suites',
    pop: 'logo suites',
    color: 'var(--green)',
    path: '/logo-design',
    lead: "your full brand identity in one package: every logo, color and file you'll ever need, plus brand guidelines if you want them.",
    blurb: "a full logo suite with every file you'll ever need, plus brand guidelines if you want them.",
  },
  'digital-goods': {
    wix: 'digital',
    title: 'digital goods',
    pop: 'goods',
    color: 'var(--mint)',
    path: '/digital-goods',
    lead: 'playbooks, tutorials, templates and guides from my desk to yours. for designers leveling up and beauty brands doing it themselves for now.',
    blurb: 'playbooks, tutorials, templates and guides from my desk to yours.',
    hidden: true,
  },
  branding: {
    wix: '1df20c84-e099-47a6-bfa3-e520da2c8b88',
    title: 'branding services',
    pop: 'branding',
    color: 'var(--yellow)',
    path: '/branding',
    lead: 'à la carte packaging, print, social and digital. pick exactly what you need, nothing extra.',
    blurb: 'à la carte packaging, print, social and digital. pick exactly what you need.',
  },
};

const DESIGN_ONLY = 'design only (print not included)';
const T_SINGLE = '2–14 business days';
const T_PKG = '4–6 weeks';

export const services = [
  // packages
  {
    slug: 'beauty-bae-package', id: 'c3c07f6c-ac01-4000-9e23-71f0631b4ad1', cat: 'packages', from: 500,
    name: 'beauty bae package', tag: 'for service providers',
    blurb: 'for beauty service providers who are ready to upgrade how they show up online. lash tech, hairstylist or nail tech, this package gives you clean visuals and a polished booking experience your clients will love.',
    lists: [
      ['includes', ['text-based logo design', 'acuity website revamp', 'business card design', '1 social media e-flyer']],
      ['upgrade', ['swap the text-based logo for a full logo suite']],
      ['before booking', ['an active acuity account + plan']],
    ],
    turnaround: T_PKG,
  },
  {
    slug: 'revamp-bae-package', id: '7522f2d2-88a1-484d-a7ab-07d7bea8ab77', cat: 'packages', from: 1500,
    name: 'revamp bae package', tag: 'for established brands',
    blurb: "for established brands ready for a fresh start on a smaller scale. you're already in business and don't need a new website yet, you just need your brand to finally look like the level you're at. we build your new identity from scratch, then get it showing up on your socials and packaging right away.",
    lists: [
      ['includes', ['30-minute consultation', 'a brand new logo suite designed from scratch (not a remake or edit of your current logo)', 'color palette + typography: keep your current palette if you love it, or we build a new one', 'full branding suite', 'content kit (6 posts) so your new look goes live on social right away', '5 instagram highlight covers', '2 packaging or print add-ons of your choice']],
      ['add-on options (choose 2)', ['thank you card design', 'business card design', 'mailer box design', 'polymailer design', 'product label design', 'hang tag design', 'email campaign design']],
      ['optional upgrade', ['creative direction + a new photoshoot plan, so your content kit uses brand new photos']],
    ],
    turnaround: T_PKG,
    upsell: true,
  },
  {
    slug: 'hair-bae-package', id: 'b701d490-d0e6-4adc-a397-51eed07470da', cat: 'packages', from: 2000,
    name: 'hair bae package', tag: 'for hair brands',
    blurb: 'for the girls selling bundles, wigs or luxury hair who are ready to level up their brand identity. this package gives you a polished, elevated look across your site, socials and packaging, so your brand feels as premium as your products.',
    lists: [
      ['includes', ['logo branding suite', 'shopify website design', '4 social media flyers', 'hang tag design', 'mailer box or polymailer design (vendor included)', 'thank you card design']],
    ],
    turnaround: T_PKG,
  },
  {
    slug: 'lash-bae-package', id: '223fea26-a324-42e7-8a83-dfecfd9afb69', cat: 'packages', from: 2200,
    name: 'lash bae package', tag: 'for lash brands',
    blurb: "for lash brands who want their branding to look as good as their sets. this package is a full upgrade, from your logo and website to your packaging, designed to help you attract more clients and raise your brand's value.",
    lists: [
      ['includes', ['logo branding suite', 'shopify website design', '4 social media flyers', '2 product label designs + 2 product mockups', 'lash tray design (clear tray card or full box)', 'mailer box or polymailer design (vendor included)', 'thank you card design']],
    ],
    turnaround: T_PKG,
  },
  {
    slug: 'branded-bae-package', id: '64aa07f3-2bcb-470d-b518-75bf6b83c5f0', cat: 'packages', from: 2800,
    name: 'branded bae package', tag: 'the full start-up',
    blurb: 'for the girls who are all in and ready to launch the right way, no shortcuts. this full start-up package covers everything from brand strategy to web design, so you launch with confidence and visuals that actually reflect the quality of your business.',
    lists: [
      ['includes', ['consultation call (30 min to 1 hr)', 'creative direction', 'logo branding suite + brand presentation', 'shopify website design', '4 add-ons of your choice']],
      ['add-on options (choose 4)', ['polymailer design', 'thank you card design', 'business card design', 'mailer box design', '4 content flyers', '3 branding templates', '5 instagram highlight covers', 'email campaign design']],
    ],
    turnaround: T_PKG,
    upsell: true,
  },

  // websites
  {
    slug: 'shopify-website-design-new-build', id: 'b72a0860-bd0e-4c0e-8b4e-8ac2f03f9419', cat: 'websites', from: 1200,
    name: 'shopify website design', tag: 'new build',
    blurb: "for the girlies starting from scratch. this is for brand new shopify sites that haven't launched yet. whether you're just getting started or finally ready to bring your business online, you get everything you need to look polished, professional and ready to sell.",
    lists: [
      ['includes', ['up to 7 fully designed pages (homepage included)', 'custom graphics: banners, collection covers, pop-ups', 'custom-coded sections built for your brand', 'mobile optimization', 'navigation, collections + filters set up', 'up to 15 product uploads', 'branded shopify order + shipping emails', 'SEO basics: page titles + meta descriptions', 'app setup + styling through collaborator access (you install and pay for the apps, i make them match your brand)', 'social media + booking link integration', 'a recorded walkthrough video so you can update your site yourself', '7 days of post-launch tech support', 'one optional 30-minute video call (before or after design)']],
      ['before booking, you must have', ['your full website copy (policies, faqs, reviews, about, etc.)', 'graphic + banner wording', 'professional photos (product, model or brand imagery)', 'an active shopify account + plan', 'all product names, descriptions and pricing']],
    ],
    turnaround: 'up to 21 business days',
    note: 'i never need your passwords or payment info. you add me as a collaborator, and you stay in control of your store, apps and billing.',
  },
  {
    slug: 'shopify-website-revamp', id: '3982f0cb-57ba-4e88-a590-f069c79ce981', cat: 'websites', from: 950,
    name: 'shopify website revamp', tag: 'for live sites',
    blurb: "for existing shopify sites that have already been live. whether you're updating your look, leveling up your visuals or just need a refresh, this elevates what you already have without starting over. perfect for brands with sales history or traffic who are ready for a new look.",
    lists: [
      ['includes', ['up to 5 redesigned pages (homepage included)', 'updated graphics: banners, collection covers, pop-ups', 'custom-coded sections built for your brand', 'mobile optimization', 'navigation + collections cleanup', 'up to 5 new product uploads', 'refreshed shopify order + shipping emails', 'app styling through collaborator access', 'social media + booking link integration', 'a recorded walkthrough video', '3 days of post-update tech support']],
      ['before booking, you must have', ['your full website copy (policies, faqs, reviews, about, etc.)', 'graphic + banner wording', 'professional photos (product, model or brand imagery)', 'an active shopify account + plan', 'all product names, descriptions and pricing']],
    ],
    turnaround: 'up to 21 business days',
    note: 'i never need your passwords or payment info. you add me as a collaborator and stay in control.',
  },
  {
    slug: 'acuity-website-revamp', id: 'c59318a2-871d-4d5c-9195-c28d73f22468', cat: 'websites', from: 250,
    name: 'acuity website revamp', tag: 'for service providers',
    blurb: 'for service providers who want their booking site to feel branded, clean and elevated, without the hassle of rebuilding. this is for existing acuity users with an active account and plan.',
    lists: [
      ['includes', ['design upgrade for your existing acuity site', 'branded banners, section layout + custom visuals']],
      ['not included', ['calendar setup or appointment timing']],
    ],
    turnaround: T_SINGLE,
  },

  // logo
  {
    slug: 'logo-branding-suite', id: '7fea69f5-6bdd-48ec-b414-a21227ada21f', cat: 'logo-design', from: 900,
    name: 'logo branding suite', tag: 'full identity',
    blurb: 'your full brand identity in one package. ideal for brands ready for a complete, cohesive look.',
    lists: [
      ['includes', ['main logo', 'alternate logo', 'submark logo', 'typography selection', 'brand color palette', 'gradients + design elements (if used)', 'moodboard', 'a one-page branding suite that pulls it all together', "a one-page logo usage guide: the do's and don'ts", 'logo files in every colorway, delivered as PNG, JPG, PDF + SVG']],
      ['add-on', ['full brand guideline presentation: an in-depth breakdown of your whole identity, from your mission and values to how each logo should be used, so your brand shows up right every time']],
    ],
    turnaround: T_SINGLE,
    note: 'rush is 3 business days only for logo suites, no 24-hour option.',
  },

  // packaging + print
  ...[
    ['business-card-design', '9e5d0480-ed8b-496a-b11e-d4b1e13b7613', 90, 'business card design', 'leave your info in style. a sleek, branded card that makes it easy to share your socials, contact info or QR code.', ['1 custom double-sided business card design', DESIGN_ONLY]],
    ['thank-you-mailer-card-design', 'b237c2b4-3d74-4da5-9109-a525cfd0f2ed', 90, 'thank you / mailer card design', "the perfect finishing touch to your packaging. say thank you in a way that's branded, cute and memorable.", ['1 custom thank you card design', DESIGN_ONLY]],
    ['loyalty-card-design', '8fbecd8f-211c-40ed-9849-2be93a945e69', 90, 'loyalty card design', "reward your returning clients with a branded loyalty card they'll actually keep. perfect for lash techs, nail artists, stylists or any service-based business looking to boost retention.", ['1 custom loyalty card design', DESIGN_ONLY]],
    ['aftercare-card-design', 'd7a7b9ff-388b-4f24-9911-1ea951034621', 90, 'aftercare card design', 'for beauty service providers who want to leave clients with clear instructions and a branded experience after every appointment. great for lash techs, brow artists, estheticians and more.', ['1 custom aftercare card design', DESIGN_ONLY]],
    ['product-label-design', '43cd35ed-d061-4da8-9956-29e676e5f7b1', 60, 'product label design', 'for beauty, hair and lifestyle brands ready to upgrade their packaging. launching something new or revamping what you have, this brings your bottles, jars and sprays to life.', ['1 custom product label design', "file formatted to your vendor's template", DESIGN_ONLY], ["your label dimensions or your vendor's template"]],
    ['hang-tag-design', 'bad637e8-423d-43f8-89aa-6eda174cd3fe', 75, 'hang tag design', "great for hair brands, fashion lines and boutique products. a tag that adds a professional touch and carries your brand's look.", ['1 custom hang tag design', DESIGN_ONLY]],
    ['lash-tray-design', '6aaf787a-5a10-4827-b1f4-13b99d339dc0', 75, 'lash tray design', 'for the lash girlies launching a new collection and ready to level up their packaging. choose a background card for clear plastic trays or a full lash box design.', ['option 1: background card for a clear plastic tray', 'option 2: full lash box design (front, back + sides)', 'mockup included', 'design only (print and vendor not included)'], ['dimensions for your lash card and/or lash box']],
    ['lash-tweezer-box-design', 'a980d517-742b-489e-ba5e-8292c5e46a83', 150, 'lash tweezer box design', 'a custom tweezer box that keeps your packaging as sharp as your tools, with a luxe, professional unboxing.', ['1 custom tweezer box design (front + back)', 'mockup previews for digital use', 'high-res PDF and/or PNG print files', DESIGN_ONLY], ['exact box dimensions from your packaging vendor']],
    ['product-box-design', 'd859e73b-3ebf-4b86-9028-4efbbf159600', 125, 'product box design', "a custom product box that makes your packaging feel as premium as your brand. made to stand out on shelves and on the 'gram.", ['1 custom product box design (front, back + sides)', 'high-res print-ready files (PNG + PDF)', 'design only (print and dieline not included unless you provide one)'], ['exact box dimensions from your packaging vendor']],
    ['mailer-box-design', 'c1cdb455-6fcc-4119-8345-2f357ee39144', 200, 'mailer box design', 'for brands that want their orders to feel like a full experience before the box is even opened. a custom shipping box designed around your brand.', ['custom exterior design for your mailer box', "print-ready files laid out on your vendor's template", DESIGN_ONLY], ["your box dimensions or your vendor's template"]],
    ['polymailer-design', '8ab8add9-7963-45ed-9d52-3aa9154e7ed1', 100, 'polymailer design', "for the brands that want their packaging to stand out before it's even opened. perfect for boutiques, beauty brands and lifestyle girlies who want every order to feel like an experience.", ['custom design for the front + back of your polymailer', DESIGN_ONLY]],
    ['shopping-bag-design', '7fea667a-46b0-4676-9c75-882568f3860d', 125, 'shopping bag design', 'a luxe custom shopping bag made to turn heads and boost brand recognition. perfect for pop-ups, in-store pickups and content moments.', ['1 custom shopping bag design (front, back + sides)', 'PDF and/or PNG print files', 'design only (print and bags not included)'], ['your bag dimensions']],
    ['product-mockup', 'ba2ddec9-0a4d-431d-9151-183ab8848439', 60, 'product mockup', 'see how your product will look before you print or launch. for brands that already have a label or design and want a clean mockup for marketing or presentations.', ['1 product mockup (static image)', 'transparent + colored background versions'], ['your label or design file']],
  ].map(([slug, id, from, name, blurb, inc, before]) => ({
    slug, id, from, name, blurb, cat: 'branding', group: 'packaging + print',
    lists: [['includes', inc], ...(before ? [['before booking', before]] : [])],
    turnaround: T_SINGLE,
  })),

  // social + digital
  ...[
    ['social-media-e-flyer', 'ae2406c5-f645-48ea-a526-1373271f8cfe', 85, 'social media e-flyer', 'a bold, branded post made to catch attention and say it clearly. great for promos, sales, service menus, product drops and more.', ['1 custom e-flyer for instagram or social', 'design only (no animation)']],
    ['content-kit', '4954d6c0-8cd1-4156-9168-3af3bdc0479b', 300, 'content kit', "for brands that want to stay consistent on social without the stress. fully custom posts that match your brand, boost engagement and keep your audience tapped in, whether you're restocking, sharing shipping updates or showing off a new drop.", ['your choice of 4, 6, 9 or 12 custom posts', 'design only'], null, 'content kits rush in 3 business days only.'],
    ['email-campaign', 'dcbe4664-6542-4cc6-b83c-d9686d98321d', 150, 'email campaign', "send your subscribers something they'll actually click. perfect for launches, sales, rebrands and special promos, with visuals that match your brand.", ['1 custom-designed email campaign', 'design only (no email platform setup or scheduling)']],
    ['e-book-cover-design', '5dd407c1-65c6-4c05-b86c-179bd8e74b16', 85, 'e-book cover design', 'for entrepreneurs who already have their content and need a scroll-stopping cover. great for guides, free downloads and paid products.', ['1 custom e-book cover', 'sized for digital viewing + promo', 'cover only (interior pages not included)']],
    ['full-e-book-design', '48d2ec21-b062-4cca-8e7a-4b4e41b834a6', 350, 'full e-book design', 'turn your knowledge into a beautifully designed digital product. perfect for guides, workbooks, courses and lead magnets.', ['full PDF design of your e-book', 'digital delivery only (print not included)'], ['all of your content, written and ready'], 'no rush option on full e-books.'],
  ].map(([slug, id, from, name, blurb, inc, before, note]) => ({
    slug, id, from, name, blurb, note, cat: 'branding', group: 'social + digital',
    lists: [['includes', inc], ...(before ? [['before booking', before]] : [])],
    turnaround: T_SINGLE,
  })),

  // digital goods
  ...[
    ['the-designers-playbook', 'd8d83c44-572d-49a5-bc44-aa73d710cfb5', 67, "the designer's playbook", 'guides + playbooks', 'bestseller',
      "the exact branding process i use to build memorable brands from start to finish. whether you're a designer leveling up your creative process or a business owner who wants to understand what goes into strong branding, this playbook walks you through how i think, plan and create.",
      [['includes', ['25+ page digital playbook', 'my complete branding + creative process', 'client research techniques', 'creative direction walkthrough', 'moodboard strategy', 'color theory + palette planning', 'typography selection process', 'layout + composition tips', 'logo development insights', 'client presentation process', 'website design strategy', 'reflections, quizzes + exercises throughout']],
       ['bonus', ["the designer's workbook with 6 printable worksheets: brand discovery, creative direction, color planning, typography planning, brand audit and portfolio reflection"]],
       ['perfect for', ['beginner + intermediate graphic designers', 'freelance creatives + branding designers', 'beauty industry designers', 'business owners who want a stronger brand strategy']]],
      'digital download (PDF), delivered instantly after purchase'],
    ['the-marketing-playbook-mastering-social-media', '22e48f7b-c085-441c-b5a9-f25a8c3074aa', 30.99, 'the marketing playbook: mastering social media', 'guides + playbooks', null,
      'your guide to social media marketing that actually works, packed with strategies you can put to use right away.',
      [['chapters', ['brand identity', 'brand collateral', 'marketing material', 'why social media managers + graphic designers matter', 'brand campaigns vs marketing campaigns']],
       ['perfect for', ['beauty business owners: lash techs, nail techs, wig businesses, hair stylists', 'graphic designers who want to help clients plan stronger campaigns']]]],
    ['pretty-girls-love-fonts-the-ultimate-font-guide', '12734f39-5a53-4bec-92a8-e0a69f2da4e8', 20.99, 'pretty girls love fonts: the ultimate font guide', 'guides + playbooks', null,
      "our first e-book, and it's all about fonts. the hidden gems behind typography, good and bad font pairings, and the fonts 101 secrets of the design world.",
      [['includes', ['typography basics', "font pairing do's and don'ts", 'access to 20+ of my favorite fonts']]],
      'digital download only, no hard copies'],
    ['pretty-girls-love-fonts-20', 'cfe1f4cc-6fdd-4cd7-86db-7ae380a829d6', 20.99, 'pretty girls love fonts 2.0', 'guides + playbooks', null,
      'the font e-book is back and better than ever. 30+ brand new fonts for your collection, plus where to find every single one for free.',
      [['includes', ['30+ new fonts', 'links to download each one free']]],
      'digital download only, no hard copies'],
    ['design-tutorial-6-pack-content', '60b04998-847c-4b04-b8a3-19fa089e3032', 30.99, 'design tutorial: 6-pack content', 'tutorials', null,
      "for designers who want to master the content trends everyone's asking for. i walk you through a full 6-post content pack from start to finish.",
      [['covers', ['mockup creation', 'canvas + text sizing', 'texture placement', 'the viral metallic text effect']],
       ['good to know', ['best for intermediate designers with some photoshop experience (it moves fast), but anyone can buy', 'your PDF includes the google drive link to the tutorial']]]],
    ['wix-website-design-tutorial', 'ebd52767-03ce-488a-b048-e8841b2bd624', 60, 'wix website design tutorial', 'tutorials', null,
      'learn how to build a full wix website from scratch, step by step, start to finish.',
      [['covers', ['banner design', 'collection cover design', 'menu design', 'page development', 'product + category setup', 'animations + transitions', 'mobile setup']],
       ['bonus', ['40+ resources, including 8 stock photos, film dust, grain + noise textures and mockups']]]],
    ['im-just-a-girl-business-lifestyle-planner', '2db6bcf1-d76f-425e-8db9-abc9dcc42d37', 49.99, "i'm just a girl: business + lifestyle planner", 'templates + coaching', 'resell rights',
      'our first done-for-you product. use it as your own planner, or customize it and resell it to your clients and audience as your own.',
      [['includes', ['a full business + lifestyle planner', 'fully editable in canva (template link included)', 'resell rights: customize it as much as you want and sell it as yours']]]],
    ['content-coach-lash-tech-edition', 'dfc4207a-9051-49f1-a429-57e7e25bc049', 15, 'content coach: lash tech edition', 'templates + coaching', null,
      'social media made easy for lash techs. content ideas, engagement tips and a monthly planner so you always know what to post.',
      [['includes', ['reel + tiktok video ideas', 'caption ideas', 'content + flyer ideas', 'engagement tips', '7 editable canva templates', 'monthly content planner']]]],
    ['content-coach-hair-edition', 'b2860682-21e3-4227-b72b-021f49b20b48', 15, 'content coach: hair edition', 'templates + coaching', null,
      'social media made easy for hair stylists and wig businesses. content ideas, engagement tips and a monthly planner so you always know what to post.',
      [['includes', ['reel + tiktok video ideas', 'caption ideas', 'content + flyer ideas', 'engagement tips', '7 editable canva templates', 'monthly content planner']]]],
    ['client-attraction-checklist', '838f9641-2e7a-4660-8e59-8eaa6ac99b76', 0, 'client attraction checklist', 'freebies', 'free',
      "not sure why dream clients aren't finding you? this free checklist walks you through everything that needs to be in place to attract the clients you actually want. the right ones, not just any.",
      [['covers 6 key areas', ['foundation: your niche, target client, visuals + professional presence', 'positioning: your bio, portfolio + how you frame your services', 'content: what you post and whether it speaks to your ideal client', 'client pathway: your inquiry process, pricing + onboarding', 'consistency + visibility: showing up where it counts', 'ceo standards: boundaries, pricing confidence + tracking your business']],
       ['good to know', ['free digital download, no excuses', 'not for resale or redistribution']]]],
  ].map(([slug, id, from, name, group, tag, blurb, lists, delivery]) => ({
    slug, id, from, name, group, tag, blurb, lists, cat: 'digital-goods', digital: true,
    delivery: delivery || 'digital download',
  })),

  // calls (listed on book a call, but each gets a product page)
  {
    slug: 'discovery-call', id: 'cecbca04-afe9-4e87-b8bc-b81c4ba2997e', cat: 'calls', from: 25,
    name: 'discovery call', tag: '15 minutes',
    blurb: "for serious inquiries only. if you're ready to work together but not sure which service or package fits, this is the perfect first step. we'll talk through your goals and make sure everything aligns before you book.",
    lists: [
      ['this is for you if', ["you've looked through my services and still aren't sure what to book", "you want to make sure we're a good fit", "you're new to working with a designer and want to understand the process", 'you have a few questions before committing']],
      ['good to know', ['this is not a strategy or feedback call', 'your fee is credited toward your service when you book within 7 days']],
    ],
  },
  {
    slug: 'consultation-call', id: 'a470a5f8-253b-4a19-8533-438c051e515c', cat: 'calls', from: 50,
    name: 'consultation call', tag: '30 min to 1 hr',
    blurb: "for the girlies who need clarity, direction or feedback on their brand, visuals or business. planning a rebrand, feeling stuck or just need someone to talk it through with, you'll leave with real answers and a clear path forward.",
    lists: [
      ['this is for you if', ["you're stuck on your branding, visuals or overall direction", 'you want feedback on your logo, website or social media', "you're mid-rebrand and don't know what to keep or change", "you're considering a full package and want insight first", 'you need a second opinion from someone who gets it']],
      ['good to know', ['your call fee is credited toward your service when you book within 7 days']],
    ],
  },
];

export const byCat = (cat) => services.filter((s) => s.cat === cat);
export const fromPrice = (cat) => Math.min(...byCat(cat).map((s) => s.from));
export const money = (n) => Number(n) === 0 ? 'free' : '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0 });
