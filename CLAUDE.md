# errorr.in

Website of Errorr, an industrial SEO and B2B lead generation agency. `frontend/` is a Vite + React site prerendered to static HTML.
Pushing to `main` deploys it to Hostinger (GitHub Actions, about 20 minutes).

## Owner's standing rules
- **HTTPS only.** Use `https://errorr.in/...` everywhere: links, canonicals, sitemap, structured data, reports. Never `http://` and never `www.`.
- **Focus on content.** The daily job is improving page content and answering customers' questions. Do not start other work unasked.
- **No mistakes.** Check every fact before publishing it. If it cannot be checked, leave it out.
- **Ask before deploying.** Work on a branch; push to `main` only when the owner approves that deploy.

## Content rules
- No invented results, clients, testimonials, prices or office addresses. The published result is Iotaflow (300+ enquiries in two years, average order above ₹2 lakh).
- Facts that change (another company's prices, tax rates, policies): avoid figures, or check the official source on the day.
- Answer real questions: Search Console queries first, then what a buyer asks before paying. Plain words, short sentences.
- Each page must be useful by itself: under 15% overlap with any other page. Never mass-produce near-identical city or industry pages.
- A page goes online only when it has `sections` in `frontend/src/data/pageContent.json`; until then its address shows the 404 page. The build keeps an empty folder for it, because the upload fails if a folder that was once live is missing. Titles up to 60 characters, descriptions 120 to 160.

## Daily routine
1. Take the next unticked pages in `CONTENT_PLAN.md`.
2. Write a batch file and run, from `frontend/`: `node scripts/content/apply.mjs <batch.mjs>`
3. `npm run build`, then `node scripts/content/audit.mjs dist`. It must report no issues and "HTTPS only: ok".
4. Open the changed pages in a browser and check for errors, then tick them in `CONTENT_PLAN.md`, commit and push the branch.
5. Tell the owner which pages changed and which questions they now answer, and ask before deploying.
