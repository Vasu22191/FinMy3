# FinMy3Global search visibility report

Audit date: 8 December 2026. The implementation is local. The live production hostname check was read-only.

## Initial audit

- The repository is a React 19 and TanStack Start application with file-based routes, Vite, Tailwind CSS, and Nitro SSR for Vercel. Seven public pages shared the same header, footer, and contact flow. The existing SSR and split page chunks were suitable for search crawling.
- The live apex homepage returned HTTP 308 to the HTTPS www homepage, which returned HTTP 200. Existing route heads, crawler assets, and schema pointed to www. The root head also declared a home canonical and duplicated page metadata definitions.
- A single services overview described five main offers. Existing copy also covered reporting, budgeting, forecasting, cash flow, and planning as parts of those services. Visitors and crawlers had no dedicated URL for each topic. Existing enquiry choices used the five main service names.
- The sitemap listed the original pages with a shared date and fixed priority and change-frequency values. The robots file allowed all crawlers without distinct rules for known training and search agents.
- The root schema used both Organization and ProfessionalService and asserted an international service area without a specific verified scope in the markup. The site had contact, privacy, and terms pages, but lacked visible breadcrumbs and service entities. The hero dashboard used illustrative numbers without a sample label.
- The site loaded a 297,434-byte PNG for a logo displayed at up to 176 CSS pixels. Above-the-fold About artwork was already SVG. The Vercel build already applies one-year immutable caching to hashed assets.

## Implemented

