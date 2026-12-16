import { chromium, expect } from "@playwright/test";
import { spawn } from "node:child_process";
import { setTimeout as wait } from "node:timers/promises";
import { worlds } from "../src/data/profile.ts";
import fs from "node:fs";
const origin = "http://127.0.0.1:4197";
const server = spawn(
  process.execPath,
  [
    "node_modules/vite/bin/vite.js",
    "preview",
    "--host",
    "127.0.0.1",
    "--port",
    "4197",
    "--strictPort",
  ],
  { stdio: "pipe", windowsHide: true },
);
let browser, disabled;
const worldFps = {};
const report = [],
  asserted = (s) => {
    report.push(s);
    console.log("PASS", s);
  };
async function checkMeow(page, touch = false) {
  await page.evaluate(() => {
    window.meowPlays = [];
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      const result = play.call(this);
      result.then(
        () => window.meowPlays.push(this.currentSrc),
        () => {},
      );
      return result;
    };
  });
  const canvas = page.locator(".catScene canvas");
  await canvas.waitFor();
  const tap = async () => {
    const r = await canvas.boundingBox();
    const x = r.x + r.width * 0.5,
      y = r.y + r.height * 0.45;
    if (touch) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
  };
  await tap();
  await expect.poll(() => page.evaluate(() => window.meowPlays.length)).toBe(0);
  await page.getByRole("button", { name: "Enable sound", exact: true }).click();
  await page.waitForTimeout(1150);
  await tap();
  await expect
    .poll(() => page.evaluate(() => window.meowPlays.length), {
      timeout: 15000,
    })
    .toBe(1);
  await tap();
  await page.waitForTimeout(150);
  await expect.poll(() => page.evaluate(() => window.meowPlays.length)).toBe(1);
  await page.getByRole("button", { name: "Mute sound", exact: true }).click();
}
const options = {
  channel: process.env.BROWSER_CHANNEL || undefined,
  args: ["--enable-unsafe-swiftshader"],
};
try {
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(origin)).ok) break;
    } catch {}
    await wait(250);
  }
  browser = await chromium.launch(options);
  const page = await browser.newPage({
    viewport: { width: 1180, height: 820 },
  });
  page.setDefaultTimeout(45000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error" && msg.text().includes("Shader Error"))
      errors.push(msg.text());
  });
  await page.goto(origin);
  await expect(
    page.getByRole("heading", { name: "Mallikarjun’s Universe." }),
  ).toBeVisible();
  await page.waitForFunction(
    () => document.querySelector(".sr")?.textContent === "Scene ready",
  );
  asserted("Intro and WebGL character render");
  const timings = await page.evaluate(() => ({
    firstContentfulPaintMs: Math.round(
      performance.getEntriesByName("first-contentful-paint")[0]?.startTime || 0,
    ),
    domContentLoadedMs: Math.round(
      performance.getEntriesByType("navigation")[0].domContentLoadedEventEnd,
    ),
  }));
  const fps = await page.evaluate(
    () =>
      new Promise((resolve) => {
        let frames = 0;
        const start = performance.now();
        function f(now) {
          frames++;
          if (now - start >= 1600)
            resolve(Math.round((frames * 1000) / (now - start)));
          else requestAnimationFrame(f);
        }
        requestAnimationFrame(f);
      }),
  );
  await page.getByRole("button", { name: "Skip intro" }).click();
  await checkMeow(page);
  asserted("AIRA mouse meow, mute and repeat-click cooldown");
  await page.getByRole("button", { name: "Graphics settings" }).click();
  await page.getByRole("button", { name: /Environment/ }).click();
  await page.getByRole("button", { name: /Graphics quality/ }).click();
  await page.keyboard.press("Escape");
  await expect(page.locator(".hero")).toHaveClass(/day/);
  asserted("Skip, audio, graphics, day mode and Escape dismissal");
  await page.getByRole("button", { name: "Start adventure" }).click();
  await page.waitForSelector("#playerDot[data-pose]");
  await page.waitForSelector(".interact kbd");
  await page.keyboard.press("e");
  await expect(page.getByRole("dialog")).toContainText(
    "Mallikarjun Mohan Badiger",
  );
  await page.keyboard.press("Escape");
  const dot = page.locator("#playerDot");
  const before = await dot.getAttribute("style");
  await page.keyboard.down("Shift");
  await page.keyboard.down("ArrowRight");
  await page.waitForTimeout(500);
  await page.keyboard.up("ArrowRight");
  await page.keyboard.up("Shift");
  await expect(dot).not.toHaveAttribute("style", before);
  await page.keyboard.press("Space");
  await page.waitForFunction(
    () => Number(document.getElementById("playerDot").dataset.height) > 0.01,
  );
  const canvas = await page.locator("canvas").boundingBox();
  const heading = await dot.getAttribute("data-heading");
  await page.mouse.move(
    canvas.x + canvas.width * 0.5,
    canvas.y + canvas.height * 0.6,
  );
  await page.mouse.down();
  await page.mouse.move(
    canvas.x + canvas.width * 0.57,
    canvas.y + canvas.height * 0.6,
    { steps: 5 },
  );
  await page.mouse.up();
  await expect(dot).not.toHaveAttribute("data-heading", heading);
  asserted(
    "Automatic walking, proximity interaction, keyboard movement, jump and camera rotation",
  );
  const viewSwitch = page.getByRole("button", { name: "AIRA’s view" });
  await viewSwitch.click();
  await expect(dot).toHaveAttribute("data-view", "eyes");
  const startYaw = Number(await dot.getAttribute("data-heading"));
  await page.keyboard.down("j");
  try {
    await page.waitForFunction(
      (y) =>
        Number(document.querySelector("#playerDot").dataset.heading) - y >
        2 * Math.PI,
      startYaw,
      { timeout: 18000 },
    );
  } finally {
    await page.keyboard.up("j");
  }
  await page.mouse.move(
    canvas.x + canvas.width * 0.55,
    canvas.y + canvas.height * 0.52,
  );
  await page.mouse.down();
  await page.mouse.move(
    canvas.x + canvas.width * 0.59,
    canvas.y + canvas.height * 0.37,
    { steps: 6 },
  );
  await page.mouse.up();
  await expect
    .poll(async () => Number(await dot.getAttribute("data-pitch")))
    .toBeGreaterThan(0.1);
  await viewSwitch.click();
  await expect(dot).toHaveAttribute("data-view", "follow");
  await page.locator(".worldCard").nth(1).click();
  await page.waitForSelector(".flightHint");
  await page.keyboard.down("w");
  await page.keyboard.down("Space");
  try {
    await expect
      .poll(async () => Number(await dot.getAttribute("data-height")))
      .toBeGreaterThan(2);
  } finally {
    await page.keyboard.up("Space");
    await page.keyboard.up("w");
  }
  await expect(dot).toHaveAttribute("data-pose", "sit");
  await page.keyboard.down("c");
  try {
    await expect
      .poll(async () => Number(await dot.getAttribute("data-height")))
      .toBeLessThan(1.3);
  } finally {
    await page.keyboard.up("c");
  }
  asserted(
    "Full-turn cat-eye camera, pitch, camera switch, piloted ascent and descent",
  );
  await page.getByRole("button", { name: "Fast travel" }).click();
  await page.getByRole("button", { name: "Start guided tour" }).click();
  for (let w = 0; w < 7; w++) {
    const d = page.getByRole("dialog");
    await expect(d).toBeVisible({ timeout: 90000 });
    await expect(d.getByRole("heading", { level: 2 })).toHaveText(
      worlds[w][0],
      { timeout: 90000 },
    );
    worldFps[worlds[w][0]] = Number(
      await page.locator("canvas").getAttribute("data-render-fps"),
    );
    if (w < 5) {
      await expect(d.locator(".fieldGuide")).toBeVisible({ timeout: 30000 });
      const count = [2, 4, 6, 9, 11][w];
      for (let i = 0; i < count; i++) {
        if (i)
          await d
            .getByRole("button", { name: "Next exhibit", exact: true })
            .click();
        await expect(d.locator(".fieldGuide blockquote")).not.toBeEmpty();
        if (w === 0 && i === 1) {
          await expect(d).toContainText("That's Mallikarjun");
          if (process.env.QA_SCREENSHOTS) {
            await page.waitForTimeout(1400);
            await page.screenshot({
              path: process.env.TEMP + "/upgrade-hq.png",
            });
          }
        }
        if (w === 2 || w === 3) {
          const buttons = d.locator(".simulator .simOptions button");
          await buttons.last().click();
          await expect(d.locator("output")).not.toHaveText(
            "Select an operation to run the sample.",
          );
        }
        if (w === 3) {
          await d.getByRole("button", { name: "Next", exact: true }).click();
          await d.getByRole("button", { name: "Replay", exact: true }).click();
        }
        if (w === 4) {
          await expect(d.locator(".confetti")).toHaveCount(i < 3 ? 1 : 0);
          await d.getByRole("slider").fill("65");
        }
      }
    }
    console.log("World discovered:", worlds[w][0]);
    await d
      .getByRole("button", {
        name: w === 6 ? "Exploration log" : "Next world",
        exact: true,
      })
      .click();
  }
  const cert = page.waitForEvent("download");
  await page
    .getByRole("link", { name: "Download completion certificate" })
    .click();
  await cert;
  asserted(
    "Guided travel through all seven worlds, project exhibit, badges and completion certificate",
  );
  await page.keyboard.press("Escape");
  await page.reload();
  await expect(
    page.getByRole("button", { name: "7 / 7 explored" }),
  ).toBeVisible();
  await page.close();
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const mobile = await ctx.newPage();
  await mobile.goto(origin);
  await mobile.waitForFunction(
    () => document.querySelector(".sr")?.textContent === "Scene ready",
  );
  await checkMeow(mobile, true);
  asserted("AIRA touch meow and cooldown");
  await expect(
    mobile.getByRole("button", { name: "Start adventure" }),
  ).toBeVisible();
  await mobile.getByRole("button", { name: "Start adventure" }).click();
  await mobile.waitForSelector("#playerDot[data-pose]");
  await expect(
    mobile.getByRole("button", { name: "Movement joystick" }),
  ).toBeVisible();
  const joystick = await mobile
    .getByRole("button", { name: "Movement joystick" })
    .boundingBox();
  const oldPos = await mobile.locator("#playerDot").getAttribute("style");
  await mobile.mouse.move(joystick.x + 31, joystick.y + 31);
  await mobile.mouse.down();
  await mobile.mouse.move(joystick.x + 55, joystick.y + 31);
  await mobile.waitForTimeout(500);
  await mobile.mouse.up();
  await expect(mobile.locator("#playerDot")).not.toHaveAttribute(
    "style",
    oldPos,
  );
  await mobile.getByRole("button", { name: "Jump", exact: true }).click();
  await mobile.waitForFunction(
    () => Number(document.getElementById("playerDot").dataset.height) > 0,
  );
  await expect
    .poll(() =>
      mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    )
    .toBe(true);
  await mobile.locator(".worldCard").nth(1).tap();
  await mobile.getByRole("button", { name: "Rise", exact: true }).tap();
  const md = mobile.locator("#playerDot");
  await expect
    .poll(async () => Number(await md.getAttribute("data-height")))
    .toBeGreaterThan(1.6);
  await mobile.getByRole("button", { name: "Descend", exact: true }).tap();
  await expect
    .poll(async () => Number(await md.getAttribute("data-height")))
    .toBeLessThan(1.4);
  await mobile.getByRole("button", { name: "AIRA’s view" }).tap();
  await expect(md).toHaveAttribute("data-view", "eyes");
  asserted("Mobile pod altitude controls and cat-eye view");
  await ctx.close();
  asserted("Mobile viewport, joystick, jump control and horizontal overflow");
  const recruiter = await browser.newPage();
  const req = [];
  recruiter.on("request", (r) => req.push(r.url()));
  await recruiter.goto(origin + "/portfolio");
  await recruiter.getByRole("link", { name: "Hire Me" }).click();
  await expect(recruiter.getByLabel("Your name")).toBeVisible();
  const resume = await recruiter.request.get(
    origin + "/resume/mallikarjun-badiger.pdf",
  );
  if (!(await resume.body()).subarray(0, 4).equals(Buffer.from("%PDF")))
    throw Error("Invalid PDF");
  await recruiter.getByRole("button", { name: "Download enquiry" }).click();
  await expect(recruiter.locator("input:invalid").first()).toBeVisible();
  await recruiter.getByLabel("Your name").fill("Test Visitor");
  await recruiter.getByLabel("Your email").fill("visitor@example.com");
  await recruiter
    .getByLabel("Message", { exact: true })
    .fill("Project collaboration enquiry.");
  const draft = recruiter.waitForEvent("download");
  await recruiter.getByRole("button", { name: "Download enquiry" }).click();
  await draft;
  if (req.some((u) => /assets\/(Scene|Environment|Explorer)-/.test(u)))
    throw Error("Recruiter route loaded WebGL code");
  asserted(
    "Recruiter route isolation, valid résumé PDF, form validation and honest draft download",
  );
  disabled = await chromium.launch({ ...options, args: ["--disable-webgl"] });
  const fallback = await disabled.newPage();
  await fallback.goto(origin);
  await expect(
    fallback.getByRole("link", { name: "Open lightweight portfolio" }),
  ).toBeVisible({ timeout: 30000 });
  await fallback
    .getByRole("link", { name: "Open lightweight portfolio" })
    .click();
  await expect(fallback.getByRole("link", { name: "Hire Me" })).toBeVisible();
  asserted("WebGL-disabled fallback");
  if (errors.length) throw Error(errors.join("\n"));
  console.log(
    JSON.stringify(
      {
        browser: browser.version(),
        viewport: "1180x820",
        introRafFps: fps,
        worldFps,
        ...timings,
        passed: report,
      },
      null,
      2,
    ),
  );
} finally {
  await disabled?.close();
  await browser?.close();
  server.kill();
  if (!fs.existsSync("dist/index.html"))
    console.error("Build first with npm run build");
}
