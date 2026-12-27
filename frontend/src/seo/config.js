// Single source of truth for site-wide SEO settings.
// Used by the browser (SEOHead) and by the build-time prerender script.

export const SITE_URL = 'https://errorr.in';
export const BRAND = 'Errorr';
export const DEFAULT_TITLE = 'Industrial SEO & Lead Generation for Manufacturers | Errorr';
export const DEFAULT_DESCRIPTION =
  'We build search and lead systems for Indian manufacturers. Case studies with real enquiry numbers, not vanity traffic. Book a free 30-minute audit.';
export const LOGO_PATH = '/favicon.png';
export const DEFAULT_OG_IMAGE = '/og-image.png'; // 1200x630
export const DEFAULT_OG_IMAGE_ALT = 'Errorr: industrial SEO and B2B lead generation for manufacturers';

// Real business details. Leave a field null until you have the verified value:
// anything null is left out of the structured data instead of being made up.
export const BUSINESS = {
  legalName: null, // registered company name, if different from the brand
  telephone: '+91-6287543232',
  whatsapp: '916287543232',
  email: 'info@errorr.in',
  founder: 'Akshat Raj',
  numberOfEmployees: 6,
  address: null, // { streetAddress, addressLocality, addressRegion, postalCode, addressCountry: 'IN' }
  googleReviewsUrl: 'https://share.google/T5CQy0WXcIUeZpARA',
  // Only list profiles that actually exist and belong to the business (full canonical URLs).
  sameAs: [],
};

// Old or duplicate URLs that point at a real page. Mirrored as 301s in public/.htaccess;
// the prerender skips them so the server redirect applies.
export const REDIRECTS = {
  '/contact/': '/free-audit/',
  '/digital-marketing-agencies-in-ranchi/': '/digital-marketing/ranchi/',
};

// Pages with hand-built React components. These are real, written pages and are indexable.
export const STATIC_PAGES = {
  '/': {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    schemaTypes: ['Organization', 'WebSite'],
    faqs: [
      {
        q: 'What does an industrial SEO agency do?',
        a: 'An industrial SEO agency gets a manufacturer\'s products in front of engineers, purchase managers and distributors when they search on Google. That means product pages buyers can decide from, content that answers their technical questions, a fast and crawlable website, and tracking that ties enquiries back to the searches that produced them.',
      },
      {
        q: 'Do you only work with manufacturers?',
        a: 'Most of our clients are manufacturers and exporters who need enquiries across India and abroad, and our process is built around how industrial buyers search. We also work with startups, law firms and service businesses on SEO, Google Ads and websites.',
      },
      {
        q: 'How long before SEO brings enquiries?',
        a: 'SEO builds over months, not weeks. Impressions and rankings usually move first, then clicks, then enquiries. Our flow meter client\'s 300+ enquiries came from two years of consistent work. If you need enquiries straight away, we run Google Ads alongside SEO.',
      },
      {
        q: 'Should I stop using IndiaMART if I invest in SEO?',
        a: 'Not on day one. Marketplaces can bring enquiries quickly, while SEO takes time to build. Most manufacturers keep their marketplace listing while their own website starts producing enquiries, then decide based on cost per enquiry and lead quality from each channel.',
      },
      {
        q: 'What makes Errorr different from a general digital marketing agency?',
        a: 'We build around how industrial buyers search and decide: specific products, specifications and applications, not broad keywords. We mine your own Search Console data for the questions buyers ask, answer them in depth with datasheets alongside, and report on enquiries rather than traffic. You work directly with a six-person team led by founder Akshat Raj.',
      },
      {
        q: 'How do I get started?',
        a: 'Book a free 30-minute audit. We review your website, your Google Search Console data and your current enquiry sources, then show you where buyers are being lost and what the first six months of work would look like. You can also call or WhatsApp us on +91 62875 43232.',
      },
    ],
  },
  '/about/': {
    title: 'About Errorr | Industrial Digital Marketing Team',
    description:
      'Meet the team behind Errorr: who we are, how we work, and why we focus on measurable enquiries instead of vanity traffic for Indian businesses.',
  },
  '/services/': {
    title: 'Digital Marketing Services: SEO, Ads, Websites | Errorr',
    description:
      'SEO, Google Ads, web development, content and conversion optimisation, built to work together for compounding, measurable growth. See every service.',
  },
  '/case-studies/iotaflow/': {
    title: 'Flowmeter Manufacturer Lead Generation Case Study | Errorr',
    description:
      'How we helped Iotaflow, a flowmeter manufacturer, generate qualified leads online: the problem, the strategy, and the results.',
    ogType: 'article',
  },
  '/case-studies/sakshi-forge/': {
    title: 'SEO for an Electropolished Pipe Manufacturer | Errorr',
    description:
      'How we built a website for Sakshi Forge, a Mumbai electropolished pipe manufacturer, around the grades, finishes and standards its buyers search for.',
    ogType: 'article',
  },
  '/free-audit/': {
    title: 'Contact Errorr | Book a Free Marketing Audit',
    description:
      'Call or WhatsApp +91 62875 43232, email info@errorr.in, or book a free 30-minute audit of your website, search visibility and enquiry flow.',
    faqs: [
      {
        q: 'Is the audit really free?',
        a: 'Yes. It is a 30-minute call with no charge and no obligation to work with us afterwards.',
      },
      {
        q: 'What should I prepare for the audit?',
        a: 'Your website address, the products or services you most want to sell, and if possible access to your Google Search Console or a screenshot of it. If Search Console is not set up yet, we can help you set it up.',
      },
      {
        q: 'Do you only work with manufacturers?',
        a: 'Most of our clients are manufacturers and exporters. We also work with startups, law firms and service businesses on SEO, Google Ads and websites.',
      },
      {
        q: 'Do you work with businesses outside India?',
        a: 'Yes. We work remotely with clients across India and abroad, through calls, WhatsApp and shared reports.',
      },
    ],
  },
  '/privacy-policy/': {
    title: 'Privacy Policy: How Errorr Handles Your Data',
    description:
      'How Errorr collects, uses and protects the personal information you share with us through this website and our forms.',
  },
};
