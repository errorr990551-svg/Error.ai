import { Link } from 'react-router-dom';
import { ArrowRight, BarChart2, Code, Globe, Search, Target, Users } from 'lucide-react';
import { Block } from '../components/seo/ContentBody';
import { Label, PageFaqs, PageSection } from '../components/common/PageSection';

const MAIN = [
  { icon: Search, to: '/services/industrial-seo/', title: 'Industrial SEO', text: 'Product pages and answers that appear when buyers search for your products, sizes and standards. Takes months to build, and keeps working.', best: 'Products that buyers research before they buy' },
  { icon: Target, to: '/services/b2b-lead-generation/', title: 'B2B lead generation', text: 'Search, ads and LinkedIn run as one system, with every enquiry traced to the channel that brought it.', best: 'Companies that depend on referrals or one marketplace' },
  { icon: BarChart2, to: '/services/google-ads/', title: 'Google and Meta Ads', text: 'Campaigns for people who are searching now, with a page for each product and a list of searches we block.', best: 'When you need enquiries soon' },
  { icon: Code, to: '/services/website-design/', title: 'Industrial websites', text: 'Fast websites with a proper page for every product, datasheets and a short quote form, built by our own developer.', best: 'When the present site is slow or cannot be edited' },
  { icon: Globe, to: '/services/export-marketing/', title: 'Export marketing', text: 'Pages and campaigns for buyers in other countries, using their units, standards and search words.', best: 'Manufacturers ready to ship abroad' },
  { icon: Users, to: '/services/linkedin-abm/', title: 'LinkedIn outreach', text: 'A researched list of target companies, and useful messages to the people there who choose suppliers.', best: 'When you can name the customers you want' },
];

const CHOOSER = {
  table: {
    head: ['Your situation', 'Start with', 'Why'],
    rows: [
      ['We need enquiries in the next few weeks', 'Google Ads', 'Ads can show as soon as a campaign is approved. SEO cannot.'],
      ['Ads bring enquiries, but stop when we stop paying', 'Industrial SEO', 'Pages that rank do not charge for each click'],
      ['People visit the website but do not enquire', 'Industrial website', 'More visitors will not fix a page that does not answer them'],
      ['IndiaMART enquiries are mostly price shoppers', 'SEO and product pages', 'Buyers who find you directly are not comparing a list of rivals on the same screen'],
      ['We sell to a small number of large companies', 'LinkedIn outreach', 'You can reach the purchase and engineering heads by name'],
      ['We want buyers in other countries', 'Export marketing', 'Overseas buyers search in different words and check different documents'],
      ['We do not know where enquiries come from', 'Free audit and tracking', 'Without that, any spending is a guess'],
    ],
  },
};

const SUPPORT = {
  items: [
    ['Content marketing', 'Guides, articles and case studies that answer buyer questions, written from your catalogues and your engineers\' knowledge.'],
    ['Analytics and tracking', 'Forms, calls and WhatsApp clicks recorded, so that you can see which page and which channel brought each enquiry.'],
    ['Conversion improvement', 'Clearer pages, shorter forms and better contact options, so that more of your present visitors get in touch.'],
    ['Social media', 'Regular posts on the platforms your customers use. Useful for trust and for local businesses. It is rarely the first choice for industrial products.'],
    ['Email marketing', 'Follow-up for people who asked for a quote and went quiet, and news for existing customers.'],
    ['Google Business Profile and reputation', 'A complete profile, steady requests for honest reviews, and polite replies to every one.'],
    ['Technical marketing', 'Site speed, structured data, and links between your website and your CRM.'],
  ],
};

const ACCOUNTS = {
  table: {
    head: ['Account', 'What it is for', 'Who should own it'],
    rows: [
      ['Domain and hosting', 'Your website address and where it is stored', 'You'],
      ['Google Search Console', 'Shows which searches bring people to your site', 'You. We only need access.'],
      ['Google Analytics', 'Shows what visitors do on the site', 'You. We only need access.'],
      ['Google Ads and Meta Ads', 'Runs the campaigns and holds their history', 'You. Google or Meta bills you directly.'],
      ['Google Business Profile', 'Your listing on Google Maps', 'You. We can be added as a manager.'],
    ],
  },
};

const PRICE_FACTORS = {
  list: [
    'How many products you want to be found for',
    'How much content and how many photographs already exist',
    'The condition of your present website',
    'How crowded your category is on Google',
    'Whether you sell in one region, across India or abroad',
    'Which services you need at the same time',
  ],
};

