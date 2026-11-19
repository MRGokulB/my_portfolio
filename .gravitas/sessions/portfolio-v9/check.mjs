import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
const qa=createRequire(process.env.QA_PACKAGE || process.cwd()+'/package.json');
const {chromium}=qa('@playwright/test');
const base=process.env.PORTFOLIO_URL || 'http://127.0.0.1:3065/my_portfolio/';
const dir='.gravitas/sessions/portfolio-v9';
await mkdir(dir+'/screenshots',{recursive:true});
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
const report={routes:[],scans:[],violations:[],errors:[]};
try{
 for(const width of [1440,768,390,320]){
  const page=await browser.newPage({viewport:{width,height:width===1440?900:844},reducedMotion:width===1440?'no-preference':'reduce'});
  page.on('pageerror',e=>report.errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400 && r.url().startsWith(base))report.errors.push(r.status()+' '+r.url());});
  await page.goto(base+'#/works');
  const entries=page.locator('.optic-entry'); await entries.first().waitFor();
  const studies=await entries.evaluateAll(ns=>ns.map(n=>n.hash.slice(1)));
  assert.equal(studies.length,9);
  for(const route of ['/','/works','/about','/contact',...(width===1440||width===390?studies:[studies[0]])]){
   await page.goto(base+'#'+route);await page.locator('main h1').waitFor();await page.evaluate(()=>document.fonts.ready);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+width+route);
   if(route==='/'&&width===1440)await page.locator('.op-instrument[data-renderer="webgl"]').waitFor({timeout:25000});
   if(width===390||width===1440){
    await page.addScriptTag({path:qa.resolve('axe-core/axe.min.js')});
    const issues=await page.evaluate(async()=> (await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(i=>[i.id,i.nodes.map(n=>n.target)]));
    report.scans.push([width,route]);if(issues.length)report.violations.push([width,route,issues]);
   }
   if(['/','/works','/about','/contact',studies[1]].includes(route)&&width!==320)await page.screenshot({path:dir+'/screenshots/'+width+'-'+route.replaceAll('/','-')+'.png'});
   report.routes.push([width,route]);
  }
  await page.goto(base+'#/');
  for(const [i,mode] of ['interface','logic','delivery'].entries()){
   const dial=page.locator('.ob-controls button').nth(i);await dial.focus();await dial.press('Enter');
   assert.equal(await dial.getAttribute('aria-pressed'),'true');
   const plate=page.locator('.op-instrument');assert.equal(await plate.getAttribute('data-mode'),String(i));
   await page.locator('.op-still').evaluate(i=>i.decode());
   if(width!==1440)assert.equal(await plate.getAttribute('data-renderer'),'plate');
   assert.ok((await page.locator('.op-still').getAttribute('src')).includes(mode));
   assert.equal(await page.locator('.os-menu button').nth(i).getAttribute('aria-pressed'),'true');
  }
  await page.getByRole('button',{name:'Explore the work'}).click();await page.waitForFunction(()=>document.activeElement?.classList.contains('ob-chapter'));
  for(const button of await page.locator('.os-menu button').all()){
   await button.click();const before=await page.locator('.os-mount img').getAttribute('src');
   await page.getByRole('button',{name:'Inspect detail'}).click();await page.locator('.os-mount img').evaluate(i=>i.decode());
   assert.notEqual(await page.locator('.os-mount img').getAttribute('src'),before);
  }
  await page.locator('.os-mount a').click();await page.waitForURL('**/#/works/enclavia');
  await page.goBack();await page.locator('.ob-intro').waitFor();await page.close();
 }
}finally{await browser.close();await writeFile(dir+'/results.json',JSON.stringify(report,null,2));}
console.log(JSON.stringify({routes:report.routes.length,scans:report.scans.length,violations:report.violations,errors:report.errors},null,2));
assert.deepEqual(report.violations,[]);assert.deepEqual(report.errors,[]);
