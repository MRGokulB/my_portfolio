import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { preview } from 'vite';
assert.ok(process.argv[2], 'Pass an absolute Playwright index.mjs path.');
const { chromium } = await import(pathToFileURL(process.argv[2]).href);
const folder = '.gravitas/sessions/portfolio-v4';
await mkdir(folder + '/screenshots', { recursive: true });
const server = await preview({
  build: { outDir: folder + '/build' },
  preview: { host: '127.0.0.1', port: 4176, strictPort: true },
});
const browser = await chromium.launch({ headless: true });
const results = [];
const errors = [];
try {
  const page = await browser.newPage();
  page.on('pageerror', (error) => errors.push(error.message));
  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: width < 500 ? 844 : 900 });
    await page.goto('http://127.0.0.1:4176/my_portfolio/', { waitUntil: 'domcontentloaded' });
    await page.locator('.project-explorer').waitFor();
    await page.evaluate(() => document.fonts.ready);
    for (const [projectIndex, name] of [
      'Enclavia.ai',
      'Proposal Capture',
      'JavaScript Universe',
    ].entries()) {
      await page
        .locator('.project-picker')
        .getByRole('button', { name: new RegExp(name) })
        .click();
      await page.waitForTimeout(500);
      const layout = await page.locator('.scene-board').getAttribute('class');
      assert.match(layout, new RegExp(['system', 'pipeline', 'runtime'][projectIndex]));
      assert.equal(await page.locator('.project-picker button[aria-pressed="true"]').count(), 1);
      for (let step = 0; step < 4; step++) {
        assert.equal(
          await page.locator('.project-explorer').getAttribute('data-step'),
          String(step)
        );
        const heading = await page.locator('.project-insight h2').innerText();
        assert.ok(heading.length > 10);
        const selected = page.locator('.project-node[aria-pressed="true"]');
        assert.equal(await selected.count(), 1);
        await selected.scrollIntoViewIfNeeded();
        const exposure = await selected.evaluate((button) => {
          const title = button.querySelector('.node-title');
          const box = title.getBoundingClientRect();
          const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
          const face = button.querySelector('.node-face').getBoundingClientRect();
          const children = [...button.querySelector('.node-face').children].map((child) =>
            child.getBoundingClientRect()
          );
          return {
            exposed: Boolean(hit && button.contains(hit)),
            overflowing: children.some((child) => child.bottom > face.bottom + 2),
          };
        });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth
        );
        const blockedNodes = [];
        for (const button of await page.locator('.project-node').all()) {
          await button.scrollIntoViewIfNeeded();
          const blocked = await button.evaluate((element) =>
            [...element.querySelectorAll('.node-title, .node-tech, .node-selected')]
              .filter((child) => {
                const box = child.getBoundingClientRect();
                if (!box.width || !box.height) return false;
                const hit = document.elementFromPoint(
                  box.x + box.width / 2,
                  box.y + box.height / 2
                );
                // A board/background hit can be a CSS 3D hit-test limitation;
                // actual overlap means another painted node covers this label.
                const coveringNode = hit?.closest('.project-node');
                return coveringNode && coveringNode !== element;
              })
              .map((child) => child.textContent.trim())
          );
          if (blocked.length)
            blockedNodes.push({ node: await button.getAttribute('data-node'), blocked });
        }
        results.push({
          width,
          name,
          step,
          layout,
          heading,
          exposure,
          blockedNodes,
          passed: exposure.exposed && !exposure.overflowing && !overflow && !blockedNodes.length,
        });
        if (!results.at(-1).passed) console.log('FAIL ' + JSON.stringify(results.at(-1)));
        if ((width === 1440 || width === 390 || width === 320) && (step === 0 || step === 3)) {
          await page.locator('.project-explorer').screenshot({
            path:
              folder +
              '/screenshots/' +
              width +
              '-project' +
              projectIndex +
              '-step' +
              step +
              '.png',
          });
        }
        await page
          .getByRole('button', { name: step === 3 ? 'Start again' : 'Next step', exact: true })
          .click();
        await page.waitForTimeout(350);
      }
      await page.getByRole('button', { name: 'Flat view', exact: true }).click();
      assert.equal(await page.locator('.project-explorer').getAttribute('data-flat'), 'true');
      await page.getByRole('button', { name: 'Flat view', exact: true }).click();
      assert.equal(await page.locator('.project-explorer').getAttribute('data-flat'), 'false');
      results.push({ width, name, check: 'flat/spatial controls', passed: true });
      console.log('Checked ' + name + ' at ' + width + 'px');
    }
  }
  assert.deepEqual(errors, []);
  const failed = results.filter((result) => !result.passed);
  await writeFile(
    folder + '/explorer-evidence.json',
    JSON.stringify({ results, errors, verdict: failed.length ? 'FAIL' : 'PASS' }, null, 2)
  );
  assert.equal(failed.length, 0, failed.length + ' visual interaction checks failed');
  console.log('VERDICT: PASS — ' + results.length + ' project/step checks');
} finally {
  await browser.close();
  await new Promise((resolve) => server.httpServer.close(resolve));
}
