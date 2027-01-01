import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '../components/seo/Breadcrumbs';
import AuditForm from '../components/common/AuditForm';
import Byline from '../components/seo/Byline';
import ContentBody from '../components/seo/ContentBody';

const MasterPageRenderer = ({ route }) => {
  const { h1, cta, content, links } = route;

  return (
    <div className="pt-24 bg-brand-offwhite font-sans text-brand-dark overflow-x-hidden min-h-screen">
      <Breadcrumbs />

      <section className="px-4 py-16 mb-12 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-[min(7vw,1.875rem)] md:text-5xl font-black text-brand-dark mb-6 leading-tight font-heading tracking-tight">
            {h1}
          </h1>
          <p className="text-gray-600 text-base md:text-lg max-w-3xl leading-relaxed font-medium">
            {content.intro}
          </p>
          <Byline className="mt-6" />
        </div>
      </section>

      <section className="px-4 py-8 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-8">
          <ContentBody content={content} />

          {links.length > 0 && (
            <nav aria-label="Related pages" className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
              <h2 className="text-sm font-bold text-brand-dark mb-3 font-heading">Related pages</h2>
              <ul className="flex flex-wrap gap-2">
                {links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-brand-offwhite hover:bg-brand-orange-button hover:text-white text-brand-dark border border-gray-200 rounded-xl text-xs font-semibold transition-all"
                    >
                      {link.label} <ArrowRight className="w-3 h-3" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        <aside className="lg:col-span-5">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl sticky top-28 border border-gray-100">
            <h2 className="text-2xl font-bold text-brand-dark mb-2 font-heading">
              {cta || 'Book a Free Audit'}
            </h2>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              A 30-minute review of your website, search visibility and enquiry flow.
            </p>
            <AuditForm />
          </div>
        </aside>
      </section>
    </div>
  );
};

export default MasterPageRenderer;
