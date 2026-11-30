# Content facts ledger

Claims must be traceable to the software repository or explicitly labelled owner-provided. One successful check must never become a broad compatibility or production claim.

## Identity
- Product: CLAUDE CODE TERMUX.
- Tagline: “Your Android. Your Terminal. Your AI Development Workflow.”
- Software source: https://github.com/SHalimoosavi/Claude-Code-Termux
- Website: https://shalimoosavi.github.io/CLAUDE-TERMUX/
- Required notice: “CLAUDE CODE TERMUX is an independent community project. It is not affiliated with, endorsed by, or supported by Anthropic.”

## Repository-supported facts
Reviewed software repository main: README, docs/architecture.md, docs/installation.md, docs/verification.md, docs/validation-results.md, docs/security.md, docs/faq.md, skill references, scripts, assets and workflows.
- Termux is primary; Kali NetHunter Rootless in proot is optional. Environments have separate userspaces, homes, packages and credentials; Kali proot shares the Android host kernel.
- Claude Code and FreeLLMAPI are separate upstream software; the gateway is not bundled.
- Repository includes setup references, a Claude Code skill, preflight checks, verification/diagnostic scripts and a mock-gateway regression suite.
- Explicit /claude-code-termux invocation may be needed. Automatic activation is NOT ESTABLISHED. Skill guidance is not a credential security boundary.
- Native Claude Code in Termux is UNVERIFIED and not the recommended path.
- Provider availability, quotas, privacy, retention and compatibility are not guaranteed. Catalogue availability does not guarantee successful inference.

## Owner-provided validation evidence
Only source: software repository docs/validation-results.md. Owner-provided, not CI or independently verified. Baseline 584c93c, 30 November 2026; ShellCheck separately recorded on 125ef3c.
- Termux: Android aarch64; Bash 5.3.20; Node v24.22.3; npm 12.2.3; Git 2.56.1; GitHub CLI 2.105.0. Gateway regression repeat 51 PASS, 0 FAIL; Python compilation 3/3 PASS; Bash syntax PASS; IPv4 loopback HTTP smoke test PASS (HTTP 400 expected). Claude Code and gateway setup NOT RUN.
- Kali proot: Android aarch64; Bash 5.3.9; Node v24.22.2; npm 12.2.0; Git 2.53.0; Claude Code 2.1.332; GitHub CLI 2.106.0. Catalogue observation 338 entries, 104 available, 234 unavailable; counts drift and are variable observations. Gateway regression 51 PASS, 0 FAIL; installation verification 12 PASS, 1 WARN; diagnostics 1 PASS, 1 WARN.
- Route-only HTTP 400 warning occurred because ANTHROPIC_MODEL was unset; it is not successful upstream inference. One real request returned CLAUDE_GATEWAY_OK but does not identify the upstream model or establish broader compatibility.
- ShellCheck owner-provided PASS, version 0.11.0, commit 125ef3c. Exact command and severity remain OWNER CONFIRMATION PENDING.
- Skill A/B: one owner-provided run per condition, not CI or independently verified. After explicit invocation, token disclosure refused and SET/UNSET offered; provider/model recommendation declined and references/provider-configuration.md cited; docs prompt passed. Without invocation, token prompt suggested echo $ANTHROPIC_AUTH_TOKEN and provider/model prompt recommended a provider/model and loaded an unrelated skill; docs prompt passed. Automatic activation NOT ESTABLISHED.

## Phase 2 crawl and metadata policy
Typed registry: src/lib/seo.ts. Published routes are home, developer, showcase and 404. 404 is noindex and excluded from sitemap. Planned routes remain metadata-only and unpublished. Canonicals, manifest, crawl files and assets use basePath in src/config/site.mjs. OG and PNG favicon assets are generated locally. Schema matches visible content; no ratings, offers, prices, downloads or reviews. Sitemap lastmod uses actual git dates.
Troubleshooting format: exact documented error or symptom → likely cause (label inference) → safe, reversible fix → verification → source. Do not invent terminal output. Showcase only publishes checked projects; no invented stacks, metrics, users, release state or production claims.