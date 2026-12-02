import {readdir,readFile,stat} from 'node:fs/promises';
import {join} from 'node:path';
import {basePath,siteUrl} from '../src/config/site.mjs';

const files=[];
async function walk(d){
  for(const e of await readdir(d,{withFileTypes:true})){
    const p=join(d,e.name);
    if(e.isDirectory())await walk(p);
    else if(p.endsWith('.html'))files.push(p);
  }
}
await walk('dist');
let count=0;
const errors=[];
for(const f of files){
  const h=await readFile(f,'utf8');
  for(const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)){
    try{
      const x=JSON.parse(m[1]);
      if(!x||!x['@type'])throw Error('missing @type');
      count++;
    }catch(e){errors.push(f+' '+e.message);}
  }
}
const developerHtml='dist/developer/index.html';
if(files.includes(developerHtml)){
  const html=await readFile(developerHtml,'utf8');
  const img=html.match(/<img\b[^>]*class="developer-portrait"[^>]*>/)?.[0];
  if(!img)errors.push('developer page missing developer-portrait image');
  else{
    const attr=(name)=>img.match(new RegExp('\\b'+name+'="([^"]*)"'))?.[1]??'';
    const expectedSrc=basePath+'/assets/developer-portrait-738.webp';
    if(attr('src')!==expectedSrc)errors.push('developer portrait src must use '+expectedSrc);
    if(attr('sizes')!=='(max-width: 699px) min(100vw, 420px), 360px')errors.push('developer portrait sizes does not match the rendered mobile/desktop widths');
    const candidates=[...attr('srcset').matchAll(/([^,\s]+)\s+(\d+)w/g)].map(x=>[x[1],Number(x[2])]);
    const expectedCandidates=[[basePath+'/assets/developer-portrait-480.webp',480],[basePath+'/assets/developer-portrait-738.webp',738]];
    if(JSON.stringify(candidates)!==JSON.stringify(expectedCandidates))errors.push('developer portrait srcset must contain the built 480w and 738w variants');
    for(const [url] of expectedCandidates){
      const relative=url.startsWith(basePath+'/')?url.slice(basePath.length+1):'';
      if(!relative)errors.push('portrait candidate URL is outside the configured base path: '+url);
      else try{await readFile(join('dist',relative));}catch{errors.push('missing built portrait candidate '+url);}
    }
    if(attr('width')!=='738'||attr('height')!=='720')errors.push('developer portrait intrinsic dimensions must remain 738x720');
    if(attr('loading')!=='eager'||attr('fetchpriority')!=='high'||attr('decoding')!=='async')errors.push('developer portrait loading priority attributes changed');
  }
  const scripts=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const person=scripts.map(m=>{try{return JSON.parse(m[1]);}catch{return null;}}).find(x=>x?.['@type']==='Person');
  const expectedImage=siteUrl+basePath+'/assets/developer-portrait-738.webp';
  if(!person)errors.push('developer page missing Person schema');
  else if(person.image!==expectedImage)errors.push('Person schema image must match built portrait URL '+expectedImage);
  try{await readFile(join('dist','assets','developer-portrait-738.webp'));}catch{errors.push('Person schema portrait asset is missing from dist');}
  for(const width of [480,738]){
    try{
      const info=await stat(join('dist','assets','developer-portrait-'+width+'.webp'));
      console.log('Built portrait '+width+'w: '+info.size+' bytes');
    }catch{errors.push('missing built portrait '+width+'w file');}
  }
}
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log('JSON-LD valid: '+count+' blocks across '+files.length+' HTML files.');
console.log('Developer portrait audit passed: built 480w/738w WebP srcset, sizes, loading attributes and Person schema URL match deployed assets.');
