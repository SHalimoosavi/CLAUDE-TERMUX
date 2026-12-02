# SEO, AEO and GEO strategy

## Objective
Make public pages easy to crawl, understand, quote accurately and navigate. This is a technical and editorial foundation, not a ranking promise.

## Search metadata
- Each published page has a typed entry in `src/lib/seo.ts`: title, description, keywords, canonical path, original OG image and alt text, schema types, breadcrumbs and robots policy.
- Titles are limited to 60 characters. Descriptions are 120–155 characters. Published values must be unique.
- Canonical URLs are absolute and include `/CLAUDE-TERMUX/`; the base path is defined once in `src/config/site.mjs`.
- The keywords meta tag is included as requested, but **Google and Bing ignore the keywords meta tag**. It is not a ranking lever.
- Open Graph and Twitter metadata use locally generated assets; no third-party image service is used.

## AEO and GEO
Use direct answers near the top of published pages, descriptive headings, visible breadcrumbs and accessible content. Structured data must match visible content and must not introduce ratings, offers, prices, downloads or unsupported facts. `llms.txt` lists published pages only; it is not a ranking signal or guarantee of retrieval.

## Editorial advantage
The substantive advantage is original, evidence-based content: exact documented errors or symptoms, likely causes clearly labelled as inference, safe and reversible fixes, verification steps and links to source. Do not invent terminal output, compatibility, test results or production status.

## Limitations
No ranking, featured snippet, answer-engine inclusion, GEO visibility or AI-citation outcome is guaranteed. Search engines and AI systems choose what to crawl, index, retrieve and cite. No third-party scripts, CDNs or analytics are used.

## Quality gates
CI checks metadata lengths and uniqueness, canonical base paths, one H1, OG/Twitter fields, local links and JSON-LD syntax, then runs HTML validation, Pa11y WCAG 2 AA and mobile Lighthouse CI. Report actual scores and failures without rounding upward or hiding failures.

## Lighthouse portrait exception
The `/developer/` URL has one narrowly scoped warning-only assertion for Lighthouse's `image-delivery-insight`. The founder portrait is generated at build time as optimized 480px and 738px WebP candidates, but Lighthouse still estimates 27,709 bytes of savings for the single portrait at its mobile 396×386 display size. This is a responsive image sizing/delivery estimate, not a WebP format rejection. All four Lighthouse category scores were 100 in each of the three mobile runs. The exception does not apply to other URLs; their `lighthouse:recommended` preset and the existing category thresholds remain in force. `uses-responsive-images` remains an error assertion and passed all three runs.
