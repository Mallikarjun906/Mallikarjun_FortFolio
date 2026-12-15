import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as T from "three";
import { Block, Label, Plant } from "./architecture";
export default function City() {
  const people = useRef<T.Group>(null!);
  useFrame(
    ({ clock }) =>
      (people.current.position.x = Math.sin(clock.elapsedTime * 0.45) * 1.3),
  );
  return (
    <>
      {[
        "Rental shop",
        "Local services",
        "Property owners",
        "Student rentals",
      ].map((s, i) => (
        <group key={s} position={[-8 + i * 5.2, 0, -8]}>
          <Block
            at={[0, 1.15, 0]}
            size={[3.4, 2.3, 2.1]}
            color={["#cc9275", "#8babb8", "#c9ad70", "#98ab89"][i]}
          />
          <Block at={[0, 1.55, 1.2]} size={[3.65, 0.2, 0.7]} color="#a86253" />
          <Block
            at={[0, 0.67, 1.06]}
            size={[0.7, 1.34, 0.04]}
            color="#444354"
          />
          <Label text={s} at={[0, 2.03, 1.1]} />
          <Plant at={[1.85, 0, 1]} />
        </group>
      ))}
      <group ref={people}>
        {[
          "Electrician",
          "Plumber",
          "Carpenter",
          "Painter",
          "Customer",
          "Student",
        ].map((s, i) => (
          <group key={s} position={[-7 + i * 2.7, 0, -5.8]}>
            <mesh position={[0, 0.42, 0]}>
              <capsuleGeometry args={[0.16, 0.48, 4, 10]} />
              <meshStandardMaterial
                color={["#9e82bd", "#78a3ac", "#db9367"][i % 3]}
              />
            </mesh>
            <mesh position={[0, 0.92, 0]}>
              <sphereGeometry args={[0.17, 12, 10]} />
              <meshStandardMaterial color="#ae7859" />
            </mesh>
            <Label text={s} width={1.15} at={[0, 1.37, 0]} />
          </group>
        ))}
      </group>
    </>
  );
}
