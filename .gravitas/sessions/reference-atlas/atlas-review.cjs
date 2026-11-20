const {chromium,expect}=require('node:module').createRequire(process.env.QA_PACKAGE || require('node:path').resolve('package.json'))('@playwright/test');
const base=process.argv[2] || 'http://127.0.0.1:3069/my_portfolio/';
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
  for(const [width,height,rm] of [[1440,900,'no-preference'],[768,1024,'no-preference'],[390,844,'reduce'],[320,640,'reduce']]){
    const p=await b.newPage({viewport:{width,height},reducedMotion:rm});const errors=[];p.on('pageerror',e=>errors.push(e.message));
    await p.goto(base);const shot=p.locator('.at-portrait img');await shot.evaluate(el=>el.decode());
    await p.getByRole('button',{name:'Explore the binary search tree'}).click();
    const plate=p.locator('#tree-study');await expect(plate).toBeFocused();await expect(plate.getByRole('status')).toContainText('40 is smaller than 50');
    const next=plate.getByRole('button',{name:'Next comparison'});
    await next.click();await expect(plate.getByRole('status')).toContainText('40 is larger than 30');
    await next.click();await expect(plate.getByRole('status')).toContainText('Found 40');await plate.getByRole('button',{name:'Restart search'}).click();
    await plate.getByRole('button',{name:'35',exact:true}).click();for(let i=0;i<3;i++)await next.click();
    await expect(plate.getByRole('status')).toContainText('35 is absent');await plate.getByRole('button',{name:'Previous comparison'}).click();
    await expect(plate.getByRole('status')).toContainText('35 is smaller than 40');
    await plate.getByRole('button',{name:'70',exact:true}).click();await next.click();await expect(plate.getByRole('status')).toContainText('Found 70');
    await plate.getByRole('link',{name:'Inside DSA Universe'}).click();await expect(p).toHaveURL(/works\/dsa-universe/);
    await expect(p.getByRole('link',{name:'Open the original lesson'})).toBeVisible();expect(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await p.goto(base);await p.getByRole('button',{name:'See production work'}).click();await expect(p.locator('#production-work')).toBeFocused();
    expect(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);expect(errors).toEqual([]);console.log(width,rm,'search branches, diagram navigation, case study, cover and layout passed');await p.close();
  }
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
