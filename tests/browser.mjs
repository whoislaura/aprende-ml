import { chromium } from "playwright";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
const exe = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browser = await chromium.launch(
  existsSync(exe) ? { executablePath: exe } : {},
);
const errors = [];
const url = "http://127.0.0.1:5173/";
try {
  assert.ok((await fetch(url)).ok);
  await Promise.all(
    [
      [1440, 900],
      [768, 1024],
      [390, 844],
    ].map(async ([width, height]) => {
      const p = await browser.newPage({
        viewport: { width, height },
        hasTouch: width < 800,
        isMobile: width < 800,
      });
      p.setDefaultTimeout(8000);
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      });
      const one = (s) => p.locator(s).first();
      const shot = async (name, fullPage = false) =>
        p.screenshot({
          path: "capturas/" + name + "-" + width + ".jpg",
          quality: 89,
          fullPage,
        });
      const click = async (s) => one(s).click();
      await p.goto(url, { waitUntil: "networkidle" });
      await p.waitForTimeout(950);
      console.log(width, await one(".actions").boundingBox());
      await shot("inicio");
      await shot("web", true);
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
      if (width > 1000) {
        await one("figure").hover({ position: { x: 75, y: 200 } });
        await p.waitForTimeout(350);
        assert.notEqual(
          await one(".tilt").evaluate((x) => getComputedStyle(x).transform),
          "none",
        );
        await p.mouse.move(0, 0);
      }
      if (width !== 1440) await p.emulateMedia({ reducedMotion: "reduce" });
      if (width < 500) {
        await one(".menu").tap();
        await one("nav a").tap();
      } else await click(".actions .link");
      await p.waitForTimeout(800);
      assert.ok(p.url().endsWith("#laboratorio"));
      await click(".orange");
      await p.waitForTimeout(830);
      await click(".orange");
      const state = () => one(".plot svg").innerHTML();
      const paused = await state();
      await p.waitForTimeout(810);
      assert.equal(await state(), paused);
      await shot("pausa");
      await click(".orange");
      await p.waitForTimeout(280);
      await click(".tools button:nth-child(2)");
      const neutral = await state();
      await click(".orange");
      await p.waitForTimeout(120);
      await click(".orange");
      await click(".tools button:last-child");
      assert.notEqual(neutral, await state());
      await click(".orange");
      await p
        .getByText("Tres grupos, sin etiquetas")
        .waitFor({ timeout: 25000 });
      await shot("resultado");
      for (const btn of await p.locator(".row button").all()) {
        await btn.click();
        assert.equal(await btn.getAttribute("aria-expanded"), "true");
      }
      await one(".contents").scrollIntoViewIfNeeded();
      await shot("indice");
      const sample = one(".contents .button");
      await sample.focus();
      await p.keyboard.press("Enter");
      await one("dialog").waitFor();
      assert.equal(await p.locator("dialog .button").count(), 2);
      await p.waitForTimeout(320);
      await shot("muestra");
      await p.keyboard.press("Escape");
      assert.ok(await sample.evaluate((el) => el === document.activeElement));
      await click(".actions .button");
      await p.waitForTimeout(1100);
      const select = one("select");
      await select.selectOption("México");
      await click(".formats button:nth-child(2)");
      assert.match(await one(".buy a").getAttribute("href"), /amazon.com.mx/);
      await p.waitForTimeout(400);
      await shot("papel");
      await select.selectOption("otro");
      assert.equal(await p.locator(".formats").count(), 0);
      assert.match(await one(".buy a").getAttribute("href"), /leanpub/);
      await select.selectOption("Estados Unidos");
      await click(".formats button:nth-child(2)");
      assert.match(await one(".buy a").getAttribute("href"), /amazon.com\//);
      await click(".formats button");
      await click("footer a:last-child");
      console.log("OK", width);
    }),
  );
  assert.deepEqual(errors, []);
} finally {
  console.log(errors);
  await browser.close();
}
