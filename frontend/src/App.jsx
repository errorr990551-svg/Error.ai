import { Navigate, useLocation } from 'react-router-dom';
import { useEffect, useMemo } from 'react';
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import AuditPopup from "./components/common/AuditPopup";
import SEOHead from "./components/seo/SEOHead";
import WhatsAppButton from "./components/common/WhatsAppButton";
import { REDIRECTS } from "./seo/config";
import { resolveRoute } from "./seo/meta";

// Static Pages
import Home from "./pages/Home";
import FreeAudit from "./pages/FreeAudit";
import Services from "./pages/Services";
import About from "./pages/About";
import CaseStudyIotaflow from "./pages/CaseStudyIotaflow";
import CaseStudySakshiForge from "./pages/CaseStudySakshiForge";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";

// Data-driven renderers
import MasterPageRenderer from "./pages/MasterPageRenderer";
import HubPageRenderer from "./pages/HubPageRenderer";
import InteractiveToolRenderer from "./pages/InteractiveToolRenderer";

const STATIC_COMPONENTS = {
  '/': Home,
  '/about/': About,
  '/services/': Services,
  '/case-studies/iotaflow/': CaseStudyIotaflow,
  '/case-studies/sakshi-forge/': CaseStudySakshiForge,
  '/free-audit/': FreeAudit,
  '/privacy-policy/': PrivacyPolicy,
};

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const RouteView = ({ route }) => {
  if (REDIRECTS[route.path]) return <Navigate to={REDIRECTS[route.path]} replace />;
  switch (route.kind) {
    case 'static': {
      const Page = STATIC_COMPONENTS[route.path];
      return <Page />;
    }
    case 'hub':
      return <HubPageRenderer route={route} />;
    case 'tool':
      return <InteractiveToolRenderer route={route} />;
    case 'page':
      return <MasterPageRenderer route={route} />;
    default:
      return <NotFound />;
  }
};

const App = () => {
  const { pathname } = useLocation();
  const route = useMemo(() => resolveRoute(pathname), [pathname]);

  return (
    <div className="min-h-screen bg-brand-offwhite font-sans text-brand-dark selection:bg-brand-orange/20 selection:text-brand-orange">
      <SEOHead meta={route.meta} />
      <ScrollToTop />
      <Navbar />
      <AuditPopup />
      <main>
        <RouteView key={route.path} route={route} />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;
