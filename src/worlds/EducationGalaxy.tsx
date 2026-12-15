import { Arch } from "./architecture";
export default function Galaxy() {
  return (
    <>
      <group position={[-8, 5, -13]}>
        <mesh>
          <sphereGeometry args={[3.6, 36, 24]} />
          <meshStandardMaterial color="#947ebd" />
        </mesh>
        <group rotation={[-1.25, 0, 0.34]}>
          <Arch at={[0, 0, 0]} r={5} color="#d9addc" />
          <Arch at={[0, 0, 0]} r={5.4} color="#ab9ed7" />
        </group>
      </group>
      {[3.3, 6, 9].map((r) => (
        <group key={r} rotation={[-Math.PI / 2, 0, 0]}>
          <Arch at={[0, 0, -0.09]} color="#63597f" r={r} />
        </group>
      ))}
    </>
  );
}
