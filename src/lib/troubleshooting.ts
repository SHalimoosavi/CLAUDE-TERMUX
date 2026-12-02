export type Environment = 'TERMUX' | 'KALI LINUX' | 'TERMUX OR KALI LINUX';
export interface CommandBlock { id:string; label:string; environment:Environment; code:string }
export interface TroubleshootingArticle {
  slug:string; key:string; title:string; answer:string; applies:string;
  symptom:string; cause:string; causeSource:string;
  steps:{text:string;commands:CommandBlock[]}[];
  verify:{text:string;commands:CommandBlock[];meaning:string};
  related:string[];
  faq:{question:string;answer:string}[];
  documentedIn:{label:string;url:string}[];
  limits:string; statusBadges?:string[];
}
const source=(path:string,section:string)=>({label:path+' — '+section,url:'https://github.com/SHalimoosavi/Claude-Code-Termux/blob/2729797d9da26c5dd1d2e11b4dfdd0b520433de8/'+path});
const t='skills/claude-code-termux/references/troubleshooting.md';
const termux='skills/claude-code-termux/references/termux-installation.md';
const kali='skills/claude-code-termux/references/linux-environment.md';
const verify='docs/verification.md';
const gh='skills/claude-code-termux/references/github-cli-setup.md';
export const troubleshootingArticles:Record<string,TroubleshootingArticle>={
'command-not-found':{
slug:'command-not-found',key:'command-not-found',title:'Command not found: node, npm, claude or gh',
answer:"When node, npm, claude or gh cannot be found, first check which shell you are using and whether the executable is on that shell's PATH. The repository documents a Kali ~/.local/bin case, but does not claim that path exists on every device. Do not reinstall before checking.",
applies:'Termux and Kali proot',symptom:'A command such as node, npm, claude or gh is unavailable in the shell where you are trying to use it. The project preflight lists command availability and treats missing optional commands as WARN, not a fatal error.',
cause:'The executable may not be on the active PATH, or it may be installed in the other userspace. The repository records owner-observed tools under ~/.local/bin in Kali; this is an owner observation, not a universal path. Termux and Kali have separate package environments and homes.',
causeSource:source(t,'Troubleshooting table — gh, claude, node, or npm is not found'),
steps:[
{text:'Confirm the active environment and inspect the command lookup before installing or changing PATH.',commands:[
{id:'cnf-termux',label:'Check command lookup in Termux',environment:'TERMUX',code:'command -v node npm gh'},
{id:'cnf-kali',label:'Inspect PATH and command lookup in Kali',environment:'KALI LINUX',code:'printf \'PATH=%s\\n\' "$PATH"\ncommand -v node npm claude gh\nls -la "$HOME/.local/bin"'}
]},
{text:'If the expected executable is present in Kali ~/.local/bin but not found by the shell, add that directory to the current shell only. This change is reversible when the shell closes; persist it only after identifying the correct startup file.',commands:[
{id:'cnf-path',label:'Add the documented Kali directory to this shell',environment:'KALI LINUX',code:'export PATH="$HOME/.local/bin:$PATH"\ncommand -v node npm claude gh'}
]},
{text:'If the executable is not present, follow the relevant installation section rather than copying a guessed path or mixing Termux and Kali package commands. Claude Code is documented separately for Kali; native Termux Claude Code remains UNVERIFIED.' ,commands:[]}
],
verify:{text:'Run the repository preflight from the software repository root in the environment you intend to use. Confirm that it names the expected environment and reports the command paths or missing-command WARN entries.',commands:[{id:'cnf-preflight-termux',label:'Run local preflight in Termux',environment:'TERMUX',code:'bash scripts/preflight.sh'},{id:'cnf-preflight-kali',label:'Run local preflight in Kali',environment:'KALI LINUX',code:'bash scripts/preflight.sh'}],meaning:'A listed command path confirms the shell can resolve that executable in this environment. A missing optional command is WARN in preflight, not proof that another userspace is broken. PASS applies only to the individual check; it does not prove the whole workflow is installed.'},
related:['nodejs-lts-conflict','nethunter-command-not-found','tmp-permission-denied'],
faq:[
{question:'Does command not found mean the package is missing?',answer:'Not necessarily. The executable may exist outside the active PATH or in the other userspace. Check the executable lookup and the documented Kali path before reinstalling.'},
{question:'Should I add ~/.local/bin to PATH in Termux?',answer:'The repository records this path for an owner-observed Kali setup. It does not say that the same path exists in Termux. Inspect the actual environment first.'},
{question:'Is native Claude Code in Termux supported?',answer:'Native Claude Code in Termux remains UNVERIFIED and is not recommended by this project. The owner-reported CLI path is Kali NetHunter proot.'}
],
documentedIn:[source(t,'Troubleshooting table — gh, claude, node, or npm is not found'),source(kali,'Tool versions are environment-specific'),source('skills/claude-code-termux/references/claude-code-setup.md','Install Claude Code; Termux platform status'),source('skills/claude-code-termux/references/github-cli-setup.md','Install and verify'),source('scripts/preflight.sh','Command availability')],
limits:'The ~/.local/bin location is owner-observed Kali evidence, not a universal install path. Native Claude Code in Termux remains UNVERIFIED and is not recommended.',statusBadges:['UNVERIFIED']
},
'nodejs-lts-conflict':{
slug:'nodejs-lts-conflict',key:'nodejs-lts-conflict',title:'Termux nodejs and nodejs-lts package conflict',
answer:'Termux nodejs and nodejs-lts are mutually exclusive packages: installing one removes the other. Check which package is installed before changing anything. The project-tested reference is nodejs-lts, but an existing working runtime should not be replaced just to match that reference.',
applies:'Termux only',symptom:'After installing or updating Node.js in Termux, the installed package or Node.js version changes. The package manager may propose removing the other Node.js package.',
cause:'The Termux nodejs and nodejs-lts packages are mutually exclusive. The npm package depends on either one. The project tested the nodejs-lts Node.js 24 line on the owner device; Node.js 26 from nodejs was not tested by this project.',
causeSource:source(termux,'Update package metadata and install base tools'),
steps:[
{text:'Inspect the installed Node.js and npm packages before installing or switching anything.',commands:[
{id:'nlt-check',label:'Check installed Node.js packages',environment:'TERMUX',code:"pkg list-installed | grep -E '^(nodejs|nodejs-lts|npm)/'"},
{id:'nlt-version',label:'Check the active Node.js version',environment:'TERMUX',code:'node --version'}
]},
{text:'If either nodejs or nodejs-lts is already installed and working, keep it unless you have a specific reason to switch. Do not run the alternate package install as a routine update.',commands:[]},
{text:'Only if neither Node.js package is installed, use the documented reference package. Install npm only if it is absent. Review the package manager proposal and cancel if it would replace a runtime you intend to keep.',commands:[
{id:'nlt-install',label:'Install the reference package only when neither is installed',environment:'TERMUX',code:"if ! pkg list-installed | grep -qE '^(nodejs|nodejs-lts)/'; then\n  pkg update\n  pkg install nodejs-lts\nelse\n  printf 'SKIP: a Node.js package is already installed.\\n'\nfi"},
{id:'nlt-npm',label:'Install npm only when it is not installed',environment:'TERMUX',code:"if ! pkg list-installed | grep -q '^npm/'; then\n  pkg install npm\nelse\n  printf 'SKIP: npm is already installed.\\n'\nfi"}
]}
],
verify:{text:'Repeat the installed-package check and version check. Confirm one of the mutually exclusive Node.js packages is installed and that the version command resolves. Compare FreeLLMAPI’s pinned engine range in its setup reference if you are preparing that separate project.',commands:[
{id:'nlt-verify-packages',label:'Verify package selection',environment:'TERMUX',code:"pkg list-installed | grep -E '^(nodejs|nodejs-lts|npm)/'"},
{id:'nlt-verify-version',label:'Verify Node.js and npm',environment:'TERMUX',code:'node --version\nnpm --version'}
],meaning:'The expected package listing and successful version commands confirm the local package selection. A missing optional tool in preflight is WARN. This check does not establish compatibility for every Node.js release; the project explicitly marks Node.js 26 as NOT TESTED.'},
related:['command-not-found','tmp-permission-denied','etc-os-release-missing'],
faq:[
{question:'Can nodejs and nodejs-lts be installed together?',answer:'No. The repository documents them as mutually exclusive; installing either removes the other.'},
{question:'Which package did the project test?',answer:'The owner-tested Termux reference uses nodejs-lts on the Node.js 24 line. This is an observed project test configuration, not a universal requirement.'},
{question:'Should I switch a working Node.js installation?',answer:'No, not merely to match the reference. The docs say to keep an existing working installation unless you have a specific reason to change it.'}
],
documentedIn:[source(termux,'Update package metadata and install base tools'),source(t,'Troubleshooting table — Node.js/npm version changed after package install'),source('skills/claude-code-termux/references/freellmapi-setup.md','Install and start the local development build')],
limits:'The owner tested nodejs-lts on one Termux device. Node.js 26 was NOT TESTED by this project; do not generalize the observed package versions.',statusBadges:['NOT TESTED']
},
'tmp-permission-denied':{
slug:'tmp-permission-denied',key:'tmp-permission-denied',title:'Permission denied when writing to /tmp in Termux',
answer:'The project owner observed that Termux could not write to /tmp. Termux provides an environment-specific temporary directory through $TMPDIR and $PREFIX/tmp. Check those locations and configure the affected application to use a supported temporary path instead of changing Android system directories.',
applies:'Termux only',symptom:'A program reports that it cannot write to /tmp while running in Termux. The repository records this as an owner-observed Termux filesystem difference.',
cause:'Termux does not use a conventional Linux filesystem layout. Its package prefix is exposed as $PREFIX, and its temporary directory is available as $PREFIX/tmp and normally through $TMPDIR. The documented Termux observation does not establish the same restriction inside Kali.',
causeSource:source(termux,'Termux filesystem differences'),
steps:[
{text:'Inspect the temporary-directory variable and test whether the provided locations exist and are writable.',commands:[
{id:'tmp-check',label:'Check Termux temporary directories',environment:'TERMUX',code:'printf \'TMPDIR=%s\\n\' "$TMPDIR"\nif test -d "$TMPDIR" && test -w "$TMPDIR"; then printf "TMPDIR is writable\\n"; else printf "TMPDIR is unavailable or not writable\\n"; fi\nif test -d "$PREFIX/tmp" && test -w "$PREFIX/tmp"; then printf "PREFIX/tmp is writable\\n"; else printf "PREFIX/tmp is unavailable or not writable\\n"; fi'}
]},
{text:'Where the affected application supports a configurable temporary directory, configure it to use $TMPDIR or $PREFIX/tmp. Consult that application’s own documentation for its setting; this repository does not prescribe a universal application-specific flag.',commands:[]},
{text:'Do not create, chmod or otherwise modify Android system directories to make /tmp writable.',commands:[]}
],
verify:{text:'Repeat the directory checks in Termux. A successful directory-and-write test confirms the selected Termux temporary location is usable by the current user. Then verify the affected application using its own documented workflow.',commands:[{id:'tmp-verify',label:'Verify Termux temporary directory access',environment:'TERMUX',code:'test -d "$TMPDIR" && test -w "$TMPDIR"\ntest -d "$PREFIX/tmp" && test -w "$PREFIX/tmp"'}],meaning:'The test commands return success only when the checked directory exists and is writable. A failed check means that particular location did not pass; it does not justify changing Android system directories. Use /verify/ for the project’s own environment checks.'},
related:['etc-os-release-missing','ss-permission-denied-kali','nodejs-lts-conflict'],
faq:[
{question:'Is /tmp broken on every Android or Termux installation?',answer:'The repository records an owner-observed Termux permission restriction. It does not claim that every device or every application has identical behavior.'},
{question:'Should I create /tmp or change its permissions?',answer:'No. The project says to use $TMPDIR or $PREFIX/tmp where the application supports a configurable temp path and not to alter Android system directories.'},
{question:'Does this same /tmp behavior apply in Kali?',answer:'The Kali reference explicitly says that the Termux /tmp restriction does not imply the same restriction inside Kali.'}
],
documentedIn:[source(termux,'Termux filesystem differences'),source(kali,'Filesystem and diagnostics differences'),source(t,'Troubleshooting table — Permission denied writing to /tmp')],
limits:'The permission observation is specific to the owner-reported Termux environment. Do not assume it applies to Kali proot.'
},
'etc-os-release-missing':{
slug:'etc-os-release-missing',key:'etc-os-release-missing',title:'Why /etc/os-release is missing in Termux',
answer:'Termux does not provide /etc/os-release in the owner-observed environment. That absence is a documented filesystem difference, not by itself evidence of a damaged installation. The project scripts account for Termux using Termux-specific environment and path indicators; do not create a fake system release file.',
applies:'Termux only',symptom:'A check for /etc/os-release finds no file in Termux, or a script that expects a conventional Linux release file cannot use it.',
cause:'Termux has an Android app-specific filesystem layout rather than a conventional Linux root filesystem. The project preflight and verification scripts include Termux detection that does not require /etc/os-release.',
causeSource:source(verify,'Environment and version interpretation'),
steps:[
{text:'Check whether the file exists. The command prints the test exit status so the result is visible without relying on a shell error message.',commands:[
{id:'osr-check',label:'Check /etc/os-release in Termux',environment:'TERMUX',code:'test -e /etc/os-release; printf \'exit=%s\\n\' "$?"'}
]},
{text:'Run the project preflight from the software repository root. It detects Termux using Termux-specific environment/path indicators.',commands:[
{id:'osr-preflight',label:'Run the Termux preflight',environment:'TERMUX',code:'bash scripts/preflight.sh'}
]},
{text:'Do not create a synthetic /etc/os-release file or copy one from another Linux distribution. Use the project environment checks instead.',commands:[]}
],
verify:{text:'Repeat the existence test and run preflight. In the documented Termux case the file test reports that it is absent, while preflight should identify the environment as Termux.',commands:[
{id:'osr-verify-file',label:'Repeat the file existence check',environment:'TERMUX',code:'test -e /etc/os-release; printf \'exit=%s\\n\' "$?"'},
{id:'osr-verify-preflight',label:'Confirm project environment detection',environment:'TERMUX',code:'bash scripts/preflight.sh'}
],meaning:'An exit status indicating the file is absent is expected for the documented Termux case. Preflight reporting Environment: Termux confirms the project-specific detection path. Missing optional commands may appear as WARN and do not make the file absence a failure.'},
related:['tmp-permission-denied','nethunter-command-not-found','ss-permission-denied-kali'],
faq:[
{question:'Does missing /etc/os-release mean Termux is corrupted?',answer:'No. The repository documents its absence in the owner-observed Termux environment and says the Phase 2 scripts account for it.'},
{question:'Should I create /etc/os-release manually?',answer:'No. The troubleshooting reference explicitly says not to create a fake system file. Use the project checks.'},
{question:'Does Kali also lack /etc/os-release?',answer:'The repository says Kali detection reads /etc/os-release. The documented missing-file case is Termux.'}
],
documentedIn:[source(t,'Troubleshooting table — /etc/os-release is missing'),source(verify,'Environment and version interpretation'),source('scripts/preflight.sh','Environment detection')],
limits:'The missing-file statement is documented for Termux. Kali uses /etc/os-release for the project’s Kali detection.'
},
'nethunter-command-not-found':{
slug:'nethunter-command-not-found',key:'nethunter-command-not-found',title:'nh or nethunter command not found in Termux',
answer:'The NetHunter launcher is a Termux-side command, and its availability depends on how Kali NetHunter Rootless was installed. Check whether nh or nethunter exists in Termux, then use the one that is present. If neither is available, return to the official Rootless installation guidance.',
applies:'Termux only (launcher); Kali proot after entry',symptom:'You cannot start the optional Kali NetHunter Rootless userspace because the Termux shell cannot resolve nh or nethunter.',
cause:'Launcher availability differs by installation. The owner’s device had both executable files in Termux $PREFIX/bin, but the repository does not claim that every installation provides both. The official Kali guide documents nh as an abbreviation for nethunter.',
causeSource:source(kali,'Entering Kali'),
steps:[
{text:'Run the launcher lookup in the Termux app, not inside Kali.',commands:[
{id:'nh-check',label:'Find available NetHunter launchers',environment:'TERMUX',code:'type -a nh nethunter'}
]},
{text:'If nethunter is listed, use it. If only nh is listed, use that instead. These are alternatives, not commands that must both exist.',commands:[
{id:'nh-launch-full',label:'Enter Kali when nethunter exists',environment:'TERMUX',code:'nethunter'},
{id:'nh-launch-short',label:'Enter Kali when nh exists',environment:'TERMUX',code:'nh'}
]},
{text:'If neither command is present, consult the official Kali NetHunter Rootless guide and review the installation method. Do not run an unofficial installer snippet or a copied remote shell command.',commands:[]}
],
verify:{text:'After entering Kali, confirm the shell context and home changed. The project documents Kali as a separate proot userspace under Termux; uname reports the Android host kernel.',commands:[
{id:'nh-verify',label:'Confirm Kali userspace',environment:'KALI LINUX',code:'printf \'HOME=%s\\n\' "$HOME"\nid\nuname -a\ncommand -v git'}
],meaning:'The Kali shell context, expected home and available tools help confirm that the launcher entered the intended userspace. A successful launcher lookup only proves the command exists; it does not validate every Kali component.'},
related:['etc-os-release-missing','ss-permission-denied-kali','command-not-found'],
faq:[
{question:'Are nh and nethunter aliases?',answer:'On the owner’s device both were executable files in Termux $PREFIX/bin. The official Kali guide documents nh as an abbreviation, but installations may differ.'},
{question:'Should I run nh from inside Kali?',answer:'No. The repository describes nh and nethunter as Termux-side launchers. Run the lookup from Termux.'},
{question:'What if neither launcher exists?',answer:'Recheck the Termux command lookup and follow the official Kali NetHunter Rootless instructions. Do not use an unofficial installer snippet.'}
],
documentedIn:[source(kali,'Entering Kali'),source(t,'Troubleshooting table — nh or nethunter is not found')],
limits:'Both launchers were observed on the owner’s device only. The repository does not guarantee both, or either, on every installation.'
},
'ss-permission-denied-kali':{
slug:'ss-permission-denied-kali',key:'ss-permission-denied-kali',title:'ss returns permission denied in Kali proot',
answer:'The owner observed ss permission restrictions inside Kali NetHunter proot under Termux. This does not prove that the gateway is stopped. The project diagnostics deliberately avoid listener scans and do not require ss or netlink access; use the documented project checks instead.',
applies:'Kali NetHunter Rootless proot only',symptom:'Running the ss utility inside Kali proot is denied or cannot provide the expected listener information.',
cause:'Some Linux utilities expect kernel privileges or interfaces that an unrooted proot environment does not provide. The repository records restricted ss behavior on the owner’s device and explicitly says not to make ss a prerequisite.',
causeSource:source(kali,'Proot and Android host behavior'),
steps:[
{text:'Do not use ss as a gateway health requirement. The project diagnostic script explicitly avoids listener scans.',commands:[]},
{text:'Run the local preflight from the software repository root. It reports whether ss exists but states that it is not required or invoked by the scripts.',commands:[
{id:'ss-preflight',label:'Run local preflight in Kali',environment:'KALI LINUX',code:'bash scripts/preflight.sh'}
]},
{text:'If you need gateway status, read the verification guide first. verify-installation.sh and diagnose.sh can send authenticated live gateway requests when the required variables are configured; do not run them without informed consent. The effective listener address remains UNVERIFIED.',commands:[]}
],
verify:{text:'Use the safe local preflight and confirm it completes without making ss a prerequisite. Its network-tools section states that ss is not required or invoked by the project scripts. For gateway status, follow /verify/ and its explicit live-request consent warning.',commands:[{id:'ss-verify',label:'Confirm diagnostics do not require ss',environment:'KALI LINUX',code:'bash scripts/preflight.sh'}],meaning:'Preflight completing and reporting the ss note confirms only that the local project check does not depend on ss. It does not prove that a gateway listener is active. Gateway bind address remains UNVERIFIED.'},
related:['nethunter-command-not-found','etc-os-release-missing','tmp-permission-denied'],
faq:[
{question:'Does ss permission denied mean the gateway is down?',answer:'No. The repository explicitly warns not to treat restricted ss behavior as proof that the gateway is stopped.'},
{question:'Should I install another listener-scanning utility?',answer:'The project does not require ss or a listener scan. Use the documented project checks and respect the live-request consent warning.'},
{question:'Can diagnose.sh safely check the gateway?',answer:'It can send authenticated gateway requests when the required variables are configured. Read docs/verification.md first and obtain informed consent before running it.'}
],
documentedIn:[source(kali,'Proot and Android host behavior'),source(t,'Troubleshooting table — ss returns permission denied in Kali'),source('scripts/diagnose.sh','No listener scan was attempted'),source(verify,'Gateway checks')],
limits:'The ss permission observation is owner-reported for Kali proot. The effective gateway listener/bind address remains UNVERIFIED.',statusBadges:['UNVERIFIED']
},
'gateway-connection-refused':{
slug:'gateway-connection-refused',key:'gateway-connection-refused',title:'Gateway connection refused or no response',
answer:'When a gateway request is refused or cannot reach the service, treat it as a transport failure—not proof of a particular bind address. The gateway may have stopped, exited, or be unreachable from the client environment. Check the process terminal and configured client environment first; the effective listener address remains UNVERIFIED.',
applies:'Termux and Kali Linux (client-side checks)',symptom:'A configured gateway request cannot connect, is refused, or returns no usable response from the client environment.',
cause:'The troubleshooting reference lists three possibilities: the gateway may not be running, may have exited, or may not be reachable from the client environment. Connection refusal is grouped with DNS, TLS and timeout transport failures. A client URL does not establish the process listener address.',causeSource:source(t,'Troubleshooting table — Gateway connection refused/no response'),
steps:[
{text:'Check the terminal/session where FreeLLMAPI was started and review its current process output. Do not infer the bind address from the client URL, and do not scan listeners as a substitute for the documented checks.',commands:[]},
{text:'Confirm the client environment and its SET/UNSET configuration without printing values. Read the verification guide before any gateway request; the scripts send an authenticated catalogue request and a Messages route/model request when configured. When ANTHROPIC_MODEL is unset, the Messages check is route-only: HTTP 400 is WARN, cannot confirm token validity, and does not prove inference. The script states: “Messages API route returned HTTP 400. This route-only probe cannot confirm that the token is valid; only a 2xx model request can.”',commands:[{id:'gcr-verify-termux',label:'Run gateway verification in Termux after informed consent',environment:'TERMUX',code:'bash scripts/verify-installation.sh'},{id:'gcr-verify-kali',label:'Run gateway verification in Kali after informed consent',environment:'KALI LINUX',code:'bash scripts/verify-installation.sh'}]},
{text:'If the gateway process has stopped, follow the pinned FreeLLMAPI setup reference to restart the reviewed checkout. Confirm its revision and review startup output first; do not run it as root or invent a service command.',commands:[]}
],
verify:{text:'After reading the consent warning in docs/verification.md, run the documented verification script in the environment where Claude Code is configured. It reports transport failures without printing the response body or credential.',commands:[{id:'gcr-check',label:'Run the documented gateway verification',environment:'KALI LINUX',code:'bash scripts/verify-installation.sh'}],meaning:'PASS applies only to the individual documented check. A connection/DNS/TLS/timeout result is FAIL (transport failure); a skipped prerequisite is WARN. The script result does not establish the effective listener bind address, which remains UNVERIFIED.'},
related:['gateway-http-errors','gateway-timeout','credential-set-unset-check'],
faq:[
{question:'Does connection refused prove the gateway is stopped?',answer:'No. The repository lists a stopped or exited gateway and an environment reachability problem as possible explanations. The symptom alone does not distinguish them.'},
{question:'Can I use the client URL to confirm the listening address?',answer:'No. The project explicitly says the effective listener address remains UNVERIFIED and a client URL does not prove the process bind address.'},
{question:'Should I run the live verification script immediately?',answer:'Read docs/verification.md first. The configured checks send an authenticated GET /v1/models and a Messages request; obtain informed consent before running them.'}
],
documentedIn:[source(t,'Troubleshooting table — Gateway connection refused/no response'),source(verify,'Gateway checks; Messages API status mapping when ANTHROPIC_MODEL is set'),source('scripts/lib/gateway.sh','gateway_request; gateway_check_messages'),source('skills/claude-code-termux/references/freellmapi-setup.md','Stop, restart, and diagnose; Bind address')],
limits:'The effective gateway bind address on the owner device remains UNVERIFIED. FreeLLMAPI is a separate third-party npm project, not included in this repository. That revision was reviewed here by reading source only; this project has NOT audited its dependencies. Provider availability, quotas, privacy and compatibility vary; free inference is not guaranteed.',statusBadges:['UNVERIFIED']
},
'gateway-http-errors':{
slug:'gateway-http-errors',key:'gateway-http-errors',title:'Gateway HTTP 401, 404, 429 and 502 errors',
answer:'Interpret gateway HTTP results using the project’s separate configured-model and route-only mappings. A configured request can fail for credentials, model/route or server reasons, while 429 is a warning. When ANTHROPIC_MODEL is unset, HTTP 400 is only a route-only warning—not proof of valid credentials or successful inference.',
applies:'Termux and Kali Linux (client-side checks)',symptom:'A gateway Messages request returns HTTP 401, 404, 429 or 502, or the no-model route-only probe returns HTTP 400.',
cause:'The script deliberately maps HTTP statuses differently for a configured model request and an intentionally invalid route-only probe. The repository records owner-observed 401 with a wrong token, 404 for an unknown model, and 429/502 outcomes on one installed gateway; these observations are not universal provider behavior.',causeSource:source(verify,'Messages API status mapping when ANTHROPIC_MODEL is set; Route-only probe when ANTHROPIC_MODEL is unset'),
steps:[
{text:'First establish which check ran. With ANTHROPIC_MODEL SET, the script sends a real one-token Messages request. When it is UNSET, it sends an intentionally invalid empty JSON object to observe the route only.',commands:[]},
{text:'Read the status mapping below before interpreting the result. Do not expose authorization headers, credentials or raw authenticated response bodies.',commands:[]},
{text:'If a live verification is needed, read the consent warning and obtain informed consent first. The configured request may consume provider quota.',commands:[{id:'ghe-verify-termux',label:'Run gateway verification in Termux after informed consent',environment:'TERMUX',code:'bash scripts/verify-installation.sh'},{id:'ghe-verify-kali',label:'Run gateway verification in Kali after informed consent',environment:'KALI LINUX',code:'bash scripts/verify-installation.sh'}]}
],
verify:{text:'Use the documented verification script only after informed consent. Interpret the exact PASS/WARN/FAIL line against the request mode and docs/verification.md; do not treat a route-only 400 as a successful model response.',commands:[{id:'ghe-check',label:'Run documented gateway status checks',environment:'KALI LINUX',code:'bash scripts/verify-installation.sh'}],meaning:'Configured Messages: 401/403 FAIL (credential rejection); 404 FAIL (model not found or route unavailable); 429 WARN (reachable but rate-limited); 5xx including 502 FAIL (gateway/provider error). Route-only: 400 WARN; 404/429 WARN; 401/403 and 5xx FAIL. Route-only probes never PASS. Only 2xx with the documented valid Messages shape passes that request.'},
related:['gateway-connection-refused','gateway-timeout','model-available-inference-fails'],
faq:[
{question:'What does HTTP 401 mean in the configured Messages check?',answer:'The repository maps 401 and 403 to gateway credential rejection (FAIL). Confirm only that the token variable is SET and review the private dashboard configuration; never reveal the token.'},
{question:'Does HTTP 404 always mean the same thing?',answer:'For configured Messages, the script says model not found or route unavailable (FAIL). In route-only mode, 404 is WARN because route/model success was not established.'},
{question:'Is HTTP 429 a gateway failure?',answer:'The configured Messages mapping calls it reachable but rate-limited (WARN). Do not flood the endpoint or try to bypass provider limits.'},
{question:'Does route-only HTTP 400 prove inference works?',answer:'No. It is a WARN from an intentionally invalid request when ANTHROPIC_MODEL is unset. It cannot confirm token validity, and route-only probes never PASS.'}
],
documentedIn:[source(verify,'Messages API status mapping when ANTHROPIC_MODEL is set'),source(verify,'Route-only probe when ANTHROPIC_MODEL is unset'),source('scripts/lib/gateway.sh','gateway_check_messages; gateway_check_route_only'),source(t,'Troubleshooting table — HTTP 401; HTTP 404; HTTP 429; HTTP 502')],
limits:'HTTP interpretations are exactly the project script mappings; owner observations are not universal gateway/provider guarantees. The effective gateway bind address remains UNVERIFIED. FreeLLMAPI is a separate third-party npm project, not included in this repository. That revision was reviewed here by reading source only; this project has NOT audited its dependencies. Provider availability, quotas, privacy and compatibility vary; free inference is not guaranteed.',statusBadges:['UNVERIFIED']
},
'gateway-timeout':{
slug:'gateway-timeout',key:'gateway-timeout',title:'Gateway request times out during verification',
answer:'A gateway timeout is reported as a transport failure by the project checks. The scripts use bounded connection and request times; they do not treat a timeout as a model or credential diagnosis. Check the gateway process and client environment, then use the documented verification flow without disabling timeouts or repeatedly flooding the endpoint.',
applies:'Termux and Kali Linux (client-side checks)',symptom:'A catalogue or Messages request does not complete within the script’s configured request time.',
cause:'The shared gateway helper uses curl with a 3-second connection timeout. Catalogue and route-only requests use a 15-second maximum; configured Messages uses 20 seconds by default, with the documented GATEWAY_MESSAGE_TIMEOUT override. Timeout is grouped with connection, DNS and TLS transport failures.',causeSource:source('scripts/lib/gateway.sh','gateway_request; gateway_check_catalogue; gateway_check_messages; gateway_check_route_only'),
steps:[
{text:'Check the terminal/session where the gateway was started and whether the process is still present. Review the current startup output without copying credentials or provider keys.',commands:[]},
{text:'Do not remove the request bounds, repeatedly retry in a loop, or flood the endpoint. The documented timeout values distinguish catalogue/route-only checks from configured Messages requests. When ANTHROPIC_MODEL is unset, the Messages check is route-only: HTTP 400 is WARN, cannot confirm token validity, and does not prove inference. The script states: “Messages API route returned HTTP 400. This route-only probe cannot confirm that the token is valid; only a 2xx model request can.”',commands:[]},
{text:'If you need to reproduce the status, read docs/verification.md and obtain informed consent before running the authenticated verification script. With ANTHROPIC_MODEL unset it performs only the route-only probe; when set it can make a real one-token inference request.',commands:[{id:'gt-verify-termux',label:'Run bounded gateway verification in Termux after informed consent',environment:'TERMUX',code:'bash scripts/verify-installation.sh'},{id:'gt-verify-kali',label:'Run bounded gateway verification in Kali after informed consent',environment:'KALI LINUX',code:'bash scripts/verify-installation.sh'}]}
],
verify:{text:'After the consent review, run the existing verification script once and read its gateway summary. The script groups timeouts with connection refusal, DNS and TLS transport errors; it does not emit a timeout-only root-cause diagnosis.',commands:[{id:'gt-check',label:'Run documented gateway verification',environment:'KALI LINUX',code:'bash scripts/verify-installation.sh'}],meaning:'A transport timeout is FAIL in the configured Messages mapping and catalogue transport check. WARN means a request was skipped or its success was not established. PASS applies only to the specific documented check; it does not prove broader compatibility. The bind address remains UNVERIFIED.'},
related:['gateway-connection-refused','gateway-http-errors','model-available-inference-fails'],
faq:[
{question:'What timeout does the project use?',answer:'The shared curl helper uses a 3-second connect timeout. Catalogue and route-only requests use 15 seconds. Configured Messages uses 20 seconds by default; GATEWAY_MESSAGE_TIMEOUT can override that value.'},
{question:'Does a timeout prove the model is unavailable?',answer:'No. The script classifies it as a transport failure and groups it with connection refusal, DNS and TLS errors. It does not establish a model-specific cause.'},
{question:'Should I disable the timeout or retry continuously?',answer:'No. The troubleshooting reference says not to disable timeouts or flood the endpoint. Check the local process and reachability, then use the bounded documented check.'}
],
documentedIn:[source('scripts/lib/gateway.sh','gateway_request; gateway_check_catalogue; gateway_check_messages; gateway_check_route_only'),source(verify,'Gateway checks; Messages API status mapping when ANTHROPIC_MODEL is set'),source(t,'Troubleshooting table — Request times out')],
limits:'The timeout message groups multiple transport conditions and does not identify a unique cause. The effective gateway bind address remains UNVERIFIED. FreeLLMAPI is a separate third-party npm project, not included in this repository. That revision was reviewed here by reading source only; this project has NOT audited its dependencies. Provider availability, quotas, privacy and compatibility vary; free inference is not guaranteed.',statusBadges:['UNVERIFIED']
},
'github-cli-auth':{
slug:'github-cli-auth',key:'github-cli-auth',title:'GitHub CLI authenticated but repository access is denied',
answer:'GitHub CLI authentication and repository permission are different checks. gh auth status identifies the account authenticated in the current environment; it does not grant access to every repository. Check the target repository’s viewerPermission and the documented account, token-selection, SSO and repository-rule conditions before changing scopes or asking an administrator for access.',
applies:'Termux and Kali Linux',symptom:'gh auth status succeeds, but a repository operation reports that the authenticated account cannot access or write to the intended repository.',
cause:'The GitHub CLI reference states that authentication identifies the account but does not grant repository access. Access also depends on the account’s repository role, token scope or fine-grained repository selection, organization SSO and repository rules. Termux and Kali have separate homes and gh authentication state.',causeSource:source(gh,'Scopes and permissions are not interchangeable'),
steps:[
{text:'Check authentication in the same environment where the failing GitHub operation runs. Termux and Kali have separate local gh configuration and may be logged into different accounts.',commands:[{id:'gha-status-termux',label:'Check GitHub CLI authentication in Termux',environment:'TERMUX',code:'gh auth status'},{id:'gha-status-kali',label:'Check GitHub CLI authentication in Kali',environment:'KALI LINUX',code:'gh auth status'}]},
{text:'If authentication is active but repository access is denied, inspect the target repository’s viewerPermission. Replace OWNER/REPOSITORY with the intended repository; do not include a token or credential in the command.',commands:[{id:'gha-permission-termux',label:'Inspect repository role in Termux',environment:'TERMUX',code:'gh repo view OWNER/REPOSITORY --json nameWithOwner,defaultBranchRef,viewerPermission'},{id:'gha-permission-kali',label:'Inspect repository role in Kali',environment:'KALI LINUX',code:'gh repo view OWNER/REPOSITORY --json nameWithOwner,defaultBranchRef,viewerPermission'}]},
{text:'Check the account role, fine-grained token repository selection, organization SSO and repository rules. If the role lacks the required access, ask a repository administrator for that specific permission. Do not request broad scopes as a workaround.',commands:[]}
],
verify:{text:'Run gh auth status and then gh repo view for the exact target repository. Review viewerPermission rather than treating an authenticated account as proof of read/write access.',commands:[{id:'gha-verify',label:'Verify authentication and repository permission',environment:'TERMUX OR KALI LINUX',code:'gh auth status\ngh repo view OWNER/REPOSITORY --json nameWithOwner,defaultBranchRef,viewerPermission'}],meaning:'gh auth status confirms only the account authentication state in this environment. viewerPermission reports the account’s repository role. A read-only role does not establish push permission; organization SSO and repository rules may also apply. Never share unreviewed command output.'},
related:['credential-set-unset-check','command-not-found'],
faq:[
{question:'Does gh auth status succeeding mean I can push?',answer:'No. It confirms authentication only. Repository role, token scope or fine-grained repository selection, organization SSO and repository rules also affect access.'},
{question:'How do I check my repository role?',answer:'Use gh repo view OWNER/REPOSITORY --json nameWithOwner,defaultBranchRef,viewerPermission for the intended repository.'},
{question:'Should I add every available token scope?',answer:'No. The reference says to request only the scopes needed for your own operations and add a scope only when a specific operation reports that it is required.'},
{question:'Can Termux and Kali use the same gh login automatically?',answer:'No. They have separate home directories and local gh configuration. Authenticate in each environment that needs GitHub access.'}
],
documentedIn:[source(gh,'Authenticate in each environment'),source(gh,'Scopes and permissions are not interchangeable'),source(gh,'Discover a repository and inspect permissions'),source(gh,'Troubleshoot authentication safely'),source('docs/security.md','GitHub authentication and permissions')],
limits:'The guide does not define a universal repository-denied error string. No token value is needed or requested; never use gh auth token or --show-token. Authentication and repository permission must be evaluated separately.'
},
'model-available-inference-fails':{
slug:'model-available-inference-fails',key:'model-available-inference-fails',title:'Model shows as available but inference fails',
answer:'A catalogue entry marked available=true reports catalogue state; it does not guarantee that a later Messages request will succeed or that the entry suits coding. The repository records owner-observed 404, 429 and 502 outcomes for available entries on one gateway build. Check the actual configured request result, not the catalogue flag alone.',
applies:'Termux and Kali Linux (client-side checks)',symptom:'The authenticated /v1/models catalogue reports an entry as available, but a subsequent POST /v1/messages request fails or returns an unexpected result.',
cause:'The verification reference explicitly separates catalogue availability from runtime Messages success. On one owner-observed FreeLLMAPI build, entries marked available later returned 404, 429 and 502. Some catalogue entries are safety or guard classifiers; the catalogue does not establish that an entry is a chat or coding model.',causeSource:source(verify,'Model catalogue: GET /v1/models'),
steps:[
{text:'Treat available=true as a catalogue field only. Do not infer that the selected entry supports the request, is suitable for coding, or will remain available.',commands:[]},
{text:'Review the configured route/model in your own gateway dashboard without copying credentials or raw authenticated responses. The project does not recommend or rank providers or models.',commands:[]},
{text:'For this article, keep environment checks to SET/UNSET only. The consent-gated live Messages test is documented separately in /verify/; this article does not ask you to run it or expose credentials.',commands:[{id:'maif-presence-termux',label:'Check gateway variable presence in Termux',environment:'TERMUX',code:'for name in ANTHROPIC_BASE_URL ANTHROPIC_AUTH_TOKEN ANTHROPIC_MODEL; do\n  if [ -n "${!name-}" ]; then printf \'%s=SET\\n\' "$name"; else printf \'%s=UNSET\\n\' "$name"; fi\ndone'},{id:'maif-presence-kali',label:'Check gateway variable presence in Kali',environment:'KALI LINUX',code:'for name in ANTHROPIC_BASE_URL ANTHROPIC_AUTH_TOKEN ANTHROPIC_MODEL; do\n  if [ -n "${!name-}" ]; then printf \'%s=SET\\n\' "$name"; else printf \'%s=UNSET\\n\' "$name"; fi\ndone'}]}
],
verify:{text:'Repeat the presence-only checks in the same shell that launches Claude Code. A SET value does not validate the token or establish inference. For a real Messages test, use the separate /verify/ guide and its informed-consent warning.',commands:[{id:'maif-check',label:'Repeat SET/UNSET checks only',environment:'TERMUX OR KALI LINUX',code:'for name in ANTHROPIC_BASE_URL ANTHROPIC_AUTH_TOKEN ANTHROPIC_MODEL; do\n  if [ -n "${!name-}" ]; then printf \'%s=SET\\n\' "$name"; else printf \'%s=UNSET\\n\' "$name"; fi\ndone'}],meaning:'SET means only that a variable is non-empty in this shell. It does not validate the credential or prove inference. The separate consent-gated Messages check requires a 2xx response with valid type=message and content array. Route-only HTTP 400 is WARN and never proves inference.'},
related:['gateway-http-errors','gateway-timeout','credential-set-unset-check'],
faq:[
{question:'Does available=true guarantee that inference will work?',answer:'No. The repository explicitly says catalogue availability does not guarantee a later Messages request. The owner observed available entries returning 404, 429 and 502 on one gateway build.'},
{question:'Does the catalogue identify coding models?',answer:'No. Some entries are safety or guard classifiers. The catalogue does not establish that an entry is a chat or coding model.'},
{question:'Does route-only HTTP 400 test the configured model?',answer:'No. When ANTHROPIC_MODEL is unset, the intentionally invalid route-only request can only observe a route response. HTTP 400 is WARN, never PASS, and does not prove successful inference.'},
{question:'Can this guide recommend another provider or model?',answer:'No. This project does not recommend or rank providers or models. Provider availability, quotas, privacy and compatibility vary; free inference is not guaranteed.'}
],
documentedIn:[source(verify,'Model catalogue: GET /v1/models'),source(verify,'Messages API status mapping when ANTHROPIC_MODEL is set'),source(verify,'Route-only probe when ANTHROPIC_MODEL is unset'),source('scripts/lib/gateway.sh','gateway_check_catalogue; gateway_check_messages; gateway_check_route_only'),source(t,'Troubleshooting table — Catalogue says available but request fails')],
limits:'The 404/429/502 observations are owner-reported for one installed gateway build, not universal behavior. Provider availability, quotas, privacy and compatibility vary; free inference is not guaranteed. FreeLLMAPI is a separate third-party npm project, not included in this repository. That revision was reviewed here by reading source only; this project has NOT audited its dependencies. The effective gateway bind address remains UNVERIFIED.',statusBadges:['UNVERIFIED']
},
'credential-set-unset-check':{
slug:'credential-set-unset-check',key:'credential-set-unset-check',title:'Check gateway credentials safely with SET and UNSET',
answer:'Use presence-only checks to confirm whether the gateway environment variables are available to the current shell. Report SET or UNSET, never their values. A SET result does not prove that a credential is valid. Do not put secrets in command arguments or logs: the repository warns about shell-history and process exposure.',
applies:'Termux and Kali Linux',symptom:'A gateway check reports a required environment variable as missing, or you need to confirm configuration without exposing credentials.',
cause:'The project scripts inspect ANTHROPIC_BASE_URL, ANTHROPIC_AUTH_TOKEN and optional ANTHROPIC_MODEL but report presence only. Persistent configuration recommends a private environment file and hidden input. Security guidance notes that commands run with a process’s permissions can read its process environment, subject to operating-system and sandbox restrictions.',causeSource:source('docs/security.md','Credentials and environment files; Safe support and troubleshooting'),
steps:[
{text:'Check only whether each variable is SET or UNSET in the same shell that starts Claude Code. The following presence-only check never displays variable contents.',commands:[{id:'csu-termux',label:'Check gateway variable presence in Termux',environment:'TERMUX',code:'for name in ANTHROPIC_BASE_URL ANTHROPIC_AUTH_TOKEN ANTHROPIC_MODEL; do\n  if [ -n "${!name-}" ]; then printf \'%s=SET\\n\' "$name"; else printf \'%s=UNSET\\n\' "$name"; fi\ndone'},{id:'csu-kali',label:'Check gateway variable presence in Kali',environment:'KALI LINUX',code:'for name in ANTHROPIC_BASE_URL ANTHROPIC_AUTH_TOKEN ANTHROPIC_MODEL; do\n  if [ -n "${!name-}" ]; then printf \'%s=SET\\n\' "$name"; else printf \'%s=UNSET\\n\' "$name"; fi\ndone'}]},
{text:'If a required variable is UNSET, review the private configuration procedure in the source reference. Use its hidden-input approach and keep populated configuration outside Git. This article does not ask you to enter, paste or display a secret.',commands:[]},
{text:'Do not put a real credential in a command argument, chat, screenshot, issue, log or shell transcript. The repository warns that command arguments can expose values through shell history, terminal scrollback, process listings and logs. Commands running with the process’s permissions may also read its process environment, subject to OS and sandbox restrictions.',commands:[]}
],
verify:{text:'Run the presence-only loop again in the shell that launches Claude Code. For the project diagnostic summary, scripts/diagnose.sh also reports these variables as SET/UNSET without displaying values; do not share unreviewed diagnostic output.',commands:[{id:'csu-verify',label:'Repeat SET/UNSET checks',environment:'TERMUX OR KALI LINUX',code:'for name in ANTHROPIC_BASE_URL ANTHROPIC_AUTH_TOKEN ANTHROPIC_MODEL; do\n  if [ -n "${!name-}" ]; then printf \'%s=SET\\n\' "$name"; else printf \'%s=UNSET\\n\' "$name"; fi\ndone'}],meaning:'SET means only that the variable is non-empty in this shell; it does not validate the credential, gateway URL, provider account or inference. UNSET means the variable is absent/empty in this shell. PASS/WARN/FAIL from gateway verification are separate check results; a skipped prerequisite is WARN.'},
related:['github-cli-auth','model-available-inference-fails','gateway-http-errors'],
faq:[
{question:'Does SET mean the token is valid?',answer:'No. SET confirms only that the variable is non-empty in the current shell. Credential acceptance is evaluated only by the documented gateway request, after informed consent.'},
{question:'Can I paste the environment file so someone can inspect it?',answer:'No. Never display or share credential files or values. The project recommends hidden input and a private file, and asks users to share only SET/UNSET state.'},
{question:'Can another command read a process environment?',answer:'The security guide says commands run with the permissions of that process can read its process environment, subject to operating-system and sandbox restrictions. Do not rely on pattern-based deny rules alone to protect credentials.'}
],
documentedIn:[source('CLAUDE.md','safe token-presence rule; verification consent'),source('docs/security.md','Credentials and environment files; Claude Code project guardrails; Safe support and troubleshooting'),source('skills/claude-code-termux/references/persistent-configuration.md','Create a private environment file; Load it from your shell startup file'),source(verify,'Credentials and temporary files'),source('scripts/diagnose.sh','Environment variables (presence only; values are never displayed)'),source('scripts/lib/gateway.sh','gateway_prepare_auth; gateway_cleanup; gateway_install_traps')],
limits:'A SET result does not validate a secret or establish inference. The scripts use restrictive umask and cleanup traps for temporary authorization-header files, but a forced process kill or device crash can bypass shell traps. Never reveal secret values.'
},
};
export const troubleshootingGroups=[
{title:'Install and PATH',description:'Commands, executable lookup and package selection.',slugs:['command-not-found','nodejs-lts-conflict']},
{title:'Termux/Kali environment',description:'Filesystem differences, launchers and proot diagnostics.',slugs:['tmp-permission-denied','etc-os-release-missing','nethunter-command-not-found','ss-permission-denied-kali']},
{title:'Gateway and models',description:'Connection, HTTP status, timeouts and catalogue-versus-inference checks.',slugs:['gateway-connection-refused','gateway-http-errors','gateway-timeout','model-available-inference-fails']},
{title:'GitHub and credentials',description:'Repository access and secret-safe environment checks.',slugs:['github-cli-auth','credential-set-unset-check']}
];
export const faqForArticle=(slug:string)=>troubleshootingArticles[slug]?.faq??[];
