import { chromium } from "@playwright/test";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const server = createServer(async (req, res) => {
  const file = req.url.slice(1);
  if (
    !/^(browser\.html|index\.html|gallery\.js|gallery\.css|browser\.js|index\.css)$/.test(
      file,
    )
  ) {
    res.writeHead(404).end();
    return;
  }
  res.setHeader(
    "Content-Type",
    file.endsWith("js")
      ? "text/javascript"
      : file.endsWith("css")
        ? "text/css"
        : "text/html",
  );
  res.end(await readFile("demo/" + file));
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const host = "http://127.0.0.1:" + server.address().port;
let browser;
try {
  browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL });
  for (const target of [
    host + "/browser.html",
    host + "/index.html",
    process.env.SCENE_SITE,
  ].filter(Boolean)) {
    const page = await browser.newPage({
      viewport: { width: 375, height: 850 },
      isMobile: true,
      hasTouch: true,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.setDefaultTimeout(9000);
    await page.goto(target, { waitUntil: "domcontentloaded", timeout: 30000 });
    const checkBottom = async () => {
      const box = await page.locator("[data-scene]").boundingBox();
      assert.ok(Math.abs(box.y + box.height - 850) < 3, JSON.stringify(box));
    };
    const picker = page.locator("#preview-season");
    await picker.waitFor();
    if (
      target === process.env.SCENE_SITE &&
      target.includes("#winter-preview")
    ) {
      await page.waitForFunction(
        () =>
          document.querySelector("#preview-season").getBoundingClientRect()
            .top < innerHeight,
      );
    }
    const ids = await picker
      .locator('optgroup:not([label*="India"]) option')
      .evaluateAll((nodes) => nodes.map((o) => o.value));
    assert.equal(ids.length, 65);
    for (const width of [320, 375, 768, 1440]) {
      await page.setViewportSize({ width, height: 850 });
      for (const id of width === 375
        ? ids
        : ["christmas", "newyear", "diwali", "onam"]) {
        await picker.selectOption(id);
        await page.locator('[data-scene="' + id + '"]').waitFor();
      }
      await picker.scrollIntoViewIfNeeded();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      assert.ok(
        overflow <= 1,
        target + " overflow " + overflow + " at " + width,
      );
      if (
        process.env.CAPTURE &&
        target === process.env.SCENE_SITE &&
        width === 375
      ) {
        await picker.selectOption("onam");
        await page.locator('[data-scene="onam"]').waitFor();
        await page.evaluate(() =>
          scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
        );
        await page.waitForTimeout(300);
        await checkBottom();
        await page.screenshot({ path: process.env.CAPTURE });
      }
    }
    await page.getByRole("button", { name: "Next scene", exact: true }).click();
    assert.notEqual(await picker.inputValue(), "onam");
    await page
      .getByRole("button", { name: "Previous scene", exact: true })
      .click();
    assert.equal(await picker.inputValue(), "onam");
    await page.getByRole("button", { name: "Replay", exact: true }).click();
    await picker.selectOption("off");
    await page.locator("[data-scene]").waitFor({ state: "detached" });
    await picker.selectOption("diwali");
    await page.locator('[data-scene="diwali"]').waitFor();
    if (target.endsWith("/browser.html")) {
      await page.evaluate(async () => {
        const { mountFestiveScenes } = await import("/browser.js");
        const el = document.createElement("div");
        const instance = mountFestiveScenes(el, {
          scene: "bad-id",
          pageEffects: false,
        });
        if (el.childElementCount) throw Error("Invalid scene rendered");
        instance.update({ scene: "onam" });
        if (!el.querySelector('[data-scene="onam"]'))
          throw Error("Recovery failed");
        instance.update({ scene: "bad-id" });
        if (el.childElementCount)
          throw Error("Stale content after invalid update");
        instance.destroy();
      });
      await page.locator("#preview").click();
      await picker.waitFor({ state: "detached" });
      await page.locator('[data-scene="onam"]').waitFor();
      await page.locator("#enable").click();
      await page.locator("[data-scene]").waitFor({ state: "detached" });
      await page.locator("#enable").click();
      await page.locator('[data-scene="onam"]').waitFor();
    }
    if (target === process.env.SCENE_SITE) {
      const reactions = page.locator('[data-reactions="diwali"]');
      const interaction = page.getByRole("checkbox", {
        name: "Pointer effects",
      });
      await interaction.uncheck();
      await reactions.waitFor({ state: "detached" });
      await interaction.check();
      await reactions.waitFor({ state: "attached" });
      await page.locator('[data-scene="diwali"]').scrollIntoViewIfNeeded();
      const rect = await reactions.boundingBox();
      await page.mouse.move(
        rect.x + rect.width / 2,
        rect.y + rect.height * 0.6,
      );
      await reactions.locator("i").first().waitFor({ state: "attached" });
      const toggle = page
        .locator('button[aria-label="Toggle dark mode"]:visible')
        .first();
      await toggle.click();
      await page.locator('[data-scene="diwali"][data-dark="true"]').waitFor();
      await page.setViewportSize({ width: 375, height: 850 });
      await page.evaluate(() =>
        scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
      );
      await page.waitForTimeout(450);
      await checkBottom();
      const mobile = await reactions.boundingBox();
      await page.touchscreen.tap(
        mobile.width / 2,
        mobile.y + mobile.height * 0.6,
      );
      await reactions.locator("i").first().waitFor({ state: "attached" });
      if (process.env.CAPTURE)
        await page.screenshot({
          path: process.env.CAPTURE.replace(".png", "-dark.png"),
        });
      await page
        .getByRole("button", { name: "Turn off seasonal effects" })
        .click();
      await page.locator("[data-scene]").waitFor({ state: "detached" });
      await page
        .getByRole("button", { name: "Turn on seasonal effects" })
        .click();
      await page.locator("[data-scene]").waitFor();
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.locator("[data-scene]").waitFor({ state: "detached" });
    }
    assert.deepEqual(errors, []);
    console.log(target, "65 scenes, four widths, preview controls passed");
    await page.close();
  }
} finally {
  await browser?.close();
  server.close();
}
