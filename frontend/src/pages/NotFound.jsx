import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="pt-40 pb-32 px-4 bg-brand-offwhite min-h-screen">
    <div className="max-w-2xl mx-auto text-center">
      <p className="text-brand-orange-text font-bold tracking-widest text-xs uppercase mb-4">404</p>
      <h1 className="text-4xl md:text-6xl font-[800] text-brand-dark tracking-tight mb-6 font-heading">
        This page doesn&apos;t exist.
      </h1>
      <p className="text-gray-600 mb-10">
        The link may be old or mistyped. Try one of these instead.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link to="/" className="px-5 py-3 bg-brand-dark text-white rounded-xl font-bold text-sm">Home</Link>
        <Link to="/services/" className="px-5 py-3 bg-white border border-gray-200 rounded-xl font-bold text-sm">Services</Link>
        <Link to="/free-audit/" className="px-5 py-3 bg-white border border-gray-200 rounded-xl font-bold text-sm">Free audit</Link>
      </div>
    </div>
  </div>
);

export default NotFound;
