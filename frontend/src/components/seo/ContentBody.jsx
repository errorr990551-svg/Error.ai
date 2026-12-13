// Renders a page's written content from src/data/pageContent.json.
const ContentBody = ({ content }) => (
  <>
    {content.sections.map((section) => (
      <section key={section.heading} className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
        <h2 className="text-xl font-bold text-brand-dark font-heading">{section.heading}</h2>
        {[].concat(section.body).map((para, i) => (
          <p key={i} className="text-gray-600 leading-relaxed text-sm sm:text-base">{para}</p>
        ))}
      </section>
    ))}
    {content.faqs?.length > 0 && (
      <section className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm">
        <h2 className="text-xl font-bold text-brand-dark font-heading mb-4">Frequently asked questions</h2>
        {content.faqs.map(({ q, a }) => (
          <div key={q} className="mb-5">
            <h3 className="font-bold text-brand-dark mb-1">{q}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
          </div>
        ))}
      </section>
    )}
  </>
);

export default ContentBody;
