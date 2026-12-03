import sharp from 'sharp';import {mkdir,readFile} from 'node:fs/promises';await mkdir('public/og',{recursive:true});await mkdir('public/assets',{recursive:true});const designs={default:['OPEN-SOURCE ANDROID DEVELOPER TOOLKIT','Your Android. Your Terminal.','Your AI Development Workflow.'],developer:['BUILDER PROFILE','Syed Ali Hasan','Moosavi · Evidence-first engineering'],showcase:['PUBLIC PROJECTS','Built in the open.','Projects with evidence-led status.']};for(const [name,[eyebrow,headline,sub]] of Object.entries(designs)){const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#0A0A0A"/><path d="M0 0H18V630H0Z" fill="#008000"/><circle cx="1040" cy="130" r="240" fill="#008000" opacity=".14"/><circle cx="1040" cy="130" r="170" fill="none" stroke="#55C96B" stroke-width="2" opacity=".4"/><text x="86" y="150" fill="#55C96B" font-family="Arial,sans-serif" font-size="24" font-weight="700" letter-spacing="5">${eyebrow}</text><text x="86" y="300" fill="#F2F2F2" font-family="Arial,sans-serif" font-size="62" font-weight="700">${headline}</text><text x="86" y="390" fill="#C0C0C0" font-family="Arial,sans-serif" font-size="40">${sub}</text><path d="M86 470H430" stroke="#FFD700" stroke-width="5"/><text x="86" y="535" fill="#C0C0C0" font-family="Arial,sans-serif" font-size="22" letter-spacing="3">CLAUDE CODE TERMUX</text></svg>`;await sharp(Buffer.from(svg)).png().toFile(`public/og/${name}.png`);}const icon=await readFile('public/favicon.svg');for(const n of [32,192,512])await sharp(icon).resize(n,n).png().toFile(`public/assets/favicon-${n}x${n}.png`);await sharp(icon).resize(180,180).png().toFile('public/assets/apple-touch-icon.png');
const portraitSource='public/syed-ali-hasan-moosavi-720.webp';
const portraitMeta=await sharp(portraitSource).metadata();
if(portraitMeta.width!==738||portraitMeta.height!==720)throw Error('Founder portrait source dimensions changed; expected 738x720.');
for(const width of [480,738]){
  await sharp(portraitSource)
    .resize({width,withoutEnlargement:true})
    .webp({quality:63,effort:6,smartSubsample:true})
    .toFile(`public/assets/developer-portrait-${width}.webp`);
}

const mediaPreviewSources=[
  'shot-preflight-termux.webp',
  'shot-preflight-kali.webp',
  'shot-credentials-kali.webp'
];
for(const filename of mediaPreviewSources){
  const source=`public/media/${filename}`;
  const output=source.replace(/\.webp$/,'-290.webp');
  const result=await sharp(source)
    .resize({width:290,withoutEnlargement:true})
    .webp({quality:78,effort:6,smartSubsample:true})
    .toFile(output);
  console.log(`Generated ${output}: ${result.width}x${result.height}, ${result.size} bytes`);
}

const videoPosterSources=[
  'freellmapi-local-gateway-poster.webp',
  'claude-code-prompt-execution-poster.webp'
];
await mkdir('public/media',{recursive:true});
for(const filename of videoPosterSources){
  const source=`docs/media/videos/${filename}`;
  for(const width of [229,480]){
    const output=`public/media/${filename.replace('.webp',`-${width}.webp`)}`;
    const result=await sharp(source)
      .resize({width,withoutEnlargement:true})
      .webp({quality:72,effort:6,smartSubsample:true})
      .toFile(output);
    console.log(`Generated ${output}: ${result.width}x${result.height}, ${result.size} bytes`);
  }
}

console.log('Generated three 1200x630 OG images, PNG favicon set, optimized founder portraits and responsive video posters.');