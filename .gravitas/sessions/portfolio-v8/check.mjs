import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
const requireQA=createRequire(process.env.QA_PACKAGE || `${process.cwd()}/package.json`);
const {chromium}=requireQA('@playwright/test');
const axe=requireQA.resolve('axe-core/axe.min.js');
const base=process.env.PORTFOLIO_URL || 'http://127.0.0.1:3059/my_portfolio/';
const dir='.gravitas/sessions/portfolio-v8';
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || undefined,headless:true,args:['--enable-unsafe-swiftshader']});
const report=[],fail=[],errors=[];
await mkdir(`${dir}/screenshots`,{recursive:true});
try {
  for (const width of [1440,768,390,320]) {
    const page=await browser.newPage({viewport:{width,height:width===1440?900:844},reducedMotion:width<400?'reduce':'no-preference'});
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(`${base}#/works`);
    await page.locator('.cinema-print').first().waitFor();
    const studies=await page.locator('.cinema-print').evaluateAll(nodes=>nodes.map(n=>n.hash.slice(1)));
    assert.equal(studies.length,9);
    for(const route of ['/', '/works', '/about','/contact',...(width===1440||width===390?studies:[studies[0]])]){
      await page.goto(base+'#'+route);
      await page.locator('main h1').waitFor();
      await page.evaluate(()=>document.fonts.ready);
      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
      if(overflow) fail.push({width,route,type:'horizontal overflow'});
      if(width===1440||width===390){
        await page.addScriptTag({path:axe});
        const issues=await page.evaluate(async()=> (await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]));
        if(issues.length) fail.push({width,route,issues});
      }
      if(['/','/works','/about','/contact',studies[0]].includes(route)&&width!==320) await page.screenshot({path:`${dir}/screenshots/${width}-${route.replaceAll('/','-')}.png`,animations:'disabled'});
      report.push([width,route]);
    }
    await page.goto(base+'#/');
    await page.getByRole('button',{name:'See selected work'}).press('Enter');
    await page.waitForFunction(()=>{
      const heading=document.querySelector('#cr-table-title');
      const top=heading.getBoundingClientRect().top;
      return document.activeElement===heading && top>=document.querySelector('.archive-header').getBoundingClientRect().bottom && top<innerHeight/2;
    });
    const options=page.locator('.cr-contact-strip button');
    for (const option of await options.all()) {
      await option.click();
      const image=page.locator('.cr-exposure img').last();
      const overview=await image.getAttribute('src');
      await page.getByRole('button',{name:'Inspect detail'}).click();
      await page.waitForFunction(src=>{
        const photo=[...document.querySelectorAll('.cr-exposure img')].at(-1);
        return photo.getAttribute('src')!==src && photo.complete && photo.naturalWidth>0;
      },overview);
      await page.getByRole('button',{name:'Show overview'}).click();
    }
    await options.nth(2).click(); assert.equal(await options.nth(2).getAttribute('aria-pressed'),'true');
    const proof=page.locator('.cs-cover__proof a');
    await page.evaluate(()=>{
      const transition=document.startViewTransition.bind(document);
      document.startViewTransition=callback=>transition(async()=>{
        await callback();
        window.completedPrint=document.querySelector('[data-study-image]')?.style.viewTransitionName;
      });
    });
    await proof.focus(); await proof.press('Enter');
    await page.waitForURL('**/#/works/javascript-universe');
    if(width>=400) await page.waitForFunction(()=>window.completedPrint==='selected-print');
    else assert.equal(await page.evaluate(()=>window.completedPrint),undefined);
    const tabs=page.getByRole('tablist',{name:'Choose a memory frame'}).getByRole('tab');
    await tabs.first().focus(); await tabs.first().press('End');
    assert.equal(await tabs.last().getAttribute('aria-selected'),'true');
    await page.getByRole('button',{name:'Engineering',exact:true}).click();
    assert.equal(await page.getByRole('button',{name:'Engineering',exact:true}).getAttribute('aria-pressed'),'true');
    await page.goBack(); await page.locator('.cs-cover').waitFor();
    assert.equal((await page.request.get(base+'resume.pdf')).status(),200);
    if(width===1440){
      await page.goto(base+'#/works/enclavia');
      const surface=page.locator('[data-depth="true"]'); await surface.scrollIntoViewIfNeeded();
      await page.waitForFunction(()=>document.querySelector('[data-depth="true"]')?.dataset.renderer==='webgl',{},{timeout:15000});
      await surface.getByRole('button',{name:'Use flat view'}).click();
      assert.equal(await surface.getAttribute('data-renderer'),'static');
    }
    await page.close();
  }
} finally {await browser.close(); await writeFile(`${dir}/results.json`,JSON.stringify({report,fail,errors},null,2));}
console.log(JSON.stringify({routeChecks:report.length,fail,errors},null,2));
assert.deepEqual(fail,[]); assert.deepEqual(errors,[]);
