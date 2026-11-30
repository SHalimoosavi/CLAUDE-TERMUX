# Owner confirmations and editorial decisions

## Confirmed
- [x] GitHub Pages URL and single basePath configuration.
- [x] GitHub Actions deployment uses configure-pages, upload-pages-artifact and deploy-pages.
- [x] Shared footer credit and full Anthropic non-affiliation notice.
- [x] First-person /developer/ profile and confirmed public titles.
- [x] Person schema limited to confirmed name, titles, company and GitHub sameAs.
- [x] Typed metadata registry includes published pages and planned unpublished entries.
- [x] Titles <=60 characters; descriptions 120–155 characters; keywords 5–8 per entry.
- [x] 404 is noindex and excluded from sitemap and llms.txt.
- [x] Visible breadcrumbs and content-matching schema.
- [x] Sitemap lastmod uses real git commit dates.
- [x] OG images and favicon are generated locally; no third-party image service.
- [x] No third-party scripts, CDNs, analytics or remote fonts.
- [x] CI gates cover metadata, internal links, JSON-LD, HTML, Pa11y and mobile Lighthouse.

## Pending
- [ ] Pages must already be enabled in Settings > Pages before configure-pages runs with default GITHUB_TOKEN. Phase 2 removes the unsupported enablement input.
- [ ] Report Lighthouse, Pa11y, HTML and audit results from the actual PR workflow; no scores are pre-claimed.
- [ ] ShellCheck exact command and severity remain owner confirmation pending.

## Limitations
Google and Bing ignore the keywords meta tag. No ranking, answer-engine visibility, GEO outcome or AI citation is guaranteed. Original evidence-based content is the substantive advantage. Planned pages remain unpublished until their phase.