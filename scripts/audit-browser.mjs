import puppeteer from 'puppeteer-core';

const origin='http://127.0.0.1:4173';
const base='/CLAUDE-TERMUX';
const pages=['/','/developer/','/showcase/','/install/','/verify/','/architecture/','/validation/','/faq/','/security/','/skill/','/docs/','/contribute/','/changelog/','/license/','/troubleshooting/','/troubleshooting/command-not-found/','/troubleshooting/nodejs-lts-conflict/','/troubleshooting/tmp-permission-denied/','/troubleshooting/etc-os-release-missing/','/troubleshooting/nethunter-command-not-found/','/troubleshooting/ss-permission-denied-kali/','/troubleshooting/gateway-connection-refused/','/troubleshooting/gateway-http-errors/','/troubleshooting/gateway-timeout/','/troubleshooting/github-cli-auth/','/troubleshooting/model-available-inference-fails/','/troubleshooting/credential-set-unset-check/','/404.html'];
const executablePath=process.env.CHROME_PATH||process.env.CHROMIUM_PATH||'/usr/bin/google-chrome';
const browser=await puppeteer.launch({executablePath,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
const errors=[];
try{
  const page=await browser.newPage();
  await page.setViewport({width:320,height:900});
  for(const route of pages){
    for(const scheme of ['dark','light']){
      await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:scheme}]);
      const response=await page.goto(origin+base+route,{waitUntil:'load',timeout:15000});
      if(!response||!response.ok())errors.push(route+' '+scheme+': HTTP '+(response?.status()??'no response'));
      const result=await page.evaluate(()=>({h1:document.querySelectorAll('h1').length,overflow:document.documentElement.scrollWidth>window.innerWidth,scrollWidth:document.documentElement.scrollWidth,innerWidth:window.innerWidth,offenders:[...document.querySelectorAll('body *')].filter(el=>el.scrollWidth>el.clientWidth+1).slice(0,20).map(el=>({tag:el.tagName,id:el.id,className:typeof el.className==='string'?el.className:'',clientWidth:el.clientWidth,scrollWidth:el.scrollWidth,overflowX:getComputedStyle(el).overflowX,whiteSpace:getComputedStyle(el).whiteSpace,text:(el.textContent??'').trim().slice(0,100)}))}));
      if(result.h1!==1)errors.push(route+' '+scheme+': expected one H1, found '+result.h1);
      if(result.overflow)errors.push(route+' '+scheme+': horizontal page overflow '+result.scrollWidth+'px at '+result.innerWidth+'px; offenders='+JSON.stringify(result.offenders));
    }
  }
  for(const width of [360,412,768,1024,1440]){
    await page.setViewport({width,height:1000});
    for(const scheme of ['dark','light']){
      await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:scheme}]);
      const response=await page.goto(origin+base+'/',{waitUntil:'load',timeout:15000});
      if(!response||!response.ok())errors.push('home '+width+'px '+scheme+': HTTP '+(response?.status()??'no response'));
      const result=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>window.innerWidth,scrollWidth:document.documentElement.scrollWidth,innerWidth:window.innerWidth,h1:document.querySelectorAll('h1').length}));
      if(result.h1!==1)errors.push('home '+width+'px '+scheme+': expected one H1, found '+result.h1);
      if(result.overflow)errors.push('home '+width+'px '+scheme+': horizontal overflow '+result.scrollWidth+'px at '+result.innerWidth+'px');
    }
  }
  const copyPages=['/','/install/','/verify/','/troubleshooting/command-not-found/','/troubleshooting/nodejs-lts-conflict/','/troubleshooting/tmp-permission-denied/','/troubleshooting/etc-os-release-missing/','/troubleshooting/nethunter-command-not-found/','/troubleshooting/ss-permission-denied-kali/','/troubleshooting/gateway-connection-refused/','/troubleshooting/gateway-http-errors/','/troubleshooting/gateway-timeout/','/troubleshooting/github-cli-auth/','/troubleshooting/model-available-inference-fails/','/troubleshooting/credential-set-unset-check/','/skill/','/contribute/'];
  for(const route of copyPages){
    await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'dark'}]);
    await page.evaluateOnNewDocument(()=>{let copied='';Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async(value)=>{copied=value;window.__copiedText=copied;},readText:async()=>copied}});});
    await page.goto(origin+base+route,{waitUntil:'load',timeout:15000});
    const buttons=await page.evaluate(()=>Array.from(document.querySelectorAll('[data-copy-button]')).map(button=>({targetId:button.getAttribute('data-copy-target')})));
    if(buttons.length===0)errors.push(route+': no copy buttons found');
    for(let i=0;i<buttons.length;i++){
      const targetId=buttons[i].targetId;
      const expected=await page.$eval('#'+targetId,el=>el.textContent??'');
      await page.evaluate(index=>document.querySelectorAll('[data-copy-button]')[index].click(),i);
      try{
        await page.waitForFunction(value=>window.__copiedText===value,{timeout:5000},expected);
      }catch{
        errors.push(route+': copy button '+(i+1)+' did not copy its target text');
      }
    }
  }
  const noJs=await browser.newPage();
  await noJs.setJavaScriptEnabled(false);
  for(const route of ['/','/install/','/verify/','/troubleshooting/command-not-found/','/troubleshooting/nodejs-lts-conflict/','/troubleshooting/tmp-permission-denied/','/troubleshooting/etc-os-release-missing/','/troubleshooting/nethunter-command-not-found/','/troubleshooting/ss-permission-denied-kali/','/troubleshooting/gateway-connection-refused/','/troubleshooting/gateway-http-errors/','/troubleshooting/gateway-timeout/','/troubleshooting/github-cli-auth/','/troubleshooting/model-available-inference-fails/','/troubleshooting/credential-set-unset-check/','/skill/','/contribute/']) {
    await noJs.goto(origin+base+route,{waitUntil:'load',timeout:15000});
    const fallback=await noJs.evaluate(()=>({blocks:document.querySelectorAll('.command-sample pre code').length,visibleButtons:[...document.querySelectorAll('[data-copy-button]')].filter(x=>!x.hidden).length}));
    if(fallback.blocks===0)errors.push(route+' no-JS fallback: command text missing');
    if(fallback.visibleButtons!==0)errors.push(route+' no-JS fallback: copy button shown without JavaScript');
  }
  for(const route of ['/docs/','/contribute/','/changelog/','/license/']) {
    await noJs.goto(origin+base+route,{waitUntil:'load',timeout:15000});
    const fallback=await noJs.evaluate(()=>({h1:document.querySelectorAll('h1').length,text:(document.querySelector('main')?.textContent??'').trim().length,overflow:document.documentElement.scrollWidth>window.innerWidth,visibleButtons:[...document.querySelectorAll('button')].filter(x=>!x.hidden).length}));
    if(fallback.h1!==1||fallback.text<80)errors.push(route+' no-JS fallback: static page content missing');
    if(fallback.overflow)errors.push(route+' no-JS fallback: horizontal overflow');
    if(fallback.visibleButtons!==0)errors.push(route+' no-JS fallback: interactive button visible without JavaScript');
  }
  await noJs.goto(origin+base+'/',{waitUntil:'load',timeout:15000});
  const homeFallback=await noJs.evaluate(()=>({
    h1:document.querySelectorAll('h1').length,
    sections:document.querySelectorAll('.home-section').length,
    hidden: [...document.querySelectorAll('[data-reveal]')].some(node=>getComputedStyle(node).opacity==='0'),
    motionClass:document.documentElement.classList.contains('motion-ready')
  }));
  if(homeFallback.h1!==1||homeFallback.sections<7)errors.push('no-JS home fallback: headline or homepage sections missing');
  if(homeFallback.hidden||homeFallback.motionClass)errors.push('no-JS home fallback: content hidden behind reveal state');
  const reduced=await browser.newPage();
  await reduced.emulateMediaFeatures([{name:'prefers-color-scheme',value:'dark'},{name:'prefers-reduced-motion',value:'reduce'}]);
  await reduced.goto(origin+base+'/',{waitUntil:'load',timeout:15000});
  const reducedState=await reduced.evaluate(()=>({
    hero:getComputedStyle(document.querySelector('.hero-grid')).animationName,
    terminal:getComputedStyle(document.querySelector('.terminal-command')).animationName,
    architecture:getComputedStyle(document.querySelector('.architecture-pulse')).animationName,
    revealOpacity:getComputedStyle(document.querySelector('.capability-card')).opacity
  }));
  if(reducedState.hero!=='none'||reducedState.terminal!=='none'||reducedState.architecture!=='none'||reducedState.revealOpacity!=='1')errors.push('reduced-motion home audit failed: '+JSON.stringify(reducedState));
  await reduced.close();
  if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
  else console.log('Browser audit passed: '+pages.length+' pages × dark/light at 320px; home also checked at 360/412/768/1024/1440px in both themes; reduced-motion and no-JS checks passed; copy buttons verified.');
}finally{await browser.close();}
