import puppeteer from 'puppeteer-core';

const origin='http://127.0.0.1:4173';
const base='/CLAUDE-TERMUX';
const pages=['/','/developer/','/showcase/','/install/','/verify/','/architecture/','/validation/','/404.html'];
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
      const result=await page.evaluate(()=>({h1:document.querySelectorAll('h1').length,overflow:document.documentElement.scrollWidth>window.innerWidth,scrollWidth:document.documentElement.scrollWidth,innerWidth:window.innerWidth}));
      if(result.h1!==1)errors.push(route+' '+scheme+': expected one H1, found '+result.h1);
      if(result.overflow)errors.push(route+' '+scheme+': horizontal page overflow '+result.scrollWidth+'px at '+result.innerWidth+'px');
    }
  }
  for(const route of ['/install/','/verify/']){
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
  await noJs.goto(origin+base+'/install/',{waitUntil:'load',timeout:15000});
  const fallback=await noJs.evaluate(()=>({blocks:document.querySelectorAll('.command-sample pre code').length,visibleButtons:[...document.querySelectorAll('[data-copy-button]')].filter(x=>!x.hidden).length}));
  if(fallback.blocks===0)errors.push('no-JS fallback: command text missing');
  if(fallback.visibleButtons!==0)errors.push('no-JS fallback: copy button shown without JavaScript');
  if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
  else console.log('Browser audit passed: '+pages.length+' pages × dark/light at 320px; copy buttons verified; no-JS command text selectable.');
}finally{await browser.close();}
