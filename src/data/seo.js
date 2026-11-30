import { SITE, PACKAGES, COURSES } from './site.js';
import { POSTS, blogPath } from './blog.js';
import { TOOLS, toolPath } from './tools.js';
import { CITIES } from './cities.js';

// Service area only: no office address is published.
const AREAS = ['Delhi', 'Delhi NCR', 'Noida', 'Gurgaon', 'Dehradun', 'Rishikesh', 'Mussoorie', 'Haridwar'];

const business = () => ({
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  '@id': `${SITE.url}/#business`,
  name: SITE.name,
  alternateName: 'Blush With Ajita',
  description: 'Professional bridal makeup artist and makeup academy working across Delhi, NCR, Dehradun, Rishikesh, Mussoorie and Haridwar, offering bridal, engagement, party, shoot and celebrity makeup and certified makeup courses.',
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  image: `${SITE.url}/images/bride-maroon-full.jpg`,
  logo: `${SITE.url}/logo.png`,
  priceRange: '₹2,500 – ₹30,000',
  founder: { '@type': 'Person', name: SITE.owner, jobTitle: 'Makeup Artist' },
  // Service-area business based in Rishikesh: no street address is published.
  address: { '@type': 'PostalAddress', addressLocality: 'Rishikesh', addressRegion: 'Uttarakhand', addressCountry: 'IN' },
  areaServed: AREAS.map((name) => ({ '@type': 'City', name })),
  sameAs: [SITE.instagram, SITE.facebook, SITE.gbpUrl].filter(Boolean),
  ...(SITE.gbpUrl ? { hasMap: SITE.gbpUrl } : {}),
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '09:00',
    closes: '20:00',
  }],
  knowsAbout: ['Bridal makeup', 'HD makeup', 'Airbrush makeup', 'Engagement makeup', 'Party makeup', 'Hairstyling', 'Makeup training'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Makeup services',
    itemListElement: Object.values(PACKAGES).flatMap((g) => g.items).map((p) => ({
      '@type': 'Offer',
      price: p.price,
      priceCurrency: 'INR',
      itemOffered: { '@type': 'Service', name: p.name, description: p.tagline },
    })),
  },
});

const breadcrumb = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE.url + path })),
});

const offers = () => ({
  '@context': 'https://schema.org',
  '@type': 'OfferCatalog',
  name: 'Makeup Packages',
  itemListElement: Object.values(PACKAGES).flatMap((g) => g.items).map((p) => ({
    '@type': 'Offer', name: p.name, price: p.price, priceCurrency: 'INR', seller: { '@id': `${SITE.url}/#business` },
  })),
});

const courses = () => COURSES.map((c) => ({
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: c.name,
  description: c.blurb,
  provider: { '@type': 'Organization', name: SITE.name, sameAs: SITE.url },
  offers: { '@type': 'Offer', price: c.price, priceCurrency: 'INR', category: 'Paid' },
  hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'onsite' },
}));

