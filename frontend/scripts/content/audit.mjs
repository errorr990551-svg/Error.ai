// SEO audit of the prerendered site in dist/. Usage: node audit.mjs <distDir>
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve(process.argv[2]);
const SITE = 'https://errorr.in';
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) files.push(p);
  }
})(dist);

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const attr = (tag, name) => { const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i')); return m ? decode(m[1]) : null; };
const metaContent = (html, key, val) => {
  for (const t of html.match(/<meta\b[^>]*>/gi) || []) if ((attr(t, key) || '').toLowerCase() === val) return attr(t, 'content');
  return null;
};

const pages = {};
for (const f of files) {
  const rel = path.relative(dist, f).replace(/\\/g, '/');
  let url;
  if (rel === 'index.html') url = '/';
  else if (rel === '404.html') url = '/404.html';
  else if (rel.endsWith('/index.html')) url = '/' + rel.slice(0, -'index.html'.length);
  else url = '/' + rel;
  const html = fs.readFileSync(f, 'utf8');
  if (html.includes('http-equiv="refresh"')) { pages[url] = { url, redirect: true }; continue; }
  const robots = metaContent(html, 'name', 'robots') || '';
  const title = decode((html.match(/<title[^>]*>([^<]*)<\/title>/i) || [])[1] || '');
  const canonTag = (html.match(/<link\b[^>]*rel="canonical"[^>]*>/i) || [])[0];
  const body = (html.match(/<div id="root"[^>]*>([\s\S]*)<\/div>\s*(<script|<\/body>)/i) || [])[1] || html;
  const h1s = (body.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi) || []).map((h) => decode(h.replace(/<[^>]+>/g, '')).trim());
  const headings = (body.match(/<h[1-6]\b/gi) || []).map((h) => +h[2]);
  const imgs = body.match(/<img\b[^>]*>/gi) || [];
  const links = [...body.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi)].map((m) => ({ href: decode(m[1]), text: decode(m[2].replace(/<[^>]+>/g, '')).trim(), tag: m[0].slice(0, m[0].indexOf('>') + 1) }));
  const ld = [];
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { const j = JSON.parse(m[1]); const g = j['@graph'] || (Array.isArray(j) ? j : [j]); ld.push(...g.map((x) => x['@type'])); } catch (e) { ld.push('PARSE_ERROR'); }
  }
  const text = decode(body.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
  pages[url] = {
    url, robots, noindex: /noindex/i.test(robots), title,
    description: metaContent(html, 'name', 'description'),
    canonical: canonTag ? attr(canonTag, 'href') : null,
    ogTitle: metaContent(html, 'property', 'og:title'), ogDesc: metaContent(html, 'property', 'og:description'),
    ogImage: metaContent(html, 'property', 'og:image'), ogUrl: metaContent(html, 'property', 'og:url'),
    twitter: metaContent(html, 'name', 'twitter:card'),
    lang: (html.match(/<html[^>]*lang="([^"]*)"/i) || [])[1],
    viewport: !!metaContent(html, 'name', 'viewport'),
    h1s, headings, imgs, links, ld, words: text.split(' ').filter(Boolean).length,
  };
}

const sitemap = [...fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, ''));
const real = Object.values(pages).filter((p) => !p.redirect && p.url !== '/404.html');
const idx = real.filter((p) => !p.noindex);
const issues = {};
const add = (k, v) => (issues[k] ||= []).push(v);

for (const p of idx) {
  const tl = p.title.length, dl = (p.description || '').length;
  if (tl > 60 || tl < 30) add(`title length (${'<30 or >60'})`, `${p.url} (${tl}) ${p.title}`);
  if (!p.description) add('missing description', p.url); else if (dl > 160 || dl < 110) add('description length (<110 or >160)', `${p.url} (${dl})`);
  if (p.canonical !== SITE + p.url) add('canonical not self', `${p.url} -> ${p.canonical}`);
  if (p.h1s.length !== 1) add('h1 count != 1', `${p.url} (${p.h1s.length}) ${p.h1s.join(' | ').slice(0, 120)}`);
  if (p.headings.length && p.headings[0] !== 1) add('first heading is not h1', `${p.url} starts with h${p.headings[0]}`);
  for (let i = 1; i < p.headings.length; i++) if (p.headings[i] - p.headings[i - 1] > 1) { add('skipped heading level', `${p.url} h${p.headings[i - 1]}->h${p.headings[i]}`); break; }
  if (!p.ogTitle || !p.ogDesc || !p.ogImage || !p.ogUrl) add('missing og tags', p.url);
  if (p.ogUrl && p.ogUrl !== SITE + p.url) add('og:url not self', `${p.url} -> ${p.ogUrl}`);
  if (!p.twitter) add('missing twitter:card', p.url);
  if (!p.lang) add('missing html lang', p.url);
  if (!p.viewport) add('missing viewport', p.url);
  if (p.ld.includes('PARSE_ERROR')) add('JSON-LD parse error', p.url);
  for (const i of p.imgs) { const a = attr(i, 'alt'); if (a === null) add('img without alt', `${p.url} ${attr(i, 'src')}`); }
  for (const i of p.imgs) if (!attr(i, 'width') || !attr(i, 'height')) add('img without width/height (CLS)', `${p.url} ${attr(i, 'src')}`);
  if (p.words < 400) add('thin indexable page (<400 words)', `${p.url} (${p.words})`);
  if (!sitemap.includes(p.url)) add('indexable but not in sitemap', p.url);
}
for (const u of sitemap) { const p = pages[u]; if (!p) add('sitemap URL has no page', u); else if (p.redirect || p.noindex) add('sitemap URL is noindex/redirect', u); }

