import { Assembly, type Build } from "./studio/Objects";

// The open cockpit keeps AIRA visible above the rim. Local +Z is the bow.
const build: Build = (s) => {
  s.ball([0, -0.12, 0], [0.9, 0.28, 1.07], "#62768a", 0.65);
  s.ball([0, -0.04, 0.21], [0.75, 0.2, 0.93], "#d4ddd9", 0.5);
  s.tube([0, 0.035, 0], 0.56, 0.52, 0.12, "#344752", 0.48);
  s.hoop([0, 0.105, 0], 0.55, 0.042, "#bba46f", [Math.PI / 2, 0, 0]);
  s.round([0, 0.15, -0.39], [0.54, 0.38, 0.13], "#56616d", 0.06);
  s.screen([0, 0.22, 0.54], 0.46, 0.18, "AIRA / NAV", ["ORBITAL FLIGHT"]);
  for (const side of [-1, 1]) {
    const x = side * 0.73;
    s.rod([side * 0.45, -0.08, 0.15], [x, -0.12, -0.05], 0.085, "#86959d");
    s.tube([x, -0.12, -0.13], 0.19, 0.2, 0.88, "#a9b7be", 0.75, [
      Math.PI / 2,
      0,
      0,
    ]);
    s.hoop([x, -0.12, -0.57], 0.16, 0.038, "#4e657a");
    s.group(
      [x, -0.12, -0.62],
      () => {
        s.ball([0, 0, -0.12], [0.12, 0.12, 0.3], "#72ddeb");
        s.box(
          [0, 0, -0.17],
          [0.072, 0.072, 0.4],
          "#bcffff",
          0.1,
          [0, 0, 0],
          true,
        );
      },
      (g, t) => {
        g.scale.z = 0.85 + 0.18 * Math.sin(t * 12 + side);
      },
    );
  }
};
export default function GalaxyPod() {
  return <Assembly build={build} />;
}
