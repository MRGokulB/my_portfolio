import assert from "node:assert/strict";
import { writeFile, mkdir } from "node:fs/promises";
import { chromium } from "file:///D:/FreeLance/Nanded-Business-Websites-V3/node_modules/@playwright/test/index.mjs";
const root = ".gravitas/sessions/portfolio-v7-mineral";
await mkdir(root + "/screenshots", { recursive: true });
const base = "http://127.0.0.1:3044/my_portfolio/";
const checks = [],
  errors = [];
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
  args: ["--enable-unsafe-swiftshader"],
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "no-preference",
});
const external = [];
await context.route("**/*", (r) => {
  const url = new URL(r.request().url());
  if (url.origin !== new URL(base).origin) {
    external.push(url.origin);
    return r.abort();
  }
  return r.continue();
});
const page = await context.newPage();
page.on("pageerror", (e) => errors.push(e.message));
page.setDefaultTimeout(12000);
async function check(name, fn) {
  try {
    checks.push({ name, passed: true, detail: await fn() });
    console.log("PASS", name);
  } catch (e) {
    checks.push({ name, passed: false, error: e.message });
    console.log("FAIL", name, e.message.slice(0, 500));
  }
}
async function open(route = "") {
  await page.goto(base + "#/" + route, { waitUntil: "domcontentloaded" });
  await page.locator("main h1").waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(450);
}
try {
  await check(
    "Preferred palette restored; light hero and original cobalt illustration",
    async () => {
      await open();
      return page.evaluate(() => {
        const style = getComputedStyle(document.documentElement),
          cover = getComputedStyle(document.querySelector(".archive-intro"));
        if (
          cover.backgroundColor !==
          getComputedStyle(document.body).backgroundColor
        )
          throw Error("Hero is not the paper surface");
        if (
          !document
            .querySelector(".intro-brand-art")
            .src.endsWith("gb-sculpture-v7.webp")
        )
          throw Error("Original artwork not restored");
        return {
          paper: style.getPropertyValue("--archive-paper").trim(),
          accent: style.getPropertyValue("--archive-accent").trim(),
          hero: cover.backgroundColor,
        };
      });
    },
  );
  await check(
    "Rendered palette roles meet text and focus contrast",
    async () => {
      const pairs = await page.evaluate(() => {
        const s = getComputedStyle(document.documentElement),
          c = document.createElement("canvas");
        c.width = c.height = 1;
        const ctx = c.getContext("2d");
        function rgb(token) {
          ctx.clearRect(0, 0, 1, 1);
          ctx.fillStyle = s.getPropertyValue(token).trim();
          ctx.fillRect(0, 0, 1, 1);
          return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3);
        }
        function lum(v) {
          return v
            .map((n) => n / 255)
            .map((n) =>
              n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4,
            )
            .reduce((sum, n, i) => sum + n * [0.2126, 0.7152, 0.0722][i], 0);
        }
        return [
          ["ink", "paper", 4.5],
          ["muted", "paper", 4.5],
          ["accent", "paper", 4.5],
          ["white", "accent", 4.5],
          ["ink", "panel", 4.5],
          ["muted", "panel", 4.5],
          ["dark-muted", "dark", 4.5],
          ["accent-soft", "accent", 4.5],
          ["focus", "paper", 3],
        ].map(([a, b, min]) => {
          const x = lum(rgb("--archive-" + a)),
            y = lum(rgb("--archive-" + b));
          return {
            pair: a + "/" + b,
            ratio: (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05),
            min,
          };
        });
      });
      for (const pair of pairs)
        assert.ok(pair.ratio >= pair.min, JSON.stringify(pair));
      return pairs;
    },
  );
  await check("Fonts work with all external requests blocked", async () => {
    assert.deepEqual(external, []);
    assert.equal(
      await page.evaluate(
        () =>
          document.fonts.check('600 24px "Barlow Condensed"') &&
          document.fonts.check('400 16px "DM Sans"'),
      ),
      true,
    );
    const fonts = await page.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .filter((e) => e.name.includes(".woff2"))
        .map((e) => e.name),
    );
    assert.ok(fonts.length >= 2);
    assert.ok(fonts.every((f) => f.startsWith(new URL(base).origin)));
    return fonts;
  });
  for (const width of [320, 390, 768, 1100, 1101, 1150, 1280, 1440, 1920])
    await check(`Header navigation has no overlap / ${width}px`, async () => {
      await page.setViewportSize({ width, height: 900 });
      await open();
      const result = await page.evaluate(() => {
        const h = document
          .querySelector(".archive-header")
          .getBoundingClientRect();
        const nodes = [
          ".archive-brand",
          ".archive-dock",
          ".archive-lens",
          ".archive-resume",
        ].map((q) => ({
          name: q,
          rect: document.querySelector(q).getBoundingClientRect().toJSON(),
        }));
        const overlaps = [];
        for (let i = 0; i < nodes.length; i++)
          for (let j = i + 1; j < nodes.length; j++) {
            const a = nodes[i].rect,
              b = nodes[j].rect;
            if (
              a.right > b.left + 1 &&
              b.right > a.left + 1 &&
              a.bottom > b.top + 1 &&
              b.bottom > a.top + 1
            )
              overlaps.push([nodes[i].name, nodes[j].name]);
          }
        return {
          header: h.height,
          configured: parseFloat(
            getComputedStyle(document.documentElement).getPropertyValue(
              "--archive-header-height",
            ),
          ),
          document: document.documentElement.scrollWidth,
          overlaps,
        };
      });
      assert.equal(result.document, width);
      assert.deepEqual(result.overlaps, []);
      assert.ok(Math.abs(result.header - result.configured) < 1);
      return result;
    });
  await check("Phone skip clears the measured sticky header", async () => {
    await page.setViewportSize({ width: 390, height: 900 });
    await open();
    await page.getByRole("link", { name: "Skip to the folio" }).click();
    await page.waitForTimeout(900);
    const result = await page.evaluate(() => ({
      header: document.querySelector(".archive-header").getBoundingClientRect()
        .bottom,
      artifact: document
        .querySelector(".intro-product-plane")
        .getBoundingClientRect().top,
    }));
    assert.ok(result.artifact >= result.header + 12, JSON.stringify(result));
    return result;
  });
  await check(
    "Touch List/Preview supports selection, filtering and direct studies",
    async () => {
      await open("works");
      const list = page.getByRole("button", { name: "List", exact: true }),
        preview = page.getByRole("button", { name: "Preview", exact: true });
      assert.equal(await list.getAttribute("aria-pressed"), "true");
      assert.equal(await page.locator(".work-list-pane").isVisible(), true);
      assert.equal(await page.locator(".work-preview-pane").isVisible(), false);
      await preview.click();
      const select = page.getByLabel("Choose a project");
      await select.selectOption("11");
      assert.equal(
        await page.locator(".work-preview-title-row h2").innerText(),
        "Proposal Capture",
      );
      await page
        .getByRole("button", { name: "Interactive web", exact: true })
        .click();
      assert.ok((await select.locator("option").count()) > 0);
      const title = await page
        .locator(".work-preview-title-row h2")
        .innerText();
      assert.notEqual(title, "Proposal Capture");
      await list.click();
      assert.equal(await page.locator(".work-preview-pane").isVisible(), false);
      assert.equal(await page.locator(".work-list-pane").isVisible(), true);
      await preview.click();
      assert.equal(
        await page.locator(".work-preview-title-row h2").innerText(),
        title,
      );
      await page.getByRole("link", { name: /Open study/ }).click();
      await page.locator(".study-title").waitFor();
      return { retainedProject: title };
    },
  );
  await check(
    "Desktop retains both panes after phone mode changes; preview actually sticks",
    async () => {
      await open("works");
      await page.getByRole("button", { name: "Preview", exact: true }).click();
      await page.setViewportSize({ width: 1440, height: 900 });
      assert.equal(await page.locator(".work-list-pane").isVisible(), true);
      assert.equal(await page.locator(".work-preview-pane").isVisible(), true);
      const box = await page.locator(".work-preview-sticky").boundingBox();
      await page.evaluate((y) => scrollTo(0, y), box.y + 80);
      await page.waitForTimeout(200);
      const result = await page.evaluate(() => ({
        header: document
          .querySelector(".archive-header")
          .getBoundingClientRect().bottom,
        preview: document
          .querySelector(".work-preview-sticky")
          .getBoundingClientRect().top,
      }));
      assert.ok(
        Math.abs(result.preview - result.header - 20) < 3,
        JSON.stringify(result),
      );
      return result;
    },
  );
  await check(
    "Route transitions settle without a full-screen overlay",
    async () => {
      await page
        .getByRole("navigation", { name: "Primary navigation" })
        .getByRole("link", { name: "About" })
        .click();
      await page.waitForTimeout(650);
      const result = await page.evaluate(() => ({
        progressHeight: document
          .querySelector(".archive-route-progress")
          .getBoundingClientRect().height,
        progressOpacity: getComputedStyle(
          document.querySelector(".archive-route-progress"),
        ).opacity,
        contentOpacity: getComputedStyle(
          document.querySelector(".archive-route-content"),
        ).opacity,
        contentTransform: getComputedStyle(
          document.querySelector(".archive-route-content"),
        ).transform,
        scroll: scrollY,
        focus: document.activeElement.id,
      }));
      assert.equal(result.progressHeight, 2);
      assert.equal(result.progressOpacity, "0");
      assert.equal(result.contentOpacity, "1");
      assert.equal(result.contentTransform, "none");
      assert.equal(result.scroll, 0);
      assert.equal(result.focus, "archive-main");
      return result;
    },
  );
  await check(
    "Phone email uses an intentional break without orphan characters",
    async () => {
      await page.setViewportSize({ width: 390, height: 900 });
      await open("contact");
      assert.equal(await page.locator(".contact-email-link wbr").count(), 1);
      assert.equal(
        await page.locator(".contact-email-link").innerText(),
        "boddawargokul@gmail.com",
      );
      const d = await page
        .locator(".contact-email-link")
        .evaluate((n) => ({ scroll: n.scrollWidth, client: n.clientWidth }));
      assert.ok(d.scroll <= d.client + 1, JSON.stringify(d));
      await page.screenshot({
        path: root + "/screenshots/contact-refined-390.png",
        fullPage: true,
      });
      return d;
    },
  );
  await check(
    "Reduced motion bypasses route entrance and scroll spring presentation",
    async () => {
      const c = await browser.newContext({
        viewport: { width: 390, height: 900 },
        reducedMotion: "reduce",
      });
      const p = await c.newPage();
      await p.goto(base, { waitUntil: "domcontentloaded" });
      await p.locator("main h1").waitFor();
      assert.equal(
        await p.locator(".archive-route-progress").isVisible(),
        false,
      );
      assert.equal(
        await p
          .locator(".archive-intro-stage")
          .evaluate((n) => getComputedStyle(n).position),
        "relative",
      );
      await p
        .getByRole("navigation", { name: "Primary navigation" })
        .getByRole("link", { name: "Contact" })
        .click();
      assert.equal(
        await p
          .locator(".archive-route-content")
          .evaluate((n) => getComputedStyle(n).transform),
        "none",
      );
      await c.close();
    },
  );
  await check("No uncaught errors during refinement flows", () =>
    assert.deepEqual(errors, []),
  );
} finally {
  await browser.close();
  const failed = checks.filter((c) => !c.passed);
  const report = {
    completed: new Date().toISOString(),
    totals: {
      checks: checks.length,
      passed: checks.length - failed.length,
      failed: failed.length,
    },
    checks,
    errors,
    verdict: failed.length ? "FAIL" : "PASS",
  };
  await writeFile(
    root + "/refinement-evidence.json",
    JSON.stringify(report, null, 2),
  );
  console.log(report.totals);
  console.log(
    failed.length
      ? "VERDICT: FAIL -- see refinement-evidence.json"
      : "VERDICT: PASS",
  );
  process.exitCode = failed.length ? 1 : 0;
}
