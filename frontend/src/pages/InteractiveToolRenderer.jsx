import { useState } from 'react';
import Breadcrumbs from '../components/seo/Breadcrumbs';
import ContentBody from '../components/seo/ContentBody';
import AuditForm from '../components/common/AuditForm';
import CostPerEnquiryCalculator from '../components/tools/CostPerEnquiryCalculator';
import { trackToolUse } from '../utils/analytics';
import { Link } from 'react-router-dom';
import { resolveInternalLinks } from '../seo/meta';
import { Sparkles } from 'lucide-react';

const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

// Simple what-if model for the other tools: every assumption is the visitor's own input.
const EnquiryGrowthCalculator = () => {
  const [orderValue, setOrderValue] = useState(200000);
  const [enquiries, setEnquiries] = useState(10);
  const [winRate, setWinRate] = useState(10);
  const [margin, setMargin] = useState(25);
  const [extra, setExtra] = useState(5);

  const extraOrders = extra * (winRate / 100);
  const extraProfitYear = extraOrders * orderValue * (margin / 100) * 12;

  const sliders = [
    ['Average order value', orderValue, setOrderValue, 50000, 5000000, 50000, inr(orderValue)],
    ['Current enquiries per month', enquiries, setEnquiries, 1, 200, 1, `${enquiries}`],
    ['Enquiry-to-order rate (%)', winRate, setWinRate, 1, 60, 1, `${winRate}%`],
    ['Gross margin (%)', margin, setMargin, 5, 60, 5, `${margin}%`],
    ['Extra enquiries per month (your estimate)', extra, setExtra, 1, 100, 1, `+${extra}`],
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        {sliders.map(([label, value, set, min, max, step, shown]) => (
          <label key={label} className="block">
            <div className="flex justify-between text-sm mb-2">
              <span className="font-semibold text-brand-dark">{label}</span>
              <span className="font-bold text-brand-orange">{shown}</span>
            </div>
            <input
              type="range" min={min} max={max} step={step} value={value}
              onChange={(e) => { set(Number(e.target.value)); trackToolUse('Enquiry growth calculator', { field: label }); }}
              className="w-full accent-brand-orange"
            />
          </label>
        ))}
      </div>
      <div className="bg-brand-dark text-white rounded-3xl p-6 sm:p-8 shadow-xl" aria-live="polite">
        <h2 className="text-lg font-bold font-heading mb-6">What those extra enquiries are worth</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-gray-900 rounded-2xl">
            <div className="text-xs text-gray-400">Extra orders per month</div>
            <div className="text-2xl font-black mt-1">{extraOrders.toFixed(1)}</div>
          </div>
          <div className="p-4 bg-gray-900 rounded-2xl">
            <div className="text-xs text-gray-400">Extra gross profit per year</div>
            <div className="text-2xl font-black mt-1">{inr(extraProfitYear)}</div>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-6 leading-relaxed">
          Based only on the numbers you enter. Current monthly enquiries: {enquiries}; with the extra: {enquiries + extra}.
        </p>
      </div>
    </div>
  );
};

const CALCULATORS = {
  '/tools/cost-per-enquiry-calculator/': CostPerEnquiryCalculator,
};

const InteractiveToolRenderer = ({ route }) => {
  const { pageData, content, path } = route;
  const Calculator = CALCULATORS[path] || EnquiryGrowthCalculator;
  const links = resolveInternalLinks(content?.links ? content.links.join(';') : pageData['Internal Links Out'], path);

  return (
    <div className="pt-24 bg-brand-offwhite font-sans text-brand-dark min-h-screen overflow-x-hidden">
      <Breadcrumbs />

      <section className="px-4 py-16 mb-12 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 text-brand-orange text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-4 h-4" /> Free tool · no signup
          </div>
          <h1 className="text-[min(7vw,1.875rem)] sm:text-5xl font-black text-brand-dark tracking-tight leading-tight mb-4 font-heading">
            {pageData.H1 || pageData['Title Tag']}
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            {content?.intro || pageData['Meta Description']}
          </p>
        </div>
      </section>

      <section className="px-4 max-w-6xl mx-auto mb-16">
        <Calculator />
      </section>

      <section className="px-4 pb-16 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-8">
          {content && <ContentBody content={content} />}
          {links.length > 0 && (
            <nav aria-label="Related pages" className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
              <h2 className="text-sm font-bold text-brand-dark mb-3 font-heading">Related pages</h2>
              <ul className="flex flex-wrap gap-2">
                {links.map((l) => (
                  <li key={l.path}>
                    <Link to={l.path} className="inline-block px-3.5 py-1.5 bg-brand-offwhite hover:bg-brand-orange hover:text-white border border-gray-200 rounded-xl text-xs font-semibold transition-all">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
        <aside className="lg:col-span-5">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl sticky top-28 border border-gray-100">
            <h2 className="text-2xl font-bold text-brand-dark mb-2 font-heading">Get a human review of your numbers</h2>
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">
              Send us your numbers and we&apos;ll tell you which channel to grow and which to cut, in a free 30-minute call.
            </p>
            <AuditForm />
          </div>
        </aside>
      </section>
    </div>
  );
};

export default InteractiveToolRenderer;
