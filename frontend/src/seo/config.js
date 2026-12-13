// Single source of truth for site-wide SEO settings.
// Used by the browser (SEOHead) and by the build-time prerender script.

export const SITE_URL = 'https://errorr.in';
export const BRAND = 'Errorr';
export const DEFAULT_TITLE = 'Industrial SEO & B2B Lead Generation for Manufacturers | Errorr';
export const DEFAULT_DESCRIPTION =
  'We build search and lead systems for Indian manufacturers. Case studies with real enquiry numbers, not vanity traffic. Book a free 30-minute audit.';
export const LOGO_PATH = '/favicon.png';
export const DEFAULT_OG_IMAGE = '/favicon.png';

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

// Pages with hand-built React components. These are real, written pages and are indexable.
export const STATIC_PAGES = {
  '/': {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    schemaTypes: ['Organization', 'WebSite'],
  },
  '/about/': {
    title: 'About Errorr | Industrial Digital Marketing Team',
    description:
      'Meet the team behind Errorr: who we are, how we work, and why we focus on measurable enquiries instead of vanity traffic for Indian businesses.',
  },
  '/services/': {
    title: 'Digital Marketing Services: SEO, Ads, Web & Lead Gen | Errorr',
    description:
      'SEO, Google Ads, web development, content and conversion optimisation, built to work together for compounding, measurable growth. See every service.',
  },
  '/case-studies/iotaflow/': {
    title: 'Case Study: Lead Generation for a Flowmeter Manufacturer | Errorr',
    description:
      'How we helped Iotaflow, a flowmeter manufacturer, generate qualified leads online: the problem, the strategy, and the results.',
    ogType: 'article',
  },
  '/free-audit/': {
    title: 'Book a Free Marketing Audit | Errorr',
    description:
      'Tell us about your business and get a free audit of your website, search visibility and lead flow, with clear next steps and no obligation.',
  },
  '/privacy-policy/': {
    title: 'Privacy Policy | Errorr',
    description:
      'How Errorr collects, uses and protects the personal information you share with us through this website and our forms.',
  },
};
