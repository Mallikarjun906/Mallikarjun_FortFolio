import { Assembly, type Build } from "./studio/Objects";
const network: Build = (s) => {
  const stations = [
    [-3.3, -3.45],
    [0, -3.45],
    [3.3, -3.45],
    [-3.3, -0.15],
    [0, -0.15],
    [3.3, -0.15],
  ];
  for (let i = 0; i < 5; i++) {
    const [x, z] = stations[i],
      [nx, nz] = stations[i + 1];
    const elbow = z - 0.91;
    s.rod([x, 0.04, z], [x, 0.04, elbow], 0.023, "#977b50");
    s.rod([x, 0.04, elbow], [nx, 0.04, elbow], 0.023, "#977b50");
    s.rod([nx, 0.04, elbow], [nx, 0.04, nz], 0.023, "#977b50");
    s.group(
      [x, 0.09, elbow],
      () => s.ball([0, 0, 0], [0.075, 0.041, 0.058], "#92d6ca"),
      (g, t) => {
        const u = (t * 0.42 + i * 0.24) % 1;
        g.position.x = x + (nx - x) * u;
      },
    );
  }
  s.display(
    [0, 3.4, -9],
    5.3,
    1.35,
    "SYSTEMS LABORATORY",
    ["REQUEST  →  PROCESS  →  STORE", "Engineering simulations"],
    "#9acec2",
  );
};
import { Block } from "./architecture";
export default function Lab() {
  return (
    <>
      {[-10, 10].map((x) => (
        <group key={x}>
          {[-8, -3, 2, 7].map((z) => (
            <group key={z}>
              <Block at={[x, 1.5, z]} size={[1.2, 3, 2]} color="#253e48" />
              {[0.6, 1, 1.4, 1.8, 2.2, 2.6].map((y) => (
                <Block
                  key={y}
                  at={[x - Math.sign(x) * 0.62, y, z]}
                  size={[0.06, 0.09, 1.51]}
                  color="#74d8b6"
                  lit
                />
              ))}
            </group>
          ))}
        </group>
      ))}
      <Assembly build={network} />
      <Block
        at={[0, 0.08, -10.2]}
        size={[20, 0.14, 0.14]}
        color="#71c2b6"
        lit
      />
    </>
  );
}
