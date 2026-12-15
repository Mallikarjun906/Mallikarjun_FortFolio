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
  await page.getByRole("button", { name: "Enable sound", exact: true }).click();
  await page.getByRole("button", { name: "Mute sound", exact: true }).click();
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
  await page.getByRole("button", { name: "Fast travel" }).click();
  await page.getByRole("button", { name: "Start guided tour" }).click();
  for (let w = 0; w < 7; w++) {
    const d = page.getByRole("dialog");
    await expect(d).toBeVisible({ timeout: 90000 });
    await expect(d.getByRole("heading", { level: 2 })).toHaveText(worlds[w][0]);
    if (w === 3) {
      await d.getByRole("button", { name: "Next exhibit" }).click();
      await expect(d).toContainText("AIRA Voice Assistant");
    }
    worldFps[worlds[w][0]] = Number(
      await page.locator("canvas").getAttribute("data-render-fps"),
    );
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
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const mobile = await ctx.newPage();
  await mobile.goto(origin);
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
