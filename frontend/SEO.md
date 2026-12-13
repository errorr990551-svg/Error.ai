# SEO: how the site works and what's left

## How pages are built
- `npm run build` builds the app, then `scripts/prerender.mjs` renders **every route to static HTML**
  (real content, title, meta, canonical, OG tags, JSON-LD), writes `404.html`, and generates `sitemap.xml`.
- `src/seo/meta.js` is the single source of truth for titles, robots, canonicals and structured data.
  The browser (`SEOHead`) and the prerender both use it, so they always agree.
- `src/seo/config.js` holds site-wide settings and business details (phone, address, social profiles).
  Anything left `null` is kept out of the structured data instead of being made up.

## Publishing a page from the SEO master sheet
The 1,000 sheet pages are live but **`noindex` and out of the sitemap** until they have real content.
To publish one, add an entry to `src/data/pageContent.json`:

```json
{
  "/services/industrial-seo/": {
    "intro": "Optional opening paragraph (defaults to the meta description).",
    "sections": [
      { "heading": "The lead problem manufacturers actually have", "body": ["Paragraph 1", "Paragraph 2"] }
    ],
    "faqs": [{ "q": "A real question?", "a": "A real answer shown on the page." }]
  }
}
```

Once it has `sections`, the page becomes indexable, joins the sitemap, and gets Service, FAQ (only if `faqs` is set)
and breadcrumb structured data. Optional `title` and `description` override the sheet's values.

## Roadmap
**Done (phases 1–3)**
- Internal planning notes, boilerplate filler and fake FAQ/LocalBusiness/SearchAction schema removed.
- Unknown URLs render a real 404 (`404.html`, `noindex`) instead of a copy of the homepage.
- Prerendered HTML for all routes; correct per-page title, description, canonical, robots, OG/Twitter tags.
- Sitemap lists only indexable pages; internal links use trailing slashes consistently.
- Dead footer links and planning-note "links" replaced with real pages; duplicate footer removed.
- Favicon added; 45 column-shifted pricing rows fixed in the data.

**Next (needs your input)**
1. Write content for the highest-priority (P0) pages in `pageContent.json`, starting with the six service pages.
2. Fill in `BUSINESS` in `src/seo/config.js` with verified phone, address and social profile URLs.
3. Decide positioning: the homepage, About and Services copy targets "startups, law firms, real estate…",
   while the SEO plan targets manufacturers. The homepage H1 ("We Turn Clicks Into Clients") has no keyword.
4. Make a 1200×630 social sharing image and set `DEFAULT_OG_IMAGE`.
5. Performance: about 2.3 MB of page data is bundled into every page; split it per route.
6. Install GA4 (the tracking helpers in `src/utils/analytics.js` expect `window.gtag`, which isn't loaded).
7. After deploying, submit `https://errorr.in/sitemap.xml` in Google Search Console.
