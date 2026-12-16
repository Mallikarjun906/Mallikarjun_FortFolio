import { useEffect, useMemo } from "react";
import { useLoader } from "@react-three/fiber";
import * as T from "three";
import { Assembly, type Build } from "./Objects";
import { awards, training } from "../../data/profile";
export function Surface({ world }: { world: number }) {
  const name = world === 4 ? "marble" : world === 0 ? "walnut" : "lab";
  const [base, relief, normal] = useLoader(T.TextureLoader, [
    "/environments/" + name + ".webp",
    "/environments/surface-relief.webp",
    "/environments/surface-normal.webp",
  ]);
  const maps = useMemo(
    () =>
      [base, relief, normal].map((tex, i) => {
        const m = tex.clone();
        m.wrapS = m.wrapT = T.RepeatWrapping;
        m.repeat.set(8, 8);
        m.colorSpace = i === 0 ? T.SRGBColorSpace : T.NoColorSpace;
        m.needsUpdate = true;
        return m;
      }),
    [base, relief, normal],
  );
  useEffect(() => () => maps.forEach((m) => m.dispose()), [maps]);
  return (
    <mesh
      position={[0, -0.144, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
      receiveShadow
    >
      <planeGeometry args={[24, 24]} />
      <meshStandardMaterial
        map={maps[0]}
        normalMap={maps[2]}
        aoMap={maps[1]}
        aoMapIntensity={0.16}
        roughnessMap={maps[1]}
        bumpMap={maps[1]}
        bumpScale={0.018}
        roughness={world === 4 ? 0.58 : 0.86}
        metalness={world === 4 ? 0.2 : 0.09}
      />
    </mesh>
  );
}
const gallery: Build = (s) => {
  for (const x of [-10.8, 10.8]) {
    s.box([x, 2.25, 0], [0.21, 4.8, 21], "#544840");
    for (let j = 0; j < 11; j++)
      s.box(
        [x - Math.sign(x) * 0.14, 2.14, -9.5 + j * 1.9],
        [0.12, 4.2, 0.065],
        "#b79a65",
        0.65,
      );
  }
  for (let i = 0; i < training.length; i++) {
    const x = -7.8 + i * 3.9;
    s.round([x, 2.69, -9.74], [2.83, 1.66, 0.13], "#9e8257", 0.035, 0.67);
    s.display(
      [x, 2.69, -9.66],
      2.68,
      1.51,
      "LEARNING RECORD",
      [...training[i], "Portfolio information"],
      "#e8c78d",
    );
  }
  for (let j = 0; j < awards.length; j++) {
    const x = -7.6 + j * 3.05;
    s.display(
      [x, 1.22, -9.57],
      2.8,
      0.54,
      awards[j][0],
      [awards[j][1]],
      "#dab47c",
    );
  }
  for (const z of [-7, 0, 6]) {
    s.box([0, 5.3, z], [19, 0.14, 0.2], "#76624c", 0.7);
    for (const x of [-6, 0, 6]) {
      s.tube([x, 5.12, z], 0.14, 0.22, 0.26, "#b39870", 0.72);
      s.tube([x, 4.98, z], 0.19, 0.19, 0.015, "#ffe2ae");
    }
  }
};
export function GalleryTrim() {
  return <Assembly build={gallery} />;
}
