import {readFile,readdir} from 'node:fs/promises';
import {extname} from 'node:path';
import {execFileSync} from 'node:child_process';
import {publishedPages,canonicalUrl} from '../src/lib/seo.ts';
import {basePath,siteUrl} from '../src/config/site.mjs';

const xml=await readFile('dist/sitemap.xml','utf8');
const robots=await readFile('dist/robots.txt','utf8');
const errors=[];
const encodedHyphen=String.fromCharCode(37)+'2D';
let sourceMatches='';
try{sourceMatches=execFileSync('git',['grep','-n','-I',encodedHyphen,'--','.'],{encoding:'utf8'});}catch(error){if(error.status!==1)throw error;}
if(sourceMatches.trim())errors.push('encoded hyphen sequence remains in tracked repository files: '+sourceMatches.trim());
const textExtensions=new Set(['.html','.xml','.txt','.json','.webmanifest','.css','.js','.mjs','.svg','.map']);
async function scanBuiltOutput(directory){
  for(const entry of await readdir(directory,{withFileTypes:true})){
    const path=directory+'/'+entry.name;
    if(entry.isDirectory())await scanBuiltOutput(path);
    else if(textExtensions.has(extname(entry.name).toLowerCase())){
      const content=await readFile(path,'utf8');
      if(content.includes(encodedHyphen))errors.push('encoded hyphen sequence remains in built text output: '+path);
    }
  }
}
await scanBuiltOutput('dist');
const trimmed=xml.trim();
if(!trimmed.startsWith('<?xml version="1.0" encoding="UTF-8"?>'))errors.push('missing XML declaration');
if(!trimmed.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')||!trimmed.endsWith('</urlset>'))errors.push('invalid sitemap urlset wrapper');
const locs=trimmed.split('<loc>').slice(1).map(part=>part.split('</loc>')[0]).filter(Boolean);
const expected=publishedPages.filter(([key])=>key!=='notFound').map(([,page])=>canonicalUrl(page.canonicalPath));
const notFoundPaths=new Set([basePath+'/404.html',basePath+'/404/']);
const isNotFoundPath=(pathname)=>notFoundPaths.has(pathname);
if(!isNotFoundPath(basePath+'/404.html')||!isNotFoundPath(basePath+'/404/'))errors.push('404 route classifier does not match the exact 404 file/routes');
if(isNotFoundPath(basePath+'/troubleshooting/command-not-found/')||isNotFoundPath(basePath+'/troubleshooting/nethunter-command-not-found/'))errors.push('404 route classifier incorrectly matched a troubleshooting slug');
if(locs.length!==expected.length)errors.push('expected '+expected.length+' URLs, found '+locs.length);
if(new Set(locs).size!==locs.length)errors.push('duplicate sitemap URLs');
if((trimmed.match(/<url>/g)||[]).length!==locs.length||(trimmed.match(/<\/url>/g)||[]).length!==locs.length)errors.push('malformed url entries');
for(const url of locs){try{const parsed=new URL(url);if(!['https:','http:'].includes(parsed.protocol))errors.push('non-HTTP URL: '+url);if(parsed.origin!==siteUrl)errors.push('unexpected origin: '+url);if(!parsed.pathname.startsWith(basePath+'/'))errors.push('URL outside base path: '+url);if(parsed.search||parsed.hash)errors.push('query or fragment in URL: '+url);if(isNotFoundPath(parsed.pathname))errors.push('non-indexable URL included: '+url);}catch{errors.push('invalid absolute URL: '+url);}}
for(const url of expected)if(!locs.includes(url))errors.push('missing published canonical: '+url);
const sitemapLine='Sitemap: '+siteUrl+basePath+'/sitemap.xml';
if(!robots.split('\n').includes(sitemapLine))errors.push('robots.txt does not reference the absolute sitemap URL');
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log('Sitemap audit passed: '+locs.length+' unique published canonical URLs; absolute '+siteUrl+basePath+' URLs; robots.txt reference present; no encoded hyphen remains in tracked text files or built text output.');
