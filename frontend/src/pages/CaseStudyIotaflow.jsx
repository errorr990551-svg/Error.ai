import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Byline from '../components/seo/Byline';
import { Block } from '../components/seo/ContentBody';
import { Label, PageFaqs, PageSection } from '../components/common/PageSection';

const RESULTS = [
  ['300+', 'enquiries from Google in two years'],
  ['₹2 lakh+', 'average order value'],
  ['70,000', 'Google impressions a year, approximately'],
  ['4,000 to 5,000', 'clicks from Google a year'],
];

const METHOD = {
  items: [
    ['1. We listed every question buyers ask', 'Google Search Console records the searches that showed the website. We used custom filters to pull out every question about the products: which type, what size, what material, how to install, how accurate.'],
    ['2. We answered them in depth', 'Each group of questions became a section on a product page, a guide or an article. The writing is for engineers and purchase managers, so it covers the detail they need to choose a meter.'],
    ['3. We put the documents beside the answers', 'Product PDFs and datasheets sit with the content. A buyer can read the answer, check the specification and send an enquiry without leaving the site.'],
    ['4. We made the pages easy to find and read', 'We wrote titles and descriptions in the words engineers search with, linked related products to each other, and organised pages by product type and application instead of by internal product names.'],
  ],
};

const QUESTIONS = {
  table: {
    head: ['What buyers ask', 'What a useful answer covers'],
    rows: [
      ['Which flow meter should I choose for my application?', 'The fluid, the flow range, accuracy, temperature and pressure, and how the reading will be used'],
      ['What details should I provide when requesting a flow meter?', 'A list the buyer can copy: fluid, flow and pressure range, temperature, accuracy, pipe size and connection'],
      ['What factors affect accuracy in flow measurement?', 'Straight pipe, air bubbles and solids, the wrong type of meter, wear and calibration'],
      ['How do I integrate flow meter data into my control systems?', 'The output signals available and what the plant needs on its side'],
      ['How can I achieve accurate measurement at very low flow rates and detect air leakages?', 'Which types of meter can read at the low end, and why others miss it'],
    ],
  },
};

const COPY_THIS = {
  steps: [
    'Pick your most profitable product, not your whole catalogue.',
    'Collect the questions buyers ask about it, from Search Console and from your sales team.',
    'Answer them on the product page, with sizes, limits and standards written as text.',
    'Add the datasheet, and a form that asks only for what you need to reply.',
    'Count enquiries every month, and note which page each one came from.',
    'Move to the next product when the first page is truly complete.',
  ],
};

const NEXT = {
  links: [
    ['/resources/search-console-regex-buyer-questions/', 'The six Search Console filters', 'Copy the kind of filters we use to find buyer questions.'],
    ['/resources/rfq-checklist-industrial-products/', 'RFQ checklist', 'What to ask before quoting a flow meter, a pipe or a flange.'],
    ['/services/industrial-seo/', 'Industrial SEO service', 'How we run this work for a manufacturer, month by month.'],
    ['/case-studies/sakshi-forge/', 'Sakshi Forge project', 'The same thinking applied to electropolished stainless pipes and tubes.'],
  ],
};

const CaseStudyIotaflow = () => (
  <div className="pt-32 bg-brand-offwhite font-sans text-brand-dark overflow-x-hidden">
    <section className="px-4 mb-20">
      <div className="max-w-6xl mx-auto">
        <Label>Industrial SEO case study</Label>
        <h1 className="text-[min(8vw,4.5rem)] font-[800] tracking-[-0.05em] mb-8 leading-[1.05] font-heading max-w-5xl">
          How to Generate <span className="text-brand-orange">Leads Online</span> for a Flow Meter Manufacturer
        </h1>
        <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-3xl mb-12">
          Iotaflow makes flow meters for industry. We began their SEO two years ago. Since then their website has brought in
          more than 300 enquiries, with an average order value above ₹2 lakh. This page explains what we did, what the
          numbers mean, and what you can copy.
        </p>
        <Byline className="-mt-6 mb-12" />
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {RESULTS.map(([number, label]) => (
            <div key={label} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col-reverse justify-end">
              <dt className="text-gray-600 text-sm font-medium mt-2">{label}</dt>
              <dd className="text-2xl md:text-3xl font-black text-brand-orange tracking-tight font-heading">{number}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <PageSection label="The client" title="A technical product with many right answers" white>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>
            Iotaflow Systems Pvt. Ltd. is an Indian flow meter manufacturer. Its range includes electromagnetic, ultrasonic,
            vortex, turbine and thermal mass flow meters. Its buyers work in areas such as water treatment, oil and gas, steam and industrial automation.
          </p>
          <p>
            No single flow meter suits every job. The right one depends on the fluid, the pipe, the flow range and what the
            reading is for. So a buyer has a lot to work out before asking anyone for a price.
          </p>
        </div>
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>
            That is the opportunity. An engineer choosing a meter looks up one question after another. The company that
            answers them clearly is already known by the time a quotation is needed.
          </p>
          <p>
            It also means broad words are a poor target. A person who searches only &quot;flow meter&quot; may be a student
            or just looking around. Someone who searches for a type, a size and an application has a job to do.
          </p>
        </div>
      </div>
    </PageSection>

    <PageSection label="The work" title="What we did" intro="Four things, repeated product by product. None of them is a trick, and none of them is quick.">
      <div className="bg-white rounded-3xl p-6 md:p-10 border border-gray-100 shadow-sm space-y-6">
        <Block item={METHOD} />
      </div>
    </PageSection>

    <PageSection
      label="The questions"
      title="What flow meter buyers want to know"
      intro="These are questions Iotaflow has answered on its own website. Your sales team could probably write a similar list for your products today."
      white
    >
      <Block item={QUESTIONS} />
    </PageSection>

    <PageSection label="The result" title="What the numbers mean">
      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>
            More than 300 enquiries in two years is an average of about 12 a month. For a shop selling low-cost items that would
            be a failure. For a manufacturer with an average order above ₹2 lakh, it is a steady flow of real opportunities.
          </p>
          <p>
            The traffic is small on purpose: around 70,000 impressions and 4,000 to 5,000 clicks in a year. The aim was never a
            large audience. It was the few thousand people who choose and buy flow meters.
          </p>
        </div>
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>
            <strong className="text-brand-dark">What the numbers do not say.</strong> An enquiry is not an order, and we do not
            claim that every one of the 300 became a customer. The order value is an average, so some orders are smaller and
            some are larger.
          </p>
          <p>
            Your result will differ. It depends on how many people search for your product, how strong your competitors are, how
            much you can tell buyers about it, and how fast your team replies.
          </p>
        </div>
      </div>
    </PageSection>

    <PageSection label="For your business" title="What you can copy" white>
      <div className="grid md:grid-cols-2 gap-10">
        <Block item={COPY_THIS} />
        <Block item={NEXT} />
      </div>
    </PageSection>

    <PageFaqs path="/case-studies/iotaflow/" />

    <section className="py-20 bg-[#0A0A0A] text-white">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-10 text-center md:text-left">
        <h2 className="text-3xl md:text-5xl font-[800] tracking-tight leading-[1.1] font-heading max-w-3xl">
          Which questions are <span className="text-brand-orange">your buyers asking?</span>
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

export default CaseStudyIotaflow;
