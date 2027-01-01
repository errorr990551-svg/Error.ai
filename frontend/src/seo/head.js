// URL and <head> helpers shared by the browser and the build. Must not import the
// page data in src/data: that would put every page's text in the JavaScript file.
import { SITE_URL, BRAND, DEFAULT_OG_IMAGE, DEFAULT_OG_IMAGE_ALT } from './config.js';

export const normalizePath = (pathname = '/') => {
  const p = pathname.split(/[?#]/)[0] || '/';
  return p.endsWith('/') ? p : `${p}/`;
};

export const absoluteUrl = (path) => `${SITE_URL}${path}`;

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
