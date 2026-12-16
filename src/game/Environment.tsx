import { lazy, Suspense, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as T from "three";
import { HDRLoader } from "three/examples/jsm/loaders/HDRLoader.js";
import { useLoader, useThree } from "@react-three/fiber";
import { useLayoutEffect } from "react";
import { Surface } from "../worlds/studio/Interiors";
const Machine = lazy(() => import("../worlds/studio/Machines"));
const ProjectModel = lazy(() => import("../worlds/studio/Projects"));
const Honour = lazy(() => import("../worlds/studio/Honours"));
const Portrait = lazy(() =>
  import("../worlds/studio/Workspace").then((m) => ({ default: m.Portrait })),
);
const DeskFinish = lazy(() =>
  import("../worlds/studio/Workspace").then((m) => ({ default: m.DeskFinish })),
);
const Planet = lazy(() =>
  import("../worlds/EducationGalaxy").then((m) => ({ default: m.Planet })),
);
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
function StudioLight() {
  const map = useLoader(HDRLoader, "/environments/studio-cube.hdr"),
    scene = useThree((s) => s.scene);
  useLayoutEffect(() => {
    const previous = scene.environment,
      intensity = scene.environmentIntensity;
    map.mapping = T.CubeUVReflectionMapping;
    scene.environment = map;
    scene.environmentIntensity = 0.56;
    return () => {
      scene.environment = previous;
      scene.environmentIntensity = intensity;
    };
  }, [map, scene]);
  return null;
}
export default function Environment({
  world,
  inspect,
  near,
  phase,
  rotation,
  onPart,
  low,
  points,
  onGround,
  onTravel,
  onEgg,
  onExhibit,
}: {
  world: number;
  inspect: number;
  near: number;
  phase: number;
  rotation: number;
  onPart: (name: string) => void;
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
        <Room low={low} />
      </Suspense>
      {world < 5 && world !== 1 && (
        <>
          <StudioLight />
          <Surface world={world} />
        </>
      )}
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
          transparent={world === 1}
          opacity={world === 1 ? 0.065 : 1}
          depthWrite={world !== 1}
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
        visible={world >= 5}
        args={[24, 24, color, "#536172"]}
        position={[0, -0.14, 0]}
        material-transparent
        material-opacity={0.19}
      />
      <instancedMesh
        visible={world !== 1}
        ref={buildings}
        args={[undefined, undefined, 32]}
      >
        <boxGeometry />
        <meshStandardMaterial color={world === 5 ? "#896e66" : "#353b53"} />
      </instancedMesh>
      {points.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          {!(world === 0 && i === 1) && (
            <Label
              at={[0, world === 0 ? 2.35 : world === 1 ? 2.92 : 2.21, 0]}
              text={labels[i][0]}
            />
          )}
          {world >= 5 || (world === 0 && i === 0) ? (
            <>
              <Exhibit
                world={world}
                i={i}
                c={color}
                onClick={() => onExhibit(i)}
              />
              {world === 0 && (
                <group position={[0, 0.27, 0]}>
                  <DeskFinish />
                </group>
              )}
            </>
          ) : (
            <group
              onClick={(e) => {
                e.stopPropagation();
                let obj: T.Object3D | null = e.object;
                while (obj && !obj.userData.part) obj = obj.parent;
                onPart(obj?.userData.part || "");
                onExhibit(i);
              }}
            >
              {world === 0 ? (
                <Portrait />
              ) : world === 1 ? (
                <Planet i={i} low={low} />
              ) : world === 2 ? (
                <Machine
                  i={i}
                  active={near === i || inspect === i}
                  phase={inspect === i ? phase : 0}
                />
              ) : world === 3 ? (
                <ProjectModel
                  i={i}
                  rotation={inspect === i ? rotation : 0}
                  phase={inspect === i ? phase : 0}
                />
              ) : (
                <Honour
                  i={i}
                  active={near === i || inspect === i}
                  rotation={inspect === i ? rotation : 0}
                />
              )}
            </group>
          )}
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