const baseRoutes = [
  {
    path: '/',
    title: 'Bridal Makeup Artist in Delhi NCR, Dehradun & Rishikesh | Makeup Courses | BlushWithAjita',
    description: 'BlushWithAjita by Ajita Bhadoria: bridal, engagement and party makeup at your home or venue across Delhi, NCR, Dehradun, Rishikesh, Mussoorie and Haridwar, plus certified makeup courses. Book on WhatsApp.',
    keywords: 'bridal makeup artist Delhi, makeup artist Delhi NCR, bridal makeup artist Dehradun, makeup artist Rishikesh, makeup artist Mussoorie, makeup artist Haridwar, destination wedding makeup Rishikesh, music video makeup artist, celebrity makeup artist Delhi, shoot makeup artist, makeup course Delhi NCR',
    image: 'bride-maroon-full.jpg',
    schema: [business()],
  },
  {
    path: '/about',
    title: 'About Ajita Bhadoria – Bridal Makeup Artist | BlushWithAjita',
    description: 'Founded by Ajita Bhadoria, a certified professional makeup artist. Luxury bridal makeup and a certified makeup academy, working across Delhi, NCR, Dehradun, Rishikesh, Mussoorie and Haridwar.',
    image: 'bride-maroon-3.jpg',
    schema: [business(), breadcrumb([['Home', '/'], ['About', '/about']])],
  },
  {
    path: '/makeup-academy',
    title: 'Makeup Academy – Professional Makeup Training | BlushWithAjita',
    description: 'Transform your passion into a profession at BlushWithAjita Makeup Academy. Small batches, live model practice, certification and lifetime career support.',
    image: 'makeup-artist-at-work.jpg',
    schema: [breadcrumb([['Home', '/'], ['Makeup Academy', '/makeup-academy']])],
  },
  {
    path: '/makeup-courses',
    title: 'Professional Makeup Courses & Certification | BlushWithAjita',
    description: 'Makeup Course ₹21,000, Makeup & Hairstyling ₹30,000, Self Grooming ₹5,000 and Hair Styling ₹10,000. Certified, hands-on training. Book a free demo on WhatsApp.',
    image: 'bride-red-velvet-2.jpg',
    schema: [...courses(), breadcrumb([['Home', '/'], ['Makeup Courses', '/makeup-courses']])],
  },
  {
    path: '/online-makeup-course',
    title: 'Online Makeup Courses | Learn Makeup from Home | BlushWithAjita',
    description: 'Online self makeup and intensive bridal makeup courses by BlushWithAjita, with lifetime access to recorded classes and professional guidance.',
    image: 'bride-pink-1.jpg',
    schema: [breadcrumb([['Home', '/'], ['Online Makeup Course', '/online-makeup-course']])],
  },
  {
    path: '/makeup-packages',
    title: 'Bridal Makeup Packages & Prices | BlushWithAjita',
    description: 'Bridal makeup from ₹15,000 (HD ₹18,000, airbrush ₹21,000), engagement from ₹9,000 and party makeup from ₹2,500. Also music video, ad and celebrity makeup. Home and venue service across Delhi, NCR, Dehradun, Rishikesh, Mussoorie and Haridwar.',
    image: 'bride-red-2.jpg',
    schema: [offers(), breadcrumb([['Home', '/'], ['Makeup Packages', '/makeup-packages']])],
  },
  {
    path: '/contact',
    title: 'Contact BlushWithAjita – Book a Bridal Makeup Artist',
    description: 'Get in touch with BlushWithAjita for bridal makeup bookings and makeup courses across Delhi, NCR, Dehradun, Rishikesh, Mussoorie and Haridwar. WhatsApp +91 81789 36014.',
    image: 'bride-pink-seated.jpg',
    schema: [business(), breadcrumb([['Home', '/'], ['Contact', '/contact']])],
  },
  {
    path: '/makeup-artist-consultation',
    title: 'Leads & Ads for Makeup Artists | BlushWithAjita',
    description: 'For budding makeup artists: genuine client leads, Instagram & Facebook ads and one-on-one business consultation from bridal makeup artist Ajita Bhadoria. Book on WhatsApp.',
    keywords: 'leads for makeup artists, makeup artist marketing, instagram ads for makeup artist, makeup artist business consultation, how to get bridal clients',
    image: 'makeup-artist-at-work.jpg',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Leads, Ads & Business Consultation for Makeup Artists',
        serviceType: 'Marketing consultation for makeup artists',
        provider: { '@id': `${SITE.url}/#business` },
        areaServed: { '@type': 'Country', name: 'India' },
      },
      breadcrumb([['Home', '/'], ['For Makeup Artists', '/makeup-artist-consultation']]),
    ],
  },
  {
    path: '/blog',
    title: 'Bridal Makeup Blog – Stories & Wedding Guides | BlushWithAjita',
    description: 'Pre-wedding shoot locations in Rishikesh, Dehradun, Mussoorie and Delhi NCR, destination wedding guides and real makeup stories from bridal mornings.',
    image: 'bride-red-1.jpg',
    schema: [breadcrumb([['Home', '/'], ['Blog', '/blog']])],
  },
];

