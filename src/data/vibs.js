// VIB case studies (2027 layout)
// cover = VIBs page card (3:4), hero = presentation photo (3:2), rows = mockup grid
// each row is a list of mockup numbers: one = full width, two = side by side (heights matched)
// soon: true = shows on the VIBs page, links to a page that doesn't exist yet (404)
const f = (slug, n) => `blair-vib-${slug}-${n}.webp`;

const raw = [
  {
    slug: 'mariah-the-scientist', name: 'Mariah the Scientist',
    line: 'official merch concepts for the hearts sold separately tour.',
    story: [
      "i've been a fan of Mariah since 2020. in 2026 i posted a passion project on twitter and tiktok, a tour flyer concept that people thought was real. it blew up, and her sister and manager reached out to see what else i could do.",
      "there was no brief, so i built everything from scratch, starting with my own moodboard. being deep in her fan world myself, i already knew what her supporters would want to wear: moody, a little romantic and nothing like the usual tour tee.",
      'i designed 13 concepts across tees and a hoodie for her team to present, and one of them made it into her official store. meeting her (twice) was the cherry on top.',
    ],
    details: [['client', 'Mariah the Scientist'], ['project', 'hearts sold separately tour merch'], ['year', '2026'], ['scope', 'moodboard, merch concepts, tees + a hoodie']],
    palette: ['#e08aab', '#1f6f55', '#111111', '#f2f0ec'],
    photo: { src: 'blair-mariah-01.webp', cap: 'meeting Mariah, round two' },
    rows: [[1], [3, 4], [2], [5, 6], [7]],
    link: { href: 'https://mariahthescientist.shop/products/attention-mineral-wash-tee-mineral-black', label: 'her official store' },
  },
  {
    slug: 'shevault', name: 'SheVault',
    line: 'a mini brand refresh for a lash supply brand and academy.',
    story: [
      "SheVault is a lash supply brand and training academy run by a working lash tech, for techs who don't do mid. the whole brand runs on one idea: a vault you have to crack, where everything inside is members-only.",
      'she already had her logo, so this was a mini brand refresh built around it: a new site in black, white, chrome and deep red, with packaging and print that follow the same rules.',
    ],
    details: [['scope', 'website, packaging, labels, print'], ['client since', '2024']],
    palette: ['#111111', '#ffffff', '#c9c9cc', '#a10000'],
    rows: [[1], [6, 4], [3], [5, 2], [7]],
    link: { href: 'https://shevault.co', label: 'shevault.co' },
  },
  {
    slug: 'minksxasia', name: 'MinksXAsia',
    line: 'a full rebrand, from the shoot to the shelf.',
    story: [
      'Asia is a lash tech and supplier who had outgrown the logo she made herself. she wanted a real, strategic brand built from scratch, one that felt like luxury at every touchpoint.',
      'we started with creative direction for a shoot centered on the new era of MinksXAsia: feminine, confident and professional. from there came the logo suite, packaging and a new shopify store, all in the same soft pink and chrome.',
    ],
    details: [['scope', 'full rebrand, creative direction, logo suite, website, packaging, labels'], ['client since', '2024']],
    rows: [[6], [1, 2], [5], [3, 4], [7], [8]],
  },
  {
    slug: 'velisse', name: 'Velissé Hair',
    line: 'a new name, a new look and the shoot to launch it.',
    story: [
      "Velissé started as Imperial Virgin Hair. Victoria wanted a name that felt like luxury, clean and soft, with a nod to her first initial, and Velissé was it.",
      'the direction was bold, feminine luxury: grown, sleek and editorial. we built a new logo suite, planned a four-model launch shoot, designed every piece of her packaging and launched a new shopify site with the campaign to introduce the name.',
    ],
    details: [['scope', 'rebrand, logo suite, creative direction, website, packaging, launch campaign'], ['client since', '2024']],
    palette: ['#FDF6F0', '#FFE4E1', '#C4828E', '#C9A45A'],
    rows: [[1], [4, 6], [5], [3, 2], [7]],
    link: { href: 'https://velissehairco.com', label: 'velissehairco.com' },
  },
  {
    slug: 'belashedbyalii', name: 'BeLashedByAlii',
    line: 'pink with an edge, from the logo to the shoot.',
    story: [
      'Alecia wanted her lash brand pink, but not soft. the direction we landed on was rockstar gothic girly: hot pink, black and chrome with a Y2K edge.',
      'we built a logo suite with a blackletter main logo, a winged alternate and a monogram, a shopify site with a music theme running through it, and creative direction for a shoot in black leather and pink.',
    ],
    details: [['scope', 'rebrand, creative direction, logo suite, website, packaging, labels'], ['client since', '2025']],
    palette: ['#ff46ab', '#141414', '#c9c9cc'],
    rows: [[3], [2, 6], [5], [4, 1], [7]],
  },
  {
    slug: 'kluxeallure', name: 'KLuxeAllure',
    line: '5+ years of packaging, content and websites built to sell.',
    story: [
      "Kailyn and i have worked together for 5+ years, and in that time KLuxeAllure has done $3M+ in sales. it's a lash supply brand that's very girly and very bold, and everything i make for her has one job: sell.",
      'that has meant packaging in her signature pinks, social content for every sale and drop, her shopify store and, most recently, a branding suite and website for KLuxeKollective, her mentorship program.',
    ],
    details: [['scope', 'packaging, social content, websites, branding suite'], ['together', '5+ years'], ['sales', '$3M+']],
    palette: ['#ffc8e6', '#ff8fcc', '#ff5eaf', '#c9c9cc'],
    rows: [[1], [3, 4], [2], [5, 7], [6], [8]],
  },
  {
    slug: 'diamond-factory-beauty', name: 'Diamond Factory Beauty',
    line: 'a mini packaging refresh with a spanish twist.',
    story: [
      'Diamond Factory Beauty already had a look her clients knew: baby pink, baby blue, girly and chic. for this mini packaging refresh, she wanted to keep that palette and grow it up, adding a hint of butter yellow and a spanish, more mature twist that would carry the brand for years while still feeling sexy and high end.',
      'we pulled from vintage mexican details to honor her latina roots, then layered in what she loves most: stars, stripes, polka dots and scalloped edges. the result is a confident, fashionable beauty girl who loves pink and blue but appreciates luxury and timelessness.',
    ],
    details: [['scope', 'packaging refresh, labels, branding suite']],
    palette: ['#bfe9fb', '#f9c6dc', '#fbe7a1', '#111111', '#ffffff'],
    rows: [[1], [2, 3], [6], [4, 5], [7]],
  },
  {
    slug: 'thewettaway', name: 'TheWettaWay',
    line: 'a soft, luxury hair brand built from the logo up.',
    story: [
      'TheWettaWay is a hair brand for women who care about quality, with a soft girl, luxury lifestyle feel and a tagline to match: drenched in elegance.',
      'Makayla chose The Heirloom, a serif and script logo with a W crest in cream, champagne gold and chocolate. from there i made her product photos, packaging, social pieces and her shopify site.',
    ],
    details: [['scope', 'logo suite, product photos, packaging, website']],
    palette: ['#F3EBDD', '#D6BE8F', '#5C3B2B', '#3E2C23'],
    rows: [[1], [2, 4], [3], [6, 7], [5]],
  },
  {
    slug: 'the-k-kollectionn', name: 'The K Kollectionn',
    line: 'an art museum relaunch for a hair and custom wig brand.',
    story: [
      'The K Kollectionn is a hair and custom wig brand in deep burgundy with soft pink accents.',
      'her relaunch ran on an art museum theme, carried through her flyers, packaging, email flows and a new shopify site.',
    ],
    details: [['scope', 'packaging, flyers, email flows, website']],
    palette: ['#4a0011', '#2c000a', '#f6cfd0'],
    rows: [[4], [2, 3], [5], [1, 7], [6]],
  },
  { slug: 'kash-hair-collective', name: 'Kash Hair Collective', line: 'bright, fun branding with a candy box finish.', soon: true },
];

export const vibs = raw.map((v) => ({
  ...v,
  cover: v.cover === 'hero' ? f(v.slug, 'hero') : f(v.slug, 'cover'),
  hero: v.soon ? null : f(v.slug, 'hero'),
  rows: (v.rows || []).map((r) => r.map((n) => f(v.slug, `m${n}`))),
}));

export const live = vibs.filter((v) => !v.soon);
