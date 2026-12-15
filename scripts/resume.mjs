import { chromium } from "@playwright/test";
import fs from "node:fs";
import {
  profile,
  awards,
  education,
  training,
  skills,
  projects,
  startup,
} from "../src/data/profile.ts";
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || undefined,
});
try {
  const page = await browser.newPage();
  const esc = (s) =>
    s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const list = (items) =>
    items
      .map(([a, b]) => "<li><b>" + esc(a) + "</b> — " + esc(b) + "</li>")
      .join("");
  await page.setContent(
    "<style>@page{size:A4;margin:16mm}body{font:11px/1.5 Arial;color:#202838}h1{font-size:30px;letter-spacing:-1px;margin:0}h2{font-size:16px;margin:14px 0 4px;border-bottom:1px solid #bbc5bd}ul{margin:0;padding-left:16px}p{margin:4px 0}</style><h1>" +
      esc(profile.name) +
      "</h1><p>" +
      esc(profile.title) +
      "</p><h2>Profile</h2><p>" +
      esc(profile.about) +
      "</p><h2>Education</h2><ul>" +
      list(education) +
      "</ul><h2>Technical skills</h2>" +
      Object.entries(skills)
        .map(
          ([k, v]) =>
            "<p><b>" +
            esc(k) +
            "</b> — " +
            Object.keys(v).map(esc).join(", ") +
            "</p>",
        )
        .join("") +
      "<h2>Projects</h2><p>" +
      projects.map((p) => esc(p.name)).join(" · ") +
      "</p><h2>Internship and certifications</h2><ul>" +
      list(training) +
      "</ul><h2>Hackathon achievements</h2><ul>" +
      list(awards) +
      "</ul><h2>UK RentServe — Namma Uttara Karnataka</h2><p>" +
      esc(startup[0][1]) +
      "</p>",
  );
  fs.mkdirSync("public/resume", { recursive: true });
  await page.pdf({
    path: "public/resume/mallikarjun-badiger.pdf",
    preferCSSPageSize: true,
  });
} finally {
  await browser.close();
}
