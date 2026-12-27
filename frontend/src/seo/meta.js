// Route -> SEO metadata. Shared by the browser and the build-time prerender,
// so what crawlers get in the HTML matches what the app sets after it loads.
import pageMasterIndex from '../data/pageMasterIndex.json';
import pageContent from '../data/pageContent.json';
import {
  SITE_URL,
  BRAND,
  DEFAULT_TITLE,
  DEFAULT_DESCRIPTION,
  LOGO_PATH,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  BUSINESS,
  STATIC_PAGES,
  REDIRECTS,
} from './config.js';

export const normalizePath = (pathname = '/') => {
  const p = pathname.split(/[?#]/)[0] || '/';
  return p.endsWith('/') ? p : `${p}/`;
};

export const absoluteUrl = (path) => `${SITE_URL}${path}`;

const withBrand = (title) => (title && title.includes(BRAND) ? title : `${title} | ${BRAND}`);

// Every path the app can render (anything else is a 404).
export const isKnownPath = (path) => Boolean(STATIC_PAGES[path] || pageMasterIndex[path]);

// A data-driven page is only published (indexable, in the sitemap) once it has
// real written content in src/data/pageContent.json. Until then it is noindex.
export const hasContent = (path) => Boolean(pageContent[path]?.sections?.length);
export const getContent = (path) => pageContent[path] || null;

// Indexable = a hand-built page or a data page with written content. Links,
// breadcrumbs and the sitemap only ever point at these.
export const isIndexable = (path) => Boolean(STATIC_PAGES[path] || (pageMasterIndex[path] && hasContent(path)));

export const getPageData = (path) => pageMasterIndex[path] || null;

// "Internal Links Out" in the master sheet mixes real paths with planning notes
// ("nearby city pages"). Only real, indexable pages become links, and old URLs
// are swapped for the page they redirect to.
export const resolveInternalLinks = (raw, currentPath) =>
  (raw || '')
    .split(';')
    .map((s) => s.trim())
    .filter((s) => s.startsWith('/'))
    .map(normalizePath)
    .map((p) => REDIRECTS[p] || p)
    .filter((p, i, all) => p !== currentPath && all.indexOf(p) === i && isIndexable(p))
    .map((p) => ({ path: p, page: getPageData(p) || (STATIC_PAGES[p] && { H1: STATIC_PAGES[p].title.replace(/ \| Errorr$/, '') }) }))
    .filter(({ page }) => page)
    .map(({ path, page }) => ({ path, label: page.H1 || page['Title Tag'] }));

const ACRONYMS = { b2b: 'B2B', seo: 'SEO', abm: 'ABM', cnc: 'CNC', faq: 'FAQ', uae: 'UAE', usa: 'USA', uk: 'UK' };
const humanize = (segment) =>
  segment
    .split('-')
    .map((w) => ACRONYMS[w] || w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

// Breadcrumb trail; only segments that are indexable pages get a link.
export const breadcrumbTrail = (path) => {
  const parts = path.split('/').filter(Boolean);
  let acc = '';
  return parts
    .map((part, idx) => {
      acc += `/${part}`;
      const crumbPath = `${acc}/`;
      const isLast = idx === parts.length - 1;
      const page = STATIC_PAGES[crumbPath] || pageMasterIndex[crumbPath];
      const label = isLast && page?.H1 ? page.H1 : humanize(part);
      return { part, label, path: isIndexable(crumbPath) ? crumbPath : null, isLast };
    })
    // "/for/" in /services/x/for/vertical/ is a connector, not a page.
    .filter((c) => c.isLast || c.path || c.part !== 'for')
    .map(({ label, path }) => ({ label, path }));
};

const organization = () => {
  const org = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: BRAND,
    url: `${SITE_URL}/`,
    logo: absoluteUrl(LOGO_PATH),
  };
  if (BUSINESS.legalName) org.legalName = BUSINESS.legalName;
  if (BUSINESS.telephone) org.telephone = BUSINESS.telephone;
  if (BUSINESS.email) org.email = BUSINESS.email;
  if (BUSINESS.founder) org.founder = { '@type': 'Person', name: BUSINESS.founder };
  if (BUSINESS.numberOfEmployees) org.numberOfEmployees = { '@type': 'QuantitativeValue', value: BUSINESS.numberOfEmployees };
  if (BUSINESS.telephone || BUSINESS.email) {
    org.contactPoint = { '@type': 'ContactPoint', contactType: 'sales', areaServed: 'IN', availableLanguage: ['en', 'hi'] };
    if (BUSINESS.telephone) org.contactPoint.telephone = BUSINESS.telephone;
    if (BUSINESS.email) org.contactPoint.email = BUSINESS.email;
  }
  if (BUSINESS.address) org.address = { '@type': 'PostalAddress', ...BUSINESS.address };
  if (BUSINESS.sameAs.length) org.sameAs = BUSINESS.sameAs;
  return org;
};

const breadcrumbSchema = (path) => {
  const items = [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` }];
  breadcrumbTrail(path)
    .filter((c) => c.path)
    .forEach((c) => items.push({ '@type': 'ListItem', position: items.length + 1, name: c.label, item: absoluteUrl(c.path) }));
  return items.length > 1 ? { '@type': 'BreadcrumbList', itemListElement: items } : null;
};

// Structured data only describes things that are really on the page.
const buildSchemas = ({ path, title, description, types, pageData, content }) => {
  const graph = [];
  if (types.includes('Organization')) graph.push(organization());
  if (types.includes('WebSite')) {
    graph.push({ '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: BRAND, url: `${SITE_URL}/`, publisher: { '@id': `${SITE_URL}/#organization` } });
  }
  if (types.includes('Service') && pageData) {
    graph.push({
      '@type': 'Service',
      name: pageData.H1 || title,
      description,
      url: absoluteUrl(path),
      areaServed: pageData['Area Served'] ? { '@type': 'City', name: pageData['Area Served'] } : 'IN',
      provider: { '@type': 'Organization', name: BRAND, url: `${SITE_URL}/` },
    });
  }
  // FAQ markup only when the page shows real questions and answers.
  if (content?.faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: content.faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    });
  }
  if (path !== '/') {
    const crumbs = breadcrumbSchema(path);
    if (crumbs) graph.push(crumbs);
  }
  return graph.length ? { '@context': 'https://schema.org', '@graph': graph } : null;
};

