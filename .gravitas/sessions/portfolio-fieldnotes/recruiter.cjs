const {createRequire} = require('node:module');
const {resolve} = require('node:path');
const load = createRequire(process.env.QA_PACKAGE || resolve('package.json'));
const {chromium, expect} = load('@playwright/test');
const base = process.argv[2] || 'http://127.0.0.1:3067/my_portfolio/';
async function run() {
  const browser = await chromium.launch({channel:'chrome'});
  try {
    for (const width of [390, 1440]) {
      const page = await browser.newPage({viewport:{width,height:900},reducedMotion:width===390?'reduce':'no-preference',permissions:['clipboard-read','clipboard-write']});
      const errors = []; page.on('pageerror', error => errors.push(error.message));
      for (const route of ['works','works/javascript-universe','about','contact']) {
        await page.goto(`${base}#/${route}`);
        await expect(page.locator('main h1')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(0);
        await page.addScriptTag({path:load.resolve('axe-core/axe.min.js')});
        const issues=await page.evaluate(async()=>(await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})));
        expect(issues,`${route} at ${width}px`).toEqual([]);
      }
      await page.getByLabel('Your name').fill('Review');
      await page.getByLabel('Email address',{exact:true}).fill('review@example.com');
      await page.getByLabel('Message',{exact:true}).fill('Discuss the JavaScript project.');
      await page.getByRole('button',{name:'Copy draft'}).click();
      await expect(page.getByRole('status')).toContainText('Draft copied');
      expect(await page.evaluate(()=>navigator.clipboard.readText())).toContain('Discuss the JavaScript project.');
      const pdf=await page.request.get(await page.locator('.archive-resume').evaluate(a=>a.href));
      expect(pdf.ok()).toBe(true);expect((await pdf.body()).subarray(0,4).toString()).toBe('%PDF');
      await page.goto(`${base}#/works`);
      const project=page.locator('main a[href*="#/works/"]').last();
      await project.scrollIntoViewIfNeeded();await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
      const position=await page.evaluate(()=>scrollY);
      await project.click();await expect(page).toHaveURL(/#\/works\/.+/);
      await expect(page.locator('main h1')).toBeVisible();
      await page.goBack();await expect(page).toHaveURL(/#\/works$/);
      await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(position-10);
      expect(errors).toEqual([]); console.log(`${width}px: routes, accessibility, contact clipboard, PDF and Back passed.`);
      await page.close();
    }
  } finally {await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
