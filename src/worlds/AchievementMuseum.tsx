import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as T from "three";
import { GalleryTrim } from "./studio/Interiors";
import { Block } from "./architecture";
export default function Museum() {
  const lights = useRef<T.Group>(null!);
  useFrame(
    ({ clock }) =>
      (lights.current.rotation.z = Math.sin(clock.elapsedTime * 0.5) * 0.035),
  );
  return (
    <>
      <GalleryTrim />
      <Block at={[0, 2.3, -10.5]} size={[23, 4.6, 0.3]} color="#493a37" />
      {[-10, -6, -2, 2, 6, 10].map((x) => (
        <group key={x}>
          <mesh position={[x, 2, -10]}>
            <cylinderGeometry args={[0.33, 0.45, 4, 12]} />
            <meshStandardMaterial color="#a88b68" />
          </mesh>
          <Block at={[x, 4.15, -10]} size={[1.1, 0.28, 0.95]} color="#d3b47e" />
        </group>
      ))}
      <group ref={lights}>
        {[-6, 0, 6].map((x) => (
          <mesh key={x} position={[x, 2.35, -6]}>
            <coneGeometry args={[1.4, 4.5, 24, 1, true]} />
            <meshBasicMaterial
              transparent
              opacity={0.065}
              color="#ffe5a7"
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}
