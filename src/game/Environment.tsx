import { lazy, Suspense, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as T from "three";
import Atmosphere from "./Atmosphere";
import Exhibit, { Stars } from "../worlds/Exhibit";
import { entries, worlds } from "../data/profile";
import { Label } from "../worlds/architecture";
const Rooms = [
  lazy(() => import("../worlds/DeveloperHQ")),
  lazy(() => import("../worlds/EducationGalaxy")),
  lazy(() => import("../worlds/TechnologyLab")),
  lazy(() => import("../worlds/ProjectUniverse")),
  lazy(() => import("../worlds/AchievementMuseum")),
  lazy(() => import("../worlds/StartupCity")),
  lazy(() => import("../worlds/ContactStation")),
];
export default function Environment({
  world,
  low,
  points,
  onGround,
  onTravel,
  onEgg,
  onExhibit,
}: {
  world: number;
  low: boolean;
  points: [number, number][];
  onGround: (x: number, z: number) => void;
  onTravel: () => void;
  onEgg: () => void;
  onExhibit: (i: number) => void;
}) {
  const Room = Rooms[world];
  const labels = useMemo(() => entries(world), [world]);
  const color = worlds[world][3],
    door = useRef<T.Mesh>(null!),
    buildings = useRef<T.InstancedMesh>(null!),
    spark = useRef<T.Group>(null!),
    scratch = useMemo(() => new T.Object3D(), []);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    door.current.rotation.y = Math.sin(t * 0.8) * 0.48;
    spark.current.rotation.y = t * 0.5;
    if (buildings.current.count === 32 && !buildings.current.userData.ready) {
      for (let i = 0; i < 32; i++) {
        const a = i * 0.19635,
          h = 1 + ((i * 17) % 11) * 0.6;
        scratch.position.set(Math.cos(a) * 22, h / 2 - 1, Math.sin(a) * 22);
        scratch.scale.set(1.4, h, 1.4);
        scratch.updateMatrix();
        buildings.current.setMatrixAt(i, scratch.matrix);
      }
      buildings.current.instanceMatrix.needsUpdate = true;
      buildings.current.userData.ready = true;
    }
  });
  return (
    <>
      <Suspense fallback={null}>
        <Room />
      </Suspense>
      {!low && <Atmosphere world={world} />}
      <Stars count={low ? 100 : 460} />
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.146, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onGround(e.point.x, e.point.z);
        }}
      >
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial
          color={
            [
              "#293344",
              "#38324e",
              "#163c3a",
              "#283c49",
              "#4b3b31",
              "#38483c",
              "#263e50",
            ][world]
          }
        />
      </mesh>
      <gridHelper
        args={[24, 24, color, "#536172"]}
        position={[0, -0.14, 0]}
        material-transparent
        material-opacity={0.19}
      />
      <instancedMesh ref={buildings} args={[undefined, undefined, 32]}>
        <boxGeometry />
        <meshStandardMaterial color={world === 5 ? "#896e66" : "#353b53"} />
      </instancedMesh>
      {points.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <Label at={[0, world === 0 ? 2.35 : 2.1, 0]} text={labels[i][0]} />
          <Exhibit world={world} i={i} c={color} onClick={() => onExhibit(i)} />
        </group>
      ))}
      <group
        position={[7, 1.46, 6]}
        onClick={(e) => {
          e.stopPropagation();
          onTravel();
        }}
      >
        <mesh>
          <torusGeometry args={[1.45, 0.12, 12, 48]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1}
          />
        </mesh>
        <mesh ref={door}>
          <circleGeometry args={[1.32, 40]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.34}
            side={T.DoubleSide}
          />
        </mesh>
      </group>
      <group
        ref={spark}
        position={[-7, 0.85, 6]}
        onClick={(e) => {
          e.stopPropagation();
          onEgg();
        }}
      >
        <mesh>
          <octahedronGeometry args={[0.36]} />
          <meshStandardMaterial color="#ffe39d" emissive="#e59b36" />
        </mesh>
      </group>
    </>
  );
}
