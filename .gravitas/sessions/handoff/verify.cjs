const { mkdir } = require('node:fs/promises');
const { createRequire } = require('node:module');
const { join, resolve } = require('node:path');

const load = createRequire(process.env.QA_PACKAGE || resolve('package.json'));
const { chromium, expect } = load('@playwright/test');
const axe = load.resolve('axe-core/axe.min.js');
const base = process.argv[2] || 'http://127.0.0.1:3074/my_portfolio/';
const output = join(__dirname, 'screenshots');
const cases = [
  { width: 1440, height: 900, motion: 'no-preference' },
  { width: 768, height: 1024, motion: 'no-preference' },
  { width: 390, height: 844, motion: 'no-preference' },
  { width: 320, height: 640, motion: 'reduce' },
  { width: 1440, height: 900, motion: 'reduce' },
];

async function goto(page, route = '') {
  await page.goto(base + (route ? '#/' + route : ''));
  await expect(page.locator('main h1'), 'main heading on ' + (route || 'home')).toBeVisible({ timeout: 12000 });
  await page.evaluate(() => document.fonts.ready);
}

async function inspectPage(page, name, audit) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(overflow, name + ' horizontal overflow').toBeLessThanOrEqual(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.locator('main')).not.toContainText('JavaScript Universe');
  if (!audit) return;
  if (!await page.evaluate(() => Boolean(window.axe))) await page.addScriptTag({ path: axe });
  const violations = await page.evaluate(async () => {
    const result = await window.axe.run(document, { runOnly: {
      type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'],
    } });
    return result.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map(node => node.target) }));
  });
  expect(violations, name + ' axe findings').toEqual([]);
}

async function imageLoaded(image) {
  await expect(image).toHaveCount(1);
  const result = await image.evaluate(async element => {
    await element.decode();
    return { width: element.naturalWidth, height: element.naturalHeight };
  });
  expect(result.width).toBeGreaterThan(0);
  return result;
}

async function saveFrame(page, name, width) {
  if (![1440, 390].includes(width)) return;
  await page.screenshot({ path: join(output, name + '-' + width + '.jpg'), quality: 82, animations: 'disabled' });
}

async function verifyTypography(page) {
  const loaded = await page.evaluate(() =>
    [...document.fonts].filter(face => face.status === 'loaded').map(face => face.family));
  expect(loaded).toEqual(expect.arrayContaining(['Barlow Condensed', 'Instrument Serif', 'DM Sans']));
  const session = await page.context().newCDPSession(page);
  try {
    await session.send('DOM.enable');
    await session.send('CSS.enable');
    const { root } = await session.send('DOM.getDocument');
    for (const [selector, family] of [
      ['.ho-cover h1', 'Barlow Condensed'], ['.ho-cover h1 em', 'Instrument Serif'], ['.ho-cover-lede', 'DM Sans'],
    ]) {
      const { nodeId } = await session.send('DOM.querySelector', { nodeId: root.nodeId, selector });
      const { fonts } = await session.send('CSS.getPlatformFontsForNode', { nodeId });
      expect(fonts.some(font => font.isCustomFont && font.glyphCount > 0 && font.familyName.startsWith(family)),
        selector + ' should visibly render ' + family).toBeTruthy();
    }
  } finally {
    await session.detach();
  }
}

