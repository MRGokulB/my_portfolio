import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const root = '.gravitas/sessions/portfolio-v5';
const port = 4184;
const origin = `http://127.0.0.1:${port}`;
const base = `${origin}/my_portfolio/`;
const playwrightPath =
  process.argv[2] ||
  'C:/Users/Lenovo/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs';
const { chromium } = await import(pathToFileURL(playwrightPath).href);
const checks = [];
const accessibility = [];
const browserErrors = [];
const measurements = {};
const started = new Date().toISOString();
let serverOutput = '';
let browser;
let server;

const studies = [
  { slug: 'enclavia', title: 'Enclavia.ai', live: 'https://enclavia.ai', source: null },
  {
    slug: 'javascript-universe',
    title: 'JavaScript Universe',
    live: 'https://hub-bay-six-16.vercel.app/',
    source: 'https://github.com/MRGokulB/js-mastery',
  },
  {
    slug: 'dsa-universe',
    title: 'DSA Universe',
    live: 'https://home-two-rust.vercel.app',
    source: 'https://github.com/MRGokulB/dsa-universe',
  },
  { slug: 'proposal-capture', title: 'Proposal Capture', live: null, source: null },
  { slug: 'advertisement-compliance', title: 'Advertisement Compliance', live: null, source: null },
  { slug: 'gps-management', title: 'GPS Management', live: null, source: null },
  {
    slug: 'herbs-magic',
    title: 'Herbs Magic',
    live: 'https://www.theherbsmagic.com/',
    source: null,
  },
  { slug: 'mane-mess', title: 'Mane Mess', live: 'https://manemess.in', source: null },
  { slug: 'gcon-nanded', title: 'GCON Nanded', live: 'https://gconnanded.in', source: null },
];

async function check(name, action) {
  const time = Date.now();
  try {
    const detail = await action();
    checks.push({
      name,
      passed: true,
      durationMs: Date.now() - time,
      ...(detail ? { detail } : {}),
    });
    console.log(`PASS ${name}`);
  } catch (error) {
    checks.push({ name, passed: false, durationMs: Date.now() - time, error: error.message });
    console.log(`FAIL ${name}: ${error.message}`);
  }
}

function watch(page, label) {
  page.setDefaultTimeout(16000);
  page.on('pageerror', (error) =>
    browserErrors.push({ label, message: error.message, stack: error.stack })
  );
}

async function open(page, route = '') {
  await page.goto(base + (route ? '#' + route : ''), { waitUntil: 'domcontentloaded' });
  await page.locator('main h1').waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(120);
}

async function allImages(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.75) {
      scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 35));
    }
    scrollTo(0, document.documentElement.scrollHeight);
    await new Promise((resolve) => setTimeout(resolve, 80));
    await Promise.all(
      [...document.images].map((image) =>
        Promise.race([
          image.decode().catch(() => {}),
          new Promise((resolve) => setTimeout(resolve, 4500)),
        ])
      )
    );
    scrollTo(0, 0);
  });
  await page.waitForTimeout(120);
  const bad = await page
    .locator('img')
    .evaluateAll((images) =>
      images
        .filter((image) => !image.complete || !image.naturalWidth)
        .map((image) => ({ src: image.src, alt: image.alt }))
    );
  assert.deepEqual(bad, [], 'Every image, including below-fold lazy images, must load');
}

async function geometry(page) {
  const result = await page.evaluate(() => ({
    viewport: innerWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
    headings: [...document.querySelectorAll('main h1')].map((h) => h.textContent.trim()),
  }));
  assert.ok(result.document <= result.viewport + 1, JSON.stringify(result));
  assert.ok(result.body <= result.viewport + 1, JSON.stringify(result));
  assert.equal(result.headings.length, 1, 'One main page heading');
  assert.ok(result.headings[0].length > 2);
  return result;
}

async function galleryReady(page) {
  await page
    .locator('.gallery-exhibit[data-view="3d"] canvas')
    .waitFor({ state: 'visible', timeout: 24000 });
  await page.waitForTimeout(1200);
}

async function selected(page, index) {
  const buttons = page.locator('.exhibit-selector button');
  const flags = await buttons.evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute('aria-pressed'))
  );
  assert.deepEqual(
    flags,
    [0, 1, 2].map((i) => String(i === index))
  );
  assert.equal(
    await page.locator('.gallery-caption a').getAttribute('href'),
    `#/works/${['enclavia', 'javascript-universe', 'mane-mess'][index]}`
  );
  assert.match(
    await page.locator('.gallery-static img').getAttribute('alt'),
    new RegExp(['Enclavia', 'JavaScript Universe', 'Mane Mess'][index])
  );
}

