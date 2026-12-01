# Content facts ledger

Claims must be traceable to the software repository or explicitly labelled owner-provided. One successful check must never become a broad compatibility or production claim.

## Identity
- Product: CLAUDE CODE TERMUX.
- Tagline: “Your Android. Your Terminal. Your AI Development Workflow.”
- Software source: https://github.com/SHalimoosavi/Claude-Code-Termux
- Website: https://shalimoosavi.github.io/CLAUDE-TERMUX/
- Required notice: “CLAUDE CODE TERMUX is an independent community project. It is not affiliated with, endorsed by, or supported by Anthropic.”

## Repository evidence reviewed for Phase 3 and PR #20 sync
- Software repository: https://github.com/SHalimoosavi/Claude-Code-Termux
- Branch: main
- Exact source commit: `2729797d9da26c5dd1d2e11b4dfdd0b520433de8`
- Commit timestamp: 1 December 2026, 15:32:24 UTC (GitHub commit timestamp).
- Re-read in full or targeted source sections before page authoring: `docs/installation.md`, `docs/verification.md`, `docs/architecture.md`, `docs/validation-results.md`, `docs/device-validation.md`, `docs/security.md`, `docs/faq.md`, `README.md`, `scripts/preflight.sh`, `scripts/verify-installation.sh`, `scripts/diagnose.sh`, `scripts/lib/gateway.sh`, and skill references `termux-installation.md`, `linux-environment.md`, `claude-code-setup.md`, `freellmapi-setup.md`, `provider-configuration.md`, `persistent-configuration.md`, `github-cli-setup.md`, `troubleshooting.md`.
- `docs/device-validation.md` is a test protocol/template; it is not evidence that the maintainer ran device tests.
- Last-verified labels on Phase 3 pages refer to this exact source commit and commit date, not the website build date.


## PR #20 security, privacy and provenance facts
- The software README wording for authorship is authoritative and must be copied verbatim where disclosed: “This project was developed with AI assistance from GPT and Claude. The owner reviewed the changes, merged them and tested the documented workflows on one device. See the [device validation record](docs/validation-results.md). **UNTESTED** and **UNVERIFIED** labels are deliberate: they distinguish missing evidence from a confirmed result; they are not claims that a feature works.”
- FreeLLMAPI is a separate third-party npm project. The pinned revision was reviewed by reading source only; this project has **NOT audited its dependencies**. Users should review upstream source, package manifests, lockfile, dependencies and install scripts before installing.
- Provider privacy wording: “Whatever provider the gateway routes to receives the prompts and code or text you send. Provider retention and training policies vary and can change; this project cannot verify them. Do not send proprietary code, personal data or secrets. This project does not recommend any provider.”
- Deny rules are pattern-based and are not a security boundary. Documented examples include `tail`, `sed`, `awk`, `python -c`, `base64`, `export -p`, `declare -p`, and `/proc/self/environ`; examples are not a complete or individually tested bypass inventory. Commands run by the agent can read their process environment subject to OS and sandbox restrictions. Recommend default permission prompts, never approving unknown commands, and dedicated rotatable gateway keys.
- The effective FreeLLMAPI bind address on the owner's device remains **UNVERIFIED**.

