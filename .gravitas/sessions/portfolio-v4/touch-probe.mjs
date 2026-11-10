import { preview } from 'vite';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
const { chromium } = await import(pathToFileURL(process.argv[2]).href);
const server = await preview({
  build: { outDir: '.gravitas/sessions/portfolio-v4/build' },
  preview: { host: '127.0.0.1', port: 4177, strictPort: true },
});
const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({
    isMobile: true,
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4177/my_portfolio/', { waitUntil: 'domcontentloaded' });
  const index = Number(process.argv[3] || 1);
  const fixture = [
    { project: 'enclavia', label: 'Vector storage', step: '2' },
    { project: 'proposal', label: 'Compile', step: '3' },
    { project: 'javascript', label: 'Scope', step: '2' },
  ][index];
  await page.locator('.project-picker button').nth(index).tap();
  await page.waitForFunction(
    (project) => document.querySelector('.project-explorer').dataset.project === project,
    fixture.project
  );
  await page.evaluate(() => {
    window.__tapEvents = [];
    for (const name of ['pointerdown', 'pointerup', 'pointercancel', 'click'])
      document.addEventListener(
        name,
        (event) =>
          window.__tapEvents.push({
            type: name,
            target: event.target.className,
            closest: event.target.closest('button')?.dataset.node,
            x: event.clientX,
            y: event.clientY,
          }),
        true
      );
  });
  await page
    .locator('.scene-stage')
    .evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const before = await page.evaluate(() => scrollY);
  const stage = await page.locator('.scene-stage').boundingBox();
  const x = stage.x + stage.width / 2,
    y = Math.min(700, stage.y + stage.height * 0.8);
  const cdp = await context.newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  for (let step = 1; step <= 6; step++) {
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x, y: y - step * 35 }],
    });
    await page.waitForTimeout(35);
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await page.waitForFunction((initial) => scrollY > initial + 60, before);
  await page.waitForFunction(() => {
    if (window.__lastScroll === scrollY) window.__stableFrames = (window.__stableFrames || 0) + 1;
    else window.__stableFrames = 0;
    window.__lastScroll = scrollY;
    return window.__stableFrames >= 6;
  });
  const compile = page.getByRole('button', { name: fixture.label, exact: true });
  await compile.scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  console.log(
    await compile.evaluate((button) => {
      const box = button.getBoundingClientRect();
      const x = box.x + box.width / 2,
        y = box.y + box.height / 2;
      const hit = document.elementFromPoint(x, y);
      return {
        box: box.toJSON(),
        hit: hit?.className,
        node: hit?.closest('button')?.dataset.node,
        scroll: scrollY,
      };
    })
  );
  await compile.tap();
  await page.waitForTimeout(700);
  const report = await page.evaluate(() => ({
    project: document.querySelector('.project-explorer').dataset.project,
    step: document.querySelector('.project-explorer').dataset.step,
    events: window.__tapEvents,
  }));
  await writeFile(
    '.gravitas/sessions/portfolio-v4/touch-case-' + index + '.json',
    JSON.stringify(report, null, 2)
  );
  assert.equal(report.step, fixture.step);
  console.log('VERDICT: PASS — touch scroll then native tap: ' + fixture.project);
  await page.screenshot({ path: '.gravitas/sessions/portfolio-v4/screenshots/touch-probe.png' });
} finally {
  await browser.close();
  await new Promise((resolve) => server.httpServer.close(resolve));
}
