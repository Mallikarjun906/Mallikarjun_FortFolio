import { useMemo } from "react";
import { Assembly, type Studio } from "./Objects";
import { awards, training } from "../../data/profile";
const brass = "#bc9960",
  oak = "#634938";
function award(s: Studio, i: number) {
  const [title, result] = [...awards, ...training][i];
  s.round([0, 0.08, 0], [1.56, 0.15, 1.22], oak, 0.036);
  s.round([0, 0.19, 0], [1.42, 0.08, 1.08], brass, 0.026, 0.79);
  if (i === 0) {
    s.tube([0, 0.33, 0], 0.29, 0.37, 0.16, brass, 0.8);
    s.tube([0, 0.57, 0], 0.073, 0.14, 0.36, brass, 0.83);
    for (let j = 0; j < 8; j++) {
      const r = (n: number) => 0.09 + 0.34 * Math.sin((n / 8) * 1.38);
      s.tube([0, 0.77 + j * 0.071, 0], r(j + 1), r(j), 0.072, "#daa947", 0.85);
    }
    for (const x of [-0.38, 0.38]) s.hoop([x, 1.18, 0], 0.18, 0.036, brass);
    s.hoop([0, 1.303, 0], 0.414, 0.03, "#e6bf68", [Math.PI / 2, 0, 0]);
  } else if (i === 1 || i === 2) {
    s.box([0, 0.84, -0.12], [0.65, 1.12, 0.075], oak);
    s.rod([-0.2, 1.3, 0], [0, 0.87, 0.12], 0.056, "#495975");
    s.rod([0.2, 1.3, 0], [0, 0.87, 0.12], 0.056, "#495975");
    s.tube([0, 0.71, 0.12], 0.23, 0.23, 0.067, "#ae7048", 0.8, [
      Math.PI / 2,
      0,
      0,
    ]);
    s.hoop([0, 0.71, 0.162], 0.19, 0.018, brass);
    s.display([0, 0.73, 0.172], 0.23, 0.12, "III", []);
  } else {
    s.round([0, 0.86, -0.06], [1.31, 0.94, 0.11], oak, 0.035);
    s.box([0, 0.86, 0.01], [1.24, 0.87, 0.035], brass, 0.65);
    s.display(
      [0, 0.86, 0.044],
      1.16,
      0.79,
      i === 3 ? "TEAM SELECTION" : i < 6 ? "PARTICIPATION" : "LEARNING RECORD",
      [title, result, "Portfolio information"],
      "#d7bf8e",
    );
  }
  for (const x of [-0.67, 0.67])
    for (const z of [-0.49, 0.49])
      s.rod([x, 0.24, z], [x, 1.59, z], 0.017, brass);
  s.round([0, 1.61, 0], [1.39, 0.044, 1.05], brass, 0.012, 0.76);
  s.display([0, 0.29, 0.56], 1.32, 0.23, title, [result], "#ead9b0");
}
export default function Honour({
  i,
  rotation,
  active,
}: {
  i: number;
  rotation: number;
  active: boolean;
}) {
  const build = useMemo(() => (s: Studio) => award(s, i), [i]);
  return (
    <>
      <Assembly build={build} rotation={rotation} />
      <mesh position={[0, 0.93, 0]} rotation={[0, rotation, 0]}>
        <boxGeometry args={[1.36, 1.36, 1.02]} />
        <meshPhysicalMaterial
          transparent
          opacity={0.055}
          color="#cfdedb"
          metalness={0.36}
          roughness={0.09}
          depthWrite={false}
        />
      </mesh>
      {active && (
        <pointLight
          position={[0, 2, 0.8]}
          intensity={2.1}
          distance={3.5}
          color="#ffdb9c"
        />
      )}
    </>
  );
}
