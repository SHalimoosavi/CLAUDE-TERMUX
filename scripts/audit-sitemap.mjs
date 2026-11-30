import {readFile} from 'node:fs/promises';
import {publishedPages,canonicalUrl} from '../src/lib/seo.ts';
import {basePath,siteUrl} from '../src/config/site.mjs';

const xml=await readFile('dist/sitemap.xml','utf8');
const robots=await readFile('dist/robots.txt','utf8');
const errors=[];
if(!/^\\s*<\\?xml version="1\\.0" encoding="UTF-8"\\?>/i.test(xml))errors.push('missing XML declaration');
if(!/<urlset\\s+xmlns="http:\\/\\/www\\.sitemaps\\.org\\/schemas\\/sitemap\\/0\\.9">/.test(xml)||!/<\\/urlset>\\s*$/.test(xml))errors.push('invalid sitemap urlset wrapper');
const locs=[...xml.matchAll(/<loc>([^<]+)<\\/loc>/g)].map(m=>m[1]);
const expected=publishedPages.filter(([key])=>key!=='notFound').map(([,page])=>canonicalUrl(page.canonicalPath));
if(locs.length!==expected.length)errors.push('expected '+expected.length+' URLs, found '+locs.length);
if(new Set(locs).size!==locs.length)errors.push('duplicate sitemap URLs');
for(const url of locs){try{const parsed=new URL(url);if(!['https:','http:'].includes(parsed.protocol))errors.push('non-HTTP URL: '+url);if(parsed.origin!==siteUrl)errors.push('unexpected origin: '+url);if(!parsed.pathname.startsWith(basePath+'/'))errors.push('URL outside base path: '+url);if(parsed.search||parsed.hash)errors.push('query or fragment in URL: '+url);if(/404|not-found/i.test(parsed.pathname))errors.push('non-indexable URL included: '+url);}catch{errors.push('invalid absolute URL: '+url);}}
for(const url of expected)if(!locs.includes(url))errors.push('missing published canonical: '+url);
const sitemapLine='Sitemap: '+siteUrl+basePath+'/sitemap.xml';
if(!robots.split(/\\r?\\n/).includes(sitemapLine))errors.push('robots.txt does not reference the absolute sitemap URL');
if(errors.length){console.error(errors.join('\\n'));process.exit(1);}
console.log('Sitemap audit passed: '+locs.length+' unique published canonical URLs; absolute '+siteUrl+basePath+' URLs; robots.txt reference present.');
