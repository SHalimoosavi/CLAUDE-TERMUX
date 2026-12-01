import { defineConfig } from 'astro/config';
import { siteUrl, basePath } from './src/config/site.mjs';
export default defineConfig({ site: siteUrl, base: basePath, output: 'static', trailingSlash: 'always', build: { inlineStylesheets: 'always' } });