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
- [x] GitHub Pages is enabled: the post-merge main deployment after PR #16 completed successfully in Actions run #47004101174.
- [x] Phase 5B HTML, browser, Pa11y and Lighthouse results were reported from actual PR workflow run #47011982716, including intermediate failures and the three mobile Lighthouse reports per new route.
- [x] The public contribution page copies the Termux and Kali command blocks exactly from `docs/contribution-guide.md`; the documented `--severity=style` option is retained, and a missing local ShellCheck is reported as NOT RUN.

## Limitations
Google and Bing ignore the keywords meta tag. No ranking, answer-engine visibility, GEO outcome or AI citation is guaranteed. Original evidence-based content is the substantive advantage. Planned pages remain unpublished until their phase.

## Phase 5A owner confirmation record

- [x] Phase 5A source baseline rechecked: software repository main is unchanged at 2729797d9da26c5dd1d2e11b4dfdd0b520433de8 (1 December 2026, 15:32:24 UTC).
- [ ] Website repository has no LICENSE file at the Phase 5A base commit. Per owner instruction, do not create a website LICENSE in Phase 5A or Phase 5B; the /license/ page reproduces the separate software repository's MIT LICENSE and clearly scopes it to that software repository.
- [ ] Any new claim not documented in the pinned software source must be confirmed by the owner before publication; omit it until confirmed.


## Phase 5B owner confirmations
- [ ] The website repository `SHalimoosavi/CLAUDE-TERMUX` has no root `LICENSE` file in the verified main tree. Recommendation: decide whether to add a separate license for the website source before inviting reuse or redistribution. The software repository's MIT LICENSE applies to the software repository's licensed material; do not assume it automatically licenses this separate website repository. No website LICENSE was created in Phase 5B.
- [ ] Confirm whether any additional upstream projects should be attributed beyond those explicitly named by the software repository. Phase 5B publishes only Claude Code, FreeLLMAPI, Termux and Kali NetHunter Rootless.
- [ ] Confirm the exact ShellCheck command/severity noted in the software repository's validation record if that owner-only detail is later needed. It is not required for the public contribution instructions, which quote the current contribution guide.

## Phase 5B source baseline
- [x] Software repository main rechecked at `9a4822ad889d6e1e1d768d3c724dad2bdc9fd1dc`, dated 3 December 2026, 01:05:42 UTC.
- [x] Diff from `2729797d9da26c5dd1d2e11b4dfdd0b520433de8` is README.md only.
