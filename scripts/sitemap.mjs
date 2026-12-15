import fs from "node:fs";
const origin =
  process.env.SITE_URL ||
  process.env.CF_PAGES_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "http://localhost:5173");
const base = new URL(origin).origin;
fs.writeFileSync(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    ["/", "/portfolio"]
      .map((path) => "<url><loc>" + base + path + "</loc></url>")
      .join("") +
    "</urlset>",
);
fs.appendFileSync("dist/robots.txt", "\nSitemap: " + base + "/sitemap.xml\n");
const html = fs
  .readFileSync("dist/index.html", "utf8")
  .replace(
    'content="/images/headquarters.webp"',
    'content="' + base + '/images/headquarters.webp"',
  );
fs.writeFileSync("dist/index.html", html);