async function axeScan(page, label, axe) {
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
  assert.deepEqual(violations, [], JSON.stringify(violations));
  return { rulesPassed: result.passes.length };
}

try {
  const alreadyThere = await fetch(base)
    .then(() => true)
    .catch(() => false);
  assert.equal(
    alreadyThere,
    false,
    `Port ${port} is already in use; do not inspect or kill another server`
  );
  await readFile(root + '/build/index.html');
  server = spawn(
    process.execPath,
    [
      'node_modules/vite/bin/vite.js',
      'preview',
      '--host',
      '127.0.0.1',
      '--port',
      String(port),
      '--strictPort',
      '--outDir',
      root + '/build',
    ],
    { cwd: process.cwd(), stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true }
  );
  server.stdout.on('data', (data) => {
    serverOutput += data.toString();
  });
  server.stderr.on('data', (data) => {
    serverOutput += data.toString();
  });
  let up = false;
  for (let i = 0; i < 80; i++) {
    if (server.exitCode !== null) throw new Error(`Preview exited: ${serverOutput}`);
    up = await fetch(base)
      .then((response) => response.ok)
      .catch(() => false);
    if (up) break;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  assert.ok(up, `Preview did not start: ${serverOutput}`);
  browser = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: ['--enable-unsafe-swiftshader'],
  });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'no-preference',
  });
  await context.addInitScript(() => {
    window.__rafCallbacks = 0;
    const request = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (callback) =>
      request((time) => {
        window.__rafCallbacks++;
        callback(time);
      });
  });
  const page = await context.newPage();
  watch(page, 'standard');

  await check('Native keyboard skip link and route focus', async () => {
    await open(page);
    await page.keyboard.press('Tab');
    assert.equal(
      await page.locator('.skip-link').evaluate((node) => document.activeElement === node),
      true
    );
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'main-content');
    const work = page.locator('.navigation').getByRole('link', { name: 'Work', exact: true });
    await work.focus();
    assert.equal(
      await work.evaluate((node) => getComputedStyle(node).outlineStyle !== 'none'),
      true,
      'Nav keyboard focus indicator'
    );
    await page.keyboard.press('Enter');
    await page.locator('.directory').waitFor();
    assert.equal(await page.evaluate(() => document.activeElement.id), 'main-content');
    assert.equal(await work.getAttribute('aria-current'), 'page');
  });

  await check(
    'True 3D gallery: native selection, changed pixels, labels and project links',
    async () => {
      await open(page);
      await galleryReady(page);
      await selected(page, 0);
      const hashes = [];
      for (const [index, key] of [
        [0, 'Enter'],
        [1, 'Space'],
        [2, 'Enter'],
      ]) {
        await page.locator('.exhibit-selector button').nth(index).focus();
        await page.keyboard.press(key);
        await selected(page, index);
        await page.waitForTimeout(1800);
        hashes.push(
          createHash('sha256')
            .update(await page.locator('.gallery-exhibit canvas').screenshot())
            .digest('hex')
        );
      }
      assert.equal(
        new Set(hashes).size,
        3,
        'Each project must visibly change the actual WebGL render'
      );
      measurements.galleryCanvasHashes = hashes;
      return { distinctRenders: new Set(hashes).size };
    }
  );

  await check('Demand rendering settles to idle after selection and pointer motion', async () => {
    await page.mouse.move(20, 20);
    await page.locator('.exhibit-selector button').nth(1).click();
    await page.mouse.move(20, 20);
    await page.waitForTimeout(2800);
    const count = await page.evaluate(() => window.__rafCallbacks);
    await page.waitForTimeout(700);
    const idle = (await page.evaluate(() => window.__rafCallbacks)) - count;
    measurements.idleRafCallbacksOver700ms = idle;
    assert.ok(
      idle <= 3,
      `Expected settled demand renderer; observed ${idle} rAF callbacks over 700ms`
    );
    return { rafCallbacksOver700ms: idle };
  });

  await check('Static view, return to 3D, and reset preserve meaningful selection', async () => {
    await page.getByRole('button', { name: 'Static view', exact: true }).click();
    assert.equal(await page.locator('.gallery-exhibit').getAttribute('data-view'), 'static');
    assert.equal(await page.locator('.gallery-exhibit canvas').count(), 0);
    assert.equal(
      await page
        .getByRole('button', { name: 'Static view', exact: true })
        .getAttribute('aria-pressed'),
      'true'
    );
    await page.locator('.exhibit-selector button').nth(2).click();
    await selected(page, 2);
    assert.equal(await page.locator('.gallery-static img').isVisible(), true);
    await page.getByRole('button', { name: 'Static view', exact: true }).click();
    await galleryReady(page);
    await selected(page, 2);
    await page.getByRole('button', { name: 'Reset project gallery' }).click();
    await selected(page, 0);
  });

  for (const width of [1920, 1440, 1280, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 900 });
    for (const [route, name] of [
      ['', 'Home'],
      ['/works', 'Work'],
      ['/about', 'About'],
      ['/contact', 'Contact'],
    ]) {
      await check(
        `${name} at ${width}px: page heading, all images, no horizontal overflow`,
        async () => {
          await open(page, route);
          await allImages(page);
          return await geometry(page);
        }
      );
    }
  }

  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    for (const study of studies) {
      await check(
        `${study.title} study at ${width}px: complete content, real links and evidence`,
        async () => {
          await open(page, `/works/${study.slug}`);
          await allImages(page);
          const dimensions = await geometry(page);
          assert.equal(await page.locator('main h1').innerText(), study.title);
          assert.equal(await page.locator('.study-body section').count(), 4);
          const primary = page.locator('.study-actions .button-primary');
          if (study.live) {
            assert.equal(await primary.getAttribute('href'), study.live);
            assert.equal(await primary.getAttribute('target'), '_blank');
          } else {
            assert.match(
              await primary.getAttribute('href'),
              /^mailto:boddawargokul@gmail\.com\?subject=/
            );
            assert.match(
              await page.locator('.study-figure figcaption').innerText(),
              /private|overview/i
            );
          }
          const source = page.locator('.study-actions a').filter({ hasText: 'View source' });
          assert.equal(await source.count(), study.source ? 1 : 0);
          if (study.source) assert.equal(await source.getAttribute('href'), study.source);
          assert.equal(await page.locator('.study-back').getAttribute('href'), '#/works');
          assert.match(await page.locator('.study-next').getAttribute('href'), /^#\/works\//);
          return dimensions;
        }
      );
    }
  }

  await check('Unknown project gives a useful path back to Work', async () => {
    await open(page, '/works/not-a-real-project');
    assert.match(await page.locator('main h1').innerText(), /isn’t here/);
    await page.getByRole('link', { name: 'Back to all work' }).click();
    await page.locator('.directory').waitFor();
  });

  await check('Work filtering and list/grid layouts retain all nine studies', async () => {
    await open(page, '/works');
    assert.equal(await page.locator('.project-card').count(), 9);
    for (const category of ['AI systems', 'Full stack', 'Interactive web']) {
      const filter = page.getByRole('button', { name: category, exact: true });
      await filter.click();
      assert.equal(await filter.getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator('.project-card').count(), 3);
      assert.equal(await page.locator('.project-count').innerText(), '3 projects');
      await page.getByRole('button', { name: 'List view', exact: true }).click();
      assert.equal(await page.locator('.project-list .project-card').count(), 3);
      await geometry(page);
      await page.getByRole('button', { name: 'Grid view', exact: true }).click();
      assert.equal(await page.locator('.project-list').count(), 0);
    }
    await page.getByRole('button', { name: 'All work', exact: true }).click();
    assert.equal(await page.locator('.project-card').count(), 9);
  });

  await check(
    'Contact validates required fields and email, then composes an encoded draft',
    async () => {
      await open(page, '/contact');
      const form = page.locator('.contact-form');
      const submit = form.getByRole('button', { name: 'Compose email' });
      await submit.click();
      assert.equal(await form.evaluate((node) => node.checkValidity()), false);
      assert.equal(await page.evaluate(() => document.activeElement.name), 'name');
      await page.locator('[name="name"]').fill('Avery & Team');
      await page.locator('[name="email"]').fill('invalid-address');
      await page.locator('[name="message"]').fill('A role with React & AI.\nCan we talk?');
      assert.equal(
        await page.locator('[name="email"]').evaluate((node) => node.validity.typeMismatch),
        true
      );
      await page.locator('[name="email"]').fill('avery@example.com');
      assert.equal(await form.evaluate((node) => node.checkValidity()), true);
      assert.equal(
        await page.locator('[name="projectType"]').inputValue(),
        'A role or collaboration'
      );
      const session = await context.newCDPSession(page);
      await session.send('Page.enable');
      let draft;
      const onNavigation = (event) => {
        if (event.url?.startsWith('mailto:')) draft = event.url;
      };
      session.on('Page.frameRequestedNavigation', onNavigation);
      await submit.click();
      for (let i = 0; !draft && i < 25; i++) await page.waitForTimeout(80);
      session.off('Page.frameRequestedNavigation', onNavigation);
      await session.detach();
      assert.ok(draft, 'Browser must request a mailto navigation, without sending anything');
      const draftUrl = new URL(draft);
      assert.equal(draftUrl.pathname, 'boddawargokul@gmail.com');
      assert.equal(
        draftUrl.searchParams.get('subject'),
        'Portfolio enquiry: A role or collaboration'
      );
      assert.match(draftUrl.searchParams.get('body'), /A role with React & AI\.\nCan we talk\?/);
      assert.match(
        draftUrl.searchParams.get('body'),
        /From: Avery & Team\nReply to: avery@example\.com/
      );
      assert.match(
        await page.locator('.form-note').innerText(),
        /draft.*email app|email app.*draft/i
      );
      measurements.contactDraft = {
        scheme: draftUrl.protocol,
        recipient: draftUrl.pathname,
        encodedRoundtripPassed: true,
      };
    }
  );

  await check(
    'Clipboard denial explains recovery and leaves direct contact available',
    async () => {
      await open(page, '/contact');
      await page.evaluate(() =>
        Object.defineProperty(navigator, 'clipboard', {
          configurable: true,
          value: {
            writeText: async () => {
              throw new DOMException('Denied', 'NotAllowedError');
            },
          },
        })
      );
      await page.getByRole('button', { name: 'Copy email address' }).click();
      await page.getByRole('status').filter({ hasText: 'Copy unavailable' }).waitFor();
      assert.match(
        await page.locator('.copy-status').innerText(),
        /Select the email address, or use the email link/
      );
      assert.equal(
        await page.locator('.v5-direct-email > a').getAttribute('href'),
        'mailto:boddawargokul@gmail.com'
      );
    }
  );

  await check('Résumé endpoint serves a nonempty real PDF', async () => {
    const response = await context.request.get(base + 'resume.pdf');
    assert.equal(response.status(), 200);
    const bytes = await response.body();
    assert.equal(bytes.subarray(0, 4).toString(), '%PDF');
    assert.ok(bytes.length > 1000);
    return { status: response.status(), bytes: bytes.length };
  });

  await check(
    'WebGL context loss retains a real capture and functioning project controls',
    async () => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await open(page);
      await galleryReady(page);
      const didLose = await page.locator('.gallery-exhibit canvas').evaluate((canvas) => {
        const gl = canvas.getContext('webgl2');
        const extension = gl?.getExtension('WEBGL_lose_context');
        if (extension) {
          extension.loseContext();
          return true;
        }
        return false;
      });
      assert.equal(didLose, true, 'Actual WebGL loss extension must be exercised');
      await page.locator('.gallery-exhibit[data-view="static"]').waitFor();
      await page.locator('.exhibit-selector button').nth(2).click();
      await selected(page, 2);
      assert.equal(await page.locator('.gallery-static').getAttribute('aria-hidden'), null);
      assert.equal(await page.locator('.gallery-static img').isVisible(), true);
    }
  );

  const blocked = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'no-preference',
  });
  await blocked.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return /webgl/i.test(type) ? null : getContext.call(this, type, ...args);
    };
  });
  const noGl = await blocked.newPage();
  watch(noGl, 'WebGL-disabled');
  await check('WebGL unavailable at initialization gives a useful static fallback', async () => {
    await open(noGl);
    await noGl.waitForTimeout(2000);
    assert.equal(await noGl.locator('.gallery-exhibit').getAttribute('data-view'), 'static');
    for (let i = 0; i < 3; i++) {
      await noGl.locator('.exhibit-selector button').nth(i).click();
      await selected(noGl, i);
      assert.equal(await noGl.locator('.gallery-static img').isVisible(), true);
    }
    await geometry(noGl);
  });
  await blocked.close();

  const reduced = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  });
  const still = await reduced.newPage();
  watch(still, 'reduced-motion');
  await check('Reduced motion avoids Canvas and retains all three project selections', async () => {
    await open(still);
    assert.equal(await still.locator('.gallery-exhibit canvas').count(), 0);
    assert.equal(await still.locator('.gallery-exhibit').getAttribute('data-view'), 'static');
    for (let i = 0; i < 3; i++) {
      await still.locator('.exhibit-selector button').nth(i).click();
      await selected(still, i);
    }
    assert.equal(await still.getByRole('button', { name: 'Static view', exact: true }).count(), 0);
    const resources = await still.evaluate(() =>
      performance
        .getEntriesByType('resource')
        .filter((entry) => entry.name.includes('ProductGalleryScene'))
        .map((entry) => entry.name)
    );
    assert.equal(resources.length, 0, 'Reduced motion should not load the heavy scene chunk');
  });
  await reduced.close();

  const touchContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'no-preference',
    deviceScaleFactor: 1,
  });
  const touch = await touchContext.newPage();
  watch(touch, 'native-touch');
  await check(
    'Native CDP touch scroll crosses Canvas and project tap remains accurate',
    async () => {
      await open(touch);
      await galleryReady(touch);
      const canvas = await touch.locator('.gallery-exhibit canvas').boundingBox();
      const session = await touchContext.newCDPSession(touch);
      const x = 195;
      const start = Math.min(770, canvas.y + canvas.height - 15);
      const before = await touch.evaluate(() => scrollY);
      await session.send('Input.dispatchTouchEvent', {
        type: 'touchStart',
        touchPoints: [{ x, y: start }],
      });
      for (let i = 1; i <= 10; i++) {
        await session.send('Input.dispatchTouchEvent', {
          type: 'touchMove',
          touchPoints: [{ x, y: start - i * 27 }],
        });
        await touch.waitForTimeout(20);
      }
      await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await touch.waitForTimeout(600);
      const after = await touch.evaluate(() => scrollY);
      assert.ok(
        after - before > 80,
        `Native scrolling must advance; before=${before}, after=${after}`
      );
      await touch.locator('.exhibit-selector').scrollIntoViewIfNeeded();
      for (const i of [1, 2, 0]) {
        const target = await touch.locator('.exhibit-selector button').nth(i).boundingBox();
        await touch.touchscreen.tap(target.x + target.width / 2, target.y + target.height / 2);
        await selected(touch, i);
      }
      await geometry(touch);
      await session.detach();
      return { scrollDelta: after - before, nativeProjectTaps: 3 };
    }
  );
  await touchContext.close();

  const axeResponse = await fetch('https://unpkg.com/axe-core@4.10.3/axe.min.js', {
    signal: AbortSignal.timeout(20000),
  });
  assert.ok(axeResponse.ok, 'Pinned axe-core must load');
  const axe = await axeResponse.text();
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    for (const [route, name] of [
      ['', 'Home'],
      ['/works', 'Work'],
      ['/about', 'About'],
      ['/contact', 'Contact'],
      ['/works/enclavia', 'Enclavia study'],
      ['/works/proposal-capture', 'Private study'],
      ['/works/javascript-universe', 'Source-backed study'],
    ]) {
      await check(`axe-core 4.10.3: ${name} at ${width}px`, async () => {
        await open(page, route);
        await allImages(page);
        return await axeScan(page, `${name} ${width}px`, axe);
      });
    }
  }
  await check('No uncaught application browser errors', async () =>
    assert.deepEqual(browserErrors, [])
  );
} catch (error) {
  checks.push({ name: 'Audit infrastructure', passed: false, error: error.stack });
  console.log('FAIL infrastructure: ' + error.message);
} finally {
  await browser?.close();
  if (server && server.exitCode === null) {
    server.kill();
    await new Promise((resolve) => {
      server.once('exit', resolve);
      setTimeout(resolve, 2000);
    });
  }
  const failures = checks.filter((check) => !check.passed);
  const evidence = {
    started,
    completed: new Date().toISOString(),
    base,
    environment: {
      browser: 'installed Chrome, headless, SwiftShader permitted',
      reducedMotion: 'explicit no-preference except dedicated reduced-motion case',
      previewPort: port,
      buildDirectory: root + '/build',
    },
    totals: {
      checks: checks.length,
      passed: checks.length - failures.length,
      failed: failures.length,
      axeScans: accessibility.length,
      axeViolations: accessibility.reduce((sum, scan) => sum + scan.violations.length, 0),
    },
    checks,
    accessibility,
    measurements,
    browserErrors,
    limitations: [
      'Automated Chromium checks do not establish physical-device GPU performance or a comprehensive manual accessibility conformance assessment.',
      'Actual email sending is intentionally not exercised; only the browser-requested mailto draft is inspected.',
      'External project availability is not asserted by checking portfolio links.',
    ],
    verdict: failures.length ? 'FAIL' : 'PASS',
  };
  await writeFile(root + '/runtime-evidence.json', JSON.stringify(evidence, null, 2) + '\n');
  console.log(
    `\n${evidence.totals.passed}/${evidence.totals.checks} checks; ${accessibility.length} axe scans; ${evidence.totals.axeViolations} detected violations`
  );
  console.log(failures.length ? 'VERDICT: FAIL -- see runtime-evidence.json' : 'VERDICT: PASS');
  process.exitCode = failures.length ? 1 : 0;
}
