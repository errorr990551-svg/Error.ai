// Adds sections and FAQs to published pages in src/data/pageContent.json and keeps the index in step.
// Usage (from frontend/): node scripts/content/apply.mjs <batch.mjs>. Refuses to add the same section twice.
// Batch: export default { '/path/': { title?, description?, intro?, addAfter: { 'Existing heading': [{ heading, body: [] }] },
//   replace: [['old text', 'new text']], faqs: [{ q, a }], links: ['/path/'] } }
// New page: '/path/': { h1, keyword, title, description, intro, sections: [], faqs: [], links: [] }. Refuses a page that already has content.
// Body items are paragraphs, or the blocks listed in src/components/seo/ContentBody.jsx (list, steps, table, items, links, code).
// It then prints word count, FAQ count and the largest text overlap with any other page (keep it under 15%).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const batch = (await import(pathToFileURL(path.resolve(process.argv[2])))).default;
const CF = 'src/data/pageContent.json', IF = 'src/data/pageMasterIndex.json';
const content = JSON.parse(fs.readFileSync(CF, 'utf8')), index = JSON.parse(fs.readFileSync(IF, 'utf8'));
// All the readable text in a body item (paths inside a links block are not text).
const flat = (b) => (typeof b === 'string' ? b : b.links ? b.links.flatMap((l) => l.slice(1)).join(' ') : b.table ? [b.table.head, ...b.table.rows].flat().join(' ') : Object.values(b).flat(2).join(' '));
for (const [p, e] of Object.entries(batch)) {
  if (e.sections) {
    if (content[p]?.sections?.length) throw new Error(`${p}: already has content`);
    if (!/^\/([a-z0-9-]+\/)+$/.test(p) || !e.h1 || !e.keyword) throw new Error(`${p}: needs a clean path, h1 and keyword`);
    content[p] = { title: e.title, description: e.description, intro: e.intro, sections: e.sections, faqs: e.faqs || [], links: e.links || [] };
    const old = index[p] || { 'Page ID': `G-${p.split('/').filter(Boolean).pop()}`, Cluster: 'Resources', 'Page Type': 'Guide', 'URL Slug': p, Schema: 'Article', 'Primary CTA': 'Book a Free Audit', clean_slug: p };
    index[p] = { ...old, H1: e.h1, 'Primary Keyword': e.keyword };
    delete e.faqs; delete e.links;
  }
  const c = content[p]; if (!c) throw new Error('no page ' + p);
  for (const [after, secs] of Object.entries(e.addAfter || {})) {
    const i = c.sections.findIndex((s) => s.heading === after);
    if (i < 0) throw new Error(`${p}: heading not found: ${after}`);
    for (const s of secs) if (c.sections.some((x) => x.heading === s.heading)) throw new Error(`${p}: already has "${s.heading}"`);
    c.sections.splice(i + 1, 0, ...secs);
  }
  for (const [a, b] of e.replace || []) {
    let n = 0; for (const s of c.sections) s.body = s.body.map((t) => (typeof t === 'string' && t.includes(a) ? (n++, t.replace(a, b)) : t));
    if (n !== 1) throw new Error(`${p}: replace matched ${n}: ${a}`);
  }
  if (e.title) c.title = e.title;
  if (e.description) c.description = e.description;
  if (e.intro) c.intro = e.intro;
  c.faqs.push(...(e.faqs || []));
  for (const l of e.links || []) if (!c.links.includes(l)) c.links.push(l);
  if (c.title.length > 60) console.log('TITLE LONG', c.title.length, p);
  if (c.description.length > 160 || c.description.length < 120) console.log('DESC LEN', c.description.length, p);
  const x = index[p];
  if (x) Object.assign(x, { 'Title Tag': c.title, 'Title Len': c.title.length, 'Meta Description': c.description, 'Meta Len': c.description.length, 'Internal Links Out': c.links.join('; '), h2_list: c.sections.map((s) => s.heading) });
}
fs.writeFileSync(CF, JSON.stringify(content, null, 2) + '\n'); fs.writeFileSync(IF, JSON.stringify(index, null, 2) + '\n');
const text = (p) => [p.intro, ...p.sections.flatMap((s) => [s.heading, ...s.body.map(flat)]), ...p.faqs.flatMap((f) => [f.q, f.a])].join(' ');
const sh = (s) => { const w = s.toLowerCase().replace(/[^a-z0-9₹ ]/g, ' ').split(/\s+/).filter(Boolean); const r = new Set(); for (let i = 0; i + 8 <= w.length; i++) r.add(w.slice(i, i + 8).join(' ')); return r; };
const all = Object.entries(content).filter(([, v]) => v.sections).map(([k, v]) => [k, sh(text(v))]);
for (const p of Object.keys(batch)) {
  const me = all.find(([k]) => k === p)[1]; let best = ['', 0];
  for (const [k, s] of all) if (k !== p) { let n = 0; for (const g of me) if (s.has(g)) n++; if (n / me.size > best[1]) best = [k, n / me.size]; }
  const qs = content[p].faqs.map((f) => f.q); if (new Set(qs).size !== qs.length) console.log('DUPLICATE FAQ', p);
  console.log(text(content[p]).split(/\s+/).length, 'words,', qs.length, 'faqs, overlap', (best[1] * 100).toFixed(0) + '% with', best[0], '|', p);
}
