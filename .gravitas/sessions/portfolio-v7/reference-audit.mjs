import {chromium} from 'file:///D:/FreeLance/Nanded-Business-Websites-V3/node_modules/@playwright/test/index.mjs';
import {mkdir,writeFile} from 'node:fs/promises';
const dir='.gravitas/sessions/portfolio-v7/screenshots/references';await mkdir(dir,{recursive:true});
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--enable-unsafe-swiftshader']});
const report=[];
for(const [name,url] of [['dennis','https://dennissnellenberg.com/'],['miranda','https://www.niccolomiranda.com/'],['jesper','https://jesperlandberg.com/'],['gionatan','https://www.gionatannese.com/']]){
 const context=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'no-preference'});const page=await context.newPage();page.setDefaultTimeout(5000);const record={name,url,errors:[]};page.on('pageerror',error=>record.errors.push(error.message.slice(0,160)));
 try{
  const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:35000});record.status=response?.status();await page.waitForTimeout(4500);await page.screenshot({path:`${dir}/${name}-desktop.png`});
  record.title=await page.title();record.firstText=(await page.locator('body').innerText()).slice(0,5000);record.links=await page.locator('a').evaluateAll(nodes=>nodes.map(a=>({text:(a.innerText||a.getAttribute('aria-label')||'').trim().slice(0,90),href:a.href})).filter(a=>a.text).slice(0,25));record.buttons=await page.locator('button').evaluateAll(nodes=>nodes.map(b=>({text:(b.innerText||b.getAttribute('aria-label')||'').trim(),visible:!!b.getBoundingClientRect().height})).slice(0,15));
  const focus=[];for(let i=0;i<5;i++){await page.keyboard.press('Tab');focus.push(await page.evaluate(()=>({tag:document.activeElement.tagName,text:(document.activeElement.innerText||document.activeElement.getAttribute('aria-label')||'').slice(0,70)})));}record.tabSequence=focus;
  await page.mouse.wheel(0,900);await page.waitForTimeout(1700);record.afterWheel=await page.evaluate(()=>({scrollY,bodyHeight:document.body.scrollHeight}));await page.screenshot({path:`${dir}/${name}-scroll.png`});
  const menu=page.getByRole('button',{name:/^(menu|open menu|open navigation)$/i});if(await menu.count()===1){await menu.click();await page.waitForTimeout(1000);await page.screenshot({path:`${dir}/${name}-menu.png`});record.menuText=(await page.locator('body').innerText()).slice(0,1800);}
  await page.setViewportSize({width:390,height:844});await page.goto(url,{waitUntil:'domcontentloaded',timeout:25000});await page.waitForTimeout(3000);await page.screenshot({path:`${dir}/${name}-mobile.png`});record.mobile=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,heading:[...document.querySelectorAll('h1')].map(h=>h.innerText).slice(0,3)}));
 }catch(error){record.accessLimit=error.message.slice(0,200);}
 report.push(record);await writeFile('.gravitas/sessions/portfolio-v7/reference-browser-evidence.json',JSON.stringify(report,null,2));console.log(name,{status:record.status,title:record.title,mobile:record.mobile,limit:record.accessLimit,links:record.links?.slice(0,5)});await context.close();
}
await browser.close();
