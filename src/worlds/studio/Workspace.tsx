import { useLoader } from "@react-three/fiber";
import * as T from "three";
import { useEffect, useState } from "react";
import { Assembly, type Build } from "./Objects";
import { Label } from "../architecture";
const frame: Build = (s) => {
  s.round([0, 2.72, -0.11], [2.1, 2.75, 0.19], "#473529", 0.037);
  s.round([0, 2.72, -0.006], [2, 2.65, 0.055], "#bb9d61", 0.018, 0.8);
  s.box([0, 2.72, 0.034], [1.91, 2.56, 0.038], "#eee5d6");
  s.tube([0, 4.52, 0.18], 0.11, 0.16, 0.24, "#ae9470", 0.76, [0.6, 0, 0]);
  s.display(
    [0, 1.02, 0.055],
    3.4,
    0.56,
    "Mallikarjun Mohan Badiger",
    ["Full-Stack Developer | MCA Student | Startup Founder"],
    "#e4c793",
  );
};
export function Portrait() {
  const tex = useLoader(T.TextureLoader, "/environments/mallikarjun.jpg");
  tex.colorSpace = T.SRGBColorSpace;
  const h = 2.38;
  return (
    <>
      <Assembly build={frame} />
      <mesh position={[0, 2.72, 0.065]}>
        <planeGeometry args={[(h * tex.image.width) / tex.image.height, h]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      <mesh position={[0, 2.72, 0.076]}>
        <planeGeometry args={[1.91, 2.56]} />
        <meshPhysicalMaterial
          transparent
          opacity={0.035}
          metalness={0.84}
          roughness={0.13}
          depthWrite={false}
        />
      </mesh>
      <pointLight
        position={[0, 4, 0.9]}
        intensity={3}
        distance={4}
        color="#ffe0aa"
      />
    </>
  );
}
const extras: Build = (s) => {
  for (let row = 0; row < 4; row++)
    for (let col = 0; col < 12; col++)
      s.box(
        [-0.29 + col * 0.052, 1.103, 0.14 + row * 0.046],
        [0.043, 0.018, 0.038],
        row === 0 ? "#74bcb8" : "#4a5264",
      );
  s.hoop([1.004, 1.16, 0.28], 0.073, 0.021, "#d79f61");
  s.tube([0.88, 1.277, 0.28], 0.083, 0.083, 0.008, "#3b2921");
  for (let i = 0; i < 3; i++)
    s.group(
      [0.88, 1.3, 0.28],
      () => s.ball([0, 0, 0], [0.014, 0.044, 0.013], "#acaaa4"),
      (g, t) => {
        const u = (t * 0.6 + i / 3) % 1;
        g.position.y = 1.3 + u * 0.25;
        g.position.x = 0.88 + Math.sin(u * 4) * 0.033;
        g.scale.setScalar(Math.sin(Math.PI * u));
      },
    );
  s.tube([1.13, 1.065, -0.3], 0.16, 0.16, 0.04, "#343c43");
  s.rod([1.13, 1.08, -0.3], [1.18, 1.51, -0.31], 0.024, "#b79869");
  s.rod([1.18, 1.51, -0.31], [0.99, 1.68, -0.29], 0.022, "#b79869");
  s.tube([0.99, 1.63, -0.29], 0.044, 0.13, 0.135, "#c1a780");
  s.tube([0.99, 1.565, -0.29], 0.11, 0.11, 0.018, "#ffdda1");
  for (let i = 0; i < 3; i++)
    s.display(
      [-0.79 + i * 0.79, 1.42, -0.095],
      0.56,
      0.32,
      ["workspace.ts", "App.tsx", "terminal"][i],
      [
        ["const user = await", "  loadProfile();"],
        ["<Universe>", "  <AiraGuide />"],
        ["$ npm run build", "✓ ready"],
      ][i],
    );
};
export function DeskFinish() {
  return (
    <>
      <Assembly build={extras} />
      <pointLight
        position={[1, 1.55, -0.1]}
        intensity={0.8}
        distance={2}
        color="#ffd89b"
      />
    </>
  );
}
export function WallClock() {
  const [time, setTime] = useState(() => new Date().toLocaleTimeString());
  useEffect(() => {
    const timer = setInterval(
      () => setTime(new Date().toLocaleTimeString()),
      1000,
    );
    return () => clearInterval(timer);
  }, []);
  return <Label at={[4.9, 4.45, -10.35]} text={time} width={2} />;
}

const memorabilia: Build = (s) => {
  for (const [i, name] of [
    "Pahal Hackathon",
    "TechNova",
    "IndiaNext",
  ].entries()) {
    const x = 1.6 + i * 1.63;
    s.round([x, 2.78, -10.69], [1.43, 1.13, 0.11], "#a38661", 0.024, 0.64);
    s.display(
      [x, 2.78, -10.62],
      1.31,
      1,
      "Event record",
      [
        name,
        ["Sangli", "Belagavi", "Mumbai"][i],
        ["First prize", "Third prize", "Top 30 teams"][i],
      ],
      "#dbbc92",
    );
  }
};
export function WallRecords() {
  return <Assembly build={memorabilia} />;
}
