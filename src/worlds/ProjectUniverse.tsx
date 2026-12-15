import { Block, Plant } from "./architecture";
export default function Islands() {
  return (
    <>
      {[-9, 8, -6, 5].map((x, i) => (
        <group key={x} position={[x, 1 + (i % 2), -11 - (i % 2) * 3]}>
          <mesh rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[2.5, 3.6, 7]} />
            <meshStandardMaterial color="#68597c" />
          </mesh>
          <mesh position={[0, 1.85, 0]}>
            <cylinderGeometry args={[2.45, 2.5, 0.3, 7]} />
            <meshStandardMaterial color="#64816e" />
          </mesh>
          <Plant at={[0, 2, 0]} />
        </group>
      ))}
      <Block at={[0, 2.1, -12]} size={[17, 0.14, 0.6]} color="#ba9370" />
    </>
  );
}
