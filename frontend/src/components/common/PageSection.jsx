import { STATIC_PAGES } from '../../seo/config';

export const Label = ({ children }) => (
  <p className="text-brand-orange-text font-bold tracking-widest text-[16px] uppercase mb-6 flex items-center gap-4">
    <span className="w-12 h-[2px] bg-brand-orange"></span>
    {children}
  </p>
);

export const PageSection = ({ label, title, intro, white = false, children }) => (
  <section className={`px-4 py-20 ${white ? 'bg-white border-y border-gray-100' : ''}`}>
    <div className="max-w-6xl mx-auto">
      {label && <Label>{label}</Label>}
      <h2 className="text-3xl md:text-5xl font-bold font-heading leading-tight mb-6">{title}</h2>
      {intro && <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-3xl mb-10">{intro}</p>}
      {children}
    </div>
  </section>
);

// Questions come from STATIC_PAGES so the page and its structured data always match.
export const PageFaqs = ({ path, white = false }) => (
  <PageSection label="FAQ" title="Questions people ask us" white={white}>
    <div className="grid md:grid-cols-2 gap-6">
      {STATIC_PAGES[path].faqs.map(({ q, a }) => (
        <div key={q} className={`rounded-2xl p-6 border border-gray-100 ${white ? 'bg-brand-offwhite' : 'bg-white'}`}>
          <h3 className="font-bold text-brand-dark mb-2">{q}</h3>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{a}</p>
        </div>
      ))}
    </div>
  </PageSection>
);
