import { Arch, Block } from "./architecture";
export default function Station() {
  return (
    <>
      {[-11, -7, -3].map((z) => (
        <Arch key={z} at={[0, 0, z]} r={8} color="#83aabd" />
      ))}
      <Block at={[0, 2, -10]} size={[14, 4, 0.23]} color="#354d62" />
      {[-4, 0, 4].map((x) => (
        <mesh key={x} position={[x, 2.45, -9.7]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.45, 1.45, 0.15, 24]} />
          <meshStandardMaterial color="#85add9" emissive="#244e71" />
        </mesh>
      ))}
    </>
  );
}
