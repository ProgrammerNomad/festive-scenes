import { chromium } from "@playwright/test";
import { spawn } from "node:child_process";
import { preview } from "vite";
import assert from "node:assert/strict";
import { setTimeout as wait } from "node:timers/promises";
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL });
for (const name of ["vue", "nuxt", "angular", "svelte", "kit"]) {
  let server, child;
  const base = "http://127.0.0.1:4569";
  try {
    if (["nuxt", "kit"].includes(name)) {
      child = spawn(
        process.execPath,
        [name === "kit" ? "build/index.js" : ".output/server/index.mjs"],
        {
          cwd: name,
          env: { ...process.env, HOST: "127.0.0.1", PORT: "4569" },
          windowsHide: true,
        },
      );
      for (let i = 0; i < 60; i++) {
        try {
          if ((await fetch(base)).ok) break;
        } catch {}
        await wait(100);
      }
    } else
      server = await preview({
        configFile: false,
        root: name,
        preview: { port: 4569, host: "127.0.0.1", strictPort: true },
      });
    const page = await browser.newPage({
      viewport: { width: 375, height: 800 },
      isMobile: true,
      hasTouch: true,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (/hydration|error/i.test(m.text()))
        errors.push(m.text().slice(0, 200));
    });
    page.setDefaultTimeout(4000);
    await page.goto(base);
    const picker = page.locator("#preview-season");
    const patch = (detail) =>
      page.evaluate(
        (detail) => window.dispatchEvent(new CustomEvent("widget", { detail })),
        detail,
      );
    const scene = (id) => page.locator('[data-scene="' + id + '"]');
    const particles = page.locator("[data-reactions] i");
    await picker.waitFor();
    await patch({ scene: "invalid-scene" });
    await picker.waitFor({ state: "detached" });
    assert.equal(await page.locator("[data-scene],canvas").count(), 0);
    await patch({ scene: "diwali" });
    await picker.waitFor();
    for (const dark of [false, true]) {
      await patch({ dark });
      const ids = await picker
        .locator("optgroup option")
        .evaluateAll((nodes) => nodes.map((o) => o.value));
      assert.equal(ids.length, 65);
      for (const id of ids) {
        await picker.selectOption(id);
        await scene(id).waitFor();
        assert.equal(await scene(id).getAttribute("data-dark"), String(dark));
      }
      for (const width of [320, 375, 768, 1440]) {
        await page.setViewportSize({ width, height: 800 });
        await picker.selectOption("holi");
        await scene("holi").waitFor();
        assert.equal(
          await page.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          ),
          0,
        );
        const box = await scene("holi").boundingBox();
        const x = box.x + box.width / 2,
          y = box.y + box.height * 0.66;
        if (width < 600) await page.touchscreen.tap(x, y);
        else await page.mouse.move(x, y);
        await particles.first().waitFor({ state: "attached" });
        assert.ok((await particles.count()) <= 44);
      }
    }
    await patch({ demo: false, interactive: false, pageEffects: false });
    await picker.waitFor({ state: "detached" });
    await scene("diwali").waitFor();
    assert.equal(await page.locator("canvas,[data-reactions]").count(), 0);
    await patch({ interactive: true, scene: "onam" });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await scene("onam").waitFor();
    await page.mouse.move(500, 120);
    assert.equal(await particles.count(), 0);
    await patch({ enabled: false });
    await page.locator("[data-scene]").waitFor({ state: "detached" });
    await patch({ enabled: true });
    await scene("onam").waitFor();
    await page.evaluate(() => window.dispatchEvent(new Event("unmount")));
    await page.locator("[data-scene]").waitFor({ state: "detached" });
    assert.deepEqual(errors, []);
    console.log(name, "PASS");
    await page.close();
  } catch (e) {
    console.error(name, e.message.slice(0, 340));
    process.exitCode = 1;
  } finally {
    if (child) {
      child.kill();
      await wait(250);
    }
    if (server) await server.close();
  }
}
await browser.close();
