# Context: OnDevice Tools

Built from the repo and the live site on 2026-12-31. Each fact names its source. Owner-supplied facts are marked.

## Product

- Free browser-based developer, text, image, PDF, CSS and calculator tools. Files are processed on the visitor's device. Source: `src/app/core/site.config.ts`; live home page https://ondevice-tools.org/.
- 60 tools. Source: live home page heading ("60 free tools. Nothing uploaded.") and `public/llms.txt`.
- Tool data: `src/app/core/data/tools/*.ts` (text, developer, image, pdf, css, calculators and more).
- Guides: `src/app/core/data/guides.ts` and `src/app/core/data/guides/`.
- Descriptions for tool pages: `src/app/core/data/seo-descriptions.ts`.

## Claims the site makes (keep them true)

- "Nothing is uploaded" and "no sign-up". Source: live home page and tool pages (for example the "LOCAL WORKSPACE / NO UPLOAD REQUIRED" bar on https://ondevice-tools.org/tools/text-compare/).
- Text Compare runs entirely in the browser. Source: `src/app/core/data/tools/text.ts` (FAQ "Is my text uploaded anywhere?").
- Base64 is encoding, not encryption. Source: `src/app/core/data/tool-content.ts` (Base64 entry).
- Currency conversion uses placeholder rates, not live rates. Source: `public/llms.txt` ("Important facts").
- Open source under AGPL-3.0. Source: `LICENSE`; `public/llms.txt`.

## Price and money

- Free. No paid plan in the code or on the live site.
- Donation link: Buy me a coffee, `https://buymeacoffee.com/priyabrataeee`. Source: `src/app/core/site.config.ts` (DONATION_URL).
- Ads: Google AdSense, under review (status "Needs attention: Low-value content", 2026-12-05). Source: AdSense site list.

## Buyer (owner-supplied)

- Developers, writers and everyday users. Source: owner's fill-in form (5 lines at the top of the SEO skill file).

## Conversion (what counts)

- A tool run completes. Sent as GA4 event `tool_complete`. Source: `src/app/core/services/analytics.service.ts` (trackToolComplete), called from `src/app/shared/components/result-panel/result-panel.component.ts`.
- Secondary: a Buy me a coffee click. Source: owner's fill-in form.

## Competitors (owner-supplied, sitemaps checked)

| Name | Sitemap found | Snapshot |
|---|---|---|
| CyberChef | No (`gchq.github.io`) | none |
| Regex101 | No | none |
| jsonformatter.org | Yes, 211 URLs | `seo/competitors/jsonformatter.txt` |
| iLovePDF | No | none |
| TinyPNG | Yes, 447 URLs | `seo/competitors/tinypng.txt` |
| Online Unit Converter | No | none |

Snapshot taken 2026-12-31.

## Site facts for the crawl

- Sitemap: 82 URLs, all returning 200 on 2026-12-31 (`/sitemap.xml`).
- robots.txt: allows all, with explicit Allow lines for GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended, Googlebot and Bingbot (`public/robots.txt`).
- Build: Angular with prerendering. Build output is served from `dist/app/browser`. `npm run build` also runs `finalize`: sitemap, llms.txt and Cloudflare headers (`package.json`).
- Meta: set per page by the app's SEO service. Descriptions for tool pages come from `seo-descriptions.ts`.
- Canonical: every page sets one.
- Analytics: GA4 through Google Tag Manager (GTM-TPD3TH8G). Cloudflare Web Analytics is off (`CF_ANALYTICS_TOKEN` is empty, removed 2026-12-08).

## Not verified

- Monthly search volume and keyword difficulty. No keyword tool is connected.
- Live AI assistant answers. Not checked yet (see `seo/ai-prompts.md`).
- Google indexing status per URL. Not checked in this run.
