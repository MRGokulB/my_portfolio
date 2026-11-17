import { chromium } from 'file:///D:/FreeLance/Nanded-Business-Websites-V3/node_modules/@playwright/test/index.mjs';
import { mkdir, writeFile } from 'node:fs/promises';
const folder = '.gravitas/sessions/portfolio-v6/screenshots';
await mkdir(folder, { recursive: true });
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
});
const page = await browser.newPage();
const errors = [];
page.on('pageerror', (error) => errors.push(error.message));
for (const route of [
  '',
  'works',
  'about',
  'contact',
  'works/javascript-universe',
])
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('http://127.0.0.1:3032/my_portfolio/#/' + route);
    await page.evaluate(async () => {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 2500)),
      ]);
      document
        .querySelectorAll('img')
        .forEach((image) => (image.loading = 'eager'));
      await Promise.all(
        [...document.images].map((image) => image.decode().catch(() => {})),
      );
    });
    await page.waitForTimeout(route ? 300 : 1800);
    const name = route.replaceAll('/', '-') || 'home';
    await page.screenshot({
      path: `${folder}/${name}-${width}.png`,
      fullPage: true,
      animations: 'disabled',
    });
    if (!route)
      await page.screenshot({
        path: `${folder}/hero-${width}.png`,
        animations: 'disabled',
      });
    if (!route) {
      await page.locator('.signal-enclavia').screenshot({path:`${folder}/delivery-${width}.png`,animations:'disabled'});
      await page.locator('.signal-project-preview').screenshot({path:`${folder}/project-preview-${width}.png`,animations:'disabled'});
    }
    console.log(
      name,
      width,
      await page.evaluate(() => ({
        height: document.documentElement.scrollHeight,
        width: document.documentElement.scrollWidth,
      })),
    );
  }
await writeFile(
  '.gravitas/sessions/portfolio-v6/capture-errors.json',
  JSON.stringify(errors, null, 2),
);
console.log('Errors:', errors);
await browser.close();
