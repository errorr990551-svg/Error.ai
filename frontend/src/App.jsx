import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import AuditPopup from "./components/common/AuditPopup";
import SEOHead from "./components/seo/SEOHead";
import WhatsAppButton from "./components/common/WhatsAppButton";
import { RouteContext } from "./seo/RouteContext";
import { normalizePath } from "./seo/head";
import { loadRoute } from "./seo/route-data";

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

const RouteView = ({ route }) => {
  switch (route.kind) {
    case 'static': {
      const Page = STATIC_COMPONENTS[route.meta.path];
      return <Page />;
    }
    case 'tool':
      return <InteractiveToolRenderer route={route} />;
    case 'page':
      return <MasterPageRenderer route={route} />;
    default:
      return <NotFound />;
  }
};

const App = ({ initialRoute }) => {
  const path = normalizePath(useLocation().pathname);
  const [route, setRoute] = useState(initialRoute);

  // In-site click: fetch the next page's data. The current page stays up until it arrives.
  // No data (a 404, a server redirect, a lost connection): let the server answer the address.
  useEffect(() => {
    if (path === route.path) return;
    let left = false;
    loadRoute(path).then(
      (next) => !left && setRoute(next),
      () => !left && window.location.reload(),
    );
    return () => { left = true; };
  }, [path, route.path]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route.path]);

  return (
    <RouteContext.Provider value={route}>
      <div className="min-h-screen bg-brand-offwhite font-sans text-brand-dark selection:bg-brand-orange/20 selection:text-brand-orange">
        <SEOHead meta={route.meta} />
        <Navbar />
        <AuditPopup />
        <main>
          <RouteView key={route.path} route={route} />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </RouteContext.Provider>
  );
};

export default App;
