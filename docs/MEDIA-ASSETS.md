# Media assets

All nine source files are self-hosted under `public/media/`. Their sizes are exact Git tree byte counts from the imported `add-media-1` blobs, and their contents remain unchanged. The build generates three 290px WebP derivatives from the unchanged screenshot originals. Each derivative is reused as its clip's video poster and lazy-loaded screenshot, so the component requests one image resource per clip instead of separate poster and screenshot files. Generated preview sizes are printed by `scripts/generate-assets.mjs` in CI.

| File | Size (bytes) | Dimensions | Page placement |
|---|---:|---:|---|
| `demo-preflight-termux.mp4` | 58,864 | 720 × 780 | `/`, `/install/` |
| `demo-preflight-termux-poster.webp` | 49,160 | 720 × 780 | `/`, `/install/` |
| `shot-preflight-termux.webp` | 68,762 | 886 × 960 | `/`, `/install/` |
| `demo-preflight-kali.mp4` | 55,845 | 720 × 780 | `/install/`, `/verify/` |
| `demo-preflight-kali-poster.webp` | 40,312 | 720 × 780 | `/install/`, `/verify/` |
| `shot-preflight-kali.webp` | 56,980 | 886 × 960 | `/install/`, `/verify/` |
| `demo-credentials-kali.mp4` | 30,319 | 720 × 342 | `/verify/`, `/troubleshooting/credential-set-unset-check/` |
| `demo-credentials-kali-poster.webp` | 22,690 | 720 × 342 | `/verify/`, `/troubleshooting/credential-set-unset-check/` |
| `shot-credentials-kali.webp` | 31,956 | 886 × 420 | `/verify/`, `/troubleshooting/credential-set-unset-check/` |

## Screenshot alternative text

- `shot-preflight-termux.webp`: “Termux terminal after running bash scripts/preflight.sh: Environment Termux on aarch64; curl, git, node, npm and gh found; claude reported as not found (WARN, optional); ANTHROPIC_BASE_URL and ANTHROPIC_AUTH_TOKEN both UNSET.”
- `shot-preflight-kali.webp`: “Kali terminal after running bash scripts/preflight.sh: Environment Kali Linux on aarch64; curl, git, node, npm, claude and gh found; ANTHROPIC_BASE_URL and ANTHROPIC_AUTH_TOKEN both SET, with values not displayed.”
- `shot-credentials-kali.webp`: “Kali terminal running the two-line presence check and printing ANTHROPIC_BASE_URL=SET and ANTHROPIC_AUTH_TOKEN=SET without displaying the values.”

## Captions and transcripts

Every clip uses this visible caption:

> Recorded by the maintainer on an Android phone. Trimmed and cropped; terminal output unaltered. Output can differ on other devices.

- Termux preflight transcript: `bash scripts/preflight.sh` (Termux).
- Kali preflight transcript: `bash scripts/preflight.sh` (Kali).
- Credentials transcript, from `skills/claude-code-termux/references/persistent-configuration.md`, “Verify SET/UNSET only”, software source commit `9a4822ad889d6e1e1d768d3c724dad2bdc9fd1dc`:
  ```bash
  if [ -n "${ANTHROPIC_BASE_URL:-}" ]; then printf 'ANTHROPIC_BASE_URL=SET\n'; else printf 'ANTHROPIC_BASE_URL=UNSET\n'; fi
  if [ -n "${ANTHROPIC_AUTH_TOKEN:-}" ]; then printf 'ANTHROPIC_AUTH_TOKEN=SET\n'; else printf 'ANTHROPIC_AUTH_TOKEN=UNSET\n'; fi
  ```

The Termux preflight's UNSET and Kali preflight's SET states reflect how this particular device was configured when recorded; they are not universal defaults. SET indicates non-empty presence only. None of these recordings proves native Claude Code in Termux, gateway success, provider availability or inference. Keep UNTESTED, UNVERIFIED and NOT ESTABLISHED labels. CLAUDE CODE TERMUX remains an independent community project and is not affiliated with Anthropic.

The reusable component uses native HTML video controls and no JavaScript playback dependency. Video is not autoplayed and uses `preload="none"`; screenshots are linked and lazy-loaded with intrinsic dimensions. No VideoObject schema or third-party media service is used.

## Generated display-sized previews

The build creates one 290px-wide WebP derivative from each unchanged screenshot original. The same derivative is used for the corresponding video poster and linked lazy-loaded screenshot. This shares one URL and avoids a second image download. The original poster and screenshot files remain committed unchanged; the linked screenshot opens the full-size original. Width and proportional height attributes reserve layout space, and the image remains constrained by its container at narrow viewports.

| Generated file | Size (bytes) | Dimensions | Page placement |
|---|---:|---:|---|
| `shot-preflight-termux-290.webp` | Reported by build log | 290 × 314 | `/`, `/install/` |
| `shot-preflight-kali-290.webp` | Reported by build log | 290 × 314 | `/install/`, `/verify/` |
| `shot-credentials-kali-290.webp` | Reported by build log | 290 × 137 | `/verify/`, `/troubleshooting/credential-set-unset-check/` |

The video poster URL is not lazy-loaded: it is the visible video preview. The linked screenshot uses `loading="lazy"` and `decoding="async"`; because it shares the poster URL, it reuses the same cached image when brought into view. Video playback remains user-controlled with native controls and `preload="none"`.

## Documentation video attachments

The following original recordings and posters are stored under `docs/media/videos/`. They are documentation attachments, not part of the nine-file `public/media/` website inventory above.

| File | Size (bytes) | Dimensions / duration | Use |
|---|---:|---|---|
| `freellmapi-local-gateway-demo.mp4` | 8,012,964 | 886 × 1920 · 40.399 s · HEVC | Homepage demonstration and documentation |
| `freellmapi-local-gateway-poster.webp` | 86,568 | 720 × 1560 | Homepage video poster |
| `claude-code-prompt-execution-demo.mp4` | 14,452,694 | 888 × 1920 · 69.219 s · HEVC | Homepage demonstration and documentation |
| `claude-code-prompt-execution-poster.webp` | 54,732 | 720 × 1560 | Homepage video poster |

The MP4 files are preserved byte-for-byte and are not copied into `public/media/`. The homepage references the original files from the repository so the approximately 22.5 MB of video is not part of the static-site build output or an initial page asset bundle. The videos use HEVC, which is not supported by every browser; the homepage provides original-file links as a fallback. Playback is user initiated with `preload="none"`.

The poster images were derived from frames in their corresponding videos and resized to 720 × 1560 WebP. Their visible content and the videos' evidence limits are documented in [video-demonstrations.md](video-demonstrations.md).

**Accuracy note:** the FreeLLMAPI recording shows local development-server startup and the dashboard Models view. The Claude Code recording shows skill invocation, preflight output, and a consent request; it ends before the verification and diagnostic scripts run. Neither recording proves successful upstream inference or completed prompt execution.

