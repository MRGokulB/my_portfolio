import { preview } from 'vite';
import { pathToFileURL } from 'node:url';
import { mkdir, writeFile } from 'node:fs/promises';
const { chromium } = await import(pathToFileURL(process.argv[2]).href);
const folder = '.gravitas/sessions/portfolio-v5/screenshots';
await mkdir(folder, {recursive:true});
const server = await preview({build:{outDir:'.gravitas/sessions/portfolio-v5/build'},preview:{host:'127.0.0.1',port:4182,strictPort:true}});
let browser;
const observations = [];
try {
  browser = await chromium.launch({channel:'chrome',headless:true});
  const page = await browser.newPage({reducedMotion:'no-preference'});
  page.on('pageerror', (error) => observations.push({error:error.message}));
  for (const width of [1440,1280,768,390,320]) {
    await page.setViewportSize({width,height:width===1280?800:900});
    await page.goto('http://127.0.0.1:4182/my_portfolio/');
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => document.querySelector('.gallery-exhibit')?.dataset.view === '3d', null, {timeout:15000}).catch(()=>{});
    await page.screenshot({path:`${folder}/hero-${width}.png`});
    observations.push(await page.evaluate(() => ({width:innerWidth,view:document.querySelector('.gallery-exhibit')?.dataset.view,canvas:!!document.querySelector('canvas'),font:getComputedStyle(document.querySelector('h1')).fontFamily,overflow:document.documentElement.scrollWidth>innerWidth})));
  }
  if (process.argv[3] === 'all') {
    for (const width of [1440,390]) {
      await page.setViewportSize({width,height:900});
      for (const route of ['', 'works', 'about', 'contact', 'works/enclavia']) {
        await page.goto(`http://127.0.0.1:4182/my_portfolio/#/${route}`);
        await page.evaluate(() => document.fonts.ready);
        await page.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,50));}scrollTo(0,0);});
        await page.screenshot({path:`${folder}/page-${route.replaceAll('/','-')||'home'}-${width}.png`,fullPage:true});
      }
    }
  }
  await writeFile('.gravitas/sessions/portfolio-v5/capture-observations.json',JSON.stringify(observations,null,2));
  console.log(JSON.stringify(observations));
} finally {await browser?.close();await new Promise(resolve=>server.httpServer.close(resolve));}
