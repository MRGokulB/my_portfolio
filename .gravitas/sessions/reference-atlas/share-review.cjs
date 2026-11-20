const load=require('node:module').createRequire(process.env.QA_PACKAGE||require('node:path').resolve('package.json'));
const {chromium,expect}=load('@playwright/test');
const base=process.argv[2]||'http://127.0.0.1:3069/my_portfolio/';
(async()=>{const browser=await chromium.launch({channel:'chrome'});try{
 for(const [width,project] of [[1440,'javascript-universe'],[390,'dsa-universe']]){
  const ctx=await browser.newContext({viewport:{width,height:900},permissions:['clipboard-read','clipboard-write']});
  const page=await ctx.newPage();await page.goto(base+'#/works/'+project);
  const views=page.getByRole('navigation',{name:'Evidence views'}),detail=views.getByRole('link',{name:/detail/i});
  await detail.focus();await page.keyboard.press('Enter');
  await expect(detail).toHaveAttribute('aria-current','true');
  await expect(page.getByRole('link',{name:'View full-size image'})).toHaveAttribute('href',/light-detail\.webp$/);
  await page.getByRole('button',{name:'Copy this view'}).click();
  const target=await page.evaluate(()=>navigator.clipboard.readText());
  expect(target).toBe(base+'#/works/'+project+'?plate=detail');
  const opened=await ctx.newPage();await opened.goto(target);const figure=opened.locator('.fc-figure');
  await expect(figure.getByRole('link',{name:/detail/i}).first()).toHaveAttribute('aria-current','true');
  await expect(figure.locator('.folio-picture img')).toHaveAttribute('src',/light-detail\.webp$/);
  await expect(figure.locator('.folio-picture img')).toBeInViewport();
  await opened.addScriptTag({path:load.resolve('axe-core/axe.min.js')});
  expect(await opened.evaluate(async()=>(await axe.run('.fc-figure',{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id))).toEqual([]);
  await opened.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw Error('denied')}}}));
  await opened.getByRole('button',{name:'Copy this view'}).click();
  await expect(opened.getByRole('textbox',{name:'Link to this view'})).toHaveValue(target);
  await ctx.close();console.log(width,'keyboard selection, full-size image, clipboard, new-tab deep link, manual copy fallback and accessibility passed');
 }
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