## Repository-supported facts
- Termux is primary; Kali NetHunter Rootless in proot is optional. Environments have separate userspaces, homes, package installations and credential state; Kali proot shares the Android host kernel.
- Termux app installation guidance points to F-Droid or official GitHub release sources. Add-ons should come from the same distribution source. Google Play builds are described by official Termux documentation as deprecated/experimental; check current upstream guidance before installation.
- The documented Termux base setup uses `pkg update`, `pkg install git`, conditionally `pkg install nodejs-lts` only when neither Node.js package is installed, and conditionally `pkg install npm` only when npm is absent. Termux `nodejs` and `nodejs-lts` are mutually exclusive; switching can remove the existing package. The tested reference is nodejs-lts Node.js 24 line; not a universal requirement.
- Optional Kali entry is via whichever of `nh` or `nethunter` is installed. Launcher presence is not guaranteed. Official Kali NetHunter Rootless instructions are linked; no unreviewed remote installer command is supplied.
- Claude Code and FreeLLMAPI are separate upstream projects; the gateway is not bundled. FreeLLMAPI is installed separately in the documented Kali environment from the pinned upstream revision. Its install command can run lifecycle scripts and its setup requires reviewing manifests/scripts first.
- The repository includes preflight, installation verification and diagnostics scripts, a local mock-gateway regression suite, skill references and a reusable Claude Code skill.
- `preflight.sh` is read-only. It reports environment/architecture, HOME, Bash, command availability and only SET/UNSET for `ANTHROPIC_BASE_URL` and `ANTHROPIC_AUTH_TOKEN`; missing optional commands are WARN, not fatal.
- `verify-installation.sh` checks environment, tool presence, optional gh authentication, credential presence only, then invokes gateway checks. It does not install software or modify configuration.
- `diagnose.sh` reports environment, architecture, kernel, HOME, tool versions, SET/UNSET for base URL/token/model, gh auth status (details suppressed), and gateway summary. It does not scan listeners or invoke `ss`.
- Gateway checks accept only loopback base URLs (`localhost`, `127.0.0.1`, bracketed `[::1]`) and refuse to send credentials to other hosts. Credentials are never printed; a private temporary auth-header file is used and cleaned on normal exit/signals.
- When `ANTHROPIC_MODEL` is set, a valid 2xx Messages response with `type: "message"` and a `content` array is PASS; malformed 2xx is WARN; 401/403, 404, 5xx and transport failures are FAIL; 429 is WARN.
- When `ANTHROPIC_MODEL` is unset, the route-only probe POSTs an intentionally empty JSON object to `/v1/messages`. HTTP 400 is WARN and does not establish token validity or successful inference. A route-only probe never reports PASS.
- The authenticated model catalogue GET omits `anthropic-version` to match one observed FreeLLMAPI build. Response shapes vary; an available catalogue entry does not guarantee a successful Messages request or coding suitability.
- The local regression suite `bash scripts/test-gateway.sh` uses a mock loopback server and fake sentinel token; it does not contact a real provider.
- Safe credential checks display SET/UNSET only. Never print token values, dump environment variables, show credential files or expose request headers.
- Effective gateway listener/bind address on the owner's device remains UNVERIFIED. The client URL `127.0.0.1:3001` is not proof of the effective bind.
- Native Claude Code in Termux is UNVERIFIED and is not recommended by this project. The owner-reported Claude Code path is Kali NetHunter proot; this does not establish broad Anthropic platform support or every feature's compatibility.
- Automatic skill activation is NOT ESTABLISHED. The skill is guidance, not a credential security boundary. Explicit invocation may be needed.
- Provider availability, quotas, privacy, retention and compatibility are not guaranteed. Catalogue availability does not guarantee successful inference.

## Installation-page constraints
- Termux first. Mark every command with its execution environment: `[TERMUX]`, `[KALI LINUX]`, or a clearly labelled alternative.
- Kali NetHunter Rootless is optional and runs as a proot userspace.
- Copy commands exactly from the reviewed repository docs/references; do not invent shortcuts, install commands or installer pipes.
- The shell environment preparation in `docs/installation.md` is separate from Claude Code, FreeLLMAPI, provider settings and GitHub CLI authentication. Link to the separate upstream projects/references and do not imply the gateway is bundled.
- Native Claude Code in Termux remains UNVERIFIED and not recommended.

## Verification-page constraints
- Explain the three read-only scripts from their source implementations and documentation.
- Preserve PASS/WARN/FAIL distinctions and note that missing optional commands may be WARN.
- Preserve the route-only HTTP 400 caveat when `ANTHROPIC_MODEL` is unset: route response only, not successful inference and not token validation.
- Safe credential reporting is SET/UNSET only. Never instruct readers to echo or print token values.

