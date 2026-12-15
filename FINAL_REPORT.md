# Mallikarjun’s Universe delivery report

## Delivery

The local explorer is available at [localhost:5173](http://localhost:5173). The [recruiter portfolio](http://localhost:5173/portfolio) has a separate entry chunk. A verified production build is in `dist`. The workspace started empty, with no Git repository. All project files were created locally. Deployment and remote publication remain under the owner’s control.

## Implemented

- Original orange-and-white AIRA with articulated head, ears, eyes, arms, paws and tail, developer hoodie, backpack and collar. Animation states cover sleeping, waking, stretching, walking, running, jumping, sitting, dancing, celebrating, waving, pointing and idle expressions.
- An illustrated observatory introduction with a live 3D character, camera approach, progressive lighting, dialogue, skip control and quick entry to both experiences.
- Seven independently imported world environments with procedural interactive exhibits. The laboratory exposes individual technologies, the project world contains nine project exhibits, and the museum includes the supplied awards, internship and certifications.
- Keyboard and touch movement, click-to-walk grid pathfinding, camera rotation and follow, jump physics, exhibit collision checks, proximity interaction, portal travel, mini-map and guided exploration.
- Persistent world badges, a hidden developer message, a downloadable PDF completion certificate, optional synthesized audio, day/night lighting, adaptive render resolution and economy graphics. The high-quality setting includes drifting particles and rain in Startup City.
- Recruiter view with all supplied professional material, a Hire Me link, generated résumé PDF, and validated contact draft workflow.
- Self-hosted fonts and illustrations, keyboard-operable dialogs, reduced-motion styling, semantic content, lightweight WebGL fallback, SEO and Open Graph metadata, Person JSON-LD and build-time sitemap.
- Cloudflare Pages and Vercel configuration, licensing notices and local development instructions.

## Verification results

| Check | Result |
| --- | --- |
| npm install and peer compatibility | Installed successfully. React 19.3.1, Fiber 9.8.2, Drei 10.7.9, Three 0.182.0 and Vite 7.3.8 resolved. |
| npm run lint | Passed |
| npm run typecheck | Passed with strict TypeScript |
| npm run test | 4 passed, 0 failed |
| npm run build | Passed. Vite transformed 2,687 modules in the final build. |
| npm run test:browser | All eight browser check groups passed using Microsoft Edge 159.0.4402.55. |
| npm audit --audit-level=low | 0 reported vulnerabilities |
| Responsive layout | Both routes had zero horizontal overflow at 320, 390, 768, 1024 and 1440 CSS pixels. |
| Keyboard focus | Tab entered the native world-atlas dialog. Escape restored focus to its opener. |

Browser coverage included intro rendering, intro skip, sound, graphics settings, moving and jumping, camera drag, automatic approach, E interaction, all seven guided destinations, project browsing, badge persistence, PDF certificate download, virtual joystick movement, mobile jump, recruiter-route network isolation, résumé PDF signature, invalid contact input, draft download and a browser launched with WebGL disabled.

An early guided-tour run found an entry position inside a laboratory exhibit. The spawn position now clears all exhibits. A regression test checks that invariant in every world.

## Measured performance

One final local production-preview run in headless Edge at 1180 × 820 reported DOMContentLoaded at **171 ms** and first contentful paint at **2,144 ms**. The introduction averaged **61 requestAnimationFrame callbacks per second** over a short sample. The following figures are individual one-second React Three Fiber frame-rate samples taken during the tour, after the browser suite selected economy graphics.

| World | Sample FPS |
| --- | ---: |
| Developer Headquarters | 60 |
| Education Galaxy | 60 |
| Technology Laboratory | 56 |
| Project Universe | 60 |
| Achievement Museum | 60 |
| Startup City | 60 |
| Contact Space Station | 60 |

The production directory contains 44 files totaling 2,605,173 bytes. The WebGL scene bundle is 909.46 kB minified, 248.11 kB gzipped, and triggers Vite’s large-chunk warning. The recruiter browser test observed zero requests for explorer, environment or scene JavaScript. Geometry is generated in the browser, so the site has no character-model downloads.

The samples cover a local machine, a short time window and one browser engine. Network deployment, sustained thermal performance, physical iPhones, Android phones and Safari require device testing.

## Personal material and limitations

The supplied profile is the source for the generated PDF résumé. The owner’s original résumé, email address, GitHub and LinkedIn URLs, project screenshots, repository/demo URLs, most project statuses, confirmed project stacks and completed feature lists were unavailable. The site labels missing information. Add it in `src/data/profile.ts`. The contact form currently produces an enquiry file. Configuring an email address changes it to an email draft that the visitor can send.

The introduction uses an original illustrated background with a separately rendered live character. The explorable worlds use stylized procedural models and lightweight collision bounds. Background architecture is scenery. The illustrated thumbnails describe environments. Supplied application screenshots can be added independently. Certificates inside the museum are stylized representations. The adventure-completion certificate is a portfolio souvenir.

The application uses static hosting, local progress storage and browser-generated audio. It requires no credentials. The package audit reflects advisories available at verification time. A production domain is needed for final public sitemap and sharing URLs.

## Commands and hosting

```sh
npm install
npm run dev
npm run lint
npm run typecheck
npm run test
npm run build
npm run preview
```

For browser verification, install Chromium with `npx playwright install chromium`, then run `npm run test:browser`. With installed Microsoft Edge on Windows, use `$env:BROWSER_CHANNEL='msedge'` before that command. Use Node 24.12+ or 26.

On Cloudflare Pages or Vercel, use the Vite preset, `npm run build` and output directory `dist`. Set `SITE_URL` to the canonical origin in the build environment. Hosting-specific fallback origins and routing behavior are documented in [README.md](README.md).

## Created files

| Location | Files |
| --- | --- |
| Project root | package.json, package-lock.json, index.html, vite.config.ts, tsconfig.json, eslint.config.js, vercel.json, .env.example, .gitignore |
| Documentation | IMPLEMENTATION_PLAN.md, README.md, FINAL_REPORT.md, ASSET_LICENSES.md |
| src | main.tsx, audio.ts |
| src/pages | Explorer.tsx, Portfolio.tsx |
| src/components | Common.tsx, Content.tsx |
| src/characters | AiraCat.tsx |
| src/game | Scene.tsx, Environment.tsx, Atmosphere.tsx, state.ts |
| src/worlds | DeveloperHQ.tsx, EducationGalaxy.tsx, TechnologyLab.tsx, ProjectUniverse.tsx, AchievementMuseum.tsx, StartupCity.tsx, ContactStation.tsx, Exhibit.tsx, architecture.tsx |
| src/data and src/styles | profile.ts, site.css |
| public | orbit.svg, robots.txt, _redirects, _headers |
| public/images | headquarters.webp and world-0.webp through world-6.webp |
| public/resume and public/certificates | mallikarjun-badiger.pdf, universe-explorer.pdf |
| public/licenses | inter.txt, space-grotesk.txt, lucide.txt |
| scripts | sitemap.mjs, resume.mjs, certificate.mjs |
| tests | data.test.mjs, browser.mjs |
| Generated output | dist contains the deployable build, generated third-party notice and sitemap. node_modules contains installed dependencies. |