- Centralized canonical HTTPS apex URLs, distinct titles and descriptions, Open Graph and X cards, English language metadata, and optional Google and Bing verification meta tags.
- Added nine SSR service landing pages and kept the existing enquiry choices and endpoint. Four pages explain established work within the existing finance offerings. Every detail page includes problems, offerings, audience, benefits, two visible FAQs, related links, and a contact CTA. The services hub links to all nine pages.
- Added visible breadcrumbs to all public pages below the home level and matched them with BreadcrumbList data. Added JSON-LD for Organization, WebSite, WebPage, ContactPoint and Service where applicable. The contact point uses the email already visible in the footer and the public enquiry page. ProfessionalService and geographic claims need verified business details. Article markup is reserved for published editorial content.
- The visible FAQs answer search questions directly. FAQ rich results were retired by Google in 2026. This implementation keeps the answers in page HTML. [Google Search documentation updates](https://developers.google.com/search/updates)
- Generated the sitemap from the page and service registries. Sitemap entries omit synthetic modification dates. Added `/llms.txt` and `/llms-full.txt` from the same public information as the site. These are supplementary reference files. Search readiness depends on indexable pages and useful content. [Google AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- Allowed Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, and Claude search access. Blocked the verified GPTBot, ClaudeBot, and Google-Extended controls and opted out of CCBot dataset crawling. Google-Extended also affects some Gemini grounding outside Google Search. Googlebot retains access for Search and its AI features. Crawler rules are voluntary controls on content use. Authentication and application controls protect private information. [Google crawler controls](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers) · [Bing guidelines](https://www.bing.com/webmasters/help/bing-webmaster-guidelines-30fba23a) · [OpenAI crawlers](https://developers.openai.com/api/docs/bots) · [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) · [Anthropic crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) · [Common Crawl](https://www.commoncrawl.org/ccbot)
- Added permanent redirects for duplicate trailing-slash pages. Vercel project domain settings own HTTPS and hostname redirects. On 8 December 2026, live checks confirmed opposing HTTP 308 redirects between apex and www. The follow-up code change removed the application-level www redirect from both the Vercel configuration and the server so domain settings can control the direction. Invalid paths and unknown service slugs return a dedicated 404 with noindex.
- Reused the design classes, made illustration figures explicit, added intrinsic dimensions to About artwork, and switched visual logo rendering to a 35,950-byte WebP, about 88% smaller than the PNG. The footer logo lazy-loads and the header logo loads eagerly. The original PNG remains the social preview. Existing font display swap and route-level splitting remain in use.
- Added the public contact address to the contact page and linked the privacy policy to the contact channel. Existing financial information and engagement terms already explain the general nature of the website and how engagements start.
- Added optional GA4 configuration. On the canonical host, the Google tag loads only after a visitor opts in from the privacy page and sends page views with canonical paths. The privacy page also lets visitors disable measurement.
- Moved the existing Apps Script URL out of client-side configuration and verified that the client bundle contains none of the configured enquiry integration values. The server reads `GOOGLE_APPS_SCRIPT_URL` and accepts the legacy variable during migration.

## Files

| Change | Files |
| --- | --- |
| Created | `SEO_REPORT.md`, `public/finmy3global-logo.webp`, `scripts/check-seo.mjs`, `scripts/submit-indexnow.mjs` |
| Created | `src/components/analytics.tsx`, `src/components/site-breadcrumbs.tsx`, `src/lib/seo.ts`, `src/lib/service-content.ts`, `src/lib/discovery.server.ts` |
| Created | `src/env.d.ts`, `src/lib/enquiry-config.server.ts` |
| Created | `src/routes/services_.$slug.tsx`, `src/routes/sitemap[.]xml.ts`, `src/routes/llms[.]txt.ts`, `src/routes/llms-full[.]txt.ts` |
| Updated | `.env.example`, `README.md`, `eslint.config.js`, `vercel.json`, `public/robots.txt`, `src/server.ts`, `src/lib/finmytri.ts`, `src/routeTree.gen.ts` |
| Updated | `src/components/site-chrome.tsx`, `src/components/finmytri-sections.tsx`, and the root, home, services, solutions, about, contact, privacy, and terms routes. The enquiry route uses bracket access for untyped input properties to satisfy TypeScript. |
| Replaced | `public/sitemap.xml`, now generated by the sitemap route |

## Keyword-to-page mapping

These are intent-based candidates. Validate demand, spelling variants, geography, and overlap with Search Console and Bing query data after launch. Use observed query clusters to decide which pages merit deeper examples or revised titles.

| Candidate queries | Primary URL |
| --- | --- |
| Business financial consulting, FinMy3Global | `/` |
| Financial consulting services | `/services` |
| Financial consulting for startups, financial consulting for small businesses | `/solutions` |
| Accounting and bookkeeping services, outsourced accounting services | `/services/accounting-bookkeeping` |
| Virtual CFO services, virtual CFO services for startups | `/services/virtual-cfo` |
| Tax compliance and support | `/services/tax-compliance-support` |
| Financial reporting services | `/services/financial-reporting` |
| Financial modelling services, financial strategy | `/services/financial-modelling-strategy` |
| MIS reporting services | `/services/mis-reporting` |
| Budgeting and forecasting services | `/services/budgeting-forecasting` |
| Cash flow management services | `/services/cash-flow-management` |
| Financial planning and analysis | `/services/financial-planning-analysis` |
| Financial consulting services in India | Hold pending confirmation of the geographic service area and validation of demand. Start with the services overview if both are confirmed. |

## Local verification

| Check | Result |
| --- | --- |
| Production build | Passed. Vite built the client and SSR output, and Nitro produced the Vercel function. |
| TypeScript and Vitest | Passed. `tsc --noEmit` completed with zero errors and all 5 tests in 3 files passed. |
| Initial HTML and crawl assets | The local production preview served all 16 page responses with one title, one description, one H1, canonical and social metadata, and parseable JSON-LD. Checked 405 internal link instances, the sitemap XML, robots directives, both LLM reference files, and the enquiry form in initial HTML. |
| Redirects and errors | The preview returned 308 for a duplicate trailing slash and 404 with noindex for three missing paths. The production check now verifies that the HTTPS apex serves content directly and that the www redirect preserves the path and query. |
| Enquiry integration | The preview rejected malformed input with 400. The Vercel function forwarded the expected valid payload and returned both notification statuses with a mocked Apps Script response using either environment variable. The browser bundle contained none of the configured Apps Script URL, deployment ID, library URL, or notification recipient. Live Sheet writes and email delivery need an approved post-deployment enquiry. |
| Mobile and performance | Headless Chrome at 390 CSS px showed no horizontal overflow on home, services, Virtual CFO, About, and Contact. The mobile menu opened and the contact form rendered. The unthrottled local lab pass measured LCP from 196 to 304 ms and CLS of 0 on the five pages. Production Lighthouse, field metrics, and meaningful INP remain to be measured. |
| Lint | The standard lint run reported 6,429 repository-wide Prettier errors and six Fast Refresh warnings. Running lint with only the Prettier rule disabled produced zero errors and the same six warnings. |

## Search and AI readiness

The local build exposes service text, FAQs, canonical URLs, and structured entities directly to crawlers. The sitemap, internal links, and deliberate crawler rules support discovery. Indexing, selected canonicals, search impressions, and citations will depend on the production cutover, crawl access, and each search platform. Search and analytics accounts are still needed to measure outcomes.

## Release checklist

1. In Vercel, open the production project's **Settings → Domains**. Change `finmy3global.com` from a redirect to a domain that serves the **Production** environment. Then set `www.finmy3global.com` to permanently redirect to `finmy3global.com` with HTTP 308. Check TLS and DNS for both domains. Apply production changes only with release approval. [Vercel domain redirects](https://vercel.com/docs/domains/working-with-domains/deploying-and-redirecting)
2. Check HTTP and HTTPS on both hostnames using homepage and deep links, with query strings. Expect the HTTPS apex URL without a redundant slash as the final location. Check the sitemap, robots file, both LLM references, preview image, and a missing URL. Run `node scripts/check-seo.mjs https://finmy3global.com` after deployment.
3. Inspect raw production HTML and run Google Rich Results Test for breadcrumbs and Schema.org Validator for the wider graph. Check selected canonicals and confirm service HTML is accessible to approved bots through Vercel firewall settings. [Schema.org validator](https://validator.schema.org/) · [Google Rich Results Test](https://search.google.com/test/rich-results)
4. Set `GOOGLE_APPS_SCRIPT_URL` in Vercel and remove the legacy public-prefixed key after confirming the new setting. Run one approved test enquiry and confirm the spreadsheet entry, team notification, sender confirmation, and failure handling. Verify the configured WhatsApp and public email contact channels with the owner. Keep test payloads out of analytics.
5. Run PageSpeed Insights on home, contact, and a service page. Compare mobile and desktop, then track field results as available. Targets at the 75th percentile are LCP ≤ 2.5 s, INP ≤ 200 ms, and CLS ≤ 0.1. Use field results to prioritize any font or JS work. [Core Web Vitals](https://web.dev/articles/vitals)

### Google Search Console

1. Add the `finmy3global.com` Domain property and verify via DNS TXT. If using an HTTPS apex URL-prefix property with HTML verification, set `VITE_GOOGLE_SITE_VERIFICATION` to the provided meta content in Vercel Production and rebuild.
2. Submit `https://finmy3global.com/sitemap.xml`. Inspect home, services, and the priority service pages. Compare user-declared and Google-selected canonicals and request indexing for the highest-priority new URLs.
3. Track Page Indexing, Core Web Vitals, and non-branded impressions, clicks, and landing-page queries. Retain any existing www property so migration and old URLs can be monitored. [Ownership verification](https://support.google.com/webmasters/answer/9008080) · [Sitemap submission](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

### Bing Webmaster Tools and IndexNow

1. Import the verified site from Search Console or add the HTTPS apex site directly. Set `VITE_BING_SITE_VERIFICATION` to the supplied meta content if using HTML verification, then rebuild. Submit the apex sitemap.
2. Inspect service URLs and crawl results. Confirm Bingbot can fetch the HTML and sitemap. Measure query and landing-page performance in the verified account.
3. If using IndexNow, obtain a key through Bing's guide and host it at `https://finmy3global.com/<key>.txt` with the key as the file body. Set `INDEXNOW_KEY` in the authorized release environment and run `node scripts/submit-indexnow.mjs /services/virtual-cfo` with the specific added, changed, or deleted paths. Run it after production changes are reachable. HTTP 200 or 202 indicates acceptance of the notification. Track processing separately in Bing. [Bing setup](https://blogs.bing.com/webmaster/2025/6/Start-Using-Bing-Webmaster-Tools-to-Improve-Your-Site-Visibility/) · [IndexNow protocol](https://www.indexnow.org/documentation)

### Analytics setup and owner confirmations

- Optional direct GA4 activation needs an owned web stream and an approved consent and privacy setup. Disable Enhanced Measurement, including automatic history page views and form interactions, in the stream before setting `VITE_GA_MEASUREMENT_ID` to the real measurement ID and rebuilding. The integration sends canonical paths without query strings and omits enquiry fields. If GTM is required, configure it as the sole measurement provider and leave the direct GA4 ID empty. Test opt-in, revocation, navigation, and the contact page in Tag Assistant and GA4 DebugView. [GA4 pageviews](https://developers.google.com/analytics/devguides/collection/ga4/views) · [Google consent mode](https://developers.google.com/tag-platform/security/guides/consent)
- Confirm the public legal entity name, physical location if relevant, eligible markets and tax jurisdictions, service boundaries, and named team members' qualifications. Confirm the privacy contact, retention and deletion practices, any additional processors, and the policy approval date. Publish only approved information.
- Confirm customer-facing office visits or in-person service eligibility before setting up Google Business Profile. [Google Business Profile eligibility](https://support.google.com/business/answer/3038177)
- Assign a verified author and reviewer to each approved financial article. Include real publication and substantive update dates and cite primary sources for jurisdiction-specific claims. For reporting and jurisdiction-confirmed tax articles, useful starting points include the relevant standard setter or tax authority. [IFRS IAS 7](https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/) · [India Income Tax Department](https://www.incometax.gov.in/iec/foportal/)

## 30-, 60-, and 90-day growth roadmap

| Period | Priorities and measures |
| --- | --- |
| Days 1–30 | Release the hostname migration, validate indexing and enquiry delivery, verify search accounts, and record baseline impressions, clicks, and indexed service URLs. Verify claims and gather source material. Prioritize topics 1–10 and publish the first owner-reviewed articles. |
| Days 31–60 | Group observed non-branded queries by intent. Improve page titles or copy where query data supports it. Prioritize topics 11–20, add contextual links from service pages to reviewed articles, and check the first available mobile field data and qualified enquiries. |
| Days 61–90 | Prioritize topics 21–30 using observed demand and review capacity. Compare query growth, click-through rates, and qualified enquiries against baseline. Refresh useful content with original examples or templates. Check representative AI search prompts and referrals as observational signals. |

The article URLs below are proposals. Each service key refers to the corresponding actual URL under `/services/`. Other links are actual routes. Every article needs subject-matter review before publication.

| # | Article title | Primary keyword | Intent | Audience | Proposed URL | Related service | Additional internal links |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | What Does a Virtual CFO Do for a Startup? | what is a virtual CFO | Informational | Founders | `/insights/what-does-a-virtual-cfo-do` | virtual-cfo | financial-planning-analysis, /solutions |
| 2 | When Should a Startup Hire a Virtual CFO? | virtual CFO for startups | Commercial | Startup CEOs | `/insights/when-to-hire-a-virtual-cfo` | virtual-cfo | cash-flow-management, /contact |
| 3 | How Outsourced Accounting Works | how outsourced accounting works | Commercial | Small business owners | `/insights/how-outsourced-accounting-works` | accounting-bookkeeping | financial-reporting, /contact |
| 4 | Bookkeeping vs. Accounting for Small Businesses | bookkeeping vs accounting | Informational | Owners | `/insights/bookkeeping-vs-accounting` | accounting-bookkeeping | tax-compliance-support, /services |
| 5 | A Month-End Close Checklist for Small Teams | month-end close checklist | Practical | Finance leads | `/insights/month-end-close-checklist` | accounting-bookkeeping | financial-reporting, mis-reporting |
| 6 | Build a 13-Week Cash Flow Forecast | 13-week cash flow forecast | Practical | Founders and finance teams | `/insights/13-week-cash-flow-forecast` | cash-flow-management | budgeting-forecasting, virtual-cfo |
| 7 | How to Calculate and Review Startup Cash Runway | startup cash runway | Practical | Startup founders | `/insights/startup-cash-runway` | cash-flow-management | virtual-cfo, financial-modelling-strategy |
| 8 | What Is MIS Reporting and What Should It Include? | what is MIS reporting | Informational | Business managers | `/insights/what-is-mis-reporting` | mis-reporting | financial-reporting, /solutions |
| 9 | Budget vs. Forecast, With a Business Example | budget vs forecast | Informational | Small business owners | `/insights/budget-vs-forecast` | budgeting-forecasting | financial-planning-analysis, /solutions |
| 10 | How Scenario Models Help Evaluate a Growth Decision | benefits of financial modelling | Commercial | Leadership teams | `/insights/benefits-of-financial-modelling` | financial-modelling-strategy | budgeting-forecasting, /contact |
| 11 | What Belongs in a Monthly Management Reporting Pack? | monthly management reporting pack | Practical | Controllers and founders | `/insights/monthly-management-reporting-pack` | financial-reporting | mis-reporting, virtual-cfo |
| 12 | A Small Business Guide to Reading the Three Financial Statements | how to read financial statements | Informational | Owners | `/insights/read-three-financial-statements` | financial-reporting | accounting-bookkeeping, cash-flow-management |
| 13 | Cash Flow vs. Profit, With a Worked Example | cash flow vs profit | Informational | Owners and founders | `/insights/cash-flow-vs-profit` | cash-flow-management | financial-reporting, /solutions |
| 14 | How to Review and Act on an Accounts Receivable Aging Report | accounts receivable aging report | Practical | Owners and operations leads | `/insights/accounts-receivable-aging-report` | cash-flow-management | accounting-bookkeeping, mis-reporting |
| 15 | What to Prepare Before an Outsourced Accounting Onboarding | outsourced accounting onboarding checklist | Commercial | Operations managers | `/insights/outsourced-accounting-onboarding` | accounting-bookkeeping | financial-reporting, /contact |
| 16 | A Tax Document Checklist for Business Owners | business tax documentation checklist | Practical | Business owners | `/insights/business-tax-document-checklist` | tax-compliance-support | accounting-bookkeeping, /contact |
| 17 | What to Confirm Before Engaging a Tax Support Provider | tax compliance support for businesses | Commercial | Managing directors | `/insights/choosing-tax-compliance-support` | tax-compliance-support | accounting-bookkeeping, /terms-conditions |
| 18 | How to Set Up a Rolling Forecast | rolling forecast for small businesses | Practical | Finance managers | `/insights/how-to-build-a-rolling-forecast` | budgeting-forecasting | cash-flow-management, financial-planning-analysis |
| 19 | How to Explain Budget-to-Actual Variances | budget variance analysis | Practical | Finance leads | `/insights/budget-variance-analysis` | financial-planning-analysis | budgeting-forecasting, mis-reporting |
| 20 | How to Choose KPIs for an MIS Report | MIS reporting KPIs | Practical | Business managers | `/insights/mis-reporting-kpis` | mis-reporting | financial-reporting, financial-planning-analysis |
| 21 | What to Include in a Startup Financial Model | startup financial model | Practical | Startup founders | `/insights/startup-financial-model-inputs` | financial-modelling-strategy | cash-flow-management, virtual-cfo |
| 22 | How to Test a Financial Model with Sensitivity Analysis | financial model sensitivity analysis | Practical | Finance leads | `/insights/financial-model-sensitivity-analysis` | financial-modelling-strategy | budgeting-forecasting, financial-planning-analysis |
| 23 | How to Model the Full Cost of a New Hire | hiring cost financial model | Practical | Founders and managers | `/insights/model-the-cost-of-a-new-hire` | financial-modelling-strategy | virtual-cfo, cash-flow-management |
| 24 | How to Review Gross Margin by Product or Service | gross margin analysis | Practical | Owners and operators | `/insights/gross-margin-analysis` | financial-planning-analysis | mis-reporting, financial-reporting |
| 25 | A First-Year Finance Checklist for Startup Founders | startup finance checklist | Practical | First-time founders | `/insights/first-year-startup-finance-checklist` | virtual-cfo | accounting-bookkeeping, /solutions |
| 26 | Building a Budget for Seasonal Revenue | seasonal business budgeting | Practical | Seasonal business owners | `/insights/budgeting-for-seasonal-revenue` | budgeting-forecasting | cash-flow-management, financial-modelling-strategy |
| 27 | How to Prepare a Business Cash Flow Review | cash flow review checklist | Practical | Owners and finance teams | `/insights/business-cash-flow-review` | cash-flow-management | mis-reporting, virtual-cfo |
| 28 | Selecting Financial Reports for a Board or Founder Meeting | board financial reporting | Practical | CEOs and finance leads | `/insights/financial-reports-for-board-meetings` | financial-reporting | virtual-cfo, financial-planning-analysis |
| 29 | What to Bring to Your First Financial Consulting Meeting | financial consulting for small business | Commercial | Small business owners | `/insights/financial-consulting-meeting-checklist` | virtual-cfo | /services, /contact |
| 30 | How to Plan for Cash Commitments Before an Expansion | cash flow planning for expansion | Commercial | Growing businesses | `/insights/cash-flow-planning-for-expansion` | cash-flow-management | financial-modelling-strategy, /solutions |
