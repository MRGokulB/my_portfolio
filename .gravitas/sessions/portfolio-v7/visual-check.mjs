import {chromium} from 'file:///D:/FreeLance/Nanded-Business-Websites-V3/node_modules/@playwright/test/index.mjs';
import {mkdir,writeFile} from 'node:fs/promises';
const dir='.gravitas/sessions/portfolio-v7/screenshots';await mkdir(dir,{recursive:true});
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--enable-unsafe-swiftshader']});
const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
for(const width of [1440,390]){
 await page.setViewportSize({width,height:900});await page.goto('http://127.0.0.1:3040/my_portfolio/');await page.evaluate(async()=>{await document.fonts.ready;document.querySelectorAll('img').forEach(i=>i.loading='eager');await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));});await page.waitForTimeout(1600);
 await page.screenshot({path:`${dir}/cover-${width}.png`});
 if(width>760)for(const y of [650,1250]){await page.evaluate(v=>scrollTo(0,v),y);await page.waitForTimeout(1200);await page.screenshot({path:`${dir}/intro-${y}.png`});}
 await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:`${dir}/home-${width}.png`,fullPage:true,animations:'disabled'});
 console.log(width,await page.evaluate(()=>({scrollWidth:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,fonts:document.fonts.check('600 32px "Barlow Condensed"')})));
}
await writeFile('.gravitas/sessions/portfolio-v7/visual-errors.json',JSON.stringify(errors));console.log(errors);await browser.close();
