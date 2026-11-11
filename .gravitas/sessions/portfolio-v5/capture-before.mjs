import { preview } from 'vite';
import { pathToFileURL } from 'node:url';
import { mkdir } from 'node:fs/promises';
const { chromium } = await import(pathToFileURL(process.argv[2]).href);
const folder = '.gravitas/sessions/portfolio-v5/screenshots';
await mkdir(folder, { recursive: true });
const server = await preview({build:{outDir:'.gravitas/sessions/portfolio-v4/build'}, preview:{host:'127.0.0.1',port:4180,strictPort:true}});
let browser;
try {
  browser = await chromium.launch({channel:'chrome',headless:true});
  const page = await browser.newPage({viewport:{width:1440,height:900}});
  for (const route of ['', 'works', 'about', 'contact']) {
    await page.goto(`http://127.0.0.1:4180/my_portfolio/#/${route}`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({path:`${folder}/before-${route || 'home'}-1440.png`,fullPage:true});
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto('http://127.0.0.1:4180/my_portfolio/');
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({path:`${folder}/before-home-390.png`,fullPage:true});
  console.log('VERDICT: PASS — V4 before captures saved');
} finally {
  await browser?.close();
  await new Promise(resolve => server.httpServer.close(resolve));
}
