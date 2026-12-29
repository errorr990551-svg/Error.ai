// Renders a page's written content from src/data/pageContent.json.
import { Link } from 'react-router-dom';

const TEXT = 'text-gray-600 leading-relaxed text-sm sm:text-base';

// A body item is a paragraph (string) or one of:
//   { list: [] }  { steps: [] }  { code: '' }  { items: [[title, text]] }
//   { links: [[path, label, text]] }  { table: { head: [], rows: [[]] } }
export const Block = ({ item }) => {
  if (typeof item === 'string') return <p className={TEXT}>{item}</p>;
  if (item.list) {
    return (
      <ul className={`list-disc pl-5 space-y-2 ${TEXT}`}>
        {item.list.map((t) => <li key={t}>{t}</li>)}
      </ul>
    );
  }
  if (item.steps) {
    return (
      <ol className={`list-decimal pl-5 space-y-2 ${TEXT}`}>
        {item.steps.map((t) => <li key={t}>{t}</li>)}
      </ol>
    );
  }
  if (item.code) {
    return (
      <pre className="bg-gray-900 text-gray-100 rounded-xl p-4 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
        <code>{item.code}</code>
      </pre>
    );
  }
  if (item.items) {
    return item.items.map(([title, text]) => (
      <div key={title}>
        <h3 className="font-bold text-brand-dark mb-1">{title}</h3>
        <p className={TEXT}>{text}</p>
      </div>
    ));
  }
  if (item.links) {
    return (
      <ul className="space-y-4">
        {item.links.map(([path, label, text]) => (
          <li key={path}>
            <Link to={path} className="font-bold text-brand-dark underline underline-offset-4 decoration-brand-orange hover:no-underline">{label}</Link>
            <p className={TEXT}>{text}</p>
          </li>
        ))}
      </ul>
    );
  }
  if (item.table) {
    const { head, rows } = item.table;
    // On phones each row stacks, with the column heading above its cell, so nothing is cut off.
    return (
      <table className="w-full text-left text-sm text-gray-600 border-collapse max-sm:block">
        <thead className="max-sm:hidden">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="align-top font-bold text-brand-dark p-3 border-b-2 border-gray-200">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="max-sm:block">
          {rows.map((row) => (
            <tr key={row[0]} className="max-sm:block max-sm:py-3 border-b border-gray-200">
              {row.map((cell, i) => (
                <td
                  key={i}
                  data-label={head[i]}
                  className={`align-top leading-relaxed sm:p-3 max-sm:block ${i === 0 ? 'font-semibold text-brand-dark' : 'max-sm:mt-2 max-sm:before:block max-sm:before:text-xs max-sm:before:font-semibold max-sm:before:text-gray-500 max-sm:before:content-[attr(data-label)]'}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  return null;
};

const ContentBody = ({ content }) => (
  <>
    {content.sections.map((section) => (
      <section key={section.heading} className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
        <h2 className="text-xl font-bold text-brand-dark font-heading">{section.heading}</h2>
        {[].concat(section.body).map((item, i) => (
          <Block key={i} item={item} />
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
