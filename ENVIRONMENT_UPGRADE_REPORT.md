# Portfolio environment upgrade

## Delivered

The production preview runs at [localhost:5173](http://localhost:5173). Select **Start adventure** to enter the headquarters. Click the framed wall portrait to direct AIRA to it and open the introduction. The same approach-and-inspect interaction works for planets, machines, project scenes and awards.

| Environment | Changes |
| --- | --- |
| Developer Headquarters | Owner-supplied photograph in a wood-and-metal frame, reflection layer, local lighting and professional nameplate. The existing desk has illuminated individual keycaps, programming displays, laptop, mug steam and a task lamp. The wall has a digital clock and event records. |
| Education Galaxy | Four chronologically ordered, individually textured worlds with moons, atmosphere, banded rings and an illuminated timeline. A nebula sky, distant spiral, solar arcs, moving meteor, instanced asteroid belt, satellite and orbital station surround the exhibits. Planet selection opens an explanation and camera close-up. Return to galaxy overview provides a wide view. |
| Technology Laboratory | Six physical stations cover frontend, backend, database, AI, mobile and deployment. Visitors can inspect individual skills and operate local examples of layout changes, token handling, document queries, caching, shape recognition, mobile views and release stages. |
| Project Universe | Nine miniature settings include a service city, voice console, scanner, farm and market, training campus, voting center, event venue, library and product showroom. Named model parts support picking. AIRA offers previous, next, replay and skip. The showroom includes a rotating drone and an exploded motor assembly. |
| Achievement Museum | Marble, timber, metallic trim, ceiling fixtures, glass cases, warm lighting and educational record displays. First prize has a cup, third prizes have bronze medals, and selection and participation use informational plaques. Confetti is limited to prizes. The viewing-angle control rotates the exhibit. |
| AIRA | A mouse click or touch triggers the existing wave reaction. Enabling sound permits local playback of one of three natural recordings. The player checks codec support and suppresses overlapping meows. |

The application uses procedural models, merged geometry by material, instanced asteroids, simplified planet geometry and particle density in economy mode, adaptive resolution and optional shadows. Studio reflections are prefiltered into a local 348,209-byte cube-UV atlas. This avoids compiling the HDR convolution pass during a visit. Each environment loads on demand.

## Protected baseline

The initial Git tree was clean at 0c56dd7634baf1f575bdf1aa6a221c68b3936d1c. Git comparison found identical character model, global stylesheet, original homepage artwork, recruiter page, Startup City and Contact Station source files, package manifest and lockfile. The explorer and scene controller have scoped changes for the requested interactions. Existing movement inputs, jump mechanics, pathfinding and fast-travel destinations continue through their original entry points.

A desktop screenshot comparison at 1180 × 820 with reduced motion and the animated canvas masked found **zero differing pixels** outside the canvas. The portrait assets have matching SHA-256 checksums in the supplied location and the portfolio. The original 1832 × 2448 JPEG is displayed uncropped. Assets and third-party credits are listed in [the license record](public/licenses/environment-assets.md).

## Verification

- Strict TypeScript, ESLint, four Node tests and the Vite production build passed. The scene bundle still produces Vite’s large-chunk advisory.
- Ten browser check groups passed in Edge 159.0.4402.55. These covered homepage rendering, real media playback following a mouse or touchscreen gesture, mute, cooldown, existing movement and jumping, pointer camera rotation, guided navigation, mobile joystick, badges, certificate and résumé downloads, recruiter route isolation and WebGL-disabled fallback.
- The browser suite inspected all 32 upgraded exhibits across the five worlds, operated a sample control in each lab and project scene, tested project narration controls and checked confetti classification for every museum entry.
- Visual inspection confirmed the entire portrait, frame and nameplate fit together beside the About panel. The final camera framing uses the actual perspective field of view.
- The first baseline browser run encountered a timing race between the outgoing and incoming dialogs. The test now waits for the destination heading through the full travel interval. The baseline rerun passed. An early high-quality render also exposed costly runtime reflection preprocessing, which was replaced by the local baked atlas.

## Performance measurements

Short frame-rate samples from the same browser suite at 1180 × 820 with economy graphics appear below. Each value represents the most recent renderer sampling interval when the guided-tour dialog appeared. Loading, shader compilation and travel transitions can affect individual readings.

| World | Baseline FPS | Final tour-entry FPS |
| --- | ---: | ---: |
| Developer Headquarters | 60 | 48 |
| Education Galaxy | 60 | 2 |
| Technology Laboratory | 59 | 60 |
| Project Universe | 59 | 60 |
| Achievement Museum | 60 | 57 |
| Startup City | 60 | 60 |
| Contact Space Station | 60 | 59 |

The baseline and final intro both measured 61 animation-frame callbacks per second. First contentful paint was 2,728 ms before and 3,904 ms in the final run. DOMContentLoaded was 475 ms before and 419 ms afterward. The isolated galaxy entry sample shows a significant transient slowdown on this host. A prior upgraded run sampled 60 FPS during galaxy inspection. These short local runs do not establish sustained performance on physical phones.

### After scene loading

A separate Edge run at 1100 × 800 used economy graphics, waited for the first exhibit interaction to become available, then allowed another 3.5 seconds before collecting five readings per world at 1.1-second intervals.

| World | Measured FPS samples |
| --- | --- |
| Developer Headquarters | 60, 60, 60, 60, 60 |
| Education Galaxy | 60, 60, 60, 60, 60 |
| Technology Laboratory | 60, 60, 60, 60, 60 |
| Project Universe | 59, 60, 49, 60, 60 |
| Achievement Museum | 60, 60, 60, 60, 60 |

The slower galaxy transition is visible in the entry measurement above. All five follow-up samples in that world reached 60 FPS after loading. A separate desktop pointer test clicked the physical portrait in the 3D scene and verified that AIRA approached it and opened the profile panel. The production preview also returned HTTP 200 for the recruiter route.

## Changed files

- Scene integration and controls — src/game/Scene.tsx, src/game/Environment.tsx, src/game/state.ts, src/pages/Explorer.tsx, src/audio.ts.
- Content and inspection — src/data/profile.ts, src/data/exhibitions.ts, src/components/FieldGuide.tsx, src/components/field-guide.css.
- Environments — src/worlds/DeveloperHQ.tsx, EducationGalaxy.tsx, TechnologyLab.tsx, AchievementMuseum.tsx and the new studio modules Objects.tsx, Workspace.tsx, Machines.tsx, Projects.tsx, Honours.tsx and Interiors.tsx.
- Assets — public/environments contains the original portrait, four planet textures, nebula panorama, surface maps and a prefiltered lighting atlas. public/audio contains the three recordings. scripts/bake-reflections.mjs reproduces the atlas from the source HDRI.
- Verification and documentation — tests/browser.mjs, tests/data.test.mjs, public/licenses/environment-assets.md and this report.

## Limitations

Physical iPhone and Android hardware, Safari audio behavior and extended thermal-performance runs were outside the available environment. Some small exhibits use stylized procedural representations. Lighting uses baked environmental reflections, contact shading and selective shadows. Optical depth-of-field postprocessing is omitted to keep the inspection subject clear and limit GPU work.

The only supplied personal photograph was the portrait. The event wall and learning gallery use labeled records. Personal award photographs and certificate scans can replace those records when supplied. The portfolio documents UK RentServe’s founder. Other projects’ individual contributions, production features and verified technology stacks remain undocumented. The demonstrations use local examples, including simulated OCR, classification, authentication, voting and deployment. They do not access production services.

The changes are local and uncommitted. Run npm run dev for development, or npm run build followed by npm run preview for a production preview.