const BY_INDUSTRY = [
  ['SEO by industry', [
    ['/services/industrial-seo/for/cnc-machining/', 'CNC machining'],
    ['/services/industrial-seo/for/injection-moulding/', 'Injection moulding'],
    ['/services/industrial-seo/for/die-casting/', 'Die casting'],
    ['/services/industrial-seo/for/forging/', 'Forging'],
    ['/services/industrial-seo/for/sheet-metal-fabrication/', 'Sheet metal fabrication'],
    ['/services/industrial-seo/for/auto-components/', 'Auto components'],
    ['/services/industrial-seo/for/pumps/', 'Pumps'],
    ['/services/industrial-seo/for/valves/', 'Valves'],
  ]],
  ['Lead generation by industry', [
    ['/services/b2b-lead-generation/for/cables-and-wires/', 'Cables and wires'],
    ['/services/b2b-lead-generation/for/wire-harness/', 'Wire harnesses'],
    ['/services/b2b-lead-generation/for/jigs-and-fixtures/', 'Jigs and fixtures'],
  ]],
  ['Digital marketing by city', [
    ['/digital-marketing/ranchi/', 'Ranchi'],
    ['/digital-marketing/mumbai/', 'Mumbai'],
    ['/digital-marketing/delhi/', 'Delhi NCR'],
    ['/digital-marketing/bangalore/', 'Bangalore'],
    ['/digital-marketing/kolkata/', 'Kolkata'],
  ]],
];

const linkClass = 'text-[#C73A00] font-bold underline underline-offset-4 hover:no-underline';

const Services = () => (
  <div className="pt-32 bg-brand-offwhite font-sans text-brand-dark overflow-x-hidden">
    <section className="px-4 mb-16">
      <div className="max-w-6xl mx-auto">
        <Label>Our services</Label>
        <h1 className="text-4xl md:text-[4.5rem] font-[800] tracking-[-0.05em] mb-8 leading-[1.05] font-heading max-w-5xl">
          Digital Marketing Services That Bring <span className="text-brand-orange">Enquiries</span>
        </h1>
        <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-3xl">
          Most of our clients are manufacturers. They do not need every service, and neither do you. This page helps you work
          out which one to start with, what it depends on, and what you should own yourself.
        </p>
      </div>
    </section>

    <PageSection label="Where to start" title="Which service do you need first?" white>
      <Block item={CHOOSER} />
    </PageSection>

    <PageSection label="What we offer" title="Our six main services">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MAIN.map(({ icon: Icon, to, title, text, best }) => (
          <Link key={to} to={to} className="group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:border-brand-orange hover:shadow-xl transition-all duration-300 flex flex-col">
            <span className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 bg-orange-50 text-brand-orange"><Icon size={24} /></span>
            <h3 className="text-xl font-bold mb-3 font-heading">{title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-5 flex-grow">{text}</p>
            <p className="text-sm text-gray-600 border-t border-gray-100 pt-4 mb-4"><strong className="text-brand-dark">Best for:</strong> {best}</p>
            <span className="inline-flex items-center gap-2 text-sm font-bold text-[#C73A00]">Read more <ArrowRight size={14} /></span>
          </Link>
        ))}
      </div>
    </PageSection>

    <PageSection label="Also available" title="Work we add when a project needs it" intro="These support the main services. We suggest one only when it solves a problem we have found." white>
      <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
        <Block item={SUPPORT} />
      </div>
    </PageSection>

    <PageSection
      label="Pricing"
      title="How we price the work"
      intro="We do not publish a price list, because a company with five products and a company with two hundred need very different work. After a free 30-minute audit we send a written proposal that states the scope, the fee and what is not included."
    >
      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <h3 className="font-bold mb-4">What changes the fee</h3>
          <Block item={PRICE_FACTORS} />
        </div>
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>
            <strong className="text-brand-dark">Money for ads is separate.</strong> You pay Google, Meta or LinkedIn for the
            clicks. Our fee is for planning, writing, building and managing.
          </p>
          <p>
            Comparing agencies? Our page on <Link to="/pricing/service/industrial-seo/" className={linkClass}>what industrial SEO costs</Link>{' '}
            lists what a fair quote should include and the warning signs in a cheap one.
          </p>
          <p>
            To see what you already pay for each enquiry, use the{' '}
            <Link to="/tools/cost-per-enquiry-calculator/" className={linkClass}>cost per enquiry calculator</Link>.
          </p>
        </div>
      </div>
    </PageSection>

    <PageSection
      label="Your accounts"
      title="What should stay in your name"
      intro="Whichever agency you choose, own these yourself. If you ever part ways, your data and your history stay with you."
      white
    >
      <Block item={ACCOUNTS} />
    </PageSection>

    <PageSection label="Find your page" title="Services by industry and city">
      <div className="grid md:grid-cols-3 gap-8">
        {BY_INDUSTRY.map(([title, links]) => (
          <div key={title}>
            <h3 className="font-bold mb-4">{title}</h3>
            <ul className="space-y-2">
              {links.map(([to, label]) => (
                <li key={to}><Link to={to} className="text-gray-600 underline underline-offset-4 decoration-gray-300 hover:decoration-brand-orange">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </PageSection>

    <PageFaqs path="/services/" white />

    <section className="py-20 bg-[#0A0A0A] text-white">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-10 text-center md:text-left">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.2] font-heading max-w-3xl">
          Not sure which one you need? <span className="text-brand-orange">Ask us, free.</span>
        </h2>
        <Link to="/free-audit/" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-orange-button text-white rounded-2xl font-bold hover:bg-white hover:text-[#0A0A0A] transition-all duration-300 whitespace-nowrap">
          Book a free call <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  </div>
);

export default Services;
