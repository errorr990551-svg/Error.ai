import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { RouteContext } from '../../seo/RouteContext';

const Breadcrumbs = () => {
  const { crumbs: items } = useContext(RouteContext);
  if (items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="border-b border-gray-200 text-sm py-3 px-4 sm:px-8">
      <ol className="flex flex-wrap items-center gap-2 max-w-7xl mx-auto text-gray-600">
        <li className="inline-flex items-center">
          <Link to="/" className="inline-flex items-center hover:text-brand-orange-text transition-colors">
            <Home className="w-4 h-4 mr-1" />
            Home
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="inline-flex items-center gap-2">
              <ChevronRight className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
              {isLast ? (
                <span className="text-brand-dark font-medium truncate max-w-[250px] sm:max-w-md" aria-current="page">
                  {item.label}
                </span>
              ) : item.path ? (
                <Link to={item.path} className="hover:text-brand-orange-text transition-colors truncate max-w-[180px]">
                  {item.label}
                </Link>
              ) : (
                <span className="truncate max-w-[180px]">{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
