import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BUSINESS, STATIC_PAGES } from '../seo/config';
import { ArrowRight, Search, BarChart, Zap } from 'lucide-react';

/* --- Hero Section --- */
const Hero = () => (
  <div className="relative pt-16 pb-12 lg:pt-24 lg:pb-20 overflow-hidden bg-[#F4F3ED] min-h-[calc(100vh-80px)] flex items-center">
    {/* Background Geometric Shape */}
    <div className="absolute top-0 right-0 w-1/2 h-full bg-[#EAE8DE] -skew-x-12 translate-x-24 z-0 hidden lg:block"></div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
      <div className="lg:grid lg:grid-cols-[3fr_2fr] lg:gap-8 items-center">
        {/* Left Side Content */}
        <div className="mb-12 lg:mb-0">
          <div className="flex items-center text-brand-orange-text text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
            <span className="w-8 h-[2px] bg-brand-orange mr-3"></span>
            Industrial SEO &amp; B2B Lead Generation — Since 2023
          </div>
          <h1 className="text-[7.4vw] lg:text-[min(4.6vw,3.75rem)] font-[800] text-[#0A0A0A] tracking-[-0.05em] mb-6 leading-[1] font-heading">
            Industrial SEO <br />
            &amp; B2B Leads for <br />
            <span className="text-brand-orange">Manufacturers.</span>
          </h1>
          <p className="mt-4 max-w-md text-base text-gray-600 mb-8 leading-relaxed font-medium">
            We help Indian manufacturers win enquiries from buyers in India and abroad, through industrial SEO, Google Ads, export marketing and LinkedIn. Measured in RFQs, not vanity traffic.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link 
              to="/services/" 
              className="px-8 py-3.5 bg-brand-orange-button text-white rounded-xl font-bold text-base hover:bg-brand-orange-text hover:scale-105 transition-all duration-300 shadow-lg shadow-orange-500/20 inline-block"
            >
              Explore Services
            </Link>
            <button 
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                window.dispatchEvent(new CustomEvent('open-audit-modal'));
              }}
              className="px-8 py-3.5 bg-transparent text-[#0A0A0A] border-2 border-[#0A0A0A]/10 rounded-xl font-bold text-base hover:bg-[#0A0A0A] hover:text-white transition-all duration-300 inline-block cursor-pointer"
            >
              Free Strategy Call
            </button>
          </div>
        </div>

        {/* Right Side Stats Cards */}
        <div className="relative w-full max-w-lg mx-auto lg:ml-auto flex justify-center">
          <div className="space-y-4 w-full max-w-md">
            {/* Card 1 */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="bg-white p-6 rounded-[1.5rem] shadow-[0_15px_40px_rgba(0,0,0,0.04)] flex items-center gap-6 transform hover:scale-[1.02] transition-transform cursor-default border border-gray-50/50"
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
                <BarChart className="text-indigo-600" size={24} />
              </div>
              <div>
                <p className="text-3xl font-black text-[#0A0A0A] font-heading tracking-tighter">300+</p>
                <p className="text-xs text-gray-600 font-medium mt-0.5">Enquiries for one manufacturer</p>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="bg-white p-6 rounded-[1.5rem] shadow-[0_15px_40px_rgba(0,0,0,0.04)] flex items-center gap-6 translate-x-4 lg:translate-x-8 transform hover:scale-[1.02] transition-transform cursor-default border border-gray-50/50"
            >
              <div className="w-12 h-12 rounded-xl bg-pink-50 flex items-center justify-center flex-shrink-0">
                <Search className="text-pink-600" size={24} />
              </div>
              <div>
                <p className="text-3xl font-black text-[#0A0A0A] font-heading tracking-tighter">₹2L+</p>
                <p className="text-xs text-gray-600 font-medium mt-0.5">Their average order value</p>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
              className="bg-white p-6 rounded-[1.5rem] shadow-[0_15px_40px_rgba(0,0,0,0.04)] flex items-center gap-6 transform hover:scale-[1.02] transition-transform cursor-default border border-gray-50/50"
            >
              <div className="w-12 h-12 rounded-xl bg-yellow-50 flex items-center justify-center flex-shrink-0">
                <Zap className="text-yellow-600" size={24} />
              </div>
              <div>
                <p className="text-3xl font-black text-[#0A0A0A] font-heading tracking-tighter">70k</p>
                <p className="text-xs text-gray-600 font-medium mt-0.5">Their Google impressions a year</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  </div>
);



