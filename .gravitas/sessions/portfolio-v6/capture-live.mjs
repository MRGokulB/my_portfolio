import { chromium } from 'file:///D:/FreeLance/Nanded-Business-Websites-V3/node_modules/@playwright/test/index.mjs';
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
  });
  await page.goto('https://variables-pi.vercel.app/', {
    waitUntil: 'domcontentloaded',
    timeout: 40000,
  });
  await page.waitForTimeout(2500);
  const skip = page.getByRole('button', { name: 'Skip', exact: true });
  if (await skip.count()) await skip.click();
  for (let y = 0; y <= 1900; y += 160) {
    await page.evaluate((value) => window.scrollTo(0, value), y);
    await page.waitForTimeout(160);
  }
  const heading = page.getByRole('heading', {
    name: 'Stack vs Heap Architecture',
    exact: true,
  });
  await heading.evaluate((node) =>
    window.scrollTo(0, node.getBoundingClientRect().top + window.scrollY - 100),
  );
  await page.waitForTimeout(2200);
  await page.screenshot({
    path: '.gravitas/sessions/portfolio-v6/screenshots/js-module.png',
  });
} finally {
  await browser.close();
}
