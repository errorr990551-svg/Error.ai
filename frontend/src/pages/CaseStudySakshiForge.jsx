import { Link } from 'react-router-dom';
import Byline from '../components/seo/Byline';
import { ArrowRight, Calculator, CheckCircle2, FileText, HelpCircle, Layers } from 'lucide-react';

const CLIENT_URL = 'https://steelmanufacturer.in';

const ClientLink = ({ path = '/', children, className = 'text-brand-orange-text font-bold underline underline-offset-4 hover:no-underline' }) => (
  <a href={`${CLIENT_URL}${path}`} target="_blank" rel="noopener" className={className}>
    {children}
  </a>
);

const Label = ({ children }) => (
  <div className="text-brand-orange-text font-bold tracking-widest text-[16px] uppercase mb-6 flex items-center gap-4">
    <span className="w-12 h-[2px] bg-brand-orange"></span>
    {children}
  </div>
);

const BUYER_QUESTIONS = [
  'Which grade: 304L, 316L or duplex 2205?',
  'What surface finish, and how is Ra checked?',
  'Which standard: ASTM A270, A269 or ASME BPE?',
  'What is the difference between SF1 and SF4?',
  'What paperwork comes with each lot?',
  'How much will the order weigh?',
];

const BUILT = [
  {
    icon: Layers,
    title: 'A product page that works like a spec sheet',
    body: (
      <>
        The <ClientLink path="/electropolished-pipes/">electropolished pipes page</ClientLink> puts grades, mechanical
        values, ASTM standards and ASME BPE surface finish limits in tables, so an engineer can check a requirement
        without waiting for a PDF.
      </>
    ),
  },
  {
    icon: FileText,
    title: 'Separate pages for separate searches',
    body: 'Someone searching for an ASTM A270 tube wants different answers from someone comparing flanges. Products, standards, industries and grades each have their own page, linked to each other.',
  },
  {
    icon: Calculator,
    title: 'Tools buyers can use before they enquire',
    body: (
      <>
        A <ClientLink path="/weight-calculator/">pipe weight calculator</ClientLink> and flange and pipe schedule charts
        help purchase teams plan an order, and give them a reason to come back.
      </>
    ),
  },
  {
    icon: HelpCircle,
    title: 'Answers to the questions sales hears',
    body: 'A bulk-buyer FAQ covers finish, welding, testing and documents, so buyers can check the basics themselves.',
  },
];

const LESSONS = [
  'Lead with the specification. Technical buyers rule suppliers out before they call.',
  'Use the right standard numbers. One wrong citation costs trust with an engineer.',
  'State only what you can prove. Certificates and test reports do more than adjectives.',
];

const CaseStudySakshiForge = () => (
  <div className="pt-32 bg-brand-offwhite font-sans text-brand-dark overflow-x-hidden">
    <section className="px-4 mb-24">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-4xl">
          <Label>Client Project</Label>
          <h1 className="text-[min(7.4vw,5rem)] font-[800] tracking-[-0.05em] mb-10 leading-[1.0] font-heading">
            SEO for an <span className="text-brand-orange">Electropolished Pipe</span> Manufacturer.
          </h1>
          <p className="text-gray-600 text-xl md:text-2xl leading-relaxed font-medium max-w-3xl">
            <ClientLink>Sakshi Forge</ClientLink> makes electropolished stainless steel pipes and tubes in Mumbai. Its
            buyers search by grade, finish and standard, so we built the website around those searches.
          </p>
          <Byline className="mt-6" />
        </div>
      </div>
    </section>

    <section className="px-4 py-24 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto lg:grid lg:grid-cols-2 lg:gap-24 items-start">
        <div>
          <Label>The Buyer</Label>
          <h2 className="text-3xl md:text-5xl font-bold font-heading leading-tight mb-10">
            Pharma, dairy and semiconductor plants buy on specification.
          </h2>
          <div className="space-y-6 text-gray-600 text-lg leading-relaxed font-medium">
            <p>
              Electropolished pipe carries products that must stay clean, so the inside surface matters as much as the
              steel. A purchase manager comparing suppliers wants to see the finish, the standard and the test paperwork.
            </p>
            <p>
              Sakshi Forge is ISO 9001:2015 certified and supplies an EN 10204 3.1 material test certificate with every
              lot. Our job was to make details like these easy to find.
            </p>
          </div>
        </div>
        <div className="mt-16 lg:mt-0">
          <h3 className="text-xl font-bold font-heading mb-6">What these buyers ask first</h3>
          <ul className="space-y-4">
            {BUYER_QUESTIONS.map((q) => (
              <li key={q} className="flex items-start gap-3 bg-brand-offwhite p-5 rounded-2xl border border-gray-100">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand-orange" />
                <span className="font-bold text-gray-700">{q}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <section className="px-4 py-24">
      <div className="max-w-7xl mx-auto">
        <Label>What We Built</Label>
        <h2 className="text-3xl md:text-5xl font-bold font-heading leading-tight mb-16">
          A website that answers before the first call.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BUILT.map(({ icon: Icon, title, body }) => (
            <div key={title} className="bg-white p-8 md:p-10 rounded-3xl border border-gray-100 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-orange-50 text-brand-orange flex items-center justify-center mb-6">
                <Icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4 font-heading">{title}</h3>
              <p className="text-gray-600 leading-relaxed font-medium">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="px-4 py-24 bg-white border-t border-gray-100">
      <div className="max-w-4xl mx-auto">
        <Label>For Other Manufacturers</Label>
        <h2 className="text-3xl md:text-5xl font-bold font-heading leading-tight mb-10">What you can take from this.</h2>
        <ul className="space-y-5">
          {LESSONS.map((l) => (
            <li key={l} className="flex items-start gap-4 text-lg text-gray-600 font-medium leading-relaxed">
              <CheckCircle2 size={20} className="mt-1 shrink-0 text-brand-orange" />
              {l}
            </li>
          ))}
        </ul>
        <p className="mt-12 text-gray-600 font-medium">
          See another project:{' '}
          <Link to="/case-studies/iotaflow/" className="text-brand-orange-text font-bold underline underline-offset-4 hover:no-underline">
            lead generation for a flow meter manufacturer
          </Link>
          .
        </p>
      </div>
    </section>

    <section className="py-24 bg-[#0A0A0A] text-white rounded-t-[4rem]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-10 text-center md:text-left">
        <h2 className="text-3xl md:text-5xl font-[800] tracking-tight leading-[1.1] font-heading max-w-3xl">
          Do your product pages <span className="text-brand-orange">answer your buyers?</span>
        </h2>
        <Link
          to="/free-audit/"
          className="inline-flex items-center gap-3 px-10 py-5 bg-brand-orange-button text-white rounded-2xl font-bold text-lg hover:bg-white hover:text-[#0A0A0A] transition-all duration-300 whitespace-nowrap"
        >
          Book a free audit <ArrowRight size={20} />
        </Link>
      </div>
    </section>
  </div>
);

export default CaseStudySakshiForge;
