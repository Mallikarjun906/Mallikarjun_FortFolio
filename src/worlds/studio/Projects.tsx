import { Assembly, person, type Studio, type Build } from "./Objects";
import { phone } from "./Machines";
const brick = "#b58a6b",
  leaf = "#779456",
  steel = "#70848d",
  gold = "#d8aa68",
  paper = "#e8dfc6";
function part(
  s: Studio,
  name: string,
  x: number,
  z: number,
  build: () => void,
) {
  s.group([x, 0, z], build).userData.part = name;
}
function base(s: Studio, c: string) {
  s.round([0, 0.005, 0], [2.65, 0.16, 1.98], c, 0.095);
}
function house(s: Studio, x: number, z: number, c: string, h: number) {
  s.round([x, h / 2 + 0.08, z], [0.62, h, 0.55], c, 0.018);
  s.box([x, h + 0.105, z], [0.69, 0.07, 0.61], paper);
  s.box([x, 0.26, z + 0.28], [0.13, 0.35, 0.024], "#58483c");
  for (const k of [-1, 1])
    s.box(
      [x + k * 0.19, h * 0.69, z + 0.28],
      [0.12, 0.16, 0.03],
      "#769ba7",
      0.5,
    );
}
function shelf(s: Studio, x: number) {
  for (const k of [-1, 1])
    s.box([x + k * 0.33, 0.72, -0.39], [0.055, 1.3, 0.36], brick);
  for (let r = 0; r < 3; r++) {
    s.box([x, 0.16 + r * 0.43, -0.39], [0.71, 0.055, 0.36], brick);
    for (let j = 0; j < 6; j++)
      s.box(
        [x - 0.245 + j * 0.097, 0.35 + r * 0.43, -0.39],
        [0.075, 0.32 - (j % 3) * 0.025, 0.25],
        [leaf, steel, gold, "#996951"][j % 4],
      );
  }
}
function car(s: Studio, c: string) {
  s.round([0, 0.14, 0], [0.46, 0.16, 0.24], c, 0.04);
  s.round([-0.018, 0.27, 0], [0.23, 0.12, 0.22], "#7c989f", 0.035);
  for (const x of [-0.15, 0.15])
    for (const z of [-0.115, 0.115])
      s.tube([x, 0.09, z], 0.082, 0.082, 0.053, "#30363a", 0.12, [
        Math.PI / 2,
        0,
        0,
      ]);
}
const models: Build[] = [
  (s) => {
    base(s, "#938a74");
    s.box([0, 0.097, 0.54], [2.64, 0.025, 0.54], "#50555a");
    for (let i = 0; i < 6; i++)
      s.box([-1.1 + i * 0.41, 0.114, 0.54], [0.21, 0.01, 0.023], paper);
    [
      "Electrician",
      "Plumber",
      "Carpenter",
      "Painter",
      "Property owner",
    ].forEach((name, i) => {
      const x = -1.02 + i * 0.5;
      part(s, name, x, -0.24, () => {
        s.group([0, 0, 0], () =>
          house(
            s,
            0,
            0,
            [brick, "#dab892", "#b8aa8b"][i % 3],
            0.67 + (i % 2) * 0.25,
          ),
        ).scale.x = 0.72;
        s.display([0, 0.62, 0.296], 0.43, 0.17, name, []);
        s.group([0, 0.08, 0.33], () =>
          person(s, 0, 0, [steel, leaf, gold][i % 3], true),
        ).scale.setScalar(0.63);
        if (i < 4)
          s.rod(
            [0.02, 0.42, 0.38],
            [0.17, 0.49, 0.36],
            0.018,
            i === 1 ? steel : gold,
          );
      });
    });
    s.group(
      [0, 0.1, 0.61],
      () => car(s, "#ba8861"),
      (g, t) => (g.position.x = Math.sin(t * 0.55) * 0.94),
    );
    part(s, "Service directory", 1, 0.85, () => {
      s.group([0, 0, 0], () => phone(s, 0, 0, "Services")).scale.setScalar(
        0.58,
      );
    });
  },
  (s) => {
    base(s, "#52616c");
    part(s, "Microphone", -0.7, 0, () => {
      s.tube([0, 0.22, 0], 0.27, 0.31, 0.14, steel);
      s.rod([0, 0.26, 0], [0, 0.84, 0], 0.04, steel);
      s.round([0, 1.06, 0], [0.32, 0.51, 0.24], "#343e48", 0.12, 0.75);
      for (let j = 0; j < 6; j++)
        s.hoop([0, 0.91 + j * 0.054, 0], 0.142, 0.012, steel, [
          Math.PI / 2,
          0,
          0,
        ]);
    });
    part(s, "Signal processor", 0.35, 0, () => {
      s.screen([0, 1.05, -0.25], 1.15, 0.66, "Voice engine", [
        "input  •••",
        "decode → intent",
      ]);
      for (let i = 0; i < 12; i++)
        s.group(
          [-0.53 + i * 0.095, 0.22, 0.25],
          () => s.box([0, 0.14, 0], [0.055, 0.28, 0.05], "#75c9bf"),
          (g, t) =>
            (g.scale.y = 0.35 + Math.abs(Math.sin(t * 4 + i * 0.8)) * 1.9),
        );
    });
  },
  (s) => {
    base(s, "#93785c");
    part(s, "Document scanner", -0.47, 0.01, () => {
      s.round([0, 0.35, 0], [1.13, 0.4, 0.92], steel);
      s.box([0, 0.565, 0], [0.92, 0.02, 0.72], paper);
      for (let j = 0; j < 7; j++)
        s.box(
          [-0.05, 0.58, -0.26 + j * 0.084],
          [0.64 - (j % 3) * 0.12, 0.006, 0.016],
          "#53565a",
        );
      s.group(
        [0, 0.6, 0],
        () =>
          s.box([0, 0, 0], [0.91, 0.018, 0.025], "#73dabe", 0, [0, 0, 0], true),
        (g, t) => (g.position.z = Math.sin(t) * 0.32),
      );
    });
    part(s, "Analysis console", 0.65, -0.15, () => {
      s.screen([0, 1, -0.12], 0.92, 0.58, "Question 1", [
        "OCR: sort a list",
        "topic: algorithms",
      ]);
      for (let j = 0; j < 4; j++)
        s.box(
          [-0.35 + j * 0.18, 0.3 + j * 0.04, 0.25],
          [0.13, 0.29 + j * 0.085, 0.13],
          leaf,
        );
    });
  },
  (s) => {
    base(s, "#8b744f");
    part(s, "Field", -0.48, -0.15, () => {
      s.group(
        [0, 0.13, 0],
        () => {
          for (let j = 0; j < 5; j++)
            for (let k = 0; k < 5; k++)
              s.ball(
                [-0.42 + j * 0.205, 0.09, -0.36 + k * 0.18],
                [0.074, 0.13, 0.068],
                j % 2 ? leaf : "#9fa856",
              );
        },
        (g, t) => (g.rotation.z = Math.sin(t * 1.5) * 0.025),
      );
      person(s, -0.54, 0.61, brick);
    });
    part(s, "Market stall", 0.74, -0.21, () => {
      s.box([0, 0.39, 0], [0.7, 0.12, 0.55], brick);
      for (const x of [-0.31, 0.31])
        s.rod([x, 0.1, 0], [x, 0.96, 0], 0.027, brick);
      for (let j = 0; j < 5; j++)
        s.box(
          [-0.3 + j * 0.15, 0.94, 0],
          [0.15, 0.07, 0.66],
          j % 2 ? paper : "#b7694c",
        );
      for (let j = 0; j < 4; j++)
        s.ball([-0.23 + j * 0.15, 0.52, 0.02], [0.062, 0.057, 0.064], gold);
    });
    part(s, "Tractor", 0, 0.69, () => {
      s.group(
        [0, 0.07, 0],
        () => {
          car(s, leaf);
          s.box([0.04, 0.44, 0], [0.08, 0.3, 0.08], "#474a4e");
          s.box([-0.09, 0.47, 0], [0.22, 0.035, 0.25], leaf);
        },
        (g, t) => (g.position.x = Math.sin(t * 0.52) * 0.59),
      );
    });
  },
  (s) => {
    base(s, "#879082");
    part(s, "Mentor office", -0.72, -0.15, () => house(s, 0, 0, brick, 1.04));
    part(s, "Student workstations", 0.33, -0.25, () => {
      for (const x of [-0.36, 0.32]) {
        s.box([x, 0.42, 0], [0.51, 0.06, 0.39], brick);
        s.screen([x, 0.64, -0.11], 0.37, 0.23, "Week 4", ["Report"]);
        s.tube([x, 0.23, 0], 0.044, 0.054, 0.34, steel);
      }
    });
    part(s, "Career roadmap", 0.34, 0.54, () =>
      s.screen([0, 0.63, 0], 1.06, 0.62, "InternAI", [
        "learn → practise",
        "report → review",
      ]),
    );
  },
  (s) => {
    base(s, "#626978");
    part(s, "Voting booth", -0.77, 0, () => {
      s.box([0, 0.56, -0.22], [0.68, 1.04, 0.055], steel);
      for (const x of [-0.34, 0.34])
        s.box([x, 0.58, 0], [0.055, 1.07, 0.53], steel);
      s.screen([0, 0.66, 0.08], 0.42, 0.32, "Ballot", ["A   B"]);
      s.box([0, 0.43, 0.13], [0.57, 0.055, 0.37], paper);
    });
    part(s, "Distributed ledger", 0.49, 0, () => {
      for (let i = 0; i < 4; i++) {
        const x = -0.45 + i * 0.27,
          y = 0.34 + (i % 2) * 0.35;
        s.round(
          [x, y, 0],
          [0.21, 0.21, 0.21],
          i % 2 ? gold : steel,
          0.027,
          0.7,
        );
        if (i < 3)
          s.rod(
            [x, y, 0],
            [x + 0.27, 0.34 + ((i + 1) % 2) * 0.35, 0],
            0.019,
            leaf,
          );
      }
      s.group(
        [0, 0.3, 0.2],
        () => s.ball([0, 0, 0], [0.052, 0.052, 0.052], gold),
        (g, t) => (g.position.x = Math.sin(t) * 0.42),
      );
      s.screen([0, 1.05, -0.22], 1, 0.44, "Verification", ["sample ledger"]);
    });
  },
  (s) => {
    base(s, "#806f70");
    part(s, "Stage", 0, -0.39, () => {
      s.round([0, 0.23, 0], [2, 0.24, 0.78], brick);
      s.box([0, 0.9, -0.28], [1.83, 1, 0.05], "#b99b80");
      s.hoop([0, 0.95, -0.21], 0.39, 0.047, gold);
      for (const x of [-0.94, 0.94])
        s.rod([x, 0.31, -0.25], [x, 1.57, -0.25], 0.035, steel);
      s.rod([-0.94, 1.57, -0.25], [0.94, 1.57, -0.25], 0.035, steel);
      for (let j = 0; j < 6; j++)
        s.group(
          [-0.76 + j * 0.3, 1.48, -0.18],
          () =>
            s.ball(
              [0, 0, 0],
              [0.07, 0.083, 0.07],
              [gold, "#cc8a99", leaf][j % 3],
            ),
          (g, t, a, k) => g.scale.setScalar(0.7 + 0.3 * Math.sin(t + k + j)),
        );
    });
    part(s, "Venue seating", 0, 0.45, () => {
      for (let j = 0; j < 2; j++)
        for (let k = 0; k < 5; k++) {
          s.box([-0.82 + k * 0.41, 0.26, j * 0.27], [0.23, 0.06, 0.19], paper);
          s.box(
            [-0.82 + k * 0.41, 0.38, j * 0.27 + 0.09],
            [0.23, 0.23, 0.035],
            brick,
          );
        }
    });
  },
  (s) => {
    base(s, "#856c50");
    part(s, "Bookshelves", 0, -0.1, () => {
      shelf(s, -0.69);
      shelf(s, 0.12);
      shelf(s, 0.93);
    });
    part(s, "Reading table", -0.4, 0.49, () => {
      s.round([0, 0.43, 0], [0.96, 0.065, 0.44], brick);
      for (const x of [-0.4, 0.4])
        s.box([x, 0.24, 0], [0.055, 0.36, 0.27], brick);
      s.group(
        [0, 0.5, 0.02],
        () => {
          s.box([-0.12, 0, 0], [0.25, 0.036, 0.26], paper);
          s.box([0.12, 0, 0], [0.25, 0.036, 0.26], paper, 0, [0, 0, 0.15]);
        },
        (g, t) => (g.rotation.y = Math.sin(t) * 0.12),
      );
    });
    part(s, "Catalogue", 0.7, 0.48, () =>
      s.screen([0, 0.61, 0], 0.64, 0.43, "Catalogue", ["Search titles"]),
    );
  },
  (s) => {
    base(s, "#65747b");
    part(s, "Drone", -0.52, 0, () => {
      s.tube([0, 0.16, 0], 0.61, 0.62, 0.12, steel);
      s.group(
        [0, 0.67, 0],
        () => {
          s.round([0, 0, 0], [0.38, 0.15, 0.48], "#d6d9d5", 0.064, 0.68);
          for (const x of [-0.4, 0.4])
            for (const z of [-0.33, 0.33]) {
              s.rod([0, 0, 0], [x, 0.05, z], 0.038, steel);
              s.group(
                [x, 0.085, z],
                () => s.box([0, 0, 0], [0.34, 0.017, 0.045], "#363c46"),
                (g, t) => (g.rotation.y = t * 7),
              );
            }
        },
        (g, t, a, k) => {
          g.rotation.y = t * (k === 2 ? 1 : 0.23);
          g.position.y = 0.67 + Math.sin(t) * 0.045;
        },
      );
    });
    part(s, "Motor", 0.72, 0, () => {
      s.tube([0, 0.16, 0], 0.46, 0.47, 0.14, steel);
      for (let i = 0; i < 4; i++)
        s.group(
          [0, 0.31 + i * 0.14, 0],
          () => {
            s.tube(
              [0, 0, 0],
              0.24 - i * 0.027,
              0.24 - i * 0.027,
              0.12,
              i % 2 ? gold : steel,
            );
            s.hoop([0, 0.068, 0], 0.18 - i * 0.021, 0.021, "#d9d5c9", [
              Math.PI / 2,
              0,
              0,
            ]);
          },
          (g, t, a, k) => (g.position.y = 0.31 + i * (k === 1 ? 0.32 : 0.14)),
        );
    });
  },
];
export default function ProjectModel({
  i,
  phase,
  rotation,
}: {
  i: number;
  phase: number;
  rotation: number;
}) {
  return <Assembly build={models[i]} phase={phase} rotation={rotation} />;
}
