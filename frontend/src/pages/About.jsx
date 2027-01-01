import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Block } from '../components/seo/ContentBody';
import { Label, PageFaqs, PageSection } from '../components/common/PageSection';
import { BUSINESS } from '../seo/config';

const TEAM = [
  ['Akshat Raj', 'Founder', 'Leads the strategy: which products, which searches and which channels come first.'],
  ['Project manager', 'Your main contact', 'Keeps the work moving, collects what we need from you and sends the monthly report.'],
  ['Ads specialist', 'Google and Meta Ads', 'Builds and manages campaigns, and blocks the searches that waste money.'],
  ['Developer', 'Websites', 'Builds and repairs websites in-house, so that a small change does not wait for another company.'],
];

const PRINCIPLES = {
  items: [
    ['Enquiries before traffic', 'Rankings and clicks tell us whether the work is moving. Enquiries tell us whether it is worth paying for.'],
    ['Say only what we can prove', 'We publish results that a client has really had. The same rule applies to what we write for you: no invented stock, prices or approvals.'],
    ['Your accounts belong to you', 'Your domain, website, Search Console and ad accounts should be in your company\'s name. We work with access, not ownership.'],
    ['Tell you when not to spend', 'If your product has little search demand, or your website must be repaired first, you should hear it before you pay for a campaign.'],
  ],
};

const ASK = {
  table: {
    head: ['Ask this', 'What a good answer sounds like'],
    rows: [
      ['Can you guarantee a first position?', '"No." Google says that nobody can, and tells you to look elsewhere if someone promises it.'],
      ['Can I see a past client\'s website?', 'A real name and a link, not only a percentage on a slide'],
      ['Who will write about our products?', 'A named process that includes your engineers checking the facts'],
      ['What will you do in the first month?', 'Specific pages and fixes, not "on-page and off-page activities"'],
      ['Who owns the website, content and accounts?', '"You do." In writing.'],
      ['How will you count results?', 'Enquiries, and where each one came from'],
    ],
  },
};

const PROOF = {
  links: [
    ['/case-studies/iotaflow/', 'Iotaflow, flow meters', 'More than 300 enquiries in two years of SEO, with an average order value above ₹2 lakh.'],
    ['/case-studies/sakshi-forge/', 'Sakshi Forge, electropolished pipes and tubes', 'A website built around the grades, finishes and standards that its buyers search for.'],
  ],
};

const About = () => (
  <div className="pt-32 bg-brand-offwhite font-sans text-brand-dark overflow-x-hidden">
    <section className="px-4 mb-20">
      <div className="max-w-6xl mx-auto">
        <Label>About Errorr</Label>
        <h1 className="text-4xl md:text-[4.5rem] font-[800] tracking-[-0.05em] mb-8 leading-[1.05] font-heading max-w-5xl">
          We Fix the <span className="text-brand-orange">Errors</span> Holding Your Business Back Online
        </h1>
        <div className="max-w-3xl space-y-5 text-gray-600 text-lg leading-relaxed">
          <p>
            Many good manufacturers are hard to find. Their products are better than their website, and buyers judge the website
            first. Errorr exists to close that gap.
          </p>
          <p>
            Akshat Raj founded the company in 2023. Today we are a team of six in India. Most of our clients are manufacturers who
            want enquiries from across India and abroad. We also work with startups, law firms and service businesses.
          </p>
        </div>
        <Link to="/services/" className="mt-10 inline-block px-8 py-4 bg-brand-orange-button text-white rounded-full font-bold hover:bg-brand-orange-text transition-colors">
          See our services
        </Link>
      </div>
    </section>

    <PageSection label="The team" title="Who does the work" intro="The main roles on a client project, and what each one does for you." white>
      <div className="grid sm:grid-cols-2 gap-6">
        {TEAM.map(([name, role, text]) => (
          <div key={name} className="bg-brand-offwhite p-8 rounded-3xl border border-gray-100">
            <h3 className="text-xl font-bold font-heading">{name}</h3>
            <p className="text-sm font-bold text-[#C73A00] mb-3">{role}</p>
            <p className="text-gray-600 text-sm leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
    </PageSection>

    <PageSection label="How we think" title="Four rules we work by">
      <div className="bg-white rounded-3xl p-6 md:p-10 border border-gray-100 shadow-sm space-y-6">
        <Block item={PRINCIPLES} />
      </div>
    </PageSection>

    <PageSection label="Our work" title="Results you can check" intro="We publish named client projects, not averages. Read them, then look at the clients' own websites." white>
      <Block item={PROOF} />
      <p className="mt-6 text-gray-600">
        You can also{' '}
        <a href={BUSINESS.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-[#C73A00] underline underline-offset-4 hover:no-underline">
          read our reviews on Google
        </a>.
      </p>
    </PageSection>

    <PageSection label="Before you choose" title="Six questions to ask any agency" intro="Ask us these. Ask the others too, and compare the answers.">
      <div className="bg-white rounded-3xl p-6 md:p-10 border border-gray-100 shadow-sm">
        <Block item={ASK} />
      </div>
    </PageSection>

    <PageFaqs path="/about/" white />

    <section className="py-20 bg-[#0A0A0A] text-white">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-10 text-center md:text-left">
        <h2 className="text-3xl md:text-5xl font-[800] tracking-tight leading-[1.2] font-heading max-w-3xl">
          Tell us what you make. <span className="text-brand-orange">We will tell you what we see.</span>
        </h2>
        <Link to="/free-audit/" className="inline-flex items-center gap-3 px-8 py-4 bg-brand-orange-button text-white rounded-2xl font-bold hover:bg-white hover:text-[#0A0A0A] transition-all duration-300 whitespace-nowrap">
          Start your free audit <ArrowRight size={20} />
        </Link>
      </div>
    </section>
  </div>
);

export default About;
