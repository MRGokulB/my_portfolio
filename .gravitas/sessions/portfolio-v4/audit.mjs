import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
assert.ok(process.argv[2], 'Pass an absolute Playwright index.mjs path.');
const { chromium } = await import(pathToFileURL(process.argv[2]).href);
const root = '.gravitas/sessions/portfolio-v4';
const url = process.env.PORTFOLIO_URL || 'http://localhost:3000/my_portfolio/';
await mkdir(root + '/screenshots', { recursive: true });
const axeResponse = await fetch('https://unpkg.com/axe-core@4.10.3/axe.min.js');
assert.ok(axeResponse.ok, 'Pinned axe engine must be available.');
const axe = await axeResponse.text();
const results = [],
  accessibility = [],
  errors = [];
function pass(name) {
  results.push({ name, passed: true });
  console.log('PASS ' + name);
}
const browser = await chromium.launch({ headless: true });
function watch(page) {
  page.setDefaultTimeout(12000);
  page.on('pageerror', (error) => errors.push(error.message));
}
async function open(page, route = '') {
  await page.goto(url + route, { waitUntil: 'domcontentloaded' });
  await page.locator('h1').waitFor();
  await page.waitForTimeout(400);
}
async function load(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.8) {
      scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 70));
    }
    await Promise.all([...document.images].map((image) => image.decode().catch(() => {})));
    scrollTo(0, 0);
  });
  await page.waitForTimeout(400);
}
async function auditAxe(page, label) {
  await page.addScriptTag({ content: axe });
  const result = await page.evaluate(() =>
    window.axe.run(document, {
      runOnly: {
        type: 'tag',
        values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'],
      },
    })
  );
  const violations = result.violations.map(({ id, impact, nodes }) => ({
    id,
    impact,
    nodes: nodes.map((node) => ({ target: node.target, summary: node.failureSummary })),
  }));
  accessibility.push({ label, rulesPassed: result.passes.length, violations });
  if (violations.length) console.log(JSON.stringify(violations, null, 2));
  assert.deepEqual(violations, []);
  pass('Accessibility ' + label);
}
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  watch(page);
  await open(page);
  await page.keyboard.press('Tab');
  assert.equal(
    await page.locator('.skip-link').evaluate((element) => element === document.activeElement),
    true
  );
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'main-content');
  pass('Keyboard skip link moves focus to main content');
  await page.locator('.project-picker button').nth(1).focus();
  await page.keyboard.press('Space');
  assert.equal(await page.locator('.project-explorer').getAttribute('data-project'), 'proposal');
  await page.getByRole('button', { name: 'Retrieve', exact: true }).focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('.project-explorer').getAttribute('data-step'), '1');
  assert.match(await page.locator('.project-insight h2').innerText(), /Retrieve context/);
  pass('Project and node selection work with Space and Enter');
  await page.getByRole('button', { name: 'Reset diagram view' }).click();
  assert.equal(await page.locator('.project-explorer').getAttribute('data-step'), '0');
  const angle = await page.locator('.scene-board').evaluate((element) => element.style.transform);
  await page.locator('.scene-stage').scrollIntoViewIfNeeded();
  const stage = await page.locator('.scene-stage').boundingBox();
  await page.mouse.move(stage.x + 4, stage.y + 4);
  await page.mouse.down();
  await page.mouse.move(stage.x + 130, stage.y + 25, { steps: 12 });
  await page.mouse.up();
  await page.waitForTimeout(700);
  assert.notEqual(
    await page.locator('.scene-board').evaluate((element) => element.style.transform),
    angle
  );
  assert.equal(await page.locator('.project-explorer').getAttribute('data-step'), '0');
  await page.getByRole('button', { name: 'Reset diagram view' }).click();
  await page.waitForTimeout(700);
  const resetAngle = await page
    .locator('.scene-board')
    .evaluate((element) => element.style.transform);
  assert.ok(Math.abs(Number(resetAngle.match(/rotateX\(([-\d.]+)deg\)/)[1]) - 18) < 0.05);
  assert.ok(Math.abs(Number(resetAngle.match(/rotateY\(([-\d.]+)deg\)/)[1]) + 10) < 0.05);
  pass('Drag changes perspective without changing the step; reset restores the view');
  await page.locator('.project-picker button').nth(2).click();
  for (let step = 0; step < 4; step++) {
    const frames = await page.locator('.call-frames').innerText();
    assert.equal(frames.includes('greet()'), step === 1);
    assert.equal(frames.includes('sayHello()'), step === 3);
    assert.equal(await page.locator('.runtime-result').count(), step === 3 ? 1 : 0);
    if (step === 2) assert.match(await page.locator('.memory-note').innerText(), /Retained/);
    await page
      .getByRole('button', { name: step === 3 ? 'Start again' : 'Next step', exact: true })
      .click();
  }
  pass('Closure walkthrough changes source highlight, call frames, retained scope and result');
  const nav = page.getByRole('navigation');
  await nav.getByRole('link', { name: 'Work', exact: true }).click();
  await page.waitForFunction(() => document.activeElement?.id === 'main-content');
  assert.equal(await page.locator('.project-card').count(), 9);
  for (const category of ['AI systems', 'Full stack', 'Interactive web']) {
    await page.getByRole('button', { name: category, exact: true }).click();
    assert.equal(await page.locator('.project-card').count(), 3);
  }
  await page.getByRole('button', { name: 'List view', exact: true }).click();
  assert.equal(await page.locator('.project-list .project-card').count(), 3);
  await page.getByRole('button', { name: 'All work', exact: true }).click();
  assert.equal(await page.locator('.project-list .project-card').count(), 9);
  await page.getByRole('button', { name: 'Grid view', exact: true }).click();
  pass('Route focus, all project filters and grid/list controls remain working');
  const resume = await context.request.get(url + 'resume.pdf');
  assert.equal(resume.status(), 200);
  assert.equal((await resume.body()).subarray(0, 4).toString(), '%PDF');
  pass('Resume resolves under the deployment base');
  for (const width of [1920, 1440, 1280, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: width < 500 ? 844 : 900 });
    for (const route of ['', '#/works', '#/about', '#/contact']) {
      const label = route.replace('#/', '') || 'home';
      await open(page, route);
      await load(page);
      assert.equal(await page.locator('h1').count(), 1);
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
        false
      );
      assert.deepEqual(
        await page
          .locator('img')
          .evaluateAll((images) =>
            images
              .filter((image) => !image.complete || image.naturalWidth === 0)
              .map((image) => image.src)
          ),
        []
      );
      if (width === 1280 && !route) {
        for (const selector of ['h1', '.hero-intro', '.hero-actions']) {
          const box = await page.locator(selector).boundingBox();
          assert.ok(box.y >= 0 && box.y + box.height < 900);
        }
      }
      if (width === 1440 || width === 390) {
        await page.screenshot({
          path: root + '/screenshots/' + label + '-' + width + '.png',
          fullPage: true,
        });
        await auditAxe(page, label + ' ' + width);
        if (!route)
          for (const index of [1, 2]) {
            await page.locator('.project-picker button').nth(index).click();
            await page.waitForTimeout(400);
            await auditAxe(page, 'project ' + index + ' ' + width);
          }
      }
      pass('Responsive ' + label + ' ' + width);
    }
  }
  await open(page, '#/contact');
  assert.equal(await page.locator('form').evaluate((form) => form.checkValidity()), false);
  await page.getByLabel('Your name', { exact: true }).fill('Portfolio reviewer');
  await page.getByLabel('Email address', { exact: true }).fill('invalid');
  await page
    .getByLabel('What do you have in mind?', { exact: true })
    .fill('Reviewing project explanations.');
  assert.equal(await page.locator('form').evaluate((form) => form.checkValidity()), false);
  await page.getByLabel('Email address', { exact: true }).fill('reviewer@example.com');
  assert.equal(await page.locator('form').evaluate((form) => form.checkValidity()), true);
  const [draft] = await Promise.all([
    page.waitForRequest((request) => request.url().startsWith('mailto:')),
    page.getByRole('button', { name: 'Compose email', exact: true }).click({ noWaitAfter: true }),
  ]);
  assert.equal(new URL(draft.url()).pathname, 'boddawargokul@gmail.com');
  pass('Contact validates input and opens an addressed email draft');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('button', { name: 'Copy email address', exact: true }).click();
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    'boddawargokul@gmail.com'
  );
  await page.evaluate(() =>
    Object.defineProperty(navigator.clipboard, 'writeText', {
      configurable: true,
      value: () => Promise.reject(new Error('denied')),
    })
  );
  await page.getByRole('button', { name: 'Copy email address', exact: true }).click();
  assert.match(await page.locator('.copy-status').innerText(), /Copy unavailable/);
  pass('Clipboard success and failure recovery remain honest');
  const reduced = await browser.newContext({
    reducedMotion: 'reduce',
    viewport: { width: 390, height: 844 },
  });
  const reducedPage = await reduced.newPage();
  watch(reducedPage);
  await open(reducedPage);
  await reducedPage.locator('.project-picker button').nth(1).click();
  await reducedPage.getByRole('button', { name: 'Compile', exact: true }).click();
  assert.equal(await reducedPage.locator('.project-explorer').getAttribute('data-step'), '3');
  const samples = await reducedPage
    .locator('.project-node[aria-pressed="true"]')
    .evaluate(async (element) => {
      const values = [];
      for (let index = 0; index < 8; index++) {
        await new Promise((resolve) => requestAnimationFrame(resolve));
        values.push(element.style.transform);
      }
      return values;
    });
  assert.equal(new Set(samples).size, 1);
  assert.equal(await reducedPage.locator('.reading-progress').count(), 0);
  pass('Reduced motion preserves project and step selection with no animated travel');
  await reduced.close();
  const touch = await browser.newContext({
    isMobile: true,
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  const touchPage = await touch.newPage();
  watch(touchPage);
  await open(touchPage);
  await touchPage.locator('.project-picker button').nth(1).tap();
  await touchPage
    .locator('.scene-stage')
    .evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const before = await touchPage.evaluate(() => scrollY);
  const box = await touchPage.locator('.scene-stage').boundingBox();
  const x = box.x + box.width / 2,
    y = Math.min(700, box.y + box.height * 0.8);
  const cdp = await touch.newCDPSession(touchPage);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  for (let step = 1; step <= 6; step++) {
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x, y: y - step * 35 }],
    });
    await touchPage.waitForTimeout(35);
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await touchPage.waitForFunction((initial) => scrollY > initial + 60, before);
  await touchPage.waitForFunction(() => {
    if (window.__lastTouchScroll === scrollY)
      window.__touchStableFrames = (window.__touchStableFrames || 0) + 1;
    else window.__touchStableFrames = 0;
    window.__lastTouchScroll = scrollY;
    return window.__touchStableFrames >= 6;
  });
  await touchPage.getByRole('button', { name: 'Compile', exact: true }).tap();
  await touchPage.waitForFunction(
    () => document.querySelector('.project-explorer').dataset.step === '3'
  );
  assert.equal(await touchPage.locator('.project-explorer').getAttribute('data-step'), '3');
  pass('Touch scroll remains native and node tapping selects a meaningful stage');
  await touch.close();
  const noJS = await browser.newContext({ javaScriptEnabled: false });
  const fallback = await noJS.newPage();
  await fallback.goto(url, { waitUntil: 'domcontentloaded' });
  assert.equal(
    await fallback.getByRole('heading', { level: 1 }).innerText(),
    'Gangaprasad Boddawar'
  );
  assert.equal(await fallback.locator('a[href$="resume.pdf"]').isVisible(), true);
  pass('No-script identity and resume fallback remains available');
  await noJS.close();
  assert.deepEqual(errors, []);
  pass('No uncaught browser errors');
  await writeFile(
    root + '/evidence.json',
    JSON.stringify(
      {
        results,
        accessibility,
        errors,
        verdict: 'PASS',
        baseURL: url,
        testedAt: new Date().toISOString(),
      },
      null,
      2
    )
  );
  console.log(
    'VERDICT: PASS — ' + results.length + ' checks; ' + accessibility.length + ' axe scans'
  );
} catch (error) {
  await writeFile(
    root + '/evidence.json',
    JSON.stringify(
      { results, accessibility, errors, verdict: 'FAIL', failure: error.message },
      null,
      2
    )
  );
  throw error;
} finally {
  await browser.close();
}
