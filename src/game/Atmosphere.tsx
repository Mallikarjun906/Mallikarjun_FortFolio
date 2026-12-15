import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as T from "three";
export default function Atmosphere({ world }: { world: number }) {
  const ref = useRef<T.Points>(null!),
    drizzle = world === 5;
  const positions = useMemo(
    () =>
      Float32Array.from({ length: 192 }, (_, i) => {
        const n = Math.sin(i * 41.37) * 793.91;
        return (
          (n - Math.floor(n)) * (i % 3 === 1 ? 10 : 23) -
          (i % 3 === 1 ? 0 : 11.5)
        );
      }),
    [],
  );
  useFrame((_, delta) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const attr = ref.current.geometry.getAttribute("position");
    for (let i = 0; i < attr.count; i++) {
      const y = attr.getY(i) + delta * (drizzle ? -3.2 : 0.21);
      attr.setY(i, (y + 10) % 10);
    }
    attr.needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={drizzle ? 0.047 : 0.027}
        transparent
        opacity={0.5}
        depthWrite={false}
        color={drizzle ? "#a5c6e3" : "#cfd9b8"}
      />
    </points>
  );
}
