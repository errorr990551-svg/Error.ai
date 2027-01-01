// Build step: render every published page to static HTML (real content + correct <head>),
// with its data.json for in-site clicks, then write 404.html and sitemap.xml.
// Run after `vite build` and `vite build --ssr` (see package.json "build").
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverEntry = path.join(root, 'dist-server', 'entry-server.js');

const { render, resolveRoute, renderHeadHtml, serializeSchema, PUBLISHED_PATHS, UNPUBLISHED_PATHS, SITE_URL, REDIRECTS } = await import(
  pathToFileURL(serverEntry).href
);

// dist/index.html is overwritten with the prerendered home page, so keep the
// untouched template in node_modules/.cache so this script can be re-run.
const SLOTS = ['<!--seo-head-->', '<!--app-html-->', '<!--page-data-->'];
const hasSlots = (html) => SLOTS.every((slot) => html.includes(slot));
const templateCopy = path.join(root, 'node_modules', '.cache', 'prerender-template.html');
fs.mkdirSync(path.dirname(templateCopy), { recursive: true });
let template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (hasSlots(template)) fs.writeFileSync(templateCopy, template);
else if (fs.existsSync(templateCopy)) template = fs.readFileSync(templateCopy, 'utf8');
if (!hasSlots(template)) {
  throw new Error(`dist/index.html is missing one of ${SLOTS.join(' ')}; run the full build`);
}

const renderPage = (url, dates) => {
  const route = resolveRoute(url, dates);
  const json = serializeSchema(route);
  const html = template
    .replace('<!--seo-head-->', () => renderHeadHtml(route.meta))
    .replace('<!--app-html-->', () => render(route))
    .replace('<!--page-data-->', () => `<script type="application/json" id="page-data">${json}</script>`);
  return { json, html };
};

const write = (rel, html) => {
  const file = path.join(dist, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
};

// <lastmod> for the sitemap: the date a page's visible text last changed, not the
// build date. src/data/lastmod.json keeps a hash of each page's <main> text; when
// the text changes, the page gets today's date. Markup-only changes (classes, heading
// tags, the header or footer) and the byline's dates don't count. "published" is the day a
// page first appeared; guides and case studies show both dates. Commit the updated file.
const lastmodFile = path.join(root, 'src', 'data', 'lastmod.json');
const lastmod = fs.existsSync(lastmodFile) ? JSON.parse(fs.readFileSync(lastmodFile, 'utf8')) : {};
const today = new Date().toISOString().slice(0, 10);
const mainTextHash = (html) => {
  const main = (html.match(/<main[\s\S]*<\/main>/) || [html])[0];
  const text = main
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<p data-byline[\s\S]*?<\/p>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return crypto.createHash('sha1').update(text).digest('hex').slice(0, 16);
};

for (const url of PUBLISHED_PATHS) {
  const hash = mainTextHash(renderPage(url, lastmod[url]).html);
  if (!lastmod[url]) lastmod[url] = { published: today, lastmod: today, hash };
  else if (lastmod[url].hash !== hash) Object.assign(lastmod[url], { lastmod: today, hash });
  const { json, html } = renderPage(url, lastmod[url]);
  write(path.join(url, 'index.html'), html);
  write(path.join(url, 'data.json'), json);
}
for (const url of Object.keys(lastmod)) if (!PUBLISHED_PATHS.includes(url)) delete lastmod[url];
const sortedLastmod = Object.fromEntries(Object.keys(lastmod).sort().map((k) => [k, lastmod[k]]));
fs.writeFileSync(lastmodFile, JSON.stringify(sortedLastmod, null, 1) + '\n');

// The FTP upload can delete files on the server but fails on folders ("550 No such file"),
// so a folder that has ever been live stays in dist. Unpublished pages get an empty one,
// which .htaccess answers with the 404 page.
for (const url of UNPUBLISHED_PATHS) fs.mkdirSync(path.join(dist, url), { recursive: true });

// Redirected paths: .htaccess sends a 301 first. This page is only a fallback.
for (const [from, to] of Object.entries(REDIRECTS)) {
  const target = `${SITE_URL}${to}`;
  write(
    path.join(from, 'index.html'),
    `<!DOCTYPE html><html lang="en-IN"><head><meta charset="utf-8"><title>Redirecting…</title>` +
      `<meta name="robots" content="noindex"><link rel="canonical" href="${target}">` +
      `<meta http-equiv="refresh" content="0; url=${to}"></head>` +
      `<body><a href="${to}">Continue to ${target}</a></body></html>\n`,
  );
}

// Served by the host (Cloudflare Pages, Netlify, etc.) with a real 404 status.
write('404.html', renderPage('/__not-found__/').html);

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...PUBLISHED_PATHS.map((u) => `  <url><loc>${SITE_URL}${u}</loc><lastmod>${lastmod[u].lastmod}</lastmod></url>`),
  '</urlset>',
  '',
].join('\n');
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);

console.log(
  `Prerendered ${PUBLISHED_PATHS.length} pages + 404.html, all in the sitemap. ` +
    `${UNPUBLISHED_PATHS.length} unwritten pages are not online until they have content in src/data/pageContent.json.`
);
