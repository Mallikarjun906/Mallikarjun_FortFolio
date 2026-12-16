import { useMemo, useRef, useLayoutEffect } from "react";
import { useLoader, useFrame } from "@react-three/fiber";
import * as T from "three";
import { Assembly, type Build } from "./studio/Objects";
import { spot } from "../game/state";
const satellite: Build = (s) => {
  s.tube([0, 0, 0], 0.32, 0.32, 1.6, "#c7c7bf", 0.72, [0, 0, Math.PI / 2]);
  for (const k of [-1, 1]) {
    s.rod([0, 0, 0], [0, k * 1.8, 0], 0.035, "#ac9d75");
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 3; i++)
        s.box(
          [-0.35 + i * 0.35, k * (0.64 + j * 0.32), 0],
          [0.32, 0.29, 0.048],
          "#374b76",
          0.56,
        );
  }
  s.hoop([0.64, 0, 0], 0.41, 0.052, "#d1c6a8", [0, Math.PI / 2, 0]);
  s.rod([0.8, 0, 0], [1.36, 0.36, 0], 0.028, "#c6baa1");
};
const station: Build = (s) => {
  for (let j = 0; j < 4; j++)
    s.group([j * 1.18 - 2, 0, 0], () => {
      s.tube([0, 0, 0], 0.46, 0.46, 1, "#b7bab7", 0.78, [0, 0, Math.PI / 2]);
      s.hoop([0.46, 0, 0], 0.46, 0.06, "#695d52", [0, Math.PI / 2, 0]);
      for (let i = 0; i < 4; i++)
        s.box(
          [-0.32 + i * 0.21, 0.27, 0.36],
          [0.12, 0.14, 0.06],
          "#94cfdf",
          0.25,
        );
    });
  s.hoop([0, 0, 0], 1.44, 0.145, "#9c9994", [0, 0.35, 0.35]);
  s.rod([0, -1.44, 0], [0, 1.44, 0], 0.06, "#ccc6b9");
  s.group([-2, 0, 0], () => satellite(s));
};
export function Planet({ i, low }: { i: number; low: boolean }) {
  const tex = useLoader(T.TextureLoader, "/environments/planet-" + i + ".webp");
  tex.colorSpace = T.SRGBColorSpace;
  const body = useRef<T.Mesh>(null!),
    orbit = useRef<T.Group>(null!),
    rings = useRef<T.Group>(null!);
  useFrame((_, dt) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    body.current.rotation.y += dt * 0.09;
    orbit.current.rotation.y += dt * 0.31;
    if (rings.current) rings.current.rotation.z += dt * 0.032;
  });
  const r = [0.91, 0.81, 0.95, 0.99][i];
  return (
    <group position={[0, 1.42, 0]}>
      <mesh ref={body} rotation={[0.08, 0.42, 0.1]}>
        <sphereGeometry args={[r, low ? 32 : 64, low ? 20 : 40]} />
        <meshStandardMaterial
          map={tex}
          roughness={0.9}
          bumpMap={i === 1 ? tex : undefined}
          bumpScale={0.021}
        />
      </mesh>
      <mesh scale={r * 1.035}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshBasicMaterial
          color={["#8fc8e8", "#d89a79", "#cca987", "#7faed5"][i]}
          transparent
          opacity={0.12}
          side={T.BackSide}
          depthWrite={false}
        />
      </mesh>
      <group ref={orbit} rotation={[0.24, i * 1.3, 0.06]}>
        <mesh position={[r + 0.43, 0.12, 0]}>
          <icosahedronGeometry args={[0.12, 2]} />
          <meshStandardMaterial color="#a9a59d" roughness={1} />
        </mesh>
      </group>
      {i === 2 && (
        <group rotation={[1.27, 0.12, 0.13]}>
          <group ref={rings}>
            {Array.from({ length: 12 }, (_, j) => (
              <mesh key={j}>
                <ringGeometry args={[1.1 + j * 0.031, 1.125 + j * 0.031, 72]} />
                <meshStandardMaterial
                  color={["#e5d2a8", "#b49f86", "#cab792"][j % 3]}
                  side={T.DoubleSide}
                  transparent
                  opacity={0.72}
                />
              </mesh>
            ))}
          </group>
        </group>
      )}
    </group>
  );
}
function SpiralGalaxy() {
  const geometry = useMemo(() => {
    const points = new Float32Array(720 * 3);
    for (let i = 0; i < 720; i++) {
      const u = (i + 0.5) / 720,
        angle = u * 9 + ((i % 3) * 2 * Math.PI) / 3 + Math.sin(i * 91.3) * 0.15;
      points.set(
        [
          Math.cos(angle) * u * 4.7,
          Math.sin(angle) * u * 1.45,
          Math.cos(i * 13.4) * 0.22,
        ],
        i * 3,
      );
    }
    return points;
  }, []);
  return (
    <points position={[-8, 7, -17]} rotation={[0.1, -0.24, 0.38]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[geometry, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#ead1be"
        size={0.062}
        transparent
        opacity={0.72}
        depthWrite={false}
      />
    </points>
  );
}
export default function Galaxy({ low = false }: { low?: boolean }) {
  const map = useLoader(T.TextureLoader, "/environments/nebula.webp");
  map.colorSpace = T.SRGBColorSpace;
  const belt = useRef<T.InstancedMesh>(null!),
    traveler = useRef<T.Group>(null!),
    meteor = useRef<T.Mesh>(null!),
    pulse = useRef<T.Mesh>(null!);
  const count = low ? 70 : 220;
  useLayoutEffect(() => {
    const d = new T.Object3D();
    for (let i = 0; i < count; i++) {
      const a = i * 2.399,
        r = 9 + Math.sin(i * 43) * 1.2;
      d.position.set(Math.cos(a) * r, Math.sin(i * 7) * 0.38, Math.sin(a) * r);
      d.scale.set(0.09 + (i % 5) * 0.033, 0.075 + (i % 3) * 0.02, 0.13);
      d.rotation.set(i, i * 0.3, i * 0.1);
      d.updateMatrix();
      belt.current.setMatrixAt(i, d.matrix);
    }
    belt.current.instanceMatrix.needsUpdate = true;
  }, [count]);
  const path = useMemo(
    () =>
      new T.CatmullRomCurve3(
        [0, 1, 2, 3].map((i) => {
          const [x, z] = spot(i, 4);
          return new T.Vector3(x, 0.11, z);
        }),
      ),
    [],
  );
  useFrame(({ clock }, dt) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = clock.elapsedTime;
    belt.current.rotation.y += dt * 0.015;
    traveler.current.rotation.y = t * 0.046;
    meteor.current.position.set(22 - (t % 9) * 9, 12 - (t % 9) * 2, -19);
    path.getPointAt((t * 0.11) % 1, pulse.current.position);
  });
  return (
    <>
      <mesh>
        <sphereGeometry args={[46, 48, 24]} />
        <meshBasicMaterial map={map} side={T.BackSide} fog={false} />
      </mesh>
      <instancedMesh
        ref={belt}
        args={[undefined, undefined, count]}
        position={[-5, 4, -12]}
        rotation={[0.32, 0, 0.21]}
      >
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#928577" roughness={1} />
      </instancedMesh>
      <group position={[6, 4, -10]} rotation={[0.23, -0.35, 0.2]}>
        <Assembly build={station} />
      </group>
      <group ref={traveler}>
        <group position={[-6, 4, -5]} scale={0.63}>
          <Assembly build={satellite} />
        </group>
      </group>
      <mesh ref={meteor} scale={[1.4, 0.035, 0.035]} rotation={[0, 0, 0.22]}>
        <sphereGeometry args={[1, 12, 8]} />
        <meshBasicMaterial color="#ffe1ba" />
      </mesh>
      <mesh>
        <tubeGeometry args={[path, 60, 0.027, 6, false]} />
        <meshStandardMaterial color="#c4a469" emissive="#755e34" />
      </mesh>
      <mesh ref={pulse}>
        <sphereGeometry args={[0.1, 12, 8]} />
        <meshBasicMaterial color="#fff1b8" />
      </mesh>
      <SpiralGalaxy />
      <group position={[-14, 8, -21]}>
        {[0, 1, 2].map((j) => (
          <mesh
            key={j}
            position={[1.59 - j * 0.03, 0.41 + j * 0.18, 0.1]}
            rotation={[0.18, j * 0.48, -0.55]}
          >
            <torusGeometry
              args={[0.55 + j * 0.09, 0.017, 6, 30, Math.PI * 1.65]}
            />
            <meshBasicMaterial color="#ffc485" />
          </mesh>
        ))}
        <mesh>
          <sphereGeometry args={[1.85, 32, 24]} />
          <meshBasicMaterial color="#ffdd9e" />
        </mesh>
        {[1.94, 2.08, 2.35].map((r, i) => (
          <mesh key={r}>
            <sphereGeometry args={[r, 24, 16]} />
            <meshBasicMaterial
              color="#ffc87c"
              transparent
              opacity={0.13 - i * 0.03}
              side={T.BackSide}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}