const dup = (key) => { const m = {}; for (const p of idx) if (p[key]) (m[p[key]] ||= []).push(p.url); return Object.entries(m).filter(([, v]) => v.length > 1); };
for (const [v, us] of dup('title')) add('duplicate title', `${v} :: ${us.join(', ')}`);
for (const [v, us] of dup('description')) add('duplicate description', `${v.slice(0, 60)}… :: ${us.join(', ')}`);
const h1m = {}; for (const p of idx) for (const h of p.h1s) (h1m[h] ||= []).push(p.url);
for (const [v, us] of Object.entries(h1m)) if (us.length > 1) add('duplicate h1', `${v} :: ${us.join(', ')}`);

// Internal links
const inbound = {};
const staticExt = /\.(png|jpe?g|webp|svg|gif|ico|pdf|xml|txt|css|js|webmanifest)$/i;
for (const p of real) {
  for (const l of p.links) {
    let h = l.href;
    if (/^(mailto:|tel:|https?:\/\/wa\.me|#|javascript:)/i.test(h)) continue;
    if (h.startsWith(SITE)) h = h.slice(SITE.length) || '/';
    if (/^https?:\/\//i.test(h)) { if (!p.noindex && !/rel="[^"]*noopener/i.test(l.tag) && /target="_blank"/i.test(l.tag)) add('external _blank without noopener', `${p.url} ${h}`); continue; }
    if (!h.startsWith('/')) { add('relative link', `${p.url} ${h}`); continue; }
    const [pathOnly] = h.split(/[?#]/);
    if (staticExt.test(pathOnly)) { if (!fs.existsSync(path.join(dist, pathOnly))) add('broken asset link', `${p.url} ${h}`); continue; }
    if (!l.text && !/aria-label=/.test(l.tag)) add('link without text or aria-label', `${p.url} ${h}`);
    const target = pages[pathOnly];
    if (!target) { if (pages[pathOnly + '/']) add('link missing trailing slash (301)', `${p.url} ${h}`); else add('broken internal link', `${p.url} ${h}`); continue; }
    if (target.redirect) { add('link to redirected URL', `${p.url} ${h}`); continue; }
    if (!p.noindex) {
      if (target.noindex) add('indexable page links to noindex page', `${p.url} -> ${pathOnly}`);
      else if (pathOnly !== p.url) (inbound[pathOnly] ||= new Set()).add(p.url);
    }
  }
}
for (const p of idx) if (p.url !== '/' && !inbound[p.url]) add('orphan indexable page (no links from other indexable pages)', p.url);
for (const p of idx) if (inbound[p.url] && inbound[p.url].size < 2 && p.url !== '/') add('only 1 internal inbound link', p.url);

// 404 page
const nf = pages['/404.html'];
if (nf && !nf.noindex) add('404 page is indexable', '/404.html');

console.log(`pages: ${Object.keys(pages).length} (real ${real.length}, indexable ${idx.length}, redirect fallbacks ${Object.values(pages).filter((p) => p.redirect).length}); sitemap ${sitemap.length}`);
for (const [k, v] of Object.entries(issues).sort((a, b) => b[1].length - a[1].length)) {
  console.log(`\n## ${k}: ${v.length}`);
  for (const x of v.slice(0, Number(process.env.N || 8))) console.log('  ' + x);
}
const ldTypes = {}; for (const p of idx) for (const t of p.ld) ldTypes[t] = (ldTypes[t] || 0) + 1;
console.log('\nJSON-LD types on indexable pages:', JSON.stringify(ldTypes));
console.log('og:image values:', [...new Set(idx.map((p) => p.ogImage))].join(', '));

// HTTPS only: no page, sitemap or structured data may point at http:// or www. versions of the site.
const insecure = files.filter((f) => /http:\/\/(www\.)?errorr\.in|https:\/\/www\.errorr\.in/i.test(fs.readFileSync(f, 'utf8')));
if (/http:\/\/(www\.)?errorr\.in|https:\/\/www\.errorr\.in/i.test(fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8'))) insecure.push('sitemap.xml');
console.log(insecure.length ? `NOT HTTPS-ONLY: ${insecure.slice(0, 10).join(', ')}` : 'HTTPS only: ok');
