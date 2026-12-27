// Build step: render every route to static HTML (real content + correct <head>),
// write 404.html, and generate sitemap.xml from indexable pages only.
// Run after `vite build` and `vite build --ssr` (see package.json "build").
import fs from 'node:fs';
import crypto from 'node:crypto';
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

// <lastmod> for the sitemap: the date a page's visible text last changed, not the
// build date. src/data/lastmod.json keeps a hash of each page's <main> text; when
// the text changes, the page gets today's date. Markup-only changes (classes,
// heading tags, the header or footer) don't count. Commit the updated file.
const lastmodFile = path.join(root, 'src', 'data', 'lastmod.json');
const lastmod = fs.existsSync(lastmodFile) ? JSON.parse(fs.readFileSync(lastmodFile, 'utf8')) : {};
const today = new Date().toISOString().slice(0, 10);
const mainTextHash = (html) => {
  const main = (html.match(/<main[\s\S]*<\/main>/) || [html])[0];
  const text = main
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return crypto.createHash('sha1').update(text).digest('hex').slice(0, 16);
};

for (const url of paths) {
  const { route, html } = renderPage(url);
  write(url === '/' ? 'index.html' : path.join(url, 'index.html'), html);
  if (route.meta.noindex) continue;
  indexable.push(url);
  const hash = mainTextHash(html);
  const entry = lastmod[url];
  if (!entry) lastmod[url] = { lastmod: today, hash };
  else if (!entry.hash) entry.hash = hash; // seeded from git history
  else if (entry.hash !== hash) lastmod[url] = { lastmod: today, hash };
}
for (const url of Object.keys(lastmod)) if (!indexable.includes(url)) delete lastmod[url];
const sortedLastmod = Object.fromEntries(Object.keys(lastmod).sort().map((k) => [k, lastmod[k]]));
fs.writeFileSync(lastmodFile, JSON.stringify(sortedLastmod, null, 1) + '\n');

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
  ...indexable.map((u) => `  <url><loc>${SITE_URL}${u}</loc><lastmod>${lastmod[u].lastmod}</lastmod></url>`),
  '</urlset>',
  '',
].join('\n');
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);

console.log(
  `Prerendered ${paths.length} pages + 404.html. Sitemap: ${indexable.length} indexable URLs ` +
    `(${paths.length - indexable.length} pages are noindex until they have content in src/data/pageContent.json).`
);
