import { chromium } from "@playwright/test";
import fs from "node:fs";
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || undefined,
});
try {
  const page = await browser.newPage();
  await page.setContent(
    `<style>@page{size:A5 landscape;margin:0}*{box-sizing:border-box}body{margin:0;font:12px Arial;color:#edf1ed;background:#10151f;-webkit-print-color-adjust:exact;print-color-adjust:exact}.sheet{margin:10mm;border:1px solid #657455;padding:13mm;height:128mm;position:relative;overflow:hidden}small{letter-spacing:3px;color:#c2f67d}h1{font-size:47px;letter-spacing:-3px;margin:16mm 0 3mm}p{max-width:101mm;color:#bdc7d2;line-height:1.6}footer{position:absolute;bottom:11mm;left:13mm;right:13mm;border-top:1px solid #45513f;padding-top:4mm;display:flex;justify-content:space-between}.planet{position:absolute;right:-24mm;top:-25mm;border-radius:50%;border:1px solid #829e67;width:90mm;height:90mm}.ring{position:absolute;right:-36mm;top:-4mm;border:1px solid #829e67;border-radius:50%;width:116mm;height:40mm;transform:rotate(-30deg)}b{color:#c2f67d}</style><main class="sheet"><div class="planet"></div><div class="ring"></div><small>MALLIKARJUN’S UNIVERSE</small><h1>Universe Explorer<b>.</b></h1><small>CERTIFICATE OF COMPLETION</small><p>Awarded for exploring all seven worlds with AIRA and discovering Mallikarjun Mohan Badiger’s education, skills, projects, achievements and startup journey.</p><footer><strong>Mallikarjun Mohan Badiger</strong><span>7 / 7 worlds explored</span></footer></main>`,
  );
  fs.mkdirSync("public/certificates", { recursive: true });
  await page.pdf({
    path: "public/certificates/universe-explorer.pdf",
    printBackground: true,
    preferCSSPageSize: true,
  });
} finally {
  await browser.close();
}
