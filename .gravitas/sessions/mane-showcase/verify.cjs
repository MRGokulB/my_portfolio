const {createRequire}=require('node:module');
const {resolve}=require('node:path');
const load=createRequire(process.env.QA_PACKAGE || resolve('package.json'));
const {chromium,expect}=load('@playwright/test');
const axe=load.resolve('axe-core/axe.min.js');
const base=process.argv[2] || 'http://127.0.0.1:3071/my_portfolio/';
const plates=['home','menu','plans'];

async function verifyImage(image,key) {
  await expect(image).toHaveAttribute('src',new RegExp('mane-'+key+'\\.webp$'));
  expect(await image.getAttribute('alt')).toMatch(/\S+\s+\S+/);
  expect(await image.evaluate(async el=>{await el.decode();return [el.naturalWidth,el.naturalHeight]})).toEqual([1440,900]);
}
async function audit(page,scope) {
  if(!await page.evaluate(()=>Boolean(window.axe)))await page.addScriptTag({path:axe});
  const issues=await page.evaluate(async scope=>(await window.axe.run(scope,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>({id:v.id,issues:v.nodes.map(n=>n.target)})),scope);
  expect(issues).toEqual([]);
}
async function widthCheck(page) {
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try {for(const [width,height,motion] of [[1440,900,'no-preference'],[768,1024,'no-preference'],[390,844,'reduce'],[320,640,'reduce'],[1440,900,'reduce']]) {
    const pinned=width>=900 && motion==='no-preference';
    const ctx=await browser.newContext({viewport:{width,height},reducedMotion:motion,permissions:['clipboard-read','clipboard-write']});
    try {
      const page=await ctx.newPage();const errors=[];
      page.on('pageerror',err=>errors.push(err.message));
      await page.goto(base);
      await expect(page.getByRole('heading',{level:1})).toBeVisible();
      await page.getByRole('button',{name:'Explore Mane Mess'}).click();
      const study=page.locator('#first-study');
      await expect(study).toBeFocused();await expect(study.locator('.fs-track')).toHaveAttribute('data-layout',pinned?'pinned':'inline');
      await expect(page.locator('main')).not.toContainText('JavaScript Universe');
      await expect(study.locator('article')).toHaveCount(3);
      for(let i=0;i<plates.length;i++){
        const chapter=study.locator('article').nth(i);
        await chapter.evaluate(el=>scrollTo({top:el.getBoundingClientRect().top+scrollY-innerHeight*.24,behavior:'instant'}));
        const figure=(pinned?study:chapter).locator('figure[data-evidence="'+plates[i]+'"]');
        await expect(figure).toBeVisible();
        await verifyImage(figure.getByRole('img'),plates[i]);
        const destination=chapter.getByRole('link');
        await expect(destination).toHaveAttribute('href',new RegExp('mane-mess\\?plate='+plates[i]+'$'));
      }
      await audit(page,'#first-study');await widthCheck(page);
      await study.locator('article').nth(1).getByRole('link').click();
      await expect(page).toHaveURL(/works\/mane-mess\?plate=menu$/);
      const fig=page.locator('.fc-figure'), views=fig.getByRole('navigation',{name:'Evidence views'});
      for(const key of ['menu','plans','home']){
        const selector=views.locator('a[href$="plate='+key+'"]');
        await selector.focus();await page.keyboard.press('Enter');
        await expect(selector).toHaveAttribute('aria-current','true');
        await verifyImage(fig.locator('.folio-picture img'),key);
        await expect(fig.getByRole('link',{name:'View full-size image'})).toHaveAttribute('href',new RegExp('mane-'+key+'\\.webp$'));
      }
      if(width===390||pinned){
        await views.locator('a[href$="plate=plans"]').click();
        const [full]=await Promise.all([ctx.waitForEvent('page'),fig.getByRole('link',{name:'View full-size image'}).click()]);
        await full.waitForURL(/mane-plans\.webp$/);expect(await full.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth})).toBe(1440);await full.close();
        await fig.getByRole('button',{name:'Copy this view'}).click();
        const address=await page.evaluate(()=>navigator.clipboard.readText());
        expect(address).toBe(base+'#/works/mane-mess?plate=plans');
        const reopened=await ctx.newPage();await reopened.goto(address);
        await verifyImage(reopened.locator('.fc-figure .folio-picture img'),'plans');
        await expect(reopened.getByRole('navigation',{name:'Evidence views'}).locator('[aria-current=true]')).toHaveAttribute('href',/plate=plans$/);
        await reopened.close();
      }
      await audit(page,'.fc-figure');await widthCheck(page);
      await page.goto(base+'#/works/javascript-universe?plate=detail');
      await expect(page).toHaveURL(base+'#/works');
      const list=page.getByRole('list',{name:'Project index'});
      await expect(list.getByRole('listitem')).toHaveCount(8);
      await expect(list.getByRole('link').first()).toHaveAccessibleName('Mane Mess');
      await expect(list.getByRole('link',{name:/JavaScript Universe/})).toHaveCount(0);
      await list.getByRole('link').first().click();await expect(page.getByRole('heading',{name:'Mane Mess',exact:true})).toBeVisible();
      expect(errors).toEqual([]);console.log('PASS: '+width+'×'+height+' '+motion+' · three screenshot stages, project index, case navigation, image access, accessibility and width.');
    }finally{await ctx.close()}
  }}finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
