# Google Search Console and Bing Webmaster setup

## Google Search Console

1. Open [Google Search Console](https://search.google.com/search-console).
2. Add a **URL-prefix** property with this exact address:

   `https://shalimoosavi.github.io/CLAUDE-TERMUX/`

3. Choose the **HTML tag** verification method. The website includes the owner-provided Google verification token in the shared page head. Do not copy a different token or change the property URL.
4. After the website deployment for the merged change has completed successfully, open the URL-prefix property and tap **Verify**. A draft pull request does not deploy to the public website.
5. Submit the sitemap using the path `sitemap.xml` (the full URL is `https://shalimoosavi.github.io/CLAUDE-TERMUX/sitemap.xml`).
6. In **URL Inspection**, request indexing for:
   - `https://shalimoosavi.github.io/CLAUDE-TERMUX/`
   - `https://shalimoosavi.github.io/CLAUDE-TERMUX/developer/`
   - `https://shalimoosavi.github.io/CLAUDE-TERMUX/showcase/`
   - Each new page after it has been published and deployed.

## Weekly checks

Review these reports in Search Console:

- **Pages** — indexing status and reasons URLs are not indexed.
- **Performance** — search queries, clicks and impressions.
- **Sitemaps** — submitted sitemap status and discovered URLs.
- **Core Web Vitals** — field experience when enough real-user data exists.
- **Manual actions** — confirm no manual action is reported.

## Bing Webmaster Tools

1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters/).
2. Import the verified Search Console property where the import option is available, or add the same URL-prefix site manually.
3. Submit the sitemap URL: `https://shalimoosavi.github.io/CLAUDE-TERMUX/sitemap.xml`.
4. No Bing verification meta tag is configured. Add one only after the site owner supplies a Bing token.

## Expectations and limitations

Indexing can take days or weeks, and submitting a sitemap or requesting indexing does not guarantee inclusion. No ranking, traffic or AI-citation result is guaranteed. A new project hosted in a subpath on `github.io` starts with little independent authority; build discoverability through useful, original, accurate documentation and relevant links over time.

This guide does not claim access to private Search Console or Bing Webmaster data. The website source and deployment checks can confirm that a verification tag and sitemap are published; only the site owner can confirm the property verification and inspect indexing, performance or manual-action reports.
