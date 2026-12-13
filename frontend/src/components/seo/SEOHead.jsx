import { useEffect } from 'react';
import { headTags, serializeSchema } from '../../seo/meta';

// Keeps <head> in sync on client-side navigation. The same tags are written
// into the static HTML at build time by scripts/prerender.mjs.
const SEOHead = ({ meta }) => {
  useEffect(() => {
    if (!meta) return;
    document.title = meta.title;
    document.head.querySelectorAll('[data-seo]').forEach((el) => {
      if (el.tagName !== 'TITLE') el.remove();
    });
    for (const { tag, attrs } of headTags(meta)) {
      const el = document.createElement(tag);
      el.setAttribute('data-seo', '');
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      document.head.appendChild(el);
    }
    if (meta.schema) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo', '');
      script.text = serializeSchema(meta.schema);
      document.head.appendChild(script);
    }
  }, [meta]);

  return null;
};

export default SEOHead;
