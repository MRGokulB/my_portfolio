import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { chromium } from 'file:///D:/FreeLance/Nanded-Business-Websites-V3/node_modules/@playwright/test/index.mjs';

const root = '.gravitas/sessions/portfolio-v6';
const base =
  process.env.PORTFOLIO_AUDIT_URL || 'http://127.0.0.1:3032/my_portfolio/';
const checks = [],
  accessibility = [],
  errors = [];
const studies = [
  'enclavia',
  'javascript-universe',
  'dsa-universe',
  'proposal-capture',
  'advertisement-compliance',
  'gps-management',
  'herbs-magic',
  'mane-mess',
  'gcon-nanded',
];
async function check(name, fn) {
  try {
    const detail = await fn();
    checks.push({ name, passed: true, detail });
    console.log('PASS', name);
  } catch (error) {
    checks.push({ name, passed: false, error: error.message });
    console.log('FAIL', name, error.message);
  }
}
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--enable-unsafe-swiftshader'],
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: 'no-preference',
});
const page = await context.newPage();
page.on('pageerror', (error) => errors.push(error.message));
page.setDefaultTimeout(15000);
await context.addInitScript(() => {
  const original = window.requestAnimationFrame.bind(window);
  window.__raf = 0;
  window.requestAnimationFrame = (fn) =>
    original((time) => {
      window.__raf++;
      fn(time);
    });
});
async function open(route = '') {
  await page.goto(base + '#/' + route);
  await page.locator('main h1').waitFor();
}
async function settleImages() {
  await page.evaluate(async () => {
    document.querySelectorAll('img').forEach((img) => (img.loading = 'eager'));
    await Promise.all(
      [...document.images].map((img) => img.decode().catch(() => {})),
    );
  });
}
async function dimensions() {
  return page.evaluate(() => ({
    viewport: innerWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
    h1: document.querySelectorAll('main h1').length,
    badImages: [...document.images]
      .filter((i) => !i.complete || !i.naturalWidth)
      .map((i) => i.src),
  }));
}
async function scene() {
  await page.locator('.path-sculpture[data-renderer="webgl"]').waitFor();
  await page.waitForTimeout(1400);
}
try {
  for (const width of [320, 390, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ['', 'works', 'about', 'contact'])
      await check(
        `${route || 'home'} / ${width}px: heading, decoded images, overflow`,
        async () => {
          await open(route);
          await settleImages();
          const d = await dimensions();
          assert.equal(d.h1, 1);
          assert.ok(
            d.document <= width + 1 && d.body <= width + 1,
            JSON.stringify(d),
          );
          assert.deepEqual(d.badImages, []);
          return d;
        },
      );
  }
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const slug of studies)
      await check(`${slug} / ${width}px: complete project study`, async () => {
        await open('works/' + slug);
        await settleImages();
        const d = await dimensions();
        assert.ok(
          d.document <= width + 1 && d.body <= width + 1,
          JSON.stringify(d),
        );
        assert.equal(d.h1, 1);
        assert.equal(
          await page.locator('.signal-study-body section').count(),
          4,
        );
        assert.ok(
          (await page.locator('.signal-study-delivery').innerText()).length >
            30,
        );
        assert.deepEqual(d.badImages, []);
        const links = await page
          .locator('.signal-study-actions a')
          .evaluateAll((nodes) => nodes.map((n) => n.href));
        assert.ok(!links.includes('https://github.com/MRGokulB'));
        assert.ok(
          links.every(
            (href) => href.startsWith('https://') || href.startsWith('mailto:'),
          ),
        );
        return { ...d, links };
      });
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await open();
  await check(
    'Stage selection changes explanation and four real WebGL renders',
    async () => {
      await scene();
      const hashes = [];
      for (let i = 0; i < 4; i++) {
        const button = page.locator('.path-sculpture-stages button').nth(i);
        await button.focus();
        await page.keyboard.press(i % 2 ? 'Space' : 'Enter');
        await page.mouse.move(0, 0);
        await page.waitForTimeout(1800);
        assert.equal(await button.getAttribute('aria-pressed'), 'true');
        assert.match(
          await page.locator('.signal-stage-index').innerText(),
          new RegExp(`Stage ${i + 1}`, 'i'),
        );
        const heights = (
          await page
            .locator('.path-sculpture')
            .getAttribute('data-portal-heights')
        )
          .split(',')
          .map(Number);
        assert.ok(heights[i] > 0.21, heights.join(','));
        hashes.push(
          createHash('sha256')
            .update(await page.locator('.path-sculpture canvas').screenshot())
            .digest('hex'),
        );
      }
      assert.equal(new Set(hashes).size, 4);
      return { distinctRenders: 4, canvasHashes: hashes };
    },
  );
  await check('Demand renderer settles to idle', async () => {
    await page.waitForTimeout(2000);
    const start = await page.evaluate(() => window.__raf);
    await page.waitForTimeout(700);
    const callbacks = (await page.evaluate(() => window.__raf)) - start;
    assert.ok(callbacks <= 3, String(callbacks));
    return { rafCallbacksOver700ms: callbacks };
  });
  await check(
    'Static / 3D roundtrip preserves selection without false context failure',
    async () => {
      await page
        .getByRole('button', { name: 'Use static view', exact: true })
        .click();
      assert.equal(await page.locator('.path-sculpture canvas').count(), 0);
      await page.getByRole('button', { name: 'Retrieve', exact: true }).click();
      await page
        .getByRole('button', { name: 'Explore in 3D', exact: true })
        .click();
      await scene();
      assert.equal(
        await page.locator('.path-sculpture').getAttribute('data-stage'),
        '1',
      );
      assert.equal(
        await page
          .getByText('Static view · 3D unavailable', { exact: true })
          .count(),
        0,
      );
    },
  );
  await check(
    'Project selector changes image, explanation and actual study link',
    async () => {
      const sources = [];
      for (let i = 0; i < 4; i++) {
        await page.locator('.signal-project-row').nth(i).focus();
        await page.waitForTimeout(120);
        assert.equal(
          await page
            .locator('.signal-project-row')
            .nth(i)
            .getAttribute('aria-pressed'),
          'true',
        );
        sources.push(
          await page.locator('.signal-preview-image').getAttribute('src'),
        );
        assert.match(
          await page
            .locator('.signal-preview-actions a')
            .first()
            .getAttribute('href'),
          /^#\/works\//,
        );
      }
      assert.equal(new Set(sources).size, 4);
    },
  );
  await check(
    'Selected work action scrolls natively without corrupting hash route',
    async () => {
      await page.evaluate(() => scrollTo(0, 0));
      await page.getByRole('link', { name: 'View work', exact: true }).click();
      await page.waitForTimeout(1200);
      assert.ok(await page.evaluate(() => scrollY > 600));
      assert.equal(new URL(page.url()).hash, '#/');
    },
  );
  await check('Work filters and grid/list view', async () => {
    await open('works');
    assert.equal(await page.locator('.project-card').count(), 9);
    await page.getByRole('button', { name: 'AI systems', exact: true }).click();
    const count = await page.locator('.project-card').count();
    assert.ok(count > 0 && count < 9);
    assert.match(
      await page.locator('.project-count').innerText(),
      new RegExp(String(count)),
    );
    await page.getByRole('button', { name: 'List view', exact: true }).click();
    assert.equal(await page.locator('.project-grid.project-list').count(), 1);
    await page.getByRole('button', { name: 'All work', exact: true }).click();
    assert.equal(await page.locator('.project-card').count(), 9);
  });
  await check(
    'About practice selector connects each explanation to real project',
    async () => {
      await open('about');
      const links = [];
      for (let i = 0; i < 3; i++) {
        await page.locator('.practice-selectors button').nth(i).click();
        links.push(
          await page.locator('.practice-detail a').getAttribute('href'),
        );
        assert.equal(
          await page
            .locator('.practice-selectors button')
            .nth(i)
            .getAttribute('aria-pressed'),
          'true',
        );
      }
      assert.equal(new Set(links).size, 3);
    },
  );
  await check(
    'Mobile menu: disclosure, Escape focus and route closing',
    async () => {
      await page.setViewportSize({ width: 390, height: 844 });
      await open();
      const toggle = page.getByRole('button', {
        name: 'Open navigation menu',
        exact: true,
      });
      await toggle.click();
      await page.keyboard.press('Escape');
      assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
      assert.equal(
        await toggle.evaluate((n) => n === document.activeElement),
        true,
      );
      await toggle.click();
      await page
        .locator('.signal-mobile-nav')
        .getByRole('link', { name: 'Work', exact: true })
        .click();
      assert.equal(new URL(page.url()).hash, '#/works');
      assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
      assert.equal(
        await page
          .locator('main')
          .evaluate((n) => n === document.activeElement),
        true,
      );
    },
  );
  await check('Phone static default and explicit 3D opt-in', async () => {
    await page.goto(base + '#/');
    await page.waitForTimeout(500);
    assert.equal(await page.locator('.path-sculpture canvas').count(), 0);
    await page
      .getByRole('button', { name: 'Explore in 3D', exact: true })
      .click();
    await scene();
    assert.ok(
      (await page.locator('.path-sculpture canvas').boundingBox()).width > 200,
    );
  });
  await check(
    'Contact validation and encoded draft, no fake send',
    async () => {
      await open('contact');
      const form = page.locator('form');
      await page
        .getByRole('button', { name: 'Compose email', exact: true })
        .click();
      assert.equal(await form.evaluate((n) => n.checkValidity()), false);
      await page.locator('[name=name]').fill('Avery & Team');
      await page.locator('[name=email]').fill('invalid');
      await page.locator('[name=message]').fill('React & AI\nCan we talk?');
      assert.equal(await form.evaluate((n) => n.checkValidity()), false);
      await page.locator('[name=email]').fill('avery@example.com');
      const cdp = await context.newCDPSession(page);
      await cdp.send('Page.enable');
      let draft;
      cdp.on('Page.frameRequestedNavigation', (event) => {
        if (event.url.startsWith('mailto:')) draft = event.url;
      });
      await page
        .getByRole('button', { name: 'Compose email', exact: true })
        .click();
      for (let i = 0; !draft && i < 20; i++) await page.waitForTimeout(80);
      assert.ok(draft);
      const url = new URL(draft);
      assert.equal(url.pathname, 'boddawargokul@gmail.com');
      assert.equal(
        url.searchParams.get('subject'),
        'Portfolio enquiry: A role or collaboration',
      );
      assert.match(url.searchParams.get('body'), /React & AI\nCan we talk\?/);
      assert.match(url.searchParams.get('body'), /From: Avery & Team/);
      await cdp.detach();
      return { encodedDraft: true };
    },
  );
  await check('Clipboard denial has recovery message', async () => {
    await open('contact');
    await page.evaluate(() =>
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async () => {
            throw new Error('Denied');
          },
        },
      }),
    );
    await page
      .getByRole('button', { name: 'Copy email address', exact: true })
      .click();
    await page
      .getByRole('status')
      .filter({ hasText: 'Copy unavailable' })
      .waitFor();
  });
  await check('Unknown project offers recovery', async () => {
    await open('works/not-a-project');
    assert.equal(
      await page
        .getByRole('link', { name: 'Back to all work' })
        .getAttribute('href'),
      '#/works',
    );
  });
  await check('Résumé serves real PDF', async () => {
    const response = await context.request.get(base + 'resume.pdf');
    assert.equal(response.status(), 200);
    assert.equal((await response.body()).subarray(0, 4).toString(), '%PDF');
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await open();
  await check(
    'Actual WebGL context loss retains native stage controls and static view',
    async () => {
      await scene();
      const lost = await page
        .locator('.path-sculpture canvas')
        .evaluate((c) => {
          const ext = c
            .getContext('webgl2')
            ?.getExtension('WEBGL_lose_context');
          ext?.loseContext();
          return Boolean(ext);
        });
      assert.equal(lost, true);
      await page
        .getByText('Static view · 3D unavailable', { exact: true })
        .waitFor();
      await page.getByRole('button', { name: 'Queue', exact: true }).click();
      assert.match(
        await page.locator('.signal-stage-index').innerText(),
        /Stage 3/i,
      );
      assert.equal(
        await page.locator('.path-sculpture svg[role=img]').isVisible(),
        true,
      );
    },
  );
  for (const fallback of ['reduced', 'unavailable'])
    await check(
      `${fallback}: accessible static process remains functional`,
      async () => {
        const c = await browser.newContext({
          reducedMotion: fallback === 'reduced' ? 'reduce' : 'no-preference',
          viewport: { width: 1440, height: 900 },
        });
        if (fallback === 'unavailable')
          await c.addInitScript(() => {
            const original = HTMLCanvasElement.prototype.getContext;
            HTMLCanvasElement.prototype.getContext = function (type, ...args) {
              return /webgl/i.test(type)
                ? null
                : original.call(this, type, ...args);
            };
          });
        const p = await c.newPage();
        await p.goto(base);
        await p.waitForTimeout(500);
        assert.equal(await p.locator('.path-sculpture canvas').count(), 0);
        await p.getByRole('button', { name: 'Compile', exact: true }).click();
        assert.match(
          await p.locator('.signal-stage-index').innerText(),
          /Stage 4/i,
        );
        await c.close();
      },
    );
  await check('No JavaScript retains résumé and email', async () => {
    const c = await browser.newContext({ javaScriptEnabled: false });
    const p = await c.newPage();
    await p.goto(base);
    assert.equal(await p.locator('noscript a[href*="resume.pdf"]').count(), 1);
    assert.equal(await p.locator('noscript a[href^="mailto:"]').count(), 1);
    await c.close();
  });
  const axe = await readFile(
    'D:/FreeLance/Nanded-Business-Websites-V3/node_modules/axe-core/axe.min.js',
    'utf8',
  );
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      '',
      'works',
      'about',
      'contact',
      'works/enclavia',
      'works/proposal-capture',
      'works/javascript-universe',
    ])
      await check(`axe ${route || 'home'} / ${width}px`, async () => {
        await open(route);
        await settleImages();
        await page.addScriptTag({ content: axe });
        const violations = await page.evaluate(async () => {
          const r = await window.axe.run(document, {
            runOnly: {
              type: 'tag',
              values: [
                'wcag2a',
                'wcag2aa',
                'wcag21a',
                'wcag21aa',
                'best-practice',
              ],
            },
          });
          return r.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            nodes: v.nodes.map((n) => ({
              target: n.target,
              summary: n.failureSummary,
            })),
          }));
        });
        accessibility.push({ route, width, violations });
        assert.deepEqual(violations, []);
      });
  }
  await check('No uncaught browser errors', () => assert.deepEqual(errors, []));
} catch (error) {
  checks.push({ name: 'infrastructure', passed: false, error: error.stack });
} finally {
  await browser.close();
  const failed = checks.filter((c) => !c.passed);
  const report = {
    completed: new Date().toISOString(),
    base,
    totals: {
      checks: checks.length,
      passed: checks.length - failed.length,
      failed: failed.length,
      axeScans: accessibility.length,
      axeViolations: accessibility.reduce(
        (sum, s) => sum + s.violations.length,
        0,
      ),
    },
    checks,
    accessibility,
    errors,
    limitations: [
      'Chromium automation does not establish physical-device GPU performance or full accessibility conformance.',
      'Email draft navigation is tested; the site intentionally does not send email.',
    ],
    verdict: failed.length ? 'FAIL' : 'PASS',
  };
  await writeFile(
    root + '/runtime-evidence.json',
    JSON.stringify(report, null, 2),
  );
  console.log(report.totals);
  console.log(
    failed.length
      ? 'VERDICT: FAIL -- see runtime-evidence.json'
      : 'VERDICT: PASS',
  );
  process.exitCode = failed.length ? 1 : 0;
}
