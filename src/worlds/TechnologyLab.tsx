import { Block } from "./architecture";
export default function Lab() {
  return (
    <>
      {[-10, 10].map((x) => (
        <group key={x}>
          {[-8, -3, 2, 7].map((z) => (
            <group key={z}>
              <Block at={[x, 1.5, z]} size={[1.2, 3, 2]} color="#253e48" />
              {[0.6, 1, 1.4, 1.8, 2.2, 2.6].map((y) => (
                <Block
                  key={y}
                  at={[x - Math.sign(x) * 0.62, y, z]}
                  size={[0.06, 0.09, 1.51]}
                  color="#74d8b6"
                  lit
                />
              ))}
            </group>
          ))}
        </group>
      ))}
      <Block
        at={[0, 0.08, -10.2]}
        size={[20, 0.14, 0.14]}
        color="#71c2b6"
        lit
      />
    </>
  );
}