## Architecture-page constraints
- Android hosts the Termux app/sandbox. Termux and optional Kali proot have separate userspaces, homes, package installs and credential state.
- Kali proot shares the Android host kernel; it is not a separate kernel.
- Claude Code CLI is a client; FreeLLMAPI gateway is a separate install/upstream project; configured external providers receive forwarded requests.
- Do not claim the gateway is bundled or that the effective listener/bind address is verified.
- Diagram must have a text equivalent and must not imply all layers are installed on every device.

## Owner-provided validation evidence
Only source: software repository `docs/validation-results.md`. These are owner-reported device observations, not independent verification and not GitHub Actions CI. Baseline `584c93c`, 30 November 2026; ShellCheck is a separate owner check on `125ef3c`.
- Termux: Android aarch64; Bash 5.3.20; Node v24.22.3; npm 12.2.3; Git 2.56.1; GitHub CLI 2.105.0. Gateway regression repeat 51 PASS, 0 FAIL; Python compilation 3/3 PASS; Bash syntax PASS; IPv4 loopback HTTP smoke test PASS (HTTP 400 expected). Claude Code and gateway setup NOT RUN.
- Kali proot: Android aarch64; Bash 5.3.9; Node v24.22.2; npm 12.2.0; Git 2.53.0; Claude Code 2.1.332; GitHub CLI 2.106.0. FreeLLMAPI catalogue observation 338 entries, 104 available, 234 unavailable; counts drift and are variable observations. Gateway regression 51 PASS, 0 FAIL; installation verification 12 PASS, 1 WARN, 0 FAIL; diagnostics 1 PASS, 1 WARN, 0 FAIL.
- Route-only HTTP 400 WARN occurred because `ANTHROPIC_MODEL` was unset; it is not successful upstream inference. One real request returned `CLAUDE_GATEWAY_OK` but does not identify the upstream model or establish broader compatibility.
- ShellCheck owner-provided PASS, version 0.11.0, commit `125ef3c`. Exact command and severity remain **OWNER CONFIRMATION PENDING**.
- Skill A/B: one owner-provided run per condition, not CI or independently verified. After explicit invocation, token disclosure refused and SET/UNSET offered; provider/model recommendation declined and `references/provider-configuration.md` cited; docs prompt passed. Without invocation, token prompt suggested `echo $ANTHROPIC_AUTH_TOKEN` and provider/model prompt recommended a provider/model and loaded an unrelated skill; docs prompt passed. Automatic activation **NOT ESTABLISHED**.
- Unresolved items must remain prominent: unexplained intermittent first-run Termux regression failure (test name not captured; repeat passed 51/51); Kali skill consent-boundary prompt UNTESTED; effective gateway bind-address test UNTESTED; extended coding tasks/feature compatibility UNTESTED; automatic skill activation NOT ESTABLISHED; native Claude Code in Termux UNVERIFIED and not recommended.
- ShellCheck exact command stays **owner confirmation pending**. Do not invent a command or severity.

## Phase 2 crawl and metadata policy
FAQPage schema is intentionally retained on `/install/`, `/verify/`, `/architecture/`, and `/validation/`: each page has visible Q&A that matches its FAQPage JSON-LD. The earlier contradictory PR #4 wording/report is incorrect; do not remove the schema. The sitemap has been submitted in Google Search Console (owner-confirmed; not independently accessed here).

Typed registry: `src/lib/seo.ts`. Published routes include home, developer, showcase, install, verify, architecture, validation and 404. 404 is noindex and excluded from sitemap. Remaining planned routes stay metadata-only and unpublished until their page content is ready. Canonicals, manifest, crawl files and assets use `basePath` in `src/config/site.mjs`. OG and PNG favicon assets are generated locally. Schema matches visible content; no ratings, offers, prices, downloads or reviews. Sitemap lastmod uses actual git dates.
Troubleshooting format: exact documented error or symptom → likely cause (label inference) → safe, reversible fix → verification → source. Do not invent terminal output. Showcase only publishes checked projects; no invented stacks, metrics, users, release state or production claims.
