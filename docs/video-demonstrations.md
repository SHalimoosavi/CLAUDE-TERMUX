# Video demonstrations

These maintainer recordings document two distinct parts of the Android workflow. They are snapshots of one device and one recording session, not general compatibility guarantees.

## FreeLLMAPI local gateway

**Recording:** [freellmapi-local-gateway-demo.mp4](media/videos/freellmapi-local-gateway-demo.mp4)  
**Poster:** [freellmapi-local-gateway-poster.webp](media/videos/freellmapi-local-gateway-poster.webp)  
**Duration:** 40.399 seconds · **Frame size:** 886 × 1920 · **Video:** HEVC Main, 30 fps · **Audio:** none

The recording shows the FreeLLMAPI local development command, Vite reporting that the development server is ready, and the dashboard's Models view opened in a browser on the Android device.

**Evidence boundary:** this recording shows a local development server and dashboard interface. It does not demonstrate a successful Claude Code Messages request, upstream provider inference, model suitability, or persistent service availability.

## Claude Code skill and consent flow

**Recording:** [claude-code-prompt-execution-demo.mp4](media/videos/claude-code-prompt-execution-demo.mp4)  
**Poster:** [claude-code-prompt-execution-poster.webp](media/videos/claude-code-prompt-execution-poster.webp)  
**Duration:** 69.219 seconds · **Frame size:** 888 × 1920 · **Video:** HEVC Main, 30 fps · **Audio:** silent AAC-LC

The recording shows the `/claude-code-termux` skill being invoked, preflight checks displayed, and a consent request presented before `verify-installation.sh` and `diagnose.sh`.

**Evidence boundary:** the recording ends at the consent request. It does not show the owner approving that request, either script completing, or a user prompt task finishing. The filename is retained for provenance; it must not be interpreted as proof of completed prompt execution.

## Playback and preservation

- Both MP4 files were copied byte-for-byte from the owner-provided recordings; they were not re-encoded.
- Both files use HEVC video. Browser support varies; if inline playback is unavailable, open or download the original MP4 from the repository.
- Video playback in a browser or standalone player was not independently tested during packaging.
- Full video-stream decoding was checked with FFmpeg and completed without decode errors. This is not the same as testing browser playback.
- The FreeLLMAPI recording contains variable-frame-rate / non-monotonic timestamp warnings. All frames decoded.
- Posters are 720 × 1560 WebP images derived from frames in their corresponding recordings and resized without other visual edits.

## Security and privacy review

A sampled OCR and manual frame review found no credential values. The visible variable names `ANTHROPIC_AUTH_TOKEN` and `ANTHROPIC_BASE_URL` are not credential values. OCR and sampling are not exhaustive.

The recordings retain the phone status bar, the Kali username `kali`, and a local commit hash. The FreeLLMAPI recording also shows a Chrome new-tab screen with shortcut names and a third-party GitHub feed card, plus text-selection handles over the Vite URL. These original frames were not altered. Review these details before redistributing the recordings elsewhere.

## Scope

The recordings demonstrate only what is visible in the captured sessions. They do not prove that every provider or model is available, that a catalogue entry will pass a later inference request, that native Claude Code works in Termux, or that the same results will occur on another device.

For setup and verification instructions, see the installation, verification, security, and troubleshooting guides in this repository.
