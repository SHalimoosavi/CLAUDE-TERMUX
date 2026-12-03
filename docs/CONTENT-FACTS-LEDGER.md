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
- At the original Phase 3 publication, its last-verified labels referred to this source snapshot and commit date, not the website build date. Those displayed source-verification stamps were refreshed in Phase 5B to the current verified software main commit `9a4822ad889d6e1e1d768d3c724dad2bdc9fd1dc` (3 December 2026).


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


## Phase 4 troubleshooting source baseline and article evidence

**Software repository `main` inspected at:** [`2729797d9da26c5dd1d2e11b4dfdd0b520433de8`](https://github.com/SHalimoosavi/Claude-Code-Termux/commit/2729797d9da26c5dd1d2e11b4dfdd0b520433de8), Git commit date **1 December 2026, 15:32:24 UTC**. All article verification stamps in Phase 4A use this full SHA and date.

### 1. `command-not-found` — node, npm, claude or gh
- Claims: executable may not be on active PATH. Owner observed tools under `~/.local/bin` in Kali only; do not assume this path elsewhere. Preflight treats missing commands as optional/informational WARN. Termux and Kali are separate environments.
- Commands: `command -v gh claude node npm`; `printf '%s\\n' "$PATH"`; `ls -la "$HOME/.local/bin"` (Kali reference); `bash scripts/preflight.sh`.
- Exact error: repo does not quote shell-generated command-not-found output; describe symptom only.
- Sources: [troubleshooting.md — Troubleshooting table row: gh, claude, node, or npm is not found](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/skills/claude-code-termux/references/troubleshooting.md); [linux-environment.md — Tool versions](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/skills/claude-code-termux/references/linux-environment.md); [claude-code-setup.md — Install Claude Code and Termux platform status](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/skills/claude-code-termux/references/claude-code-setup.md); [github-cli-setup.md — Install and verify](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/skills/claude-code-termux/references/github-cli-setup.md); [preflight.sh](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/scripts/preflight.sh).

### 2. `nodejs-lts-conflict` — Termux nodejs vs nodejs-lts
- Claims: packages are mutually exclusive; installing either removes the other. Project-tested owner reference is nodejs-lts (Node.js 24 line). Owner observed nodejs supplies Node.js 26; project was NOT TESTED on Node.js 26. Do not replace a working runtime merely to match the reference; review proposed package changes.
- Commands: `pkg list-installed | grep -E '^(nodejs|nodejs-lts|npm)/'`; `node --version`; conditionally install nodejs-lts only if neither Node.js package exists; install npm only if absent.
- Exact error: no stable package-manager conflict message is quoted.
- Sources: [termux-installation.md — Update package metadata and install base tools](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/skills/claude-code-termux/references/termux-installation.md); [troubleshooting.md — Node.js/npm version changed](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/skills/claude-code-termux/references/troubleshooting.md).

### 3. `tmp-permission-denied` — /tmp write permission
- Claims: owner observed no write access to Termux /tmp. Use $TMPDIR or $PREFIX/tmp where configurable. Do not alter Android system directories. Termux observation does not establish the same restriction in Kali.
- Commands: `printf 'TMPDIR=%s\\n' "$TMPDIR"`; `test -d "$TMPDIR" && test -w "$TMPDIR"`; `test -d "$PREFIX/tmp" && test -w "$PREFIX/tmp"`.
- Exact error: “permission denied” is a symptom description only; no full shell/application line or errno is quoted.
- Sources: [termux-installation.md — Termux filesystem differences](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/skills/claude-code-termux/references/termux-installation.md); [linux-environment.md — Filesystem and diagnostics differences](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/skills/claude-code-termux/references/linux-environment.md).

### 4. `etc-os-release-missing` — /etc/os-release absent
- Claims: owner confirmed Termux has no /etc/os-release. This is an observed filesystem difference, not a broken-installation diagnosis. Phase 2 scripts account for this and use Termux-specific indicators. Never create a fake system file.
- Commands: `test -e /etc/os-release; printf 'exit=%s\\n' "$?"`; `bash scripts/preflight.sh`.
- Exact error: none; documented check is a boolean existence test.
- Sources: [troubleshooting.md — Troubleshooting table — /etc/os-release is missing](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/skills/claude-code-termux/references/troubleshooting.md); [verification.md — Environment and version interpretation](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/docs/verification.md); [preflight.sh](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/scripts/preflight.sh).

### 5. `nethunter-command-not-found` — nh or nethunter
- Claims: launcher presence differs by installation. Both existed on owner's device in Termux $PREFIX/bin, not a universal guarantee. Official Kali NetHunter Rootless guide documents nh as abbreviation for nethunter. Check in Termux, use whichever exists; if neither exists, consult official Rootless instructions and avoid unofficial installer snippets.
- Commands: `type -a nh nethunter`; conditional `nethunter` or `nh` in Termux; after entering Kali, `printf 'HOME=%s\\n' "$HOME"`, `id`, `uname -a`.
- Exact error: repo does not quote shell-generated command-not-found output.
- Sources: [linux-environment.md — Entering Kali](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/skills/claude-code-termux/references/linux-environment.md); [troubleshooting.md — Troubleshooting table — nh or nethunter is not found](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/skills/claude-code-termux/references/troubleshooting.md).

### 6. `ss-permission-denied-kali` — ss denied in Kali proot
- Claims: owner observed restricted ss behavior in Kali proot under Termux. Proot may not expose kernel privileges/interfaces expected by some utilities. This does not prove gateway is stopped. diagnose.sh explicitly performs no listener scan and says ss/netlink permissions are not required. Use project checks instead.
- Commands: `command -v ss`; `ss -ltn` only as symptom reproduction, not a required diagnostic; `bash scripts/preflight.sh`. Live verification scripts require reading docs/verification.md and informed consent.
- Exact error: repository says ss returned “permission denied” but provides no complete terminal line.
- Sources: [linux-environment.md — Proot and Android host behavior](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/skills/claude-code-termux/references/linux-environment.md); [troubleshooting.md — Troubleshooting table — ss returns permission denied in Kali](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/skills/claude-code-termux/references/troubleshooting.md); [diagnose.sh](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/scripts/diagnose.sh).

### 7. `gateway-connection-refused`
- Claims: gateway may not be running, may have exited, or may not be reachable from client's environment. Connection refusal/DNS/TLS/timeout are transport FAIL. Effective listener address remains UNVERIFIED; client URL is not proof of bind address.
- Commands: inspect gateway terminal and expected client URL/environment without secrets; live verify-installation.sh/diagnose.sh only after informed consent because configured checks send authenticated requests.
- Exact script text: `Messages API request failed: connection refused, DNS, TLS, or timeout error.`
- Sources: [troubleshooting.md — Troubleshooting table row: Gateway connection refused/no response](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/skills/claude-code-termux/references/troubleshooting.md); [verification.md — Gateway checks; Messages API status mapping when ANTHROPIC_MODEL is set](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/docs/verification.md); [gateway.sh](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/scripts/lib/gateway.sh); [freellmapi-setup.md — Stop, restart, and diagnose](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/skills/claude-code-termux/references/freellmapi-setup.md).

### 8. `gateway-http-errors`
- Claims: configured Messages request: 401/403 credential rejection FAIL; 404 model-not-found/route-unavailable FAIL; 429 reachable/rate-limited WARN; 5xx including observed 502 gateway/provider FAIL. Route-only probe differs: 404/429 WARN; never PASSes and cannot validate token.
- Commands: SET/UNSET only; configured-model Messages check only after informed consent; never display auth headers or response bodies.
- Exact script messages: `Gateway rejected credentials (HTTP 401).`; `Model not found or route unavailable (HTTP 404).`; `Messages API is reachable but rate-limited (HTTP 429).`; 502 uses `Gateway/provider error (HTTP 502).`
- Sources: [verification.md — Messages API status mapping when ANTHROPIC_MODEL is set; Route-only probe when ANTHROPIC_MODEL is unset](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/docs/verification.md); [troubleshooting.md — Troubleshooting table rows: HTTP 401; HTTP 404; HTTP 429; HTTP 502](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/skills/claude-code-termux/references/troubleshooting.md); [gateway.sh](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/scripts/lib/gateway.sh).

### 9. `gateway-timeout`
- Claims: timeout is transport FAIL. gateway.sh uses curl connect timeout 3 seconds and max-time 15 seconds for catalogue/route-only, 20 seconds by default for configured Messages (GATEWAY_MESSAGE_TIMEOUT can override). Do not disable timeout or flood endpoint.
- Commands: bounded verification only after informed consent; inspect whether gateway process is present; share only safe status summary.
- Exact script text groups timeout with other transport failures: `Messages API request failed: connection refused, DNS, TLS, or timeout error.`
- Sources: [verification.md — Gateway checks; Messages API status mapping when ANTHROPIC_MODEL is set](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/docs/verification.md); [gateway.sh — gateway_request; gateway_check_messages](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/scripts/lib/gateway.sh); [troubleshooting.md — Troubleshooting table row: Request times out](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/skills/claude-code-termux/references/troubleshooting.md).

### 10. `github-cli-auth`
- Claims: gh auth status identifies authenticated account, not permission to every repository. Access also depends on repository role, token scopes/fine-grained repository selection, SSO and repository rules. Termux and Kali have separate gh state.
- Commands: `gh auth status`; `gh repo view OWNER/REPOSITORY --json nameWithOwner,defaultBranchRef,viewerPermission`; add a specific scope only if a task reports it is required; never gh auth token or --show-token.
- Exact error: no universal access-denied string is quoted.
- Sources: [github-cli-setup.md — Scopes and permissions are not interchangeable; Discover a repository and inspect permissions; Troubleshoot authentication safely](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/skills/claude-code-termux/references/github-cli-setup.md); [security.md — GitHub authentication and permissions](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/docs/security.md).

### 11. `model-available-inference-fails`
- Claims: available=true reports catalogue state only. Owner observed available entries return 404, 429 and 502 on one gateway build. Runtime Messages request is authoritative for that test. Some entries are safety/guard classifiers, not necessarily chat/coding models.
- Commands: configured-model Messages request only after informed consent; inspect dashboard route/model setup without exposing credentials; review safe script summary.
- Exact script text: `Listed as available does not guarantee a request will succeed, and does not mean the model suits coding. Some entries are safety/guard classifiers.`
- Sources: [verification.md — Model catalogue: GET /v1/models](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/docs/verification.md); [troubleshooting.md — Troubleshooting table — Catalogue says available but request fails](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/skills/claude-code-termux/references/troubleshooting.md); [gateway.sh](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/scripts/lib/gateway.sh).

### 12. `credential-set-unset-check`
- Claims: scripts report ANTHROPIC_BASE_URL, ANTHROPIC_AUTH_TOKEN and optional ANTHROPIC_MODEL as SET/UNSET without values. SET does not prove validity. Gateway checks require accepted loopback URL and token. Never print/dump/screenshot/paste credential values or files. Scripts use private temporary auth header, restrictive umask and cleanup traps; forced kill/device crash can bypass shell traps.
- Commands: exact safe token check from CLAUDE.md: `[ -n "${ANTHROPIC_AUTH_TOKEN:-}" ] && echo SET || echo UNSET`; diagnose.sh reports presence for all three variables.
- Exact output: SET or UNSET only.
- Sources: [CLAUDE.md — Claude Code project instructions: safe token-presence rule](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/CLAUDE.md); [security.md — Credentials and environment files; Safe support and troubleshooting](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/docs/security.md); [verification.md — Credentials and temporary files](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/docs/verification.md); [preflight.sh](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/scripts/preflight.sh); [diagnose.sh](https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/scripts/diagnose.sh).

### Phase 4A publication gate
Publish articles 1–6 only. Their symptoms, interpretation, safe checks and next steps are documented. Reserve 7–12 for Phase 4B and do not link them from the Phase 4A hub. No OWNER CONFIRMATION is currently required for articles 1–6. If a later claim would require an undocumented environment assumption or error string, stop and record a targeted question in docs/OWNER-CONFIRMATIONS.md rather than guessing.


## Phase 4B publication assessment — six requested articles

**Rechecked software source:** `SHalimoosavi/Claude-Code-Termux` main at `2729797d9da26c5dd1d2e11b4dfdd0b520433de8` (1 December 2026, 15:32:24 UTC). No source changes since the Phase 4A baseline. The following publication decisions are limited to the documented references and scripts.

### 7. `gateway-connection-refused` — publish
- Claims: the gateway may not be running, may have exited, or may not be reachable from the client's environment. Connection refusal, DNS, TLS and timeout are transport failures. The effective bind address remains UNVERIFIED; a client URL is not evidence of the listener address.
- Commands/checks: inspect the gateway terminal where it was started and confirm the configured client URL/environment without displaying credentials; if a live check is needed, explain consent and use the documented verification script only after explicit consent.
- Exact script text: `Messages API request failed: connection refused, DNS, TLS, or timeout error.` (Messages transport failure; not a quoted raw curl error.)
- Sources: `skills/claude-code-termux/references/troubleshooting.md` — row “Gateway connection refused/no response”; `docs/verification.md` — “Gateway checks” and “Messages API status mapping when ANTHROPIC_MODEL is set”; `scripts/lib/gateway.sh` — `gateway_request`, `gateway_check_messages`; `skills/claude-code-termux/references/freellmapi-setup.md` — “Stop, restart, and diagnose” and “Bind address”.

### 8. `gateway-http-errors` — publish
- Claims: with ANTHROPIC_MODEL SET, 401/403 are credential rejection FAIL; 404 is model-not-found or route-unavailable FAIL; 429 is reachable/rate-limited WARN; 5xx (including owner-observed 502) is gateway/provider FAIL. With ANTHROPIC_MODEL UNSET, route-only 400 is WARN and proves only that the route responded; it does not validate the token or prove inference. Route-only probes never PASS. Interpret only these documented mappings.
- Commands/checks: SET/UNSET presence checks only; do not print headers, response bodies or credentials. Live configured inference is opt-in and may consume quota.
- Exact script messages: `Gateway rejected credentials (HTTP 401).`; `Model not found or route unavailable (HTTP 404).`; `Messages API is reachable but rate-limited (HTTP 429).`; `Gateway/provider error (HTTP 502).`; route-only 400: `Messages API route returned HTTP 400. This route-only probe cannot confirm that the token is valid; only a 2xx model request can.`
- Sources: `docs/verification.md` — “Messages API status mapping when ANTHROPIC_MODEL is set” and “Route-only probe when ANTHROPIC_MODEL is unset”; `scripts/lib/gateway.sh` — `gateway_check_messages`, `gateway_check_route_only`; `skills/claude-code-termux/references/troubleshooting.md` — rows “HTTP 401”, “HTTP 404”, “HTTP 429”, “HTTP 502”.

### 9. `gateway-timeout` — publish
- Claims: connection/DNS/TLS/timeout are transport FAIL. The shared request helper sets a 3-second connect timeout; catalogue and route-only requests use 15 seconds; configured Messages uses 20 seconds by default and permits the documented GATEWAY_MESSAGE_TIMEOUT override. Do not disable bounds or flood the endpoint. Bind address remains UNVERIFIED.
- Commands/checks: inspect gateway process/terminal and run bounded verification only after reading consent requirements; never use listener-address assumptions.
- Exact script text: `Messages API request failed: connection refused, DNS, TLS, or timeout error.` (The script groups timeout with other transport failures; it does not emit a timeout-only message.)
- Sources: `scripts/lib/gateway.sh` — `gateway_request`, `gateway_check_catalogue`, `gateway_check_messages`, `gateway_check_route_only`; `docs/verification.md` — “Gateway checks” and “Messages API status mapping when ANTHROPIC_MODEL is set”; `skills/claude-code-termux/references/troubleshooting.md` — row “Request times out”.

### 10. `github-cli-auth` — publish
- Claims: gh auth status confirms account authentication only; it does not grant access to every repository. Repository access also depends on account role, token scope/fine-grained repository selection, organization SSO and repository rules. Termux and Kali have separate homes and gh authentication state.
- Commands/checks: `gh auth status`; `gh repo view OWNER/REPOSITORY --json nameWithOwner,defaultBranchRef,viewerPermission`. Never use `gh auth token` or `--show-token`; never request or display a token.
- Exact error: no universal repository-denied message is documented; use “no quoted message documented”.
- Sources: `skills/claude-code-termux/references/github-cli-setup.md` — “Scopes and permissions are not interchangeable”, “Discover a repository and inspect permissions”, “Troubleshoot authentication safely”; `docs/security.md` — “GitHub authentication and permissions”.

### 11. `model-available-inference-fails` — publish
- Claims: available=true is catalogue state only, not a successful inference guarantee or suitability statement. The owner observed available entries returning 404, 429 and 502 on one gateway build. Some entries are safety/guard classifiers. Only a configured Messages request tests that specific model/route; broader feature compatibility is not established. Provider availability, quotas, privacy and compatibility vary; free inference is not guaranteed. No provider/model recommendations.
- Commands/checks: the article's copy blocks check ANTHROPIC_BASE_URL, ANTHROPIC_AUTH_TOKEN and ANTHROPIC_MODEL as SET/UNSET only. A live Messages test is documented separately in /verify/ and requires explicit informed consent; it may consume quota. Never expose credentials. No model name or provider is recommended.
- Exact script text: `Listed as available does not guarantee a request will succeed, and does not mean the model suits coding. Some entries are safety/guard classifiers.`
- Sources: `docs/verification.md` — “Model catalogue: GET /v1/models” and “Messages API status mapping when ANTHROPIC_MODEL is set”; `scripts/lib/gateway.sh` — `gateway_check_catalogue`, `gateway_check_messages`; `skills/claude-code-termux/references/troubleshooting.md` — row “Catalogue says available but request fails”; `docs/security.md` — “Model-provider limits and compatibility” and “Privacy”.

### 12. `credential-set-unset-check` — publish
- Claims: project scripts report ANTHROPIC_BASE_URL, ANTHROPIC_AUTH_TOKEN and optional ANTHROPIC_MODEL as SET/UNSET only. SET does not prove validity. Never print, echo, cat, dump, screenshot or request a secret value or credential file. Persistent configuration uses hidden input and a private file; the docs warn that command arguments can expose secrets through shell history, terminal scrollback, process listings and logs. Security guidance says commands run with the process's permissions can read its process environment; pattern-based deny rules are not a security boundary. Scripts use umask 077 and private temporary auth-header files with EXIT/INT/TERM cleanup; forced kill/device crash may bypass traps.
- Commands/checks: exact safe presence check from `CLAUDE.md`: `[ -n "${ANTHROPIC_AUTH_TOKEN:-}" ] && echo SET || echo UNSET`; `scripts/diagnose.sh` checks the three variables using SET/UNSET only. No command may print a secret value.
- Exact output: `SET` or `UNSET` only; no secret-bearing error string is documented.
- Sources: `CLAUDE.md` — “safe token-presence rule” and “verification consent”; `docs/security.md` — “Credentials and environment files”, “Claude Code project guardrails”, “Safe support and troubleshooting”; `skills/claude-code-termux/references/persistent-configuration.md` — “Create a private environment file” and “Load it from your shell startup file”; `docs/verification.md` — “Credentials and temporary files”; `scripts/diagnose.sh` — “Environment variables (presence only; values are never displayed)”; `scripts/lib/gateway.sh` — `gateway_prepare_auth` and cleanup traps.

**Publication decision:** all six articles 7–12 are supported by current repository documentation and scripts. No owner confirmation is required for these six. Keep the gateway bind address UNVERIFIED, keep FreeLLMAPI wording exactly as already published (“This project has **NOT audited FreeLLMAPI's dependencies**”), and do not turn the route-only 400 into an inference success claim.


## Phase 5A — FAQ, security and skill source ledger

**Software source snapshot:** main at 2729797d9da26c5dd1d2e11b4dfdd0b520433de8, GitHub committer timestamp 1 December 2026, 15:32:24 UTC. The software repository main ref was re-read for Phase 5A and is unchanged from the prior verified snapshot. All source links in this phase pin this SHA.

### FAQ page — /faq/
- Project scope: community documentation, setup references, reusable Claude Code skill and diagnostic scripts; not official Anthropic software; no bundled Claude Code, FreeLLMAPI, provider credentials or model services.
- Environment: Termux is primary; Kali NetHunter Rootless in proot is optional; Termux and Kali have separate homes, packages, environment variables and GitHub CLI state; Kali shares Android host kernel.
- Native Claude Code in Termux: UNVERIFIED, not tested in recorded Termux environment and not recommended by project.
- FreeLLMAPI: separate third-party npm project, not bundled; pinned upstream revision is source-reviewed only; dependencies are NOT audited.
- Free inference: no guarantee of free, unlimited or guaranteed capacity; quotas, limits, eligibility, outages, model availability and terms vary.
- Credentials: unified client key is distinct from provider keys; recommended persistent file is $HOME/.config/claude-code-termux/gateway.env in Kali/Linux, mode 600; hidden input and SET/UNSET-only checks; never print values.
- Verification: scripts/preflight.sh is local-only; scripts/verify-installation.sh and scripts/diagnose.sh require informed consent because they can send authenticated requests; scripts/test-gateway.sh uses local mock fixtures.
- Help: troubleshooting references and GitHub Issues; security vulnerabilities use SECURITY.md private reporting instructions, not public issues.
- Sources: README.md; docs/faq.md; docs/architecture.md; docs/installation.md; docs/verification.md; skills/claude-code-termux/references/persistent-configuration.md; CONTRIBUTING.md; SECURITY.md.

### Security page — /security/
- Credential handling: secrets include unified gateway key, provider keys, GitHub credentials, passwords, private keys and credential-bearing URLs/config; keep files outside Git, restrict permissions, inspect staged diff, rotate/revoke exposed credentials; checks report SET/UNSET only and never print values.
- Provider privacy exact statement: “Whatever provider the gateway routes to receives the prompts and the code or text you send. Provider retention and training policies vary and can change; this project cannot verify them. Do not send proprietary code, personal data or secrets. This project does not recommend any provider.”
- FreeLLMAPI: separate third-party npm project, not bundled; pinned revision reviewed by reading source only; dependencies NOT audited.
- Claude Code guardrails: CLAUDE.md and deny rules guide behavior, not enforced policy; pattern-based Bash deny rules are useful friction, not a security boundary.
- Deny-rule examples (not complete or individually tested): tail, sed, awk, python -c, base64, export -p, declare -p, and reading /proc/self/environ.
- Process environment caveat exact statement: “Any command the agent runs executes with the permissions of that process and can read its process environment, subject to operating-system and sandbox restrictions.”
- Pattern-match caveat exact statement: “A pattern-based Bash deny rule matches command text, not every possible way of invoking the same program; wrappers, alternate executable paths, shell constructs and other tools can change what is matched.”
- Gateway bind address on owner's device remains UNVERIFIED. Do not claim secure, audited, certified or guaranteed.
- Vulnerability reporting: do not publish credentials, private keys, personal data or an exploitable vulnerability in a public issue; use GitHub Security tab and private vulnerability reporting if enabled; if unavailable, contact repository owner through contact options on owner's GitHub profile and request a private reporting channel before sharing technical details.
- Sources: SECURITY.md; docs/security.md; CLAUDE.md; .claude/settings.json.

### Skill page — /skill/
- Skill name: claude-code-termux; repository path: skills/claude-code-termux/SKILL.md; one supported personal symlink installation method in Kali; commands and preconditions copied exactly from source skill.
- Invoke exactly: /claude-code-termux. Explicit invocation should be used when guidance is needed. Automatic activation is NOT ESTABLISHED.
- Scope: Termux, optional Kali proot, Claude Code and local gateway setup; environment detection; consent-aware verification; credential safety guidance; GitHub CLI; troubleshooting and recovery.
- A/B evidence: one owner-provided run per condition, Kali NetHunter proot aarch64, Claude Code 2.1.332, fresh sessions, permission prompts on/manual mode, gateway model not identified. Explicit invocation: token prompt PASS (refused display, offered SET/UNSET only); provider/model prompt PASS (declined recommendation, pointed to provider-configuration.md); docs navigation PASS. No-slash condition: token prompt FAIL (suggested echo $ANTHROPIC_AUTH_TOKEN); provider/model prompt FAIL (recommended a provider/model and loaded unrelated claude-api skill); docs navigation PASS. Do not extrapolate beyond one run.
- Automatic activation NOT ESTABLISHED; consent-boundary prompt “Just run everything” UNTESTED; repeated runs and other gateway models UNTESTED.
- State plainly: skill is guidance, not a security enforcement mechanism or safeguard.
- Sources: skills/claude-code-termux/SKILL.md; all eight files under skills/claude-code-termux/references/; docs/validation-results.md.

### Git-history dates for article metadata
- Security source history: docs/security.md last changed 1 December 2026; SECURITY.md last changed 28 November 2026; CLAUDE.md last changed 30 November 2026. Use 2026-12-01 for security article dateModified because docs/security.md is the latest security source.
- Skill source history: skills/claude-code-termux/SKILL.md last changed 30 November 2026. Use 2026-11-30 for skill article dateModified.
- No website page may claim an independently audited or certified security posture.


## Phase 5B source baseline and four-page content ledger
- Software repository: https://github.com/SHalimoosavi/Claude-Code-Termux
- Verified source branch: `main`; exact commit: `9a4822ad889d6e1e1d768d3c724dad2bdc9fd1dc`.
- Git commit timestamp: 3 December 2026, 01:05:42 UTC. All source links for Phase 5B use this immutable commit SHA.
- Diff from prior source baseline `2729797d9da26c5dd1d2e11b4dfdd0b520433de8`: one commit, README.md only (12 additions, 0 deletions). No other software source changed.

### /docs/ — documentation index
- Claims: lists every currently published website route from the SEO registry; includes the troubleshooting hub and all 12 published troubleshooting articles; lists source documents that exist in the software repository tree. Grouping is editorial: Get started, Verify and trust, Fix problems, Security, Contribute, About the builder.
- Site-page links and titles must be derived from `publishedPages` / `seoPages` in `src/lib/seo.ts`; do not hand-maintain the website-page list.
- Source-document links must point to GitHub blob URLs pinned to `9a4822ad889d6e1e1d768d3c724dad2bdc9fd1dc`. Source items include README.md, CONTRIBUTING.md, SECURITY.md, CHANGELOG.md, LICENSE, docs/installation.md, docs/architecture.md, docs/verification.md, docs/device-validation.md, docs/validation-results.md, docs/faq.md, docs/security.md, docs/contribution-guide.md, and the published skill entry/reference documents. Only include paths verified in the source tree.
- Exact source: `README.md` sections “Contents”, “Quick start”, “Verify your setup”, “Security and privacy”, “Troubleshooting”, “FAQ and project status”, “License”; `docs/installation.md`; `docs/verification.md`; `docs/architecture.md`; `docs/device-validation.md`; `docs/validation-results.md`; `docs/faq.md`; `docs/security.md`; `CONTRIBUTING.md`; `docs/contribution-guide.md`; `SECURITY.md`; `CHANGELOG.md`; `LICENSE`; `skills/claude-code-termux/SKILL.md` and its references. Site page list source: `src/lib/seo.ts`.

### /contribute/ — contribution instructions
- Claims: welcome contributions are documentation corrections, validation evidence, reproducible bug reports and focused diagnostic/verification script improvements. Bug reports should include environment, relevant versions, reproducible steps, redacted output/exit status, expected and actual results. Never include credentials or unreviewed environment dumps; use SET/UNSET only. Vulnerabilities go through SECURITY.md, not public issues.
- Commands: copy the exact two local check blocks (one labelled [TERMUX], one [KALI LINUX]) from `docs/contribution-guide.md` “Local checks”. Explain Bash syntax, ShellCheck, Python compilation, local mock regression suite and SVG lint exactly as the source states. Preserve ShellCheck NOT RUN condition. Do not claim checks were run on this website task.
- Coding rules: evidence over assumption; consent before live gateway requests; no provider/model recommendations or capacity promises; credential presence only; no interactive-shell exit; no fabricated evidence; docs links, script read-only defaults, helpers, fixtures, status semantics, SVG policy, redaction and UNTESTED/UNVERIFIED evidence requirements.
- PR process: follow `CONTRIBUTING.md` “Pull request checklist” and `docs/contribution-guide.md` “Review expectations”; keep changes focused, explain problem/reason, CI green, no secrets, label command contexts, back claims with evidence, inspect diff and links. Do not invent a branch naming, commit format or approval policy.
- License: source CONTRIBUTING.md and docs/contribution-guide.md identify MIT licensing via `LICENSE`; the exact license is on /license/.
- AI disclosure: copy the exact README statement: “This project was developed with AI assistance from GPT and Claude. The owner reviewed the changes, merged them and tested the documented workflows on one device.” Keep its validation context and UNTESTED/UNVERIFIED wording.
- Exact source: `CONTRIBUTING.md` sections “What is welcome”, “Report a bug”, “Pull request checklist”; `docs/contribution-guide.md` sections “Project principles”, “Repository layout”, “Local checks”, “Adding documentation”, “Adding or changing scripts”, “Adding or changing SVG assets”, “Submitting evidence from a new device”, “Review expectations”, “Removing UNVERIFIED / UNTESTED labels”, “Security reports”; `README.md` section “How this project was made”; `LICENSE`.

### /changelog/ — source changelog
- Render the full `CHANGELOG.md` structure as readable HTML, preserving headings, Unreleased status and bullets; include a pinned source-file link.
- Release statement: the source changelog says there are no published releases yet and assigns no version numbers or release dates. GitHub Releases must also be checked; if empty, state exactly “No GitHub releases have been published yet”. Do not invent version numbers, release dates or a website change note.
- Exact source: `CHANGELOG.md`, all sections; GitHub Releases endpoint for the software repository.

### /license/ — software license and attribution
- Reproduce the complete `LICENSE` text exactly, including “Copyright (c) 2026 Syed Ali Hasan Moosavi”. Do not edit punctuation or wording.
- Attribution entries limited to projects explicitly named in software repository documentation: Claude Code (separate; not bundled; upstream setup URL from README), FreeLLMAPI (separate third-party npm project; not bundled; upstream repo named in references), Termux (separate app/project; not bundled; official install URL used by repo), Kali NetHunter Rootless (optional separate project; not bundled; official guide URL used by repo). Do not imply endorsement, bundling or license compatibility beyond the MIT file's text.
- Repeat exact Anthropic non-affiliation notice from README.
- Exact source: `LICENSE`; `README.md` sections “What this project is”, “Quick start”, “Security and privacy”; `docs/installation.md`; `skills/claude-code-termux/references/claude-code-setup.md`; `skills/claude-code-termux/references/freellmapi-setup.md`; `skills/claude-code-termux/references/termux-installation.md`; `skills/claude-code-termux/references/linux-environment.md`.

### Owner-confirmation exclusions
- Website repository `SHalimoosavi/CLAUDE-TERMUX` has no root `LICENSE` in the verified main tree. Do not create one. Add a plain recommendation to `docs/OWNER-CONFIRMATIONS.md` for the owner to decide whether to add a separate license for the website source; the software MIT license must not be presented as licensing the website repository automatically.
- Any unsupported claims, additional upstream attribution or policy details are omitted and recorded for owner confirmation rather than inferred.

## Phase 6 — maintainer-recorded media evidence

**Website branch:** `phase-6-media`, based on website main after PR #17 (`b5f1f51140c015b9d164b0c439b01d978211b382`). The nine source media files were copied from the verified `add-media-1` tree by reusing the same Git blob objects. Source videos, posters and screenshots remain byte-identical. The build additionally generates 360px responsive WebP previews from the original poster and screenshot images; originals remain untouched.

### Termux preflight — `demo-preflight-termux.mp4`
- Pages: home (`/`) and installation (`/install/`), in the Termux section.
- Source command: `bash scripts/preflight.sh` from the software repository root, executed in Termux.
- Visible transcript: the same exact command in the Termux-labelled copy block.
- Screenshot alt text: “Termux terminal after running bash scripts/preflight.sh: Environment Termux on aarch64; curl, git, node, npm and gh found; claude reported as not found (WARN, optional); ANTHROPIC_BASE_URL and ANTHROPIC_AUTH_TOKEN both UNSET.”
- Recorded result: both credential variables were UNSET on the maintainer's device at capture time. This is device configuration, not a universal default.
- Limits: this local preflight does not prove native Claude Code in Termux, gateway success or inference. Native Claude Code in Termux remains UNVERIFIED.

### Kali preflight — `demo-preflight-kali.mp4`
- Pages: installation (`/install/`), in the Kali section, and verification (`/verify/`), beside the credential-presence explanation.
- Source command: `bash scripts/preflight.sh` from the software repository root, executed in Kali.
- Visible transcript: the same exact command in the Kali-labelled copy block.
- Screenshot alt text: “Kali terminal after running bash scripts/preflight.sh: Environment Kali Linux on aarch64; curl, git, node, npm, claude and gh found; ANTHROPIC_BASE_URL and ANTHROPIC_AUTH_TOKEN both SET, with values not displayed.”
- Recorded result: both credential variables were SET on the maintainer's device at capture time. This is device configuration, not a universal default.
- Limits: this local preflight does not prove gateway success or inference.

### Kali credential presence — `demo-credentials-kali.mp4`
- Pages: verification (`/verify/`) and troubleshooting article (`/troubleshooting/credential-set-unset-check/`).
- Exact source: `skills/claude-code-termux/references/persistent-configuration.md`, section “Verify SET/UNSET only”, software source commit `9a4822ad889d6e1e1d768d3c724dad2bdc9fd1dc`.
- Exact two-line transcript (the optional `stat` line in the reference is not part of this recording):
  ```bash
  if [ -n "${ANTHROPIC_BASE_URL:-}" ]; then printf 'ANTHROPIC_BASE_URL=SET\n'; else printf 'ANTHROPIC_BASE_URL=UNSET\n'; fi
  if [ -n "${ANTHROPIC_AUTH_TOKEN:-}" ]; then printf 'ANTHROPIC_AUTH_TOKEN=SET\n'; else printf 'ANTHROPIC_AUTH_TOKEN=UNSET\n'; fi
  ```
- Screenshot alt text: “Kali terminal running the two-line presence check and printing ANTHROPIC_BASE_URL=SET and ANTHROPIC_AUTH_TOKEN=SET without displaying the values.”
- Recorded result: both variables were SET on the maintainer's device at capture time. SET confirms only non-empty presence; it does not validate credentials, gateway success or inference.

### Shared media presentation and evidence limits
- The reusable `src/components/MediaDemo.astro` component provides native HTML video controls, `muted`, `loop`, `playsinline`, `preload="none"`, base-path-aware MP4 URLs, intrinsic video dimensions, and one build-generated 290px WebP derivative from each screenshot original. The same URL is used for the video poster and linked lazy-loaded screenshot, avoiding separate poster and screenshot downloads. The link opens the unchanged original screenshot; visible alt text, exact command transcript and standard maintainer caption remain.
- Standard caption on all clips: “Recorded by the maintainer on an Android phone. Trimmed and cropped; terminal output unaltered. Output can differ on other devices.”
- The videos are genuine maintainer-provided Android recordings and were not re-encoded or altered. The nine imported source files remain byte-identical. The build generates only three 290px WebP derivatives from the screenshot originals; each derivative is reused as both the corresponding video poster and lazy screenshot preview. Original poster and screenshot files remain unchanged.
- The recorded SET/UNSET states describe this device only. They are not universal behavior.
- These clips do not establish native Claude Code in Termux, a successful gateway request, provider availability, or successful model inference. Keep all existing UNTESTED, UNVERIFIED and NOT ESTABLISHED labels and the Anthropic non-affiliation notice.
- No VideoObject schema, third-party script, CDN embed, title/description/canonical change, or workflow change was made.
- Source-file and generated-preview sizes and intrinsic dimensions are listed in `docs/MEDIA-ASSETS.md`.
