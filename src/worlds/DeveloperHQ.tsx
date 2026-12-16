import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as T from "three";
import { WallClock, WallRecords } from "./studio/Workspace";
import { Block, Plant, Label } from "./architecture";
export default function HQ() {
  const dots = useRef<T.Group>(null!);
  useFrame(
    ({ clock }) =>
      (dots.current.position.x = Math.sin(clock.elapsedTime * 0.35) * 3),
  );
  return (
    <>
      <Block at={[0, 3, -11]} size={[22, 6, 0.22]} color="#293447" />
      <Block at={[0, 3.8, -10.86]} size={[13, 3.7, 0.1]} color="#44436b" />
      {[-6.5, -3.25, 0, 3.25, 6.5].map((x) => (
        <Block
          key={x}
          at={[x, 3.8, -10.6]}
          size={[0.095, 3.9, 0.2]}
          color="#172533"
        />
      ))}
      <group ref={dots}>
        {[-3, 0, 2].map((x, i) => (
          <Block
            key={x}
            at={[x, 2.9 + i * 0.5, -10.65]}
            size={[0.23, 0.045, 0.05]}
            color="#b9dcff"
            lit
          />
        ))}
      </group>
      {[-8.6, 8.6].map((x) => (
        <group key={x} position={[x, 0, -9]}>
          {[0.45, 1.65, 2.85].map((y, j) => (
            <group key={y}>
              <Block at={[0, y, 0]} size={[2.65, 0.14, 1]} color="#977054" />
              {Array.from({ length: 7 }, (_, i) => (
                <Block
                  key={i}
                  at={[-0.97 + i * 0.31, y + 0.47, 0]}
                  size={[0.23, 0.8 - (i % 3) * 0.08, 0.67]}
                  color={["#9989ad", "#6a959d", "#c08b60"][(i + j) % 3]}
                />
              ))}
            </group>
          ))}
        </group>
      ))}
      <WallClock />
      <WallRecords />
      <Plant at={[-4, 0, -6]} />
      <Plant at={[4, 0, -6]} />
      <Label text="DEVELOPER HEADQUARTERS" at={[0, 5.65, -9.8]} width={5.2} />
    </>
  );
}
