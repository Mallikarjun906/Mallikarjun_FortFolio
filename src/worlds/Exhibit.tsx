import { useMemo, useRef } from "react";
import * as T from "three";
import { useFrame } from "@react-three/fiber";
type V = [number, number, number];
function Box({
  p,
  s,
  c,
  glow = false,
}: {
  p: V;
  s: V;
  c: string;
  glow?: boolean;
}) {
  return (
    <mesh position={p} castShadow>
      <boxGeometry args={s} />
      <meshStandardMaterial
        color={c}
        emissive={glow ? c : "#000"}
        emissiveIntensity={0.7}
      />
    </mesh>
  );
}
function Orb({ p, s, c }: { p: V; s: number; c: string }) {
  return (
    <mesh position={p} castShadow>
      <sphereGeometry args={[s, 32, 20]} />
      <meshStandardMaterial color={c} />
    </mesh>
  );
}
function Ring({ r, c }: { r: number; c: string }) {
  return (
    <mesh rotation={[1.24, 0.19, 0]}>
      <torusGeometry args={[r, 0.047, 10, 50]} />
      <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.35} />
    </mesh>
  );
}
function Monitor({ x }: { x: number }) {
  const code = useRef<T.Group>(null!);
  useFrame(({ clock }) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    code.current.children.forEach((line, i) => {
      line.scale.x = 0.68 + 0.32 * Math.sin(clock.elapsedTime * 1.8 + i + x);
    });
  });
  return (
    <group position={[x, 1.42, -0.16]} rotation={[0, -x * 0.29, 0]}>
      <Box p={[0, 0, 0]} s={[0.76, 0.49, 0.065]} c="#263549" />
      <Box p={[0, 0, 0.041]} s={[0.68, 0.4, 0.016]} c="#121c37" />
      <group ref={code}>
        {Array.from({ length: 6 }, (_, i) => (
          <Box
            key={i}
            p={[-0.14 + (i % 2) * 0.04, 0.13 - i * 0.05, 0.055]}
            s={[0.23 + (i % 3) * 0.075, 0.014, 0.012]}
            c={i % 2 ? "#7cd8ff" : "#bb9cf5"}
            glow
          />
        ))}
      </group>
      <Box p={[0, -0.31, 0]} s={[0.055, 0.18, 0.07]} c="#334454" />
    </group>
  );
}
function Desk() {
  return (
    <>
      <Box p={[0, 0.97, 0]} s={[2.65, 0.13, 1.03]} c="#a46a42" />
      {[-1, 1].map((k) => (
        <Box
          key={k}
          p={[k * 1.08, 0.46, 0]}
          s={[0.13, 0.92, 0.72]}
          c="#414456"
        />
      ))}
      {[-0.79, 0, 0.79].map((x) => (
        <Monitor key={x} x={x} />
      ))}
      <Box p={[0, 1.06, 0.22]} s={[0.64, 0.045, 0.25]} c="#5d6780" />
      {Array.from({ length: 10 }, (_, i) => (
        <Box
          key={i}
          p={[-0.28 + i * 0.06, 1.09, 0.22]}
          s={[0.038, 0.008, 0.16]}
          c="#a6a5cd"
        />
      ))}
      <mesh position={[0.88, 1.16, 0.28]}>
        <cylinderGeometry args={[0.1, 0.085, 0.23, 16]} />
        <meshStandardMaterial color="#eea252" />
      </mesh>
      <group position={[-0.83, 1.19, 0.055]} rotation={[-0.15, 0, 0]}>
        <Box p={[0, 0, 0]} s={[0.49, 0.29, 0.026]} c="#43536b" />
        <Box p={[0, 0, 0.018]} s={[0.44, 0.24, 0.012]} c="#64a9bb" glow />
      </group>
      <Box p={[-0.83, 1.06, 0.22]} s={[0.49, 0.055, 0.36]} c="#9aaab6" />
    </>
  );
}
function House({ x, z, k }: { x: number; z: number; k: number }) {
  return (
    <group position={[x, 0, z]}>
      <Box
        p={[0, 0.34, 0]}
        s={[0.61, 0.68, 0.62]}
        c={["#e4bea4", "#92a8cd", "#c8a180"][k % 3]}
      />
      <mesh position={[0, 0.83, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[0.57, 0.38, 4]} />
        <meshStandardMaterial color="#af654f" />
      </mesh>
      <Box p={[0, 0.25, 0.315]} s={[0.18, 0.48, 0.022]} c="#473a42" />
      <Box p={[-0.19, 0.45, 0.322]} s={[0.13, 0.15, 0.02]} c="#ffd182" glow />
    </group>
  );
}
function Books() {
  return (
    <>
      {[-0.65, 0, 0.65].map((x) => (
        <Box key={x} p={[x, 0.64, 0]} s={[0.08, 1.28, 0.48]} c="#a37555" />
      ))}
      {[0, 0.58, 1.16].map((y) => (
        <Box key={y} p={[0, y, 0]} s={[1.39, 0.08, 0.48]} c="#b78153" />
      ))}
      {Array.from({ length: 18 }, (_, i) => (
        <Box
          key={i}
          p={[-0.53 + (i % 9) * 0.13, 0.25 + Math.floor(i / 9) * 0.58, 0]}
          s={[0.105, 0.39 + (i % 3) * 0.04, 0.33]}
          c={["#7178a3", "#e09b64", "#7ab19d"][i % 3]}
        />
      ))}
    </>
  );
}
function Crystal({ c }: { c: string }) {
  return (
    <mesh position={[0, 0.78, 0]}>
      <octahedronGeometry args={[0.64]} />
      <meshStandardMaterial
        color={c}
        metalness={0.32}
        roughness={0.25}
        emissive={c}
        emissiveIntensity={0.25}
      />
    </mesh>
  );
}
function Trophy() {
  return (
    <>
      <mesh position={[0, 0.85, 0]}>
        <latheGeometry
          args={[
            Array.from(
              { length: 16 },
              (_, j) =>
                new T.Vector2(
                  0.07 + 0.37 * Math.pow(j / 15, 0.65),
                  (j / 15) * 0.58,
                ),
            ),
            32,
          ]}
        />
        <meshStandardMaterial
          color="#ffc650"
          side={T.DoubleSide}
          metalness={0.48}
          roughness={0.28}
        />
      </mesh>
      {[-1, 1].map((k) => (
        <mesh key={k} position={[k * 0.39, 1.22, 0]}>
          <torusGeometry args={[0.18, 0.042, 10, 24]} />
          <meshStandardMaterial color="#ffca59" />
        </mesh>
      ))}
      <Box p={[0, 0.63, 0]} s={[0.13, 0.5, 0.13]} c="#e9ad4e" />
      <Box p={[0, 0.36, 0]} s={[0.6, 0.16, 0.48]} c="#b97f3c" />
    </>
  );
}
function Ship() {
  return (
    <group rotation={[0, 0, -0.24]}>
      <mesh position={[0, 0.95, 0]} scale={[0.39, 1, 0.39]}>
        <sphereGeometry args={[1, 18, 24]} />
        <meshStandardMaterial color="#e1e4e8" />
      </mesh>
      <Orb p={[0, 1.18, 0.34]} s={0.16} c="#54a9c9" />
      {[-1, 1].map((k) => (
        <Box
          key={k}
          p={[k * 0.34, 0.49, 0]}
          s={[0.31, 0.56, 0.14]}
          c="#d17b62"
        />
      ))}
    </group>
  );
}
function Model({ world, i, c }: { world: number; i: number; c: string }) {
  if (world === 0) return <Desk />;
  if (world === 1)
    return (
      <group position={[0, 0.91, 0]}>
        <Orb
          p={[0, 0, 0]}
          s={0.62}
          c={["#c38fda", "#82b4df", "#dfac73", "#7ed6bd"][i % 4]}
        />
        <Ring r={0.94} c={c} />
      </group>
    );
  if (world === 2)
    return (
      <>
        <Crystal c={["#67dbb6", "#74afed", "#c4a2ff", "#e8c473"][i % 4]} />
        <group position={[0, 0.7, 0]}>
          <Ring r={0.77} c={c} />
        </group>
      </>
    );
  if (world === 4)
    return i < 6 ? (
      <>
        <Trophy />
        <mesh position={[0, 0.94, 0]}>
          <boxGeometry args={[1.46, 1.66, 1.05]} />
          <meshStandardMaterial
            color="#b9d8df"
            transparent
            opacity={0.085}
            depthWrite={false}
          />
        </mesh>
      </>
    ) : (
      <group position={[0, 0.85, 0]}>
        <Box p={[0, 0, 0]} s={[1.3, 0.94, 0.09]} c="#d2a656" />
        <Box p={[0, 0, 0.06]} s={[1.16, 0.8, 0.03]} c="#f3dfba" />
        {[0, 1, 2].map((v) => (
          <Box
            key={v}
            p={[0, 0.22 - v * 0.15, 0.086]}
            s={[0.72 - v * 0.1, 0.027, 0.01]}
            c="#947c60"
          />
        ))}
      </group>
    );
  if (world === 6) return <Ship />;
  if (world === 5 || i === 0)
    return (
      <>
        <House x={-0.43} z={-0.1} k={i} />
        <House x={0.36} z={0.16} k={i + 1} />
        <Orb p={[-0.68, 0.84, 0.46]} s={0.23} c="#5a9f74" />
      </>
    );
  if (i === 7 || i === 4)
    return i === 7 ? (
      <Books />
    ) : (
      <group>
        <Books />
        <Orb p={[0, 1.54, 0]} s={0.25} c="#90c5f4" />
      </group>
    );
  if (i === 3)
    return (
      <>
        {[-0.45, 0, 0.45].map((x) => (
          <group key={x}>
            <Box p={[x, 0.11, 0]} s={[0.25, 0.2, 1.35]} c="#b4875e" />
            {[-0.45, 0, 0.45].map((z) => (
              <Orb key={z} p={[x, 0.38, z]} s={0.2} c="#79c46f" />
            ))}
          </group>
        ))}
      </>
    );
  if (i === 2)
    return (
      <>
        {[0, 1, 2, 3].map((j) => (
          <Box
            key={j}
            p={[j * 0.045, 0.12 + j * 0.09, 0]}
            s={[1.2, 0.085, 0.9]}
            c={j % 2 ? "#ffc878" : "#f5e4d1"}
          />
        ))}
      </>
    );
  if (i === 5)
    return (
      <>
        {[-0.53, 0, 0.53].map((x, j) => (
          <group
            key={x}
            position={[x, (j % 2) * 0.49, 0]}
            rotation={[0.2, 0.6, 0]}
          >
            <Box p={[0, 0.54, 0]} s={[0.43, 0.43, 0.43]} c="#a695eb" glow />
          </group>
        ))}
      </>
    );
  if (i === 6)
    return (
      <>
        <Box p={[0, 0.19, 0]} s={[1.6, 0.38, 1.15]} c="#584564" />
        {[-0.62, 0.62].map((x) => (
          <Box key={x} p={[x, 0.95, 0]} s={[0.12, 1.5, 0.14]} c="#bba7fb" />
        ))}
        <Box p={[0, 1.65, 0]} s={[1.45, 0.13, 0.2]} c="#ffb77e" glow />
      </>
    );
  return i === 1 ? (
    <>
      <Crystal c="#66d7e5" />
      <Ring r={0.82} c="#9986ff" />
    </>
  ) : (
    <>
      <Box p={[0, 0.18, 0]} s={[1.42, 0.31, 0.92]} c="#dccdc9" />
      <group position={[0, 0.86, 0]}>
        <mesh rotation={[0, 0.3, 0]}>
          <torusGeometry args={[0.48, 0.09, 12, 36, Math.PI]} />
          <meshStandardMaterial color="#c8adf0" />
        </mesh>
        {[-1, 1].map((k) => (
          <mesh
            key={k}
            position={[k * 0.45, -0.05, 0]}
            scale={[0.17, 0.29, 0.21]}
          >
            <sphereGeometry args={[1, 16, 12]} />
            <meshStandardMaterial color="#9272aa" />
          </mesh>
        ))}
      </group>
    </>
  );
}
export default function Exhibit({
  world,
  i,
  c,
  onClick,
}: {
  world: number;
  i: number;
  c: string;
  onClick: () => void;
}) {
  const ref = useRef<T.Group>(null!);
  useFrame(({ clock }) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ref.current.position.y =
      0.27 + Math.sin(clock.elapsedTime * 1.2 + i) * 0.038;
    if (world === 1 || world === 2)
      ref.current.rotation.y = clock.elapsedTime * 0.26;
  });
  return (
    <group
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <mesh>
        <cylinderGeometry
          args={[world === 0 ? 1.65 : 1.08, 1, 0.26, world === 3 ? 6 : 32]}
        />
        <meshStandardMaterial color={world === 3 ? "#506c59" : "#384459"} />
      </mesh>
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[1.02, 1.02, 0.04, 32]} />
        <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.28} />
      </mesh>
      <group ref={ref}>
        <Model world={world} i={i} c={c} />
      </group>
    </group>
  );
}
export function Stars({ count }: { count: number }) {
  const coords = useMemo(
    () =>
      Float32Array.from({ length: count * 3 }, (_, i) => {
        const f = Math.sin(i * 453.32) * 321.2;
        return (f - Math.floor(f) - 0.5) * 88;
      }),
    [count],
  );
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[coords, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#d0e5ff" size={0.08} />
    </points>
  );
}