async function verifyHome(page, config, screenshots, audit) {
  await goto(page);
  await verifyTypography(page);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/lunch/i);
  const heroImage = page.locator('main img[src*="carrier"]').first();
  await imageLoaded(heroImage);
  if (config.width === 1440) {
    const cover = page.locator('.ho-cover');
    const scale = () => heroImage.evaluate(img => new DOMMatrix(getComputedStyle(img).transform).a);
    await page.mouse.wheel(0, 440);
    await page.waitForFunction(() => scrollY >= 430);
    if (config.motion === 'reduce') {
      expect(await scale()).toBe(1);
      expect((await cover.boundingBox()).y).toBeLessThan(0);
    } else {
      await expect.poll(scale).toBeGreaterThan(1.01);
      const header = await page.locator('.archive-header').boundingBox();
      expect(Math.abs((await cover.boundingBox()).y - (header.y + header.height))).toBeLessThan(4);
    }
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await expect.poll(scale).toBe(1);
  }
  if (screenshots) await saveFrame(page, 'home', config.width);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: /skip to content/i })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  const trace = page.locator('#handoff-trace');
  const showMap = page.getByRole('button', { name: 'Show workflow' });
  await expect(showMap).toHaveAttribute('aria-expanded', 'false');
  await showMap.click();
  const hideMap = page.getByRole('button', { name: 'Hide workflow' });
  await expect(hideMap).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#carrier-map button')).toHaveCount(3);
  await inspectPage(page, 'hero with workflow', audit);
  if (screenshots) await saveFrame(page, 'hero-map', config.width);
  for (const chapter of ['Menu', 'Subscription']) {
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    const pin = page.getByRole('button', { name: 'Open ' + chapter.toLowerCase() + ' chapter' });
    await pin.click();
    const tab = trace.getByRole('tab', { name: new RegExp(chapter) });
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    await expect(trace).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(tab).toBeFocused();
  }
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await hideMap.click();
  await expect(showMap).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#carrier-map')).toBeHidden();
  const trigger = page.getByRole('button', { name: /trace the handoff/i });
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(trace).toBeFocused();
  await expect.poll(() => trace.evaluate(section => {
    const { top } = section.getBoundingClientRect();
    const header = document.querySelector('.archive-header').getBoundingClientRect();
    return top >= header.bottom - 4 && top < innerHeight / 2;
  })).toBeTruthy();
  const tabs = trace.getByRole('tablist');
  const collection = tabs.getByRole('tab', { name: /collection/i });
  const subscription = tabs.getByRole('tab', { name: /subscription/i });
  const menu = tabs.getByRole('tab', { name: /menu/i });
  await expect(collection).toHaveAttribute('aria-selected', 'true');
  const panel = trace.getByRole('tabpanel');
  await inspectPage(page, 'home collection', false);
  await panel.getByRole('button', { name: /record example collection/i }).click();
  await expect(panel).toContainText(/recorded/i);
  await panel.getByRole('button', { name: /reset example/i }).click();
  await expect(panel.getByRole('button', { name: /record example collection/i })).toBeVisible();
  await collection.focus();
  await page.keyboard.press('ArrowRight');
  await expect(subscription).toBeFocused();
  await expect(collection).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Enter');
  await expect(subscription).toHaveAttribute('aria-selected', 'true');
  await imageLoaded(panel.locator('img[src*="mane-plans"]'));
  await inspectPage(page, 'home subscriptions', false);
  await expect(panel.locator('a[href$="plate=plans"]')).toBeVisible();
  await page.keyboard.press('End');
  await page.keyboard.press('Space');
  await expect(menu).toHaveAttribute('aria-selected', 'true');
  await imageLoaded(panel.locator('img[src*="mane-menu"]'));
  await inspectPage(page, 'home menu', false);
  await expect(panel.locator('a[href$="plate=menu"]')).toBeVisible();
  if (screenshots) {
    await panel.scrollIntoViewIfNeeded();
    await saveFrame(page, 'trace-menu', config.width);
  }
  await menu.focus();
  await page.keyboard.press('Home');
  await page.keyboard.press('Enter');
  await expect(collection).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('main a[href$="/works/enclavia"]').first()).toBeVisible();
  await expect(page.locator('main a[href$="/works/dsa-universe"]').first()).toBeVisible();
  await inspectPage(page, 'home', audit);
}

async function verifyIndex(page, width, screenshots, audit) {
  await goto(page, 'works/javascript-universe?plate=detail');
  await expect(page).toHaveURL(base + '#/works');
  const list = page.getByRole('list', { name: 'Project index' });
  await expect(list.getByRole('listitem')).toHaveCount(8);
  await expect(list.getByRole('link').first()).toHaveAccessibleName(/Mane Mess/);
  const links = await list.getByRole('listitem').evaluateAll(elements =>
    elements.map(element => ({ title: element.querySelector('h2').textContent, href: element.querySelector('a').getAttribute('href') })));
  await inspectPage(page, 'index', audit);
  if (screenshots) await saveFrame(page, 'index', width);
  const filters = page.getByRole('group', { name: 'Filter projects by category' });
  await filters.getByRole('button', { name: 'Interactive web' }).click();
  await expect(list.getByRole('link', { name: 'DSA Universe' })).toBeVisible();
  await expect(list.getByRole('link', { name: 'Mane Mess' })).toHaveCount(0);
  await filters.getByRole('button', { name: 'All work' }).click();
  await expect(list.getByRole('listitem')).toHaveCount(8);
  await list.getByRole('link').first().focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mane Mess');
  await page.goBack();
  await expect(list).toBeVisible();
  return links;
}

