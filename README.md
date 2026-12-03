# CLAUDE CODE TERMUX — project website

Source for the CLAUDE CODE TERMUX documentation and knowledge hub.

- Live URL: https://shalimoosavi.github.io/CLAUDE-TERMUX/
- Software repository: https://github.com/SHalimoosavi/Claude-Code-Termux
- Stack: Astro static output and GitHub Actions Pages deployment.

CLAUDE CODE TERMUX is an independent community project. It is not affiliated with, endorsed by, or supported by Anthropic.

## Homepage demonstrations

The homepage includes two maintainer-recorded demonstrations: the FreeLLMAPI local development dashboard and the Claude Code Termux skill/consent flow. The original MP4 files and their evidence notes are stored in `docs/media/videos/`; see [the video documentation](docs/video-demonstrations.md) and [media asset inventory](docs/MEDIA-ASSETS.md).

The recordings use HEVC. Browser playback support varies, so the homepage also links to the original repository files for opening or downloading. The recordings are not proof of successful provider inference, completed script execution, or universal compatibility.

## Local development
Requires Node.js 22 or later.

```sh
npm install
npm run dev
npm run build
npm run audit:meta
npm run audit:links
npm run audit:jsonld
npm run audit:html
```

The GitHub Pages base path is configured in src/config/site.mjs. Internal links and generated canonical/crawl URLs use this single configuration.

## SEO, AEO and GEO
See docs/SEO-STRATEGY.md. Metadata is centralized in src/lib/seo.ts; planned pages remain unpublished until their content phase. Keywords metadata is not a Google or Bing ranking signal.

## Deployment
GitHub Actions builds and deploys dist/ from main. Pages must be enabled in repository Settings → Pages with GitHub Actions as the source. Deployment success requires a successful workflow and live-site verification.