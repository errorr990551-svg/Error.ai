import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { RouteContext } from '../../seo/RouteContext';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const Day = ({ date }) => {
  const [y, m, d] = date.split('-').map(Number);
  return <time dateTime={date}>{`${d} ${MONTHS[m - 1]} ${y}`}</time>;
};

// Who wrote a guide or case study, and when. The dates match its Article structured data.
// data-byline: scripts/prerender.mjs leaves this line out when it checks whether a page's text changed.
const Byline = ({ className = '' }) => {
  const { article } = useContext(RouteContext);
  if (!article?.updated) return null;
  const { published, updated } = article;
  return (
    <p data-byline className={`text-sm text-gray-600 ${className}`}>
      By the <Link to="/about/" className="font-semibold text-brand-dark underline underline-offset-4">Errorr team</Link>
      {published && <> · Published <Day date={published} /></>}
      {updated !== published && <> · Updated <Day date={updated} /></>}
    </p>
  );
};

export default Byline;