async function verifyMane(page, context, config, screenshots, audit) {
  await goto(page, 'works/mane-mess?plate=menu');
  const views = page.getByRole('navigation', { name: 'Evidence views' });
  const image = page.locator('[data-study-image] img').first();
  await expect(views.locator('[aria-current="true"]')).toHaveAttribute('href', /plate=menu$/);
  for (const id of ['home', 'menu', 'plans']) {
    const link = views.locator('[href$="plate=' + id + '"]');
    await link.focus();
    await page.keyboard.press('Enter');
    await expect(link).toHaveAttribute('aria-current', 'true');
    await expect(image).toHaveAttribute('src', new RegExp('mane-' + id + '\\.webp$'));
    await expect(image).toHaveAttribute('alt', /\S+\s+\S+/);
    expect(await imageLoaded(image)).toEqual({ width: 1440, height: 900 });
  }
  const original = page.getByRole('link', { name: /view full-size image/i });
  const response = await context.request.get(new URL(await original.getAttribute('href'), page.url()).href);
  expect(response.ok()).toBeTruthy();
  expect(response.headers()['content-type']).toContain('image/webp');
  await page.getByRole('button', { name: 'Copy this view' }).click();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toBe(base + '#/works/mane-mess?plate=plans');
  const receiver = await context.newPage();
  await receiver.goto(copied);
  await expect(receiver.getByRole('navigation', { name: 'Evidence views' }).locator('[aria-current="true"]'))
    .toHaveAttribute('href', /plate=plans$/);
  await receiver.close();
  await page.bringToFront();
  await inspectPage(page, 'Mane Mess', audit);
  if (screenshots) await saveFrame(page, 'mane', config.width);
}

async function verifyInterior(page, links, config, screenshots, audit) {
  if (config.width === 1440 && config.motion === 'no-preference') {
    for (const { href, title } of links) {
      await goto(page, href.slice(href.indexOf('#/') + 2));
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
      await inspectPage(page, title, false);
    }
  }
  await goto(page, 'works/dsa-universe');
  const tree = page.locator('#tree-study');
  await tree.getByRole('button', { name: '35', exact: true }).click();
  const next = tree.getByRole('button', { name: 'Next comparison' });
  for (let step = 1; step <= 3; step++) await next.click();
  await expect(tree.getByRole('status')).toContainText('35 is absent');
  await tree.getByRole('button', { name: 'Restart search' }).click();
  await expect(tree.getByRole('status')).toContainText('Step 1');
  await inspectPage(page, 'DSA case', audit);
  await goto(page, 'about');
  await expect(page.locator('main')).toContainText('Gangaprasad');
  const portrait = page.getByRole('img', { name: /gangaprasad/i }).first();
  await imageLoaded(portrait);
  await inspectPage(page, 'about', audit);
  if (screenshots) await saveFrame(page, 'profile', config.width);
  await goto(page, 'contact');
  await inspectPage(page, 'contact', audit);
  if (screenshots) await saveFrame(page, 'contact', config.width);
  await page.getByLabel('Your name').fill('Portfolio review');
  await page.getByLabel('Email address', { exact: true }).fill('recruiter@example.com');
  await page.getByLabel('Message', { exact: true }).fill('I would like to discuss the Mane Mess application.');
  await page.getByRole('button', { name: 'Copy draft' }).click();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain('discuss the Mane Mess application');
  expect(copied).toContain('recruiter@example.com');
}

(async () => {
  await mkdir(output, { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const config of cases) {
      const { width, height, motion } = config;
      const errors = [];
      const context = await browser.newContext({
        viewport: { width, height }, reducedMotion: motion, hasTouch: width < 800,
        permissions: ['clipboard-read', 'clipboard-write'],
      });
      const screenshots = motion === 'no-preference' && [1440, 390].includes(width);
      try {
        const page = await context.newPage();
        page.on('pageerror', error => errors.push(error.message));
        page.on('response', response => {
          if (response.url().startsWith(base) && response.status() >= 400) {
            errors.push(response.status() + ' ' + response.url());
          }
        });
        await verifyHome(page, config, screenshots, screenshots);
        const links = await verifyIndex(page, width, screenshots, screenshots);
        await verifyMane(page, context, config, screenshots, screenshots);
        await verifyInterior(page, links, config, screenshots, screenshots);
        expect(errors, 'unhandled exceptions or local HTTP errors').toEqual([]);
        console.log('PASS', width + '×' + height, motion);
      } finally {
        await context.close();
      }
    }
    console.log('VERDICT: PASS');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
