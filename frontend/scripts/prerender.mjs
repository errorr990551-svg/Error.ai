// Build step: render every route to static HTML (real content + correct <head>),
// write 404.html, and generate sitemap.xml from indexable pages only.
// Run after `vite build` and `vite build --ssr` (see package.json "build").
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverEntry = path.join(root, 'dist-server', 'entry-server.js');

const { render, resolveRoute, renderHeadHtml, STATIC_PAGES, SITE_URL, REDIRECTS, pageMasterIndex } = await import(
  pathToFileURL(serverEntry).href
);

// dist/index.html is overwritten with the prerendered home page, so keep the
// untouched template in node_modules/.cache so this script can be re-run.
const hasSlots = (html) => html.includes('<!--seo-head-->') && html.includes('<!--app-html-->');
const templateCopy = path.join(root, 'node_modules', '.cache', 'prerender-template.html');
fs.mkdirSync(path.dirname(templateCopy), { recursive: true });
let template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (hasSlots(template)) fs.writeFileSync(templateCopy, template);
else if (fs.existsSync(templateCopy)) template = fs.readFileSync(templateCopy, 'utf8');
if (!hasSlots(template)) {
  throw new Error('dist/index.html is missing the <!--seo-head--> or <!--app-html--> placeholder; run the full build');
}

const renderPage = (url) => {
  const route = resolveRoute(url);
  const html = template
    .replace('<!--seo-head-->', renderHeadHtml(route.meta))
    .replace('<!--app-html-->', render(url));
  return { route, html };
};

const write = (rel, html) => {
  const file = path.join(dist, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
};

const paths = [...new Set([...Object.keys(STATIC_PAGES), ...Object.keys(pageMasterIndex)])].filter((p) => !REDIRECTS[p]);
const indexable = [];

for (const url of paths) {
  const { route, html } = renderPage(url);
  write(url === '/' ? 'index.html' : path.join(url, 'index.html'), html);
  if (!route.meta.noindex) indexable.push(url);
}

// Redirected paths: .htaccess sends a 301 first. This page is only a fallback, and it
// keeps the folder on the server so FTP sync never tries to delete it.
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
  ...indexable.map((u) => `  <url><loc>${SITE_URL}${u}</loc></url>`),
  '</urlset>',
  '',
].join('\n');
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);

console.log(
  `Prerendered ${paths.length} pages + 404.html. Sitemap: ${indexable.length} indexable URLs ` +
    `(${paths.length - indexable.length} pages are noindex until they have content in src/data/pageContent.json).`
);
