# CLAUDE CODE TERMUX — project website

Source for the CLAUDE CODE TERMUX documentation and knowledge hub.

- Live URL: https://shalimoosavi.github.io/CLAUDE-TERMUX/
- Software repository: https://github.com/SHalimoosavi/Claude-Code-Termux
- Website stack: Astro static output and GitHub Actions Pages deployment.

CLAUDE CODE TERMUX is an independent community project. It is not affiliated with, endorsed by, or supported by Anthropic.

## Local development

Requires Node.js 22 or later.

```sh
npm install
npm run dev
npm run build
npm run preview
```

The GitHub Pages base path is configured in src/config/site.mjs. Keep internal links routed through sitePath(); do not hard-code the repository prefix throughout page content.

## Deployment

The Pages workflow builds the static site and deploys the dist/ artifact from main. GitHub repository Pages settings must use GitHub Actions as the source. A successful workflow and a live-site check are required before claiming deployment success.

## Accuracy

Project behavior, compatibility and validation claims must be supported by the software repository. Device results are owner-provided and must be described as such. Do not invent metrics, production status, provider availability or test results.