/* --- Marquee Section --- */
const Marquee = () => {
  const words = [
    "INDUSTRIAL SEO", "B2B LEAD GENERATION", "GOOGLE ADS", "EXPORT MARKETING",
    "LINKEDIN ABM", "INDUSTRIAL WEBSITES", "CONTENT STRATEGY", "ANALYTICS & TRACKING",
    "CONVERSION OPTIMIZATION"
  ];

  return (
    <div className="bg-[#0A0A0A] py-3 overflow-hidden border-y border-white/5 relative">
      <div className="animate-marquee-infinite">
        {/* First set */}
        <div className="flex items-center gap-12 pr-12">
          {words.map((word, i) => (
            <div key={`a-${i}`} className="flex items-center gap-12">
              <span className="text-white text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase opacity-80">{word}</span>
              <span className="text-brand-orange text-[8px] transform rotate-45">■</span>
            </div>
          ))}
        </div>
        {/* Second set for seamless loop */}
        <div className="flex items-center gap-12 pr-12">
          {words.map((word, i) => (
            <div key={`b-${i}`} className="flex items-center gap-12">
              <span className="text-white text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase opacity-80">{word}</span>
              <span className="text-brand-orange text-[8px] transform rotate-45">■</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
/* --- Services Section --- */
const Services = () => {
  const serviceList = [
    { num: "01", category: "SEO", title: "Industrial\nSEO", to: "/services/industrial-seo/", desc: "Product and question-led content that ranks for the specific searches your buyers make, built from your own Search Console data." },
    { num: "02", category: "LEADS", title: "B2B Lead\nGeneration", to: "/services/b2b-lead-generation/", desc: "A lead system across search, ads and LinkedIn, with every enquiry tracked back to the channel that produced it." },
    { num: "03", category: "PPC", title: "Google &\nMeta Ads", to: "/services/google-ads/", desc: "Campaigns for buyers who are searching now, with every rupee tracked to enquiries, not just clicks." },
    { num: "04", category: "WEB", title: "Industrial\nWebsites", to: "/services/website-design/", desc: "Fast websites with real product pages, datasheets and clear RFQ paths, built by our in-house developer." },
    { num: "05", category: "EXPORT", title: "Export\nMarketing", to: "/services/export-marketing/", desc: "Content and campaigns for buyers in other countries, written for their standards, terms and search habits." },
    { num: "06", category: "ABM", title: "LinkedIn\nABM", to: "/services/linkedin-abm/", desc: "Targeted outreach to named buyers and purchase heads at the companies you most want to sell to." },
  ];

  return (
    <div className="py-24 bg-brand-offwhite border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-brand-orange-text font-bold tracking-widest text-[16px] uppercase mb-4">What We Do</h2>
          <h3 className="text-4xl md:text-[4rem] font-bold text-brand-dark mb-6 tracking-tight max-w-3xl leading-[1.2] font-heading">
            Six Ways to Reach <br />
            Buyers
          </h3>
          <p className="text-gray-600 text-base max-w-xl leading-relaxed font-medium">
            Every service is built around one number: qualified enquiries from buyers who can place real orders.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceList.map((s, i) => (
            <Link key={i} to={s.to} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-brand-orange group flex flex-col h-full">
              <div className="text-brand-orange-text font-bold text-xs tracking-widest uppercase mb-6 flex items-center">
                {s.num} <span className="mx-2 text-gray-200">—</span> {s.category}
              </div>
              <h4 className="text-xl font-bold text-[#0A0A0A] mb-4 whitespace-pre-line leading-snug group-hover:text-brand-orange transition-colors">{s.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed font-medium">{s.desc}</p>
            </Link>
          ))}
        </div>

        <div className="mt-12">
          <Link 
            to="/services/" 
            className="px-8 py-4 bg-brand-orange-button text-white rounded-full font-semibold hover:bg-brand-orange-text hover:scale-105 transition-all duration-300 shadow-lg shadow-orange-500/20 inline-block"
          >
            View All Services &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
};

/* --- Process Section --- */
const Process = () => (
  <div className="py-24 bg-white border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-20 max-w-4xl mx-auto text-center">
        <h2 className="text-brand-orange-text font-bold tracking-widest text-[16px] uppercase mb-4">Our Process</h2>
        <h3 className="text-4xl md:text-6xl font-bold text-brand-dark mb-6 tracking-tight leading-[1.2] font-heading">From Audit to Enquiries</h3>
        <p className="text-gray-600 text-base max-w-xl leading-relaxed font-medium mx-auto">
          The same four steps for every client, so you always know what is being done and what comes next.
        </p>
      </div>

      <div className="relative">
        <div className="hidden md:block absolute top-12 left-[12.5%] w-[75%] h-[2px] bg-gray-300 z-0"></div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
          {[
            { num: "01", title: "Free audit", desc: "We look at your website, your search data and where enquiries come from today." },
            { num: "02", title: "Written proposal", desc: "Which products and channels come first, what is included, and the fee." },
            { num: "03", title: "Build", desc: "Product pages, answers to buyer questions, technical fixes, and ads if you need enquiries sooner." },
            { num: "04", title: "Measure and improve", desc: "A monthly report on enquiries: what we did, what changed and what comes next." }
          ].map((step, i) => (
            <div key={i} className="relative text-center flex flex-col items-center group">
              <div className="w-24 h-24 rounded-full flex items-center justify-center text-2xl font-bold mb-8 transition-all duration-300 bg-brand-offwhite text-[#0A0A0A] border-2 border-gray-100 shadow-sm group-hover:border-brand-orange group-hover:bg-brand-orange group-hover:text-white group-hover:shadow-xl group-hover:shadow-orange-500/20">
                {step.num}
              </div>
              <h4 className="text-xl font-bold text-brand-dark mb-4">{step.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed font-medium max-w-[200px]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);


/* --- Stats Section --- */
const Stats = () => (
  <div className="py-24 bg-brand-offwhite border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-16">
        <h2 className="text-brand-orange-text font-bold tracking-widest text-[16px] uppercase mb-4">By The Numbers</h2>
        <h3 className="text-4xl md:text-[4rem] font-bold text-brand-dark tracking-tight leading-[1.2] font-heading pb-2">Two Years of SEO for a Flow Meter Manufacturer</h3>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {[
            { number: "300+", label: "Enquiries in two years", highlight: true },
            { number: "₹2L+", label: "Average order value" },
            { number: "4–5k", label: "Clicks from Google a year" },
            { number: "70k", label: "Google impressions a year" }
          ].map((stat, i) => (
            <div key={i} className="px-4 py-10 lg:p-12 text-center hover:bg-gray-50/50 transition-colors duration-300">
              <div className={`text-5xl font-bold mb-4 tracking-tighter ${stat.highlight ? 'text-brand-orange' : 'text-[#0A0A0A]'}`}>
                {stat.number}
              </div>
              <div className="text-gray-600 text-xs font-bold uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);


/* --- Industries Section --- */
const INDUSTRIES = [
  ['CNC machining', '/services/industrial-seo/for/cnc-machining/'],
  ['Injection moulding', '/services/industrial-seo/for/injection-moulding/'],
  ['Die casting', '/services/industrial-seo/for/die-casting/'],
  ['Forging', '/services/industrial-seo/for/forging/'],
  ['Sheet metal fabrication', '/services/industrial-seo/for/sheet-metal-fabrication/'],
  ['Auto components', '/services/industrial-seo/for/auto-components/'],
  ['Pumps', '/services/industrial-seo/for/pumps/'],
  ['Valves', '/services/industrial-seo/for/valves/'],
  ['Cables and wires', '/services/b2b-lead-generation/for/cables-and-wires/'],
  ['Wire harnesses', '/services/b2b-lead-generation/for/wire-harness/'],
  ['Jigs and fixtures', '/services/b2b-lead-generation/for/jigs-and-fixtures/'],
  ['Flow meters', '/case-studies/iotaflow/'],
];

const Industries = () => (
  <div className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-16">
        <h2 className="text-brand-orange-text font-bold tracking-widest text-[16px] uppercase mb-4">Industries We Serve</h2>
        <h3 className="text-4xl md:text-[4rem] font-bold text-[#0A0A0A] mb-6 tracking-tight max-w-4xl leading-[1.2] font-heading pb-2">
          What do you make?
        </h3>
        <p className="text-gray-600 text-base max-w-xl leading-relaxed font-medium">
          Buyers of pumps and buyers of castings search in different ways. Choose your product to see how its buyers look for a
          supplier, and what your website should tell them.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {INDUSTRIES.map(([name, to]) => (
          <Link key={to} to={to} className="bg-white px-5 py-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between gap-3 hover:border-brand-orange hover:shadow-md transition-all font-semibold text-brand-dark text-sm leading-tight">
            {name} <ArrowRight size={16} className="text-brand-orange shrink-0" />
          </Link>
        ))}
      </div>
      <p className="mt-8 text-gray-600 text-sm max-w-xl leading-relaxed">
        Product not listed? The method is the same. We also work with startups, law firms and service businesses.
      </p>
    </div>
  </div>
);

/* --- Free guides --- */
const GUIDES = [
  ['/resources/search-console-regex-buyer-questions/', 'Find the questions your buyers ask', 'Six Search Console filters you can copy today.'],
  ['/resources/product-page-checklist-manufacturers/', 'What to put on a product page', 'The ten parts a technical buyer looks for.'],
  ['/resources/rfq-checklist-industrial-products/', 'RFQ checklist', 'What to ask before you quote, with a reply to copy.'],
];

const Guides = () => (
  <div className="py-24 bg-white border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-brand-orange-text font-bold tracking-widest text-[16px] uppercase mb-4">Free Guides</h2>
      <h3 className="text-4xl md:text-5xl font-bold text-brand-dark tracking-tight leading-[1.2] mb-10 font-heading">Prefer to try it yourself first?</h3>
      <div className="grid md:grid-cols-3 gap-6">
        {GUIDES.map(([to, title, text]) => (
          <Link key={to} to={to} className="bg-brand-offwhite p-8 rounded-2xl border border-gray-100 hover:border-brand-orange transition-colors">
            <h4 className="text-lg font-bold text-brand-dark mb-2">{title}</h4>
            <p className="text-gray-600 text-sm leading-relaxed">{text}</p>
          </Link>
        ))}
      </div>
      <Link to="/resources/" className="inline-block mt-8 font-bold text-[#C73A00] underline underline-offset-4 hover:no-underline">See all guides</Link>
    </div>
  </div>
);

/* --- Case study + approach (real results only) --- */
const CaseStudy = () => (
  <div className="py-24 bg-white border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
      <div>
        <h2 className="text-brand-orange-text font-bold tracking-widest text-[16px] uppercase mb-4">Case Study</h2>
        <h3 className="text-4xl md:text-5xl font-bold text-brand-dark tracking-tight leading-[1.2] mb-6 font-heading">
          300+ enquiries for a flow meter manufacturer
        </h3>
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>
            Iotaflow manufactures flow meters, a technical product sold to industrial buyers. We started their SEO two years ago.
            Since then their website has brought in more than 300 enquiries from Google, with an average order value above ₹2 lakh.
          </p>
          <p>
            The site now earns around 70,000 impressions and 4,000 to 5,000 clicks from Google a year. That is small by consumer
            standards, but it is the right traffic: engineers and buyers searching for specific products, sizes and applications.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/case-studies/iotaflow/" className="px-6 py-3 bg-[#0A0A0A] text-white rounded-full font-semibold text-sm hover:bg-brand-orange-button transition-colors">
            Read the full case study &rarr;
          </Link>
          <Link to="/case-studies/sakshi-forge/" className="px-6 py-3 bg-brand-offwhite border border-gray-200 rounded-full font-semibold text-sm hover:border-brand-orange transition-colors">
            See our Sakshi Forge project
          </Link>
          <a href={BUSINESS.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-brand-offwhite border border-gray-200 rounded-full font-semibold text-sm hover:border-brand-orange transition-colors">
            Read our Google reviews
          </a>
        </div>
      </div>
      <div className="bg-brand-offwhite rounded-3xl p-8 md:p-10 border border-gray-100">
        <h3 className="text-2xl font-bold text-brand-dark mb-4 font-heading">How we did it</h3>
        <ol className="space-y-4 text-gray-600 leading-relaxed list-decimal pl-5">
          <li>
            <strong className="text-brand-dark">Mine the questions buyers already ask.</strong> We use custom regex filters in Google Search Console
            to pull every question-style search about the client&apos;s products: how, which, what size, which material.
          </li>
          <li>
            <strong className="text-brand-dark">Answer them in depth.</strong> Each question becomes a section on a product page, a guide or an
            article, written for engineers and purchase managers rather than for search engines.
          </li>
          <li>
            <strong className="text-brand-dark">Put the proof next to the answer.</strong> Product PDFs, datasheets and specifications sit on the
            same pages, so a buyer can go from question to RFQ without leaving the site.
          </li>
          <li>
            <strong className="text-brand-dark">Track enquiries, not traffic.</strong> Forms, calls and WhatsApp messages are tracked back to the
            searches and pages that produced them, and next month&apos;s work follows that data.
          </li>
        </ol>
      </div>
    </div>
  </div>
);

/* --- FAQ (shown on the page and used for FAQ structured data) --- */
const HomeFaq = () => (
  <div className="py-24 bg-brand-offwhite border-t border-gray-100">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-brand-orange-text font-bold tracking-widest text-[16px] uppercase mb-4">FAQ</h2>
      <h3 className="text-4xl md:text-5xl font-bold text-brand-dark tracking-tight leading-[1.2] mb-10 font-heading">Questions manufacturers ask us</h3>
      <div className="space-y-6">
        {STATIC_PAGES['/'].faqs.map(({ q, a }) => (
          <div key={q} className="bg-white rounded-2xl p-6 border border-gray-100">
            <h4 className="font-bold text-brand-dark mb-2">{q}</h4>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{a}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);


/* --- CTA Section --- */
const CTA = () => (
  <div className="py-16 bg-[#0A0A0A] text-white relative z-10">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="max-w-3xl text-center md:text-left">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-0 leading-[1.2]">
            Find out where your website is losing buyers.{' '}<br className="hidden lg:block" />
            <span className="text-gray-400">Get a </span>
            <span className="text-brand-orange">free 30-minute audit.</span>
          </h2>
        </div>

        <div className="flex-shrink-0">
          <Link 
            to="/free-audit/" 
            className="px-8 py-3.5 bg-brand-orange-button text-white rounded-2xl font-bold text-base hover:bg-white hover:text-[#0A0A0A] transition-all duration-300 shadow-xl shadow-orange-500/20 whitespace-nowrap inline-block"
          >
            Book Free Call &rarr;
          </Link>
        </div>
      </div>
    </div>
  </div>
);




/* --- Home Component (Exports all sections) --- */
const Home = () => {
  return (
    <div className="bg-brand-offwhite font-sans text-brand-dark selection:bg-brand-orange selection:text-white">
      <Hero />
      <Marquee />
      <Industries />
      <Services />
      <Process />
      <Stats />
      <CaseStudy />
      <Guides />
      <HomeFaq />
      <CTA />
    </div>
  );
};

export default Home;