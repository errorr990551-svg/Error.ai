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
  '/contact-us/': '/free-audit/',
  '/about-us/': '/about/',
  '/solution/': '/services/',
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
      {
        q: 'How much does it cost?',
        a: 'It depends on how many products you want to be found for, how much content exists, the state of your website and which channels you need. After a free audit you get a written proposal with the scope and the fee. Money for ads is separate and goes straight to Google.',
      },
      {
        q: 'Can you guarantee first place on Google?',
        a: 'No, and Google says nobody can. We agree the work for each month, show you what it brought, and change the plan when something is not working.',
      },
      {
        q: 'What do you need from us?',
        a: 'Your catalogues and datasheets, photographs of real products, and someone technical who can answer questions and check what we write. The more we know about your product, the better the pages.',
      },
    ],
  },
  '/about/': {
    title: 'About Errorr | Industrial Digital Marketing Team',
    description:
      'Meet Errorr: a six-person team led by Akshat Raj that brings manufacturers enquiries from Google. See who does the work, our results and how we operate.',
    faqs: [
      {
        q: 'Who will work on my account?',
        a: 'A project manager runs the work, with our ads specialist and our developer doing their own parts. Akshat Raj, the founder, leads the strategy.',
      },
      {
        q: 'Where are you based?',
        a: 'We work remotely from India, with clients across India and abroad. Most work happens over calls, WhatsApp and shared reports.',
      },
      {
        q: 'Is Errorr only for manufacturers?',
        a: 'No, but they are most of our clients. We also work with startups, law firms and service businesses.',
      },
      {
        q: 'Can I see your past work?',
        a: 'Yes. Two client projects are published here: Iotaflow, which makes flow meters, and Sakshi Forge, which makes electropolished pipes and tubes. Both have their own websites, so you can look at the work yourself.',
      },
      {
        q: 'Do you have reviews?',
        a: 'Yes, on Google. We link to our Google profile so that you can read them there, instead of copying selected ones onto this website.',
      },
      {
        q: 'Can you promise a number one ranking?',
        a: 'No. Google says that nobody can guarantee it. We agree the work we will do each month and report the enquiries it brings.',
      },
    ],
  },
  '/services/': {
    title: 'Digital Marketing Services: SEO, Ads, Websites | Errorr',
    description:
      'Not sure which marketing service you need first? Compare SEO, Google Ads, websites, export marketing and LinkedIn, with pricing factors and honest answers.',
    faqs: [
      {
        q: 'Do I need all of these services?',
        a: 'No. Most companies should start with one or two. We suggest an order after looking at your website, your enquiries and how soon you need results.',
      },
      {
        q: 'How long before I see results?',
        a: 'Ads can bring enquiries within weeks. SEO takes months: impressions and rankings usually move first, then clicks, then enquiries. Be careful with anyone who promises SEO results by a fixed date.',
      },
      {
        q: 'How much should I spend on ads?',
        a: 'It depends on what a click costs in your category and what an order is worth to you. We estimate click costs during the audit and suggest starting with a few profitable products instead of the whole catalogue.',
      },
      {
        q: 'Can you work with the website I already have?',
        a: 'Often, yes. If it can be edited and loads properly on a phone, we improve it page by page. We suggest a new website only when the present one is holding you back.',
      },
      {
        q: 'How will I know whether it is working?',
        a: 'You get a monthly report with enquiries, clicks and rankings, what we did and what comes next. Count the enquiries yourself too. If our numbers and yours differ, we should find out why.',
      },
      {
        q: 'Which industries do you know best?',
        a: 'Manufacturing. Most of our clients make industrial products. We also work with startups, law firms and service businesses.',
      },
      {
        q: 'What are the contract terms?',
        a: 'We agree the length and terms in the written proposal, before any work starts. Read that part closely with any agency, and ask what happens to your website, content and accounts if you leave.',
      },
    ],
  },
  '/case-studies/iotaflow/': {
    title: 'Flowmeter Manufacturer Lead Generation Case Study | Errorr',
    description:
      'How Iotaflow, a flow meter manufacturer, got 300+ enquiries in two years through SEO: the questions answered, the pages built and what you can copy.',
    ogType: 'article',
    faqs: [
      {
        q: 'How can a flow meter manufacturer get leads online?',
        a: 'Give each type of meter its own page with sizes, limits, applications and a datasheet. Answer the questions buyers ask while choosing. Make it easy to send an enquiry. Use Google Ads for the most profitable products if you need enquiries sooner.',
      },
      {
        q: 'Which keywords should a flow meter company target?',
        a: 'Start with the type of meter plus the word manufacturer, supplier or price. Then add the application, such as wastewater or steam, and the size. After that, answer questions such as which meter suits a fluid. Broad words like flow meter alone come last.',
      },
      {
        q: 'How long did these results take?',
        a: 'The 300+ enquiries came over two years of steady work. SEO builds slowly, because each new page adds to the ones before it.',
      },
      {
        q: 'Is 4,000 to 5,000 clicks a year enough?',
        a: 'For a product with a high order value, it can be. What matters is who clicks. A few thousand engineers and buyers are worth more to a manufacturer than a large audience with no need for a flow meter.',
      },
      {
        q: 'Will this work for other industrial products?',
        a: 'The method suits any product that buyers research before they buy: pumps, valves, pipes, machines, tooling. It suits products bought only on price, with no questions asked, much less.',
      },
      {
        q: 'Can we do this ourselves?',
        a: 'Yes, if someone has time every month and access to your engineers. We have published our Search Console filters and our product page checklist as free guides, so you can begin today.',
      },
    ],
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
      {
        q: 'Do you need my passwords?',
        a: 'No. Please do not send them. For Search Console you can add us as a restricted user, which lets us view the data without changing anything, and remove us afterwards.',
      },
      {
        q: 'I already have an agency. Can I still book?',
        a: 'Yes. A second opinion is useful. We will tell you what is being done well, too. Ask your present agency for access to your own Search Console first. It should already belong to you.',
      },
      {
        q: 'What happens after the call?',
        a: 'That is up to you. If you want to go ahead, we send a written proposal with the scope and the fee. If not, you keep what you learned.',
      },
      {
        q: 'My website is very old. Should I fix it before the audit?',
        a: 'No. Book first. We will tell you whether it needs a few changes or a new site, so that you do not pay for the wrong thing.',
      },
    ],
  },
  '/privacy-policy/': {
    title: 'Privacy Policy: How Errorr Handles Your Data',
    description:
      'How Errorr collects, uses and protects the personal information you share with us through this website and our forms.',
  },
};
