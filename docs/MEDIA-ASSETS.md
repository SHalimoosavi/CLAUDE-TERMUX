# Media assets

All nine source files are self-hosted under `public/media/`. Their sizes are exact Git tree byte counts from the imported `add-media-1` blobs, and their contents remain unchanged. The build also generates six 360px responsive WebP preview derivatives from the original poster and screenshot files; the source assets are never overwritten. Generated preview sizes are printed by `scripts/generate-assets.mjs` in CI.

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

## Generated responsive previews

The following six build-time files are derived from the unchanged poster and screenshot originals. Each is 360px wide; heights preserve the source aspect ratio. They are used for in-page video posters and screenshot previews. The linked screenshot still opens the full-size original.

| Generated file | Size (bytes) | Dimensions | Page placement |
|---|---:|---:|---|
| `demo-preflight-termux-poster-360.webp` | Reported by build log | 360 × 390 | `/`, `/install/` |
| `demo-preflight-kali-poster-360.webp` | Reported by build log | 360 × 390 | `/install/`, `/verify/` |
| `demo-credentials-kali-poster-360.webp` | Reported by build log | 360 × 171 | `/verify/`, `/troubleshooting/credential-set-unset-check/` |
| `shot-preflight-termux-360.webp` | Reported by build log | 360 × 390 | `/`, `/install/` |
| `shot-preflight-kali-360.webp` | Reported by build log | 360 × 390 | `/install/`, `/verify/` |
| `shot-credentials-kali-360.webp` | Reported by build log | 360 × 171 | `/verify/`, `/troubleshooting/credential-set-unset-check/` |

