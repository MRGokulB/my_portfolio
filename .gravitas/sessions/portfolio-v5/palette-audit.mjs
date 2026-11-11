import assert from 'node:assert/strict';
import { preview } from 'vite';
import { pathToFileURL } from 'node:url';
import { writeFile } from 'node:fs/promises';
const root = '.gravitas/sessions/portfolio-v5';
const { chromium } = await import(
  pathToFileURL(
    process.argv[2] ||
      'C:/Users/Lenovo/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs'
  ).href
);
const server = await preview({
  build: { outDir: root + '/build' },
  preview: { host: '127.0.0.1', port: 4186, strictPort: true },
});
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  });
  await page.goto('http://127.0.0.1:4186/my_portfolio/');
  const results = await page.evaluate(() => {
    const style = getComputedStyle(document.documentElement);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    const rgb = (name) => {
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = style.getPropertyValue('--color-' + name).trim();
      context.fillRect(0, 0, 1, 1);
      return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3);
    };
    const luminance = (values) =>
      values
        .map((v) => v / 255)
        .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
        .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
    return [
      ['ink', 'paper', 4.5],
      ['ink-2', 'paper', 4.5],
      ['muted', 'paper', 4.5],
      ['ink', 'hero', 4.5],
      ['muted', 'hero', 4.5],
      ['accent-ink', 'accent', 4.5],
      ['paper', 'ink', 4.5],
      ['focus', 'paper', 3],
      ['focus-on-dark', 'ink', 3],
      ['muted', 'paper-2', 3],
    ].map(([foreground, background, minimum]) => {
      const a = rgb(foreground),
        b = rgb(background),
        l1 = luminance(a),
        l2 = luminance(b);
      const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      return {
        foreground,
        background,
        foregroundRGB: a,
        backgroundRGB: b,
        ratio: Number(ratio.toFixed(2)),
        minimum,
        passed: ratio >= minimum,
      };
    });
  });
  const evidence = {
    palette: 'User-selected light porcelain, graphite and cobalt blue',
    checks: results,
    verdict: results.every((r) => r.passed) ? 'PASS' : 'FAIL',
  };
  await writeFile(root + '/palette-evidence.json', JSON.stringify(evidence, null, 2) + '\n');
  console.log(
    JSON.stringify(
      results.map(({ foreground, background, ratio, minimum, passed }) => ({
        pair: foreground + '/' + background,
        ratio,
        minimum,
        passed,
      }))
    )
  );
  assert.equal(evidence.verdict, 'PASS');
  console.log('VERDICT: PASS — ten computed palette contrast pairs');
} finally {
  await browser.close();
  await new Promise((resolve) => server.httpServer.close(resolve));
}
