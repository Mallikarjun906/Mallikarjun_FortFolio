import {
  Assembly,
  table,
  screenStand,
  type Studio,
  type Build,
} from "./Objects";
const iron = "#364753",
  silver = "#98a6ae",
  cyan = "#77cec7",
  ochre = "#d59c65";
function monitor(
  s: Studio,
  x: number,
  w: number,
  title: string,
  rows: string[],
) {
  screenStand(s, x, 1.25, -0.21, w, 0.56, title, rows);
}
export function rack(s: Studio, x = 0) {
  s.group([x, 0, 0], () => {
    s.round([0, 0.78, 0], [0.66, 1.56, 0.61], iron, 0.035, 0.68);
    for (let r = 0; r < 5; r++) {
      const y = 0.22 + r * 0.26;
      s.round([0, y, 0.32], [0.57, 0.21, 0.045], "#182932", 0.018);
      for (let j = 0; j < 6; j++)
        s.box([-0.2 + j * 0.047, y, 0.35], [0.025, 0.115, 0.015], silver, 0.5);
      s.ball([0.19, y, 0.35], [0.022, 0.022, 0.018], cyan);
    }
    s.group(
      [0, 1.28, -0.32],
      () => {
        s.hoop([0, 0, 0], 0.2, 0.02, silver);
        for (let i = 0; i < 4; i++)
          s.box([0, 0, 0], [0.33, 0.043, 0.02], silver, 0.7, [
            0,
            0,
            (i * Math.PI) / 4,
          ]);
      },
      (g, t, a) => (g.rotation.z = t * (a ? 6 : 1.5)),
    );
  });
}
export function phone(s: Studio, x: number, z: number, title: string) {
  s.group([x, 0.06, z], () => {
    s.round([0, 0.52, 0], [0.49, 0.98, 0.095], "#80909b", 0.065, 0.8);
    s.screen([0, 0.52, 0.048], 0.395, 0.82, title, [
      "Explore",
      "• Home",
      "• Details",
    ]);
    s.tube([0, 0.91, 0.111], 0.021, 0.021, 0.015, "#263241", 0.5, [
      Math.PI / 2,
      0,
      0,
    ]);
  });
}
const machines: Build[] = [
  (s) => {
    table(s);
    monitor(s, -0.42, 0.91, "React tree", ["<App />", "  └─ Card"]);
    monitor(s, 0.53, 0.79, "CSS grid", ["display: grid", "width: 100%"]);
    s.group(
      [0, 0.85, 0.37],
      () => s.screen([0, 0.13, 0], 0.72, 0.24, "Viewport", ["responsive"]),
      (g, t, a, k) => {
        g.scale.x = [0.56, 0.8, 1.1][k % 3];
        g.position.y = 0.85 + (a ? Math.sin(t) * 0.025 : 0);
      },
    );
    s.group(
      [0.83, 1.65, -0.13],
      () => s.hoop([0, 0, 0], 0.15, 0.041, cyan),
      (g, t) => (g.rotation.y = t),
    );
  },
  (s) => {
    rack(s, -0.56);
    rack(s, 0.6);
    s.rod([-0.55, 0.11, 0.42], [0.59, 0.11, 0.42], 0.035, ochre);
    s.group(
      [0, 0.11, 0.42],
      () => s.ball([0, 0, 0], [0.065, 0.065, 0.065], cyan),
      (g, t, a, k) => {
        g.position.x = -0.55 + ((t * (a ? 0.7 : 0.25) + k / 3) % 1) * 1.14;
      },
    );
    s.display([0, 1.76, 0], 1.8, 0.42, "HTTP → JWT → API", [
      "Node.js / Express.js",
    ]);
  },
  (s) => {
    table(s);
    for (let j = 0; j < 4; j++)
      s.tube(
        [-0.53, 0.83 + j * 0.14, 0],
        0.34,
        0.34,
        0.105,
        j % 2 ? iron : silver,
      );
    s.hoop([-0.53, 1.36, 0], 0.31, 0.023, cyan, [Math.PI / 2, 0, 0]);
    monitor(s, 0.42, 0.95, "db.collection", ["{ id: 7,", '  item: "book" }']);
    s.rod([-0.53, 0.88, 0.42], [0.56, 0.88, 0.42], 0.035, cyan);
    s.group(
      [0, 0.88, 0.42],
      () => s.ball([0, 0, 0], [0.055, 0.055, 0.055], ochre),
      (g, t) => (g.position.x = Math.sin(t * 2) * 0.52),
    );
  },
  (s) => {
    table(s);
    monitor(s, 0.47, 0.89, "Vision model", ["sample → edges", "→ shape label"]);
    s.tube([-0.55, 0.83, 0], 0.27, 0.31, 0.13, iron);
    s.group(
      [-0.55, 0.92, 0],
      () => {
        s.rod([0, 0, 0], [0.21, 0.43, 0], 0.07, ochre);
        s.ball([0.21, 0.43, 0], [0.1, 0.1, 0.1], silver);
        s.group(
          [0.21, 0.43, 0],
          () => {
            s.rod([0, 0, 0], [-0.28, 0.19, 0.06], 0.052, ochre);
            s.round([-0.27, 0.17, 0.1], [0.15, 0.12, 0.16], iron);
          },
          (g, t, a) => (g.rotation.z = a ? Math.sin(t) * 0.31 : 0),
        );
      },
      (g, t) => (g.rotation.y = Math.sin(t * 0.7) * 0.4),
    );
    for (let i = 0; i < 5; i++)
      s.rod(
        [0.15, 0.82, 0.15],
        [0.15 + i * 0.13, 0.93 + (i % 3) * 0.07, 0.15],
        0.012,
        cyan,
      );
  },
  (s) => {
    table(s);
    s.group([-0.46, 0.73, 0.08], () => phone(s, 0, 0, "Android"));
    s.group([0.31, 0.73, -0.07], () => phone(s, 0, 0, "Expo"));
    s.group(
      [0, 0.78, 0.48],
      () => s.box([0, 0, 0], [1.28, 0.02, 0.027], cyan),
      (g, t, a) => (g.scale.x = a ? 0.77 + 0.23 * Math.sin(t * 2) : 0.7),
    );
  },
  (s) => {
    rack(s, -0.71);
    rack(s, 0.7);
    s.screen([0, 1.05, 0.36], 0.7, 0.46, "Release", ["git → build", "→ edge"]);
    for (let j = 0; j < 3; j++)
      s.group(
        [-0.42 + j * 0.42, 0.23, 0.43],
        () => s.ball([0, 0, 0], [0.08, 0.08, 0.08], cyan),
        (g, t, a, k) =>
          g.scale.setScalar(
            0.75 + (a && j === k % 3 ? 0.4 + 0.12 * Math.sin(t * 4) : 0),
          ),
      );
    s.rod([-0.7, 0.22, 0.4], [0.7, 0.22, 0.4], 0.029, silver);
  },
];
export default function Machine({
  i,
  active,
  phase,
}: {
  i: number;
  active: boolean;
  phase: number;
}) {
  return (
    <>
      <Assembly build={machines[i]} active={active} phase={phase} />
      {active && (
        <pointLight
          position={[0, 1.25, 1]}
          color={cyan}
          intensity={1.3}
          distance={3}
        />
      )}
    </>
  );
}
