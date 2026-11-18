import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "file:///D:/FreeLance/Nanded-Business-Websites-V3/node_modules/@playwright/test/index.mjs";

const root = process.env.PORTFOLIO_EVIDENCE_DIR || ".gravitas/sessions/portfolio-v7";
const base = process.env.PORTFOLIO_URL || "http://127.0.0.1:3042/my_portfolio/";
const checks = [],
  accessibility = [],
  errors = [];
const slugs = [
  "enclavia",
  "javascript-universe",
  "mane-mess",
  "proposal-capture",
  "dsa-universe",
  "advertisement-compliance",
  "gps-management",
  "herbs-magic",
  "gcon-nanded",
];
async function check(name, fn) {
  try {
    checks.push({ name, passed: true, detail: await fn() });
    console.log("PASS", name);
  } catch (error) {
    checks.push({ name, passed: false, error: error.message });
    console.log("FAIL", name, error.message.slice(0, 800));
  }
}
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
  args: ["--enable-unsafe-swiftshader"],
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "no-preference",
});
const page = await context.newPage();
page.setDefaultTimeout(12000);
page.on("pageerror", (error) => errors.push(error.message));
await context.addInitScript(() => {
  window.__raf = 0;
  const original = requestAnimationFrame;
  window.requestAnimationFrame = (fn) =>
    original((t) => {
      window.__raf++;
      fn(t);
    });
});
async function open(route = "") {
  await page.goto(base + "#/" + route);
  await page.locator("main h1").waitFor();
  await page.evaluate(async () => {
    await document.fonts.ready;
    document.querySelectorAll("img").forEach((i) => (i.loading = "eager"));
    await Promise.all(
      [...document.images].map((i) => i.decode().catch(() => {})),
    );
  });
  await page.waitForTimeout(120);
}
async function dimensions() {
  return page.evaluate(() => ({
    viewport: innerWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
    h1: document.querySelectorAll("main h1").length,
    badImages: [...document.images]
      .filter((i) => !i.complete || !i.naturalWidth)
      .map((i) => i.src),
  }));
}
const surface = () => page.locator(".intro-product-plane .folio-surface");
async function reveal() {
  await page.evaluate(() => scrollTo(0, 1100));
  await page.locator('.intro-product-plane [data-renderer="webgl"]').waitFor();
  await page.waitForTimeout(700);
}
try {
  for (const width of [320, 390, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["", "works", "about", "contact"])
      await check(
        `${route || "home"} / ${width}px: heading, images, overflow`,
        async () => {
          await open(route);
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
    for (const slug of slugs)
      await check(
        `${slug} / ${width}px: full study and exact actions`,
        async () => {
          await open("works/" + slug);
          const d = await dimensions();
          assert.ok(
            d.document <= width + 1 && d.body <= width + 1,
            JSON.stringify(d),
          );
          assert.equal(d.h1, 1);
          assert.equal(await page.locator(".study-flow-section").count(), 4);
          assert.ok(
            (await page.locator(".study-delivery-line").innerText()).length >
              30,
          );
          assert.deepEqual(d.badImages, []);
          const links = await page
            .locator(".study-actions-bar a")
            .evaluateAll((ns) => ns.map((n) => n.href));
          assert.ok(links.length);
          assert.ok(
            links.every(
              (h) => h.startsWith("https://") || h.startsWith("mailto:"),
            ),
          );
          assert.ok(!links.includes("https://github.com/MRGokulB"));
          return { ...d, links };
        },
      );
  }
  await check('Phone project register is a keyboard-operated disclosure', async () => {
    await page.setViewportSize({ width: 390, height: 900 });
    await open('works/enclavia');
    const register = page.locator('.study-register-details');
    assert.equal(await register.getAttribute('open'), null);
    assert.ok((await page.locator('.study-title').boundingBox()).y < 400);
    await register.locator('summary').focus();
    await page.keyboard.press('Enter');
    assert.notEqual(await register.getAttribute('open'), null);
    await register.getByRole('link', { name: '02 JavaScript Universe' }).click();
    await page.waitForURL('**/#/works/javascript-universe');
    assert.equal(await register.getAttribute('open'), null);
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await check(
    "Scroll story changes independent layers and ends in actual evidence",
    async () => {
      await open();
      const before = await page
        .locator(".intro-title-plane")
        .evaluate((n) => ({
          transform: getComputedStyle(n).transform,
          opacity: getComputedStyle(n).opacity,
        }));
      await page.evaluate(() => scrollTo(0, 1000));
      await page.waitForTimeout(250);
      const after = await page
        .locator(".intro-title-plane")
        .evaluate((n) => ({
          transform: getComputedStyle(n).transform,
          opacity: getComputedStyle(n).opacity,
        }));
      assert.notEqual(after.transform, before.transform);
      assert.equal(after.opacity, "0");
      const rect = await page.locator(".intro-product-plane").boundingBox();
      assert.ok(rect.y > 80 && rect.y < 300, JSON.stringify(rect));
      assert.equal(
        await page
          .getByRole("link", { name: "Open project", exact: true })
          .isVisible(),
        true,
      );
      return { before, after, artifact: rect };
    },
  );
  await check(
    "Skip introduction reaches visible project without changing route",
    async () => {
      await open();
      await page.getByRole("link", { name: "Skip to the folio" }).click();
      await page.waitForTimeout(1000);
      const rect = await page.locator(".intro-product-plane").boundingBox();
      assert.ok(rect.y > 80 && rect.y < 300);
      assert.ok(page.url().endsWith("#/"));
      return rect;
    },
  );
  await check(
    "Persistent lens materially recomposes Home, Index and Study",
    async () => {
      await page
        .getByRole("button", { name: "Engineering", exact: true })
        .click();
      await page.waitForTimeout(800);
      assert.equal(await surface().getAttribute("data-lens"), "engineering");
      assert.equal(
        await surface().locator(".folio-anatomy").getAttribute("aria-hidden"),
        "false",
      );
      const clip = await surface()
        .locator(".folio-picture")
        .evaluate((n) => getComputedStyle(n).clipPath);
      assert.ok(clip.includes("66%"), clip);
      for (const route of ["Index"])
        await page
          .getByRole("navigation", { name: "Primary navigation" })
          .getByRole("link", { name: route })
          .click();
      assert.equal(
        await page
          .locator(".work-preview-surface .folio-surface")
          .getAttribute("data-lens"),
        "engineering",
      );
      await page.locator(".work-row-link").first().click();
      assert.equal(
        await page
          .locator(".study-artifact-frame .folio-surface")
          .getAttribute("data-lens"),
        "engineering",
      );
      await page
        .getByRole("navigation", { name: "Primary navigation" })
        .getByRole("link", { name: "About" })
        .click();
      assert.equal(
        await page
          .getByRole("button", { name: "Engineering", exact: true })
          .count(),
        0,
      );
      return { clip, persisted: true };
    },
  );
  await check(
    "Index filters count actual rows; keyboard focus changes named preview",
    async () => {
      await open("works");
      for (const category of [
        "AI systems",
        "Interactive web",
        "Full stack",
        "All work",
      ]) {
        await page.getByRole("button", { name: category, exact: true }).click();
        const count = await page.locator(".work-row-link").count();
        assert.ok(count > 0);
        assert.match(
          await page.locator(".work-count").innerText(),
          new RegExp("^" + count + " "),
        );
      }
      await page.locator(".work-row-link").nth(1).focus();
      await page.keyboard.press("Tab");
      await page.locator(".work-row-link").nth(1).focus();
      assert.equal(
        await page.locator(".work-preview-title-row h2").innerText(),
        "JavaScript Universe",
      );
      await page.keyboard.press("Enter");
      await page.waitForURL("**/#/works/javascript-universe");
      assert.equal(
        await page
          .locator("main")
          .evaluate((n) => n === document.activeElement),
        true,
      );
      assert.equal(await page.evaluate(() => scrollY), 0);
    },
  );
  await check(
    "Sticky chrome does not obscure focused form controls",
    async () => {
      await open("contact");
      for (const name of ["name", "email", "projectType", "message"]) {
        const input = page.locator(`[name=${name}]`);
        await input.focus();
        await page.waitForTimeout(100);
        assert.equal(
          await input.evaluate((n) => {
            const r = n.getBoundingClientRect(),
              d = document
                .querySelector(".archive-dock")
                .getBoundingClientRect(),
              h = document
                .querySelector(".archive-header")
                .getBoundingClientRect();
            return (
              r.top >= h.bottom &&
              !(
                r.bottom > d.top &&
                r.top < d.bottom &&
                r.right > d.left &&
                r.left < d.right
              )
            );
          }),
          true,
          name,
        );
      }
    },
  );
  await check(
    "Contact validates then opens correctly encoded email draft",
    async () => {
      await open("contact");
      const form = page.locator("form");
      await page.getByRole("button", { name: "Open email draft" }).click();
      assert.equal(await form.evaluate((n) => n.checkValidity()), false);
      await page.locator("[name=name]").fill("Avery & Team");
      await page.locator("[name=email]").fill("invalid");
      await page.locator("[name=message]").fill("React & AI\nCan we talk?");
      assert.equal(await form.evaluate((n) => n.checkValidity()), false);
      await page.locator("[name=email]").fill("avery@example.com");
      const cdp = await context.newCDPSession(page);
      await cdp.send("Page.enable");
      let draft;
      cdp.on("Page.frameRequestedNavigation", (e) => {
        if (e.url.startsWith("mailto:")) draft = e.url;
      });
      await page.getByRole("button", { name: "Open email draft" }).click();
      for (let i = 0; !draft && i < 20; i++) await page.waitForTimeout(80);
      assert.ok(draft);
      const url = new URL(draft);
      assert.equal(url.pathname, "boddawargokul@gmail.com");
      assert.equal(
        url.searchParams.get("subject"),
        "Portfolio enquiry: A role or collaboration",
      );
      assert.match(url.searchParams.get("body"), /React & AI\nCan we talk\?/);
      assert.match(url.searchParams.get("body"), /From: Avery & Team/);
      await cdp.detach();
      return { encodedDraft: true };
    },
  );
  await check("Clipboard rejection exposes manual recovery", async () => {
    await open("contact");
    await page.evaluate(() =>
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: {
          writeText: async () => {
            throw Error("Denied");
          },
        },
      }),
    );
    await page
      .getByRole("button", {
        name: "Copy email address to clipboard",
        exact: true,
      })
      .click();
    await page.getByRole("status").filter({ hasText: "Copy failed" }).waitFor();
  });
  await check("Unknown record and real PDF retain recovery paths", async () => {
    await open("works/not-a-project");
    assert.equal(
      await page
        .getByRole("link", { name: "Return to complete index" })
        .getAttribute("href"),
      "#/works",
    );
    const r = await context.request.get(base + "resume.pdf");
    assert.equal(r.status(), 200);
    assert.equal((await r.body()).subarray(0, 4).toString(), "%PDF");
  });
  await check(
    "Actual WebGL, changing fold, bounded pointer and idle rendering",
    async () => {
      await open();
      assert.equal(
        await page.locator(".folio-webgl canvas").count(),
        0,
        "Scene must not mount behind the initial cover",
      );
      await reveal();
      const first = Number(await surface().getAttribute("data-curvature"));
      await page.evaluate(() => scrollTo(0, 1400));
      await page.waitForTimeout(800);
      const second = Number(await surface().getAttribute("data-curvature"));
      assert.ok(Math.abs(first - second) > 0.015, `${first} => ${second}`);
      const rect = await surface().boundingBox();
      await page.mouse.move(
        rect.x + rect.width * 0.7,
        rect.y + rect.height * 0.5,
      );
      await page.waitForTimeout(1400);
      const idleBefore = await page.evaluate(() => window.__raf);
      await page.waitForTimeout(600);
      const idleAfter = await page.evaluate(() => window.__raf);
      assert.ok(
        idleAfter - idleBefore < 12,
        `Idle RAF ${idleAfter - idleBefore}`,
      );
      return { first, second, idleRAF: idleAfter - idleBefore };
    },
  );
  await check("Flat view can return to working WebGL", async () => {
    await page.getByRole("button", { name: "Use flat view" }).click();
    assert.equal(await page.locator(".folio-webgl canvas").count(), 0);
    assert.equal(await surface().getAttribute("data-renderer"), "static");
    await page.getByRole("button", { name: "Explore depth" }).click();
    await page
      .locator('.intro-product-plane [data-renderer="webgl"]')
      .waitFor();
    assert.equal(await surface().getAttribute("data-failed"), "false");
  });
  await check(
    "Actual context loss reveals original image and keeps lens usable",
    async () => {
      const lost = await page.locator(".folio-webgl canvas").evaluate((c) => {
        const ext = c.getContext("webgl2")?.getExtension("WEBGL_lose_context");
        ext?.loseContext();
        return Boolean(ext);
      });
      assert.equal(lost, true);
      await page.locator('.intro-product-plane [data-failed="true"]').waitFor();
      assert.equal(await surface().getAttribute("data-renderer"), "static");
      assert.equal(
        await surface()
          .locator(".folio-picture img")
          .evaluate((n) => getComputedStyle(n).opacity),
        "1",
      );
      await page
        .getByRole("button", { name: "Engineering", exact: true })
        .click();
      assert.equal(await surface().getAttribute("data-lens"), "engineering");
    },
  );
  for (const mode of ["reduced", "unavailable", "phone"])
    await check(
      `${mode}: static artifact and optional depth remain usable`,
      async () => {
        const c = await browser.newContext({
          viewport: { width: mode === "phone" ? 390 : 1440, height: 900 },
          reducedMotion: mode === "reduced" ? "reduce" : "no-preference",
        });
        if (mode === "unavailable")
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
        await p.locator("main h1").waitFor();
        await p.locator(".intro-product-plane").scrollIntoViewIfNeeded();
        await p.waitForTimeout(500);
        assert.equal(await p.locator(".folio-webgl canvas").count(), 0);
        await p
          .getByRole("button", { name: "Engineering", exact: true })
          .click();
        assert.equal(
          await p
            .locator(".intro-product-plane .folio-surface")
            .getAttribute("data-lens"),
          "engineering",
        );
        if (mode === "phone") {
          await p.getByRole("button", { name: "Explore depth" }).click();
          await p
            .locator('.intro-product-plane [data-renderer="webgl"]')
            .waitFor();
        }
        if (mode === "reduced")
          assert.equal(
            await p
              .locator(".archive-intro-stage")
              .evaluate((n) => getComputedStyle(n).position),
            "relative",
          );
        await c.close();
      },
    );
  await check("No JavaScript still exposes email and résumé", async () => {
    const c = await browser.newContext({ javaScriptEnabled: false });
    const p = await c.newPage();
    await p.goto(base);
    assert.equal(await p.locator('noscript a[href*="resume.pdf"]').count(), 1);
    assert.equal(await p.locator('noscript a[href^="mailto:"]').count(), 1);
    await c.close();
  });
  const axe = await readFile(
    "D:/FreeLance/Nanded-Business-Websites-V3/node_modules/axe-core/axe.min.js",
    "utf8",
  );
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "",
      "works",
      "about",
      "contact",
      "works/enclavia",
      "works/proposal-capture",
      "works/javascript-universe",
    ])
      await check(`axe ${route || "home"} / ${width}px`, async () => {
        await open(route);
        await page.addScriptTag({ content: axe });
        const violations = await page.evaluate(async () => {
          const r = await window.axe.run(document, {
            runOnly: {
              type: "tag",
              values: [
                "wcag2a",
                "wcag2aa",
                "wcag21a",
                "wcag21aa",
                "best-practice",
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
  await check("No uncaught browser errors", () => assert.deepEqual(errors, []));
} catch (error) {
  checks.push({ name: "infrastructure", passed: false, error: error.stack });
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
      axeViolations: accessibility.reduce((s, c) => s + c.violations.length, 0),
    },
    checks,
    accessibility,
    errors,
    limitations: [
      "Chromium automation is not physical-device GPU testing or a full accessibility conformance audit.",
      "Email draft navigation is tested; actual delivery depends on the visitor’s email client.",
    ],
    verdict: failed.length ? "FAIL" : "PASS",
  };
  await writeFile(
    root + "/runtime-evidence.json",
    JSON.stringify(report, null, 2),
  );
  console.log(report.totals);
  console.log(
    failed.length
      ? "VERDICT: FAIL -- see runtime-evidence.json"
      : "VERDICT: PASS",
  );
  process.exitCode = failed.length ? 1 : 0;
}
