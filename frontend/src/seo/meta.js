// Path -> everything a page shows (metadata, breadcrumbs, links, content). Used at build time
// by scripts/prerender.mjs and in `npm run dev`. The browser never loads this file or the
// page data: each page gets its own route from the build (see route-data.js).
import pageMasterIndex from '../data/pageMasterIndex.json';
import pageContent from '../data/pageContent.json';
import { absoluteUrl, normalizePath } from './head.js';
import {
  SITE_URL,
  BRAND,
  DEFAULT_TITLE,
  DEFAULT_DESCRIPTION,
  LOGO_PATH,
  BUSINESS,
  STATIC_PAGES,
  REDIRECTS,
} from './config.js';

const withBrand = (title) => (title && title.includes(BRAND) ? title : `${title} | ${BRAND}`);

// A data page goes online only once it has real written content in pageContent.json.
// Links, breadcrumbs and the sitemap only ever point at published pages.
const isPublished = (path) => Boolean(STATIC_PAGES[path] || (pageMasterIndex[path] && pageContent[path]?.sections?.length));
const dataPaths = Object.keys(pageMasterIndex).filter((p) => !STATIC_PAGES[p] && !REDIRECTS[p]);
export const PUBLISHED_PATHS = [...Object.keys(STATIC_PAGES), ...dataPaths.filter(isPublished)];
export const UNPUBLISHED_PATHS = dataPaths.filter((p) => !isPublished(p));

// "Internal Links Out" in the master sheet mixes real paths with planning notes
// ("nearby city pages"). Only published pages become links, and old URLs
// are swapped for the page they redirect to.
const resolveInternalLinks = (raw, currentPath) =>
  (raw || '')
    .split(';')
    .map((s) => s.trim())
    .filter((s) => s.startsWith('/'))
    .map(normalizePath)
    .map((p) => REDIRECTS[p] || p)
    .filter((p, i, all) => p !== currentPath && all.indexOf(p) === i && isPublished(p))
    .map((p) => ({ path: p, label: pageMasterIndex[p]?.H1 || STATIC_PAGES[p].title.replace(/ \| Errorr$/, '') }));

const ACRONYMS = { b2b: 'B2B', seo: 'SEO', abm: 'ABM', cnc: 'CNC', faq: 'FAQ', uae: 'UAE', usa: 'USA', uk: 'UK' };
const humanize = (segment) =>
  segment
    .split('-')
    .map((w) => ACRONYMS[w] || w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

// Breadcrumb trail; only segments that are published pages get a link.
const breadcrumbTrail = (path) => {
  const parts = path.split('/').filter(Boolean);
  let acc = '';
  return parts
    .map((part, idx) => {
      acc += `/${part}`;
      const crumbPath = `${acc}/`;
      const isLast = idx === parts.length - 1;
      const page = STATIC_PAGES[crumbPath] || pageMasterIndex[crumbPath];
      const label = isLast && page?.H1 ? page.H1 : humanize(part);
      return { part, label, path: isPublished(crumbPath) ? crumbPath : null, isLast };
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
const buildSchemas = ({ path, title, description, types, pageData, content, article }) => {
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
  if (article?.updated) {
    const publisher = { '@type': 'Organization', name: BRAND, url: `${SITE_URL}/about/`, logo: absoluteUrl(LOGO_PATH) };
    graph.push({
      '@type': 'Article',
      headline: title.replace(/ \| Errorr$/, ''),
      description,
      mainEntityOfPage: absoluteUrl(path),
      ...(article.published && { datePublished: article.published }),
      dateModified: article.updated,
      author: publisher,
      publisher,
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

// Everything one page shows, as plain data the build can write into the HTML.
// kind: 'static' (hand-built component) | 'tool' | 'page' | 'notfound'
// dates: { published, lastmod } from src/data/lastmod.json, shown on guides and case studies.
export const resolveRoute = (pathname, dates) => {
  const path = normalizePath(pathname);
  if (!isPublished(path)) {
    return {
      kind: 'notfound',
      path,
      crumbs: [],
      meta: { path, title: `Page not found | ${BRAND}`, description: DEFAULT_DESCRIPTION, noindex: true, canonical: false, schema: null },
    };
  }

  const s = STATIC_PAGES[path];
  const pageData = s ? null : pageMasterIndex[path];
  const content = s ? s : pageContent[path];
  const title = s ? s.title : withBrand(content.title || pageData['Title Tag'] || DEFAULT_TITLE);
  const description = content.description || pageData?.['Meta Description'] || DEFAULT_DESCRIPTION;
  const types = s ? s.schemaTypes || [] : (pageData.Schema || '').split('+').map((t) => t.trim());
  const ogType = s?.ogType || (types.includes('Article') ? 'article' : 'website');
  const article = ogType === 'article' ? { published: dates?.published, updated: dates?.lastmod } : null;

  return {
    kind: s ? 'static' : path.startsWith('/tools/') ? 'tool' : 'page',
    path,
    crumbs: breadcrumbTrail(path),
    article,
    ...(!s && {
      h1: pageData.H1,
      cta: pageData['Primary CTA'],
      links: resolveInternalLinks(content.links.join(';'), path),
      content: { intro: content.intro, sections: content.sections, faqs: content.faqs },
    }),
    meta: { path, title, description, ogType, noindex: false, schema: buildSchemas({ path, title, description, types, pageData, content, article }) },
  };
};