const cityRoutes = CITIES.map((c) => ({
  path: c.path,
  title: c.title,
  description: c.description,
  image: c.hero,
  keywords: `bridal makeup artist ${c.city}, makeup artist in ${c.city}, best makeup artist ${c.city}, HD bridal makeup ${c.city}, airbrush makeup ${c.city}, bridal makeup price ${c.city}`,
  schema: [
    business(),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `Bridal Makeup Artist in ${c.city}`,
      serviceType: 'Bridal makeup',
      url: SITE.url + c.path,
      provider: { '@id': `${SITE.url}/#business` },
      areaServed: [{ '@type': 'City', name: c.city }, ...c.areas.map((name) => ({ '@type': 'Place', name: `${name}, ${c.city}` }))],
      offers: PACKAGES.Bridal.items.map((p) => ({ '@type': 'Offer', name: p.name, price: p.price, priceCurrency: 'INR' })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: c.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    breadcrumb([['Home', '/'], [`Bridal Makeup Artist in ${c.city}`, c.path]]),
  ],
}));

const blogRoutes = POSTS.map((p) => ({
  path: blogPath(p.slug),
  title: `${p.title} | BlushWithAjita Blog`,
  description: p.description,
  image: p.image,
  ogType: 'article',
  schema: [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: p.title,
      description: p.description,
      image: `${SITE.url}/images/${p.image}`,
      datePublished: p.date,
      dateModified: p.date,
      author: { '@type': 'Person', name: SITE.owner },
      publisher: { '@type': 'Organization', name: SITE.name, logo: { '@type': 'ImageObject', url: `${SITE.url}/logo.png` } },
      mainEntityOfPage: SITE.url + blogPath(p.slug),
      keywords: p.tags.join(', '),
    },
    breadcrumb([['Home', '/'], ['Blog', '/blog'], [p.title, blogPath(p.slug)]]),
  ],
}));

const toolRoutes = [
  {
    path: '/beauty-tools',
    title: 'Free Beauty Tools & Makeup Quizzes | BlushWithAjita',
    description: 'Free beauty quizzes from a bridal makeup artist: find your skin type, undertone (with a private selfie scan), face shape, best lip shade, bridal hairstyle and bridal look.',
    image: 'bride-rani-closeup.jpg',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Free Beauty Tools',
        itemListElement: TOOLS.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, url: SITE.url + toolPath(t.slug) })),
      },
      breadcrumb([['Home', '/'], ['Beauty Tools', '/beauty-tools']]),
    ],
  },
  ...TOOLS.map((t) => ({
    path: toolPath(t.slug),
    title: t.metaTitle,
    description: t.metaDescription,
    image: t.heroImage,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: t.name,
        description: t.metaDescription,
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'Any (web browser)',
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR' },
        url: SITE.url + toolPath(t.slug),
        provider: { '@id': `${SITE.url}/#business` },
      },
      breadcrumb([['Home', '/'], ['Beauty Tools', '/beauty-tools'], [t.name, toolPath(t.slug)]]),
    ],
  })),
];

export const ROUTES = [...baseRoutes, ...cityRoutes, ...toolRoutes, ...blogRoutes];

export const NOT_FOUND = { path: '/404', title: 'Page not found | BlushWithAjita', description: 'This page does not exist.', noindex: true, schema: [] };

export const routeMeta = (path) => ROUTES.find((r) => r.path === path) || NOT_FOUND;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Builds the <head> tags for a route. Used by the prerender script.
export function headHtml(path) {
  const r = routeMeta(path);
  const canonical = SITE.url + (r.path === '/' ? '/' : r.path);
  // Link preview (WhatsApp, Facebook, Instagram): Ajita doing makeup, 1200x630, on every page.
  const image = `${SITE.url}/share-ajita.jpg`;
  const imageAlt = 'Ajita Bhadoria of BlushWithAjita doing a client’s eye makeup';
  return [
    `<title>${esc(r.title)}</title>`,
    `<meta name="description" content="${esc(r.description)}" />`,
    r.keywords && `<meta name="keywords" content="${esc(r.keywords)}" />`,
    `<meta name="robots" content="${r.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />`,
    !r.noindex && `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="${r.ogType || 'website'}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:site_name" content="${SITE.name}" />`,
    `<meta property="og:title" content="${esc(r.title)}" />`,
    `<meta property="og:description" content="${esc(r.description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:secure_url" content="${image}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(r.title)}" />`,
    `<meta name="twitter:description" content="${esc(r.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${esc(imageAlt)}" />`,
    ...(r.schema || []).map((s) => `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`),
  ].filter(Boolean).join('\n    ');
}