/**
 * Resolve everything the app and the prerender need to know about a URL.
 * kind: 'static' | 'hub' | 'tool' | 'page' | 'notfound'
 */
export const HUB_PATHS = ['/industries/', '/locations/', '/export-markets/', '/compare/', '/case-studies/', '/pricing/', '/tools/'];

export const resolveRoute = (pathname) => {
  const path = normalizePath(pathname);

  if (STATIC_PAGES[path]) {
    const s = STATIC_PAGES[path];
    return {
      kind: 'static',
      path,
      meta: {
        path,
        title: s.title,
        description: s.description,
        ogType: s.ogType || 'website',
        noindex: false,
        schema: buildSchemas({ path, title: s.title, description: s.description, types: s.schemaTypes || [], content: s.faqs ? { faqs: s.faqs } : null }),
      },
    };
  }

  const pageData = pageMasterIndex[path];
  if (!pageData) {
    return {
      kind: 'notfound',
      path,
      meta: { path, title: `Page not found | ${BRAND}`, description: DEFAULT_DESCRIPTION, noindex: true, canonical: false, schema: null },
    };
  }

  const content = getContent(path);
  const published = hasContent(path);
  const title = withBrand(content?.title || pageData['Title Tag'] || DEFAULT_TITLE);
  const description = content?.description || pageData['Meta Description'] || DEFAULT_DESCRIPTION;
  const types = (pageData.Schema || '').split('+').map((t) => t.trim());
  let kind = 'page';
  if (path.startsWith('/tools/')) kind = 'tool';
  else if (HUB_PATHS.includes(path)) kind = 'hub';

  return {
    kind,
    path,
    pageData,
    content,
    meta: {
      path,
      title,
      description,
      ogType: types.includes('Article') ? 'article' : 'website',
      noindex: !published,
      schema: published ? buildSchemas({ path, title, description, types, pageData, content }) : null,
    },
  };
};

// Head tags as a list of plain descriptors, rendered to DOM (browser) or HTML (prerender).
export const headTags = (meta) => {
  const url = absoluteUrl(meta.path);
  const image = absoluteUrl(meta.image || DEFAULT_OG_IMAGE);
  const tags = [
    { tag: 'meta', attrs: { name: 'description', content: meta.description } },
    { tag: 'meta', attrs: { name: 'robots', content: meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large' } },
    { tag: 'meta', attrs: { property: 'og:type', content: meta.ogType || 'website' } },
    { tag: 'meta', attrs: { property: 'og:site_name', content: BRAND } },
    { tag: 'meta', attrs: { property: 'og:locale', content: 'en_IN' } },
    { tag: 'meta', attrs: { property: 'og:title', content: meta.title } },
    { tag: 'meta', attrs: { property: 'og:description', content: meta.description } },
    { tag: 'meta', attrs: { property: 'og:image', content: image } },
    ...(meta.image ? [] : [
      { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
      { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
      { tag: 'meta', attrs: { property: 'og:image:alt', content: DEFAULT_OG_IMAGE_ALT } },
    ]),
    { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    { tag: 'meta', attrs: { name: 'twitter:title', content: meta.title } },
    { tag: 'meta', attrs: { name: 'twitter:description', content: meta.description } },
    { tag: 'meta', attrs: { name: 'twitter:image', content: image } },
  ];
  if (meta.canonical !== false) {
    tags.push({ tag: 'link', attrs: { rel: 'canonical', href: url } });
    tags.push({ tag: 'meta', attrs: { property: 'og:url', content: url } });
  }
  return tags;
};

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// JSON-LD inside <script>: stop "</script>" breaking out of the tag.
export const serializeSchema = (schema) => JSON.stringify(schema).replace(/</g, '\\u003c');

export const renderHeadHtml = (meta) => {
  const lines = [`<title>${escapeHtml(meta.title)}</title>`];
  for (const { tag, attrs } of headTags(meta)) {
    const a = Object.entries(attrs).map(([k, v]) => `${k}="${escapeHtml(v)}"`).join(' ');
    lines.push(`<${tag} data-seo ${a} />`);
  }
  if (meta.schema) {
    lines.push(`<script type="application/ld+json" data-seo>${serializeSchema(meta.schema)}</script>`);
  }
  return lines.join('\n    ');
};
