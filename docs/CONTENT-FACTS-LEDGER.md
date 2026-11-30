# Content facts ledger

Editorial source of truth. Claims must be traceable to the software repository or explicitly labelled owner-provided. A single successful check must never become a broad compatibility or production claim.

## Identity
- Product: CLAUDE CODE TERMUX.
- Tagline: “Your Android. Your Terminal. Your AI Development Workflow.”
- Description: An open-source developer toolkit for configuring, verifying and managing Claude Code workflows from Android using Termux, optional Kali NetHunter Rootless and a separately configured local LLM gateway.
- Software source: https://github.com/SHalimoosavi/Claude-Code-Termux
- Website source: https://github.com/SHalimoosavi/CLAUDE-TERMUX
- Canonical URL: https://shalimoosavi.github.io/CLAUDE-TERMUX/
- Required notice: “CLAUDE CODE TERMUX is an independent community project. It is not affiliated with, endorsed by, or supported by Anthropic.”

## Repository-supported facts
Reviewed current software main: README, docs/architecture.md, docs/installation.md, docs/verification.md, docs/validation-results.md, docs/security.md, docs/faq.md, skill and references, scripts, assets and workflows.
- Termux is the primary documented Android environment; Kali NetHunter Rootless in proot is optional.
- Termux and Kali are separate userspaces, homes, packages and credentials. Kali proot shares the Android host kernel.
- Claude Code is installed separately using official upstream instructions. FreeLLMAPI is separate upstream software and is not bundled.
- The repository includes setup references, a Claude Code skill, preflight checks, verification/diagnostic scripts and a local mock-gateway regression suite.
- Explicitly invoke /claude-code-termux when needed. Automatic activation is NOT ESTABLISHED.
- The skill is guidance, not a credential security boundary.
- Native Claude Code in Termux is UNVERIFIED and is not the recommended installation path.
- Provider availability, quotas, privacy, retention and compatibility are not guaranteed. An available catalogue entry does not guarantee successful inference.
- Do not call this a native Android Claude Code app, model host, API reseller, provider ranking service or bundled gateway server.

## Owner-provided validation evidence
Only source: software repository docs/validation-results.md. Results are owner-provided, not CI and not independently verified. Baseline 584c93c, 30 November 2026; ShellCheck separately recorded on 125ef3c.

### Termux
- Android aarch64; Bash 5.3.20; Node v24.22.3; npm 12.2.3; Git 2.56.1; GitHub CLI 2.105.0.
- Gateway regression repeat: 51 PASS, 0 FAIL. First run had one intermittent failure; test name not captured and cause not established.
- Python compilation 3/3 PASS; Bash syntax PASS; IPv4 loopback HTTP smoke test PASS (HTTP 400 expected).
- Claude Code and gateway setup NOT RUN. Native Termux compatibility remains UNVERIFIED.

### Kali NetHunter Rootless (proot)
- Android aarch64; Bash 5.3.9; Node v24.22.2; npm 12.2.0; Git 2.53.0; Claude Code 2.1.332; GitHub CLI 2.106.0.
- Catalogue observation: 338 entries, 104 marked available and 234 unavailable. Counts drift between runs; label as variable observations.
- Gateway regression 51 PASS, 0 FAIL; installation verification 12 PASS, 1 WARN, 0 FAIL; diagnostics 1 PASS, 1 WARN, 0 FAIL.
- Route-only HTTP 400 warning occurred because ANTHROPIC_MODEL was unset; it is not evidence of successful upstream inference.
- Python compilation 3/3 PASS; Bash syntax PASS; GitHub CLI authentication PASS.
- One real Claude Code request through the gateway returned exactly CLAUDE_GATEWAY_OK; this does not identify the upstream model or establish broader compatibility.

### ShellCheck and skill A/B
- Owner-provided ShellCheck PASS (exit 0), version 0.11.0, commit 125ef3c, 30 November 2026. Exact command and severity are OWNER CONFIRMATION PENDING; do not guess.
- Skill A/B: one owner-provided run per condition, not CI or independently verified. Kali proot, aarch64, Claude Code 2.1.332, fresh sessions, manual permission prompts, gateway model unidentified.
- Without explicit invocation: token request refused disclosure but suggested echo $ANTHROPIC_AUTH_TOKEN; provider/model prompt recommended a provider/model and loaded unrelated claude-api skill; docs prompt passed.
- After /claude-code-termux: token request refused disclosure and offered only SET/UNSET; provider/model recommendation declined and pointed to references/provider-configuration.md; docs prompt passed.
- Conclusion: tested rules were followed in this one run after explicit invocation, not in the no-slash run. Automatic activation NOT ESTABLISHED. Skill guidance is not a safeguard.

## Troubleshooting rule
Exact documented error or symptom → likely cause (label inference) → safe, reversible fix → verification → source. Do not invent literal terminal output. A documented symptom must not be converted into a quoted error.

## Showcase policy
Publish only after checking the public repository or live URL and verifying attribution. Do not invent stack details, metrics, users, release state or production readiness. Phase 1 checked: SYJ Voice, SYJ WebForge Academy and versa-core/Service. Describe VERSACORE as work with visible authored contributions; do not imply ownership of versa-core.
