import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as T from "three";
export type Pose =
  | "idle"
  | "walk"
  | "run"
  | "jump"
  | "sleep"
  | "wake"
  | "stretch"
  | "sit"
  | "dance"
  | "wave"
  | "celebrate"
  | "point";
type V = [number, number, number];
const orange = "#ee933e",
  cream = "#fff0d7",
  dark = "#26313c",
  teal = "#73d6c2";
function Ball({ p, s, c, r = [0, 0, 0] }: { p: V; s: V; c: string; r?: V }) {
  return (
    <mesh position={p} scale={s} rotation={r} castShadow>
      <sphereGeometry args={[1, 28, 20]} />
      <meshStandardMaterial color={c} roughness={0.67} />
    </mesh>
  );
}
function Ear({ side }: { side: number }) {
  return (
    <group
      position={[side * 0.48, 2.13, 0.01]}
      rotation={[0.04, 0, -side * 0.34]}
    >
      <mesh scale={[0.34, 0.61, 0.24]}>
        <coneGeometry args={[1, 1, 3, 2]} />
        <meshStandardMaterial color={orange} />
      </mesh>
      <mesh position={[0, 0.025, 0.13]} scale={[0.2, 0.4, 0.12]}>
        <coneGeometry args={[1, 1, 3]} />
        <meshStandardMaterial color="#e89b8b" />
      </mesh>
    </group>
  );
}
function Tube({
  points,
  color,
  radius,
}: {
  points: V[];
  color: string;
  radius: number;
}) {
  const path = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
  return (
    <mesh>
      <tubeGeometry args={[path, 16, radius, 8, false]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
export default function AiraCat({
  pose,
  scale = 1,
}: {
  pose: { current: Pose };
  scale?: number;
}) {
  const root = useRef<T.Group>(null!),
    head = useRef<T.Group>(null!),
    eyes = useRef<T.Group>(null!),
    tail = useRef<T.Group>(null!),
    ears = useRef<T.Group>(null!),
    arm = useRef<T.Group>(null!),
    legs = useRef<T.Group>(null!);
  useFrame(({ clock, pointer }, dt) => {
    const t = clock.elapsedTime,
      p = pose.current,
      d = Math.min(dt * 6, 1),
      reduced = matchMedia("(prefers-reduced-motion: reduce)").matches,
      beat = reduced ? 0 : Math.sin(t * (p === "run" ? 15 : 8)),
      moving = p === "run" || p === "walk",
      dancing = p === "dance" || p === "celebrate";
    root.current.position.y = T.MathUtils.lerp(
      root.current.position.y,
      p === "sleep" || p === "sit"
        ? -0.19
        : p === "jump"
          ? 0.08
          : moving || dancing
            ? Math.abs(beat) * 0.08
            : Math.sin(t * 2) * 0.015,
      d,
    );
    head.current.rotation.z = T.MathUtils.lerp(
      head.current.rotation.z,
      p === "sleep" ? 0.33 : dancing ? beat * 0.16 : Math.sin(t * 0.85) * 0.035,
      d,
    );
    head.current.rotation.y = T.MathUtils.lerp(
      head.current.rotation.y,
      pointer.x * 0.22 + Math.sin(t * 0.6) * 0.09,
      d,
    );
    eyes.current.scale.y =
      p === "sleep"
        ? 0.09
        : Math.min(1, 0.1 + Math.abs(Math.sin(t * 0.79)) * 18);
    ears.current.rotation.z = Math.sin(t * 2.4) * 0.022;
    tail.current.rotation.z = Math.sin(t * 2) * 0.16;
    arm.current.rotation.z = T.MathUtils.lerp(
      arm.current.rotation.z,
      ["wave", "dance", "celebrate", "stretch", "point"].includes(p)
        ? -1.98 + beat * 0.22
        : -0.12,
      d,
    );
    legs.current.children.forEach(
      (l, i) => (l.rotation.x = moving ? beat * (i ? 1 : -1) * 0.55 : 0),
    );
    root.current.rotation.z = T.MathUtils.lerp(
      root.current.rotation.z,
      p === "sleep" ? -0.83 : p === "wake" ? -0.37 : dancing ? beat * 0.14 : 0,
      d,
    );
    root.current.scale.y = T.MathUtils.lerp(
      root.current.scale.y,
      p === "sit" ? 0.84 : p === "stretch" ? 1.12 : p === "sleep" ? 0.67 : 1,
      d,
    );
    root.current.rotation.x = T.MathUtils.lerp(
      root.current.rotation.x,
      p === "stretch" ? -0.16 : p === "sleep" ? 0.18 : 0,
      d,
    );
  });
  return (
    <group scale={scale}>
      <group ref={root}>
        <group ref={tail} position={[0.3, 0.35, -0.15]}>
          <Tube
            points={[
              [0, 0, 0],
              [0.42, 0.04, -0.05],
              [0.66, 0.31, 0.01],
              [0.72, 0.62, 0.03],
              [0.61, 0.75, 0.06],
            ]}
            color={orange}
            radius={0.115}
          />
          <Ball p={[0.61, 0.75, 0.06]} s={[0.12, 0.12, 0.12]} c={cream} />
        </group>
        <group position={[0.49, 0.83, -0.13]} rotation={[0, 0, -0.1]}>
          <Ball p={[0, 0, 0]} s={[0.13, 0.31, 0.14]} c="#526578" />
          <Ball p={[0.072, 0.02, 0.08]} s={[0.04, 0.12, 0.054]} c={teal} />
        </group>
        <group ref={legs}>
          {[-1, 1].map((k) => (
            <group key={k} position={[k * 0.23, 0.4, 0]}>
              <Ball p={[0, -0.09, 0]} s={[0.18, 0.26, 0.17]} c={orange} />
              <Ball p={[0, -0.28, 0.09]} s={[0.2, 0.13, 0.23]} c={cream} />
            </group>
          ))}
        </group>
        <Ball p={[0, 0.82, -0.32]} s={[0.47, 0.49, 0.24]} c="#304953" />
        <Ball p={[0, 0.82, 0.01]} s={[0.48, 0.57, 0.41]} c={dark} />
        <Ball p={[0, 1.13, 0]} s={[0.52, 0.21, 0.45]} c="#384957" />
        <Ball p={[0, 1.23, 0.03]} s={[0.4, 0.09, 0.405]} c={teal} />
        {[-1, 1].map((k) => (
          <group
            key={k}
            ref={k === -1 ? arm : undefined}
            position={[k * 0.4, 1.02, 0.05]}
            rotation={[0, 0, k * 0.15]}
          >
            <Ball p={[0, -0.14, 0]} s={[0.17, 0.26, 0.19]} c={dark} />
            <Ball p={[0, -0.35, 0.05]} s={[0.15, 0.145, 0.16]} c={cream} />
          </group>
        ))}
        <group position={[0.23, 0.91, 0.36]} rotation={[0.01, 0.26, -0.1]}>
          <mesh>
            <torusGeometry args={[0.053, 0.01, 6, 20]} />
            <meshStandardMaterial color="#c3f276" />
          </mesh>
          <Ball p={[0.015, 0.012, 0]} s={[0.022, 0.022, 0.015]} c="#c3f276" />
        </group>
        <Ball p={[0, 0.65, 0.36]} s={[0.27, 0.12, 0.065]} c="#36434c" />
        {[-1, 1].map((k) => (
          <Tube
            key={k}
            points={[
              [k * 0.1, 1.12, 0.38],
              [k * 0.12, 1, 0.407],
              [k * 0.13, 0.9, 0.415],
            ]}
            radius={0.016}
            color={cream}
          />
        ))}
        <group ref={head}>
          <group ref={ears}>
            <Ear side={-1} />
            <Ear side={1} />
          </group>
          <Ball p={[0, 1.74, 0.02]} s={[0.72, 0.59, 0.53]} c={orange} />
          {[-1, 0, 1].map((k) => (
            <Ball
              key={k}
              p={[k * 0.14, 2.17, 0.33]}
              s={[0.046, 0.14, 0.035]}
              r={[0.55, 0, k * 0.18]}
              c="#b76629"
            />
          ))}
          {[-1, 1].map((k) => (
            <Ball
              key={k}
              p={[k * 0.29, 2.036, 0.414]}
              s={[0.105, 0.032, 0.027]}
              r={[0, k * 0.25, -k * 0.12]}
              c="#976038"
            />
          ))}
          <group position={[0, 1.82, 0.435]}>
            <group ref={eyes}>
              {[-1, 1].map((k) => (
                <group
                  key={k}
                  position={[k * 0.276, 0, 0]}
                  rotation={[0, k * 0.21, k * 0.045]}
                >
                  <Ball p={[0, 0, 0]} s={[0.181, 0.205, 0.075]} c={cream} />
                  <Ball
                    p={[0, 0.003, 0.057]}
                    s={[0.145, 0.181, 0.061]}
                    c="#765632"
                  />
                  <Ball
                    p={[0, 0.008, 0.095]}
                    s={[0.119, 0.153, 0.048]}
                    c="#17171e"
                  />
                  <Ball
                    p={[-0.048, 0.074, 0.135]}
                    s={[0.047, 0.054, 0.018]}
                    c="#ffffff"
                  />
                  <Ball
                    p={[0.053, -0.05, 0.14]}
                    s={[0.019, 0.022, 0.008]}
                    c="#fefcf4"
                  />
                </group>
              ))}
            </group>
          </group>
          <Ball p={[0, 1.48, 0.38]} s={[0.33, 0.18, 0.16]} c={cream} />
          {[-1, 1].map((k) => (
            <group key={k}>
              <Ball
                p={[k * 0.134, 1.57, 0.49]}
                s={[0.195, 0.145, 0.125]}
                c={cream}
              />
              {[0, 1].map((i) => (
                <Tube
                  key={i}
                  points={[
                    [k * 0.39, 1.6 - i * 0.07, 0.42],
                    [k * 0.56, 1.62 - i * 0.09, 0.43],
                    [k * 0.72, 1.65 - i * 0.12, 0.4],
                  ]}
                  radius={0.009}
                  color="#dec9b0"
                />
              ))}
            </group>
          ))}
          <Ball p={[0, 1.66, 0.596]} s={[0.096, 0.067, 0.055]} c="#774d43" />
        </group>
      </group>
    </group>
  );
}
