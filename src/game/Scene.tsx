import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei/core/AdaptiveDpr.js";
import * as T from "three";
import { meow } from "../audio";
import AiraCat, { type Pose } from "../characters/AiraCat";
import { controls, spot, walkable } from "./state";
import { entries, worlds } from "../data/profile";
const GalaxyPod = lazy(() => import("../worlds/GalaxyPod"));
const Environment = lazy(() => import("./Environment"));
type Props = {
  trip: number;
  firstPerson: boolean;
  inspect: number;
  phase: number;
  rotation: number;
  sound: boolean;
  onPart: (name: string) => void;
  world: number;
  playing: boolean;
  day: boolean;
  low: boolean;
  paused: boolean;
  onOpen: (i: number) => void;
  onTravel: () => void;
  onNear: (i: number) => void;
  onEgg: () => void;
  onReady: () => void;
};
class Boundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { bad: boolean }
> {
  state = { bad: false };
  static getDerivedStateFromError() {
    return { bad: true };
  }
  render() {
    return this.state.bad ? this.props.fallback : this.props.children;
  }
}
function FrameBudget() {
  const regress = useThree((state) => state.performance.regress);
  const window = useRef({ seconds: 0, frames: 0 });
  useFrame(({ gl }, dt) => {
    if (dt > 1) return;
    const w = window.current;
    w.seconds += dt;
    w.frames++;
    if (w.seconds >= 1) {
      gl.domElement.dataset.renderFps = String(
        Math.round(w.frames / w.seconds),
      );
      if (w.frames / w.seconds < 32) regress();
      w.seconds = 0;
      w.frames = 0;
    }
  });
  return null;
}
function Actor(p: Props) {
  const latest = useRef(p);
  latest.current = p;
  const flying = p.playing && p.world === 1;
  const altitude = useRef(1.05),
    eyePitch = useRef(0),
    orbitPitch = useRef(0.5);
  const reaction = useRef(0);
  const escort = useRef({ item: -1, path: [] as [number, number][] });
  const requestedExhibit = useRef(-1);
  const avatar = useRef<T.Group>(null!);
  const cat = useRef<T.Group>(null!),
    pose = useRef<Pose>("sleep"),
    keys = useRef(new Set<string>()),
    angle = useRef(0.26),
    vy = useRef(0),
    height = useRef(0),
    age = useRef(0),
    ready = useRef(false);
  const { camera, gl } = useThree(),
    points = useMemo(
      () => entries(p.world).map((_, i, a) => spot(i, a.length, p.world)),
      [p.world],
    );
  const look = useRef(new T.Vector3()),
    cam = useRef(new T.Vector3()),
    drag = useRef(0),
    route = useRef<[number, number][]>([]),
    lastTarget = useRef<[number, number] | null>(null);
  useEffect(() => {
    const el = gl.domElement;
    let last: { id: number; x: number; y: number } | null = null;
    const down = (e: KeyboardEvent) => {
      const p = latest.current;
      if (!p.playing || p.paused || e.ctrlKey || e.metaKey) return;
      const k = e.key.toLowerCase();
      if (
        k === " " &&
        e.target instanceof HTMLElement &&
        e.target.closest("button,a,input,textarea")
      )
        return;
      if (
        [
          " ",
          "arrowup",
          "arrowdown",
          "arrowleft",
          "arrowright",
          "w",
          "a",
          "s",
          "d",
          "shift",
          "j",
          "l",
          "i",
          "k",
          ...(p.world === 1 ? ["c"] : []),
          "e",
        ].includes(k)
      ) {
        e.preventDefault();
        if (k !== " " && k !== "e" && document.activeElement !== el)
          el.focus({ preventScroll: true });
        keys.current.add(k);
        if (k === " " && !e.repeat && p.world !== 1) controls.jump = true;
        if (k === "e" && !e.repeat) {
          if (controls.near === -2) p.onTravel();
          else if (controls.near >= 0) p.onOpen(controls.near);
        }
      }
    };
    const up = (e: KeyboardEvent) => {
        keys.current.delete(e.key.toLowerCase());
      },
      blur = () => keys.current.clear(),
      pd = (e: PointerEvent) => {
        if (last || p.paused || !p.playing) return;
        last = { id: e.pointerId, x: e.clientX, y: e.clientY };
        controls.galaxyOverview = false;
        drag.current = 0;
      },
      pm = (e: PointerEvent) => {
        if (last?.id === e.pointerId && p.playing && !p.paused) {
          const dx = e.clientX - last.x,
            dy = e.clientY - last.y;
          drag.current += Math.hypot(dx, dy);
          angle.current -= dx * 0.007;
          if (latest.current.firstPerson)
            eyePitch.current = T.MathUtils.clamp(
              eyePitch.current - dy * 0.006,
              -1.48,
              1.48,
            );
          else
            orbitPitch.current = T.MathUtils.clamp(
              orbitPitch.current + dy * 0.006,
              -0.18,
              1.4,
            );
          last = { id: e.pointerId, x: e.clientX, y: e.clientY };
        }
      },
      pu = (e: PointerEvent) => {
        if (last?.id === e.pointerId) last = null;
      };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    el.addEventListener("pointerdown", pd);
    window.addEventListener("pointermove", pm);
    window.addEventListener("pointerup", pu);
    window.addEventListener("pointercancel", pu);
    return () => {
      blur();
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
      el.removeEventListener("pointerdown", pd);
      window.removeEventListener("pointermove", pm);
      window.removeEventListener("pointerup", pu);
      window.removeEventListener("pointercancel", pu);
    };
  }, [p.playing, p.paused, gl]);
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05),
      g = cat.current;
    age.current += dt;
    const t = age.current,
      reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pov =
      p.playing && p.firstPerson && !p.paused && !controls.galaxyOverview;
    avatar.current.visible =
      !p.playing || !p.firstPerson || p.inspect >= 0 || controls.galaxyOverview;
    const fov = !p.playing ? 28 : pov ? 72 : 47;
    if (camera instanceof T.PerspectiveCamera && camera.fov !== fov) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    if (flying)
      g.position.y =
        altitude.current + (reduced ? 0 : 0.045 * Math.sin(t * 1.7));
    if (!ready.current) {
      if (p.playing) {
        gl.domElement.tabIndex = -1;
        gl.domElement.focus({ preventScroll: true });
      }
      ready.current = true;
      p.onReady();
    }
    if (!p.playing) {
      const intro = !controls.skip && !reduced;
      pose.current = !intro
        ? "idle"
        : t < 0.75
          ? "sleep"
          : t < 1
            ? "wake"
            : t < 1.65
              ? "stretch"
              : t < 2.4
                ? "walk"
                : t % 15 > 12
                  ? "wave"
                  : "idle";
      if (performance.now() < reaction.current) pose.current = "wave";
      g.position.z = intro ? Math.min(0.38, t * 0.16) : 0.38;
      g.rotation.y = -0.26;
      camera.position.set(
        0,
        1.58,
        5.65 + (intro ? Math.max(0, 1 - t * 0.43) : 0),
      );
      camera.lookAt(0, 1.26, 0);
      return;
    }
    if (p.paused) {
      if (p.inspect >= 0 && p.world < 5) {
        const [x, z] = points[p.inspect],
          y = p.world === 0 && p.inspect === 1 ? 2.65 : 1.08;
        const portrait = p.world === 0 && p.inspect === 1;
        const verticalSpan = portrait ? 5.2 : 3.7;
        const fov =
          camera instanceof T.PerspectiveCamera ? camera.getEffectiveFOV() : 47;
        const distance =
          verticalSpan / (2 * Math.tan(T.MathUtils.degToRad(fov / 2)));
        const side = innerWidth > 740 ? verticalSpan * 0.33 : 0;
        cam.current.set(
          x + side + (portrait ? 0.45 : 1.05),
          y + 0.82,
          z + distance,
        );
        camera.position.lerp(cam.current, reduced ? 1 : 1 - Math.exp(-dt * 4));
        const aim = cam.current.set(x + side, y, z);
        look.current.lerp(aim, reduced ? 1 : 1 - Math.exp(-dt * 5));
        camera.lookAt(look.current);
        if (escort.current.item !== p.inspect) {
          escort.current.item = p.inspect;
          escort.current.path =
            Math.hypot(g.position.x - x, g.position.z - z) > 2.4
              ? findPath(
                  g.position.x,
                  g.position.z,
                  [x - 0.55, z + 1.48],
                  points,
                )
              : [];
        }
        const waypoint = escort.current.path[0];
        if (waypoint) {
          const dx = waypoint[0] - g.position.x,
            dz = waypoint[1] - g.position.z,
            dist = Math.hypot(dx, dz);
          if (dist < 0.035) escort.current.path.shift();
          else {
            const f = Math.min(1, (dt * 3.35) / dist);
            g.position.x += dx * f;
            g.position.z += dz * f;
            g.rotation.y = Math.atan2(dx, dz);
          }
          pose.current = flying ? "sit" : "walk";
          return;
        }
        const face =
          p.world === 0 && p.inspect === 1
            ? Math.atan2(x - g.position.x, z - g.position.z)
            : Math.atan2(
                camera.position.x - g.position.x,
                camera.position.z - g.position.z,
              );
        g.rotation.y +=
          Math.atan2(
            Math.sin(face - g.rotation.y),
            Math.cos(face - g.rotation.y),
          ) * Math.min(1, dt * 6);
        pose.current = p.world === 4 && p.inspect < 3 ? "celebrate" : "point";
      } else pose.current = p.world === 6 ? "wave" : "sit";
      return;
    }
    escort.current.item = -1;
    const k = keys.current;
    const turn = Number(k.has("j")) - Number(k.has("l"));
    const tilt = Number(k.has("i")) - Number(k.has("k"));
    if (turn || tilt) controls.galaxyOverview = false;
    angle.current += turn * dt * 1.8;
    if (p.firstPerson)
      eyePitch.current = T.MathUtils.clamp(
        eyePitch.current + tilt * dt * 1.4,
        -1.48,
        1.48,
      );
    else
      orbitPitch.current = T.MathUtils.clamp(
        orbitPitch.current - tilt * dt * 1.4,
        -0.18,
        1.4,
      );
    if (flying) {
      const lift = Number(k.has(" ")) - Number(k.has("c"));
      if (lift || controls.altitudeStep) {
        controls.target = null;
        requestedExhibit.current = -1;
        controls.galaxyOverview = false;
      } else if (controls.target || requestedExhibit.current >= 0)
        altitude.current = T.MathUtils.damp(altitude.current, 1.05, 2.8, dt);
      altitude.current = T.MathUtils.clamp(
        altitude.current + lift * dt * 2.5 + controls.altitudeStep,
        0.65,
        6,
      );
      controls.altitudeStep = 0;
    }
    let x =
        Number(k.has("d") || k.has("arrowright")) -
        Number(k.has("a") || k.has("arrowleft")) +
        controls.x,
      z =
        Number(k.has("s") || k.has("arrowdown")) -
        Number(k.has("w") || k.has("arrowup")) +
        controls.z;
    const manual = Math.hypot(x, z) > 0.08;
    if (manual || controls.jump) controls.galaxyOverview = false;
    if (manual) {
      requestedExhibit.current = -1;
      controls.target = null;
      const a = angle.current,
        ox = x;
      x = x * Math.cos(a) + z * Math.sin(a);
      z = z * Math.cos(a) - ox * Math.sin(a);
    }
    if (controls.target && !manual) {
      if (lastTarget.current !== controls.target) {
        lastTarget.current = controls.target;
        route.current = findPath(
          g.position.x,
          g.position.z,
          controls.target,
          points,
        );
      }
      const step = route.current[0];
      if (step) {
        x = step[0] - g.position.x;
        z = step[1] - g.position.z;
        if (Math.hypot(x, z) < 0.035) {
          route.current.shift();
          x = z = 0;
        }
      } else controls.target = null;
    }
    const speed = k.has("shift") ? 5.5 : 3.35,
      len = Math.hypot(x, z);
    if (len > 0.03) {
      const stride = manual ? speed * dt : Math.min(len, speed * dt);
      x = (x / len) * stride;
      z = (z / len) * stride;
      if (walkable(g.position.x + x, g.position.z, points)) g.position.x += x;
      if (walkable(g.position.x, g.position.z + z, points)) g.position.z += z;
      if (p.world === 0) g.position.z = Math.max(-10.3, g.position.z);
      if (p.world === 4) {
        g.position.z = Math.max(-9.4, g.position.z);
        g.position.x = T.MathUtils.clamp(g.position.x, -10.3, 10.3);
      }
      const a = Math.atan2(x, z);
      g.rotation.y +=
        Math.atan2(Math.sin(a - g.rotation.y), Math.cos(a - g.rotation.y)) *
        Math.min(dt * 12, 1);
    }
    if (!flying) {
      if (controls.jump && height.current === 0) vy.current = 4.4;
      controls.jump = false;
      height.current = Math.max(0, height.current + vy.current * dt);
      vy.current -= 11 * dt;
      if (height.current === 0) vy.current = 0;
      g.position.y = height.current;
    }
    pose.current = flying
      ? "sit"
      : height.current > 0.01
        ? "jump"
        : len > 0.045
          ? k.has("shift")
            ? "run"
            : "walk"
          : p.world === 6
            ? "wave"
            : p.world === 4 && t % 8 > 6
              ? "celebrate"
              : t % 13 > 11
                ? "point"
                : "idle";
    if (
      performance.now() < reaction.current &&
      len <= 0.045 &&
      height.current === 0
    )
      pose.current = "wave";
    const dot = document.getElementById("playerDot");
    if (dot) {
      dot.dataset.height = (flying ? altitude.current : height.current).toFixed(
        2,
      );
      dot.dataset.view = pov ? "eyes" : "follow";
      dot.dataset.pitch = (pov ? eyePitch.current : orbitPitch.current).toFixed(
        2,
      );
      dot.dataset.heading = angle.current.toFixed(2);
      dot.dataset.pose = pose.current;
      dot.style.left = 50 + g.position.x * 3.7 + "%";
      dot.style.top = 50 + g.position.z * 3.7 + "%";
    }
    let near = -1,
      minDistance = 2.38;
    points.forEach(([a, b], i) => {
      const distance = Math.hypot(
        a - g.position.x,
        b - g.position.z,
        flying ? altitude.current - 1.05 : 0,
      );
      if (distance < minDistance) {
        near = i;
        minDistance = distance;
      }
    });
    if (
      Math.hypot(
        g.position.x - 7,
        g.position.z - 6,
        flying ? altitude.current - 1.05 : 0,
      ) < 2.3
    )
      near = -2;
    if (near >= 0 && near === requestedExhibit.current) {
      requestedExhibit.current = -1;
      controls.target = null;
      p.onOpen(near);
    }
    if (near !== controls.near) {
      controls.near = near;
      p.onNear(near);
    }
    if (pov && !controls.galaxyOverview) {
      camera.position.set(g.position.x, g.position.y + 1.34, g.position.z);
      camera.rotation.order = "YXZ";
      camera.rotation.set(eyePitch.current, angle.current, 0);
      camera.getWorldDirection(look.current).add(camera.position);
      return;
    }
    const followY = flying ? g.position.y + 1 : 1;
    const radius = 7.95;
    cam.current.set(
      g.position.x +
        Math.sin(angle.current) * radius * Math.cos(orbitPitch.current),
      Math.max(0.3, followY + radius * Math.sin(orbitPitch.current)),
      g.position.z +
        Math.cos(angle.current) * radius * Math.cos(orbitPitch.current),
    );
    if (p.world === 0 || p.world === 4) {
      // Stop the follow camera on the visitor side of the gallery walls.
      const backWall = p.world === 0 ? -10.35 : -9.45;
      cam.current.z = Math.max(backWall, cam.current.z);
      if (p.world === 4)
        cam.current.x = T.MathUtils.clamp(cam.current.x, -10.38, 10.38);
    }
    const overview = p.world === 1 && controls.galaxyOverview;
    if (overview) cam.current.set(0, 9.5, 12);
    camera.position.lerp(
      cam.current,
      overview && reduced ? 1 : 1 - Math.exp(-dt * 5),
    );
    if (overview)
      look.current.lerp(
        cam.current.set(0, 1, -1.8),
        reduced ? 1 : 1 - Math.exp(-dt * 5),
      );
    else look.current.set(g.position.x, followY, g.position.z);
    camera.lookAt(look.current);
  });
  return (
    <>
      <group ref={cat} position={[0, flying ? 1.05 : 0, p.playing ? 9.5 : 0]}>
        {flying && (
          <Suspense fallback={null}>
            <GalaxyPod />
          </Suspense>
        )}
        <group
          ref={avatar}
          onClick={(e) => {
            if (!avatar.current.visible) return;
            e.stopPropagation();
            if (drag.current > 5 || performance.now() < reaction.current)
              return;
            reaction.current = performance.now() + 1100;
            if (p.sound) meow();
          }}
        >
          <AiraCat pose={pose} scale={p.playing ? 0.74 : 1} />
        </group>
        <mesh
          visible={!flying && (!p.playing || !p.firstPerson || p.inspect >= 0)}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.012, 0.02]}
          scale={[0.66, 0.37, 1]}
        >
          <circleGeometry args={[1, 40]} />
          <meshBasicMaterial
            color="#080c14"
            transparent
            opacity={0.32}
            depthWrite={false}
          />
        </mesh>
      </group>
      {p.playing && (
        <Suspense fallback={null}>
          <Environment
            inspect={p.inspect}
            phase={p.phase}
            rotation={p.rotation}
            near={controls.near}
            onPart={p.onPart}
            world={p.world}
            low={p.low}
            points={points}
            onTravel={() => {
              if (drag.current < 5) p.onTravel();
            }}
            onEgg={() => {
              if (drag.current < 5) p.onEgg();
            }}
            onExhibit={(i) => {
              if (drag.current >= 5) return;
              if (controls.near === i) p.onOpen(i);
              else {
                requestedExhibit.current = i;
                controls.target = [points[i][0], points[i][1] + 1.4];
              }
            }}
            onGround={(x, z) => {
              if (drag.current < 5) {
                requestedExhibit.current = -1;
                controls.target = [x, z];
              }
            }}
          />
        </Suspense>
      )}
    </>
  );
}
function findPath(
  x: number,
  z: number,
  goal: [number, number],
  points: [number, number][],
): [number, number][] {
  const start: [number, number] = [Math.round(x * 2), Math.round(z * 2)],
    queue = [start],
    seen = new Map<string, [number, number] | null>([[start.join(), null]]);
  let closest = start,
    best = Infinity;
  for (let i = 0; i < queue.length; i++) {
    const here = queue[i],
      d = Math.hypot(here[0] / 2 - goal[0], here[1] / 2 - goal[1]);
    if (d < best) {
      closest = here;
      best = d;
    }
    if (d < 0.38) break;
    for (const [dx, dz] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const next: [number, number] = [here[0] + dx, here[1] + dz];
      if (
        !seen.has(next.join()) &&
        walkable(next[0] / 2, next[1] / 2, points)
      ) {
        seen.set(next.join(), here);
        queue.push(next);
      }
    }
  }
  const path: [number, number][] = [];
  let n: [number, number] | null | undefined = closest;
  while (n) {
    path.unshift([n[0] / 2, n[1] / 2]);
    n = seen.get(n.join());
  }
  return path.slice(1);
}
export default function Scene(p: Props) {
  const [hidden, setHidden] = useState(document.hidden),
    [lost, setLost] = useState(false);
  useEffect(() => {
    const fn = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", fn);
    return () => document.removeEventListener("visibilitychange", fn);
  }, []);
  const fallback = (
    <a href="/portfolio" className="fallback">
      Open lightweight portfolio ↗
    </a>
  );
  return (
    <Boundary fallback={fallback}>
      {lost ? (
        fallback
      ) : (
        <Canvas
          shadows={p.playing && p.world < 5 && !p.low ? "soft" : false}
          frameloop={hidden ? "never" : "always"}
          dpr={p.low ? 1 : [1, 1.6]}
          camera={{
            fov: p.playing ? 47 : 28,
            position: p.playing ? [2, 4.8, 16] : [0, 1.58, 6],
          }}
          gl={{
            alpha: true,
            antialias: !p.low,
            powerPreference: p.low ? "low-power" : "high-performance",
          }}
          fallback={fallback}
          onCreated={({ gl }) =>
            gl.domElement.addEventListener(
              "webglcontextlost",
              () => setLost(true),
              { once: true },
            )
          }
        >
          {p.playing && (
            <>
              <color
                attach="background"
                args={[p.day ? "#34455d" : "#111727"]}
              />
              <fog
                attach="fog"
                args={[p.day ? "#34455d" : "#111727", 15, 44]}
              />
            </>
          )}
          <ambientLight intensity={p.day ? 1.65 : 1.22} />
          <directionalLight
            castShadow={p.playing && p.world < 5 && !p.low}
            shadow-mapSize={[512, 512]}
            shadow-normalBias={0.035}
            position={[-3, 5, 5]}
            intensity={2.2}
            color="#ffdbaf"
          />
          <directionalLight
            position={[4, 3, -2]}
            color={p.playing ? worlds[p.world][3] : "#b2a3ff"}
            intensity={2.6}
          />
          <Actor key={p.trip + ":" + p.world + String(p.playing)} {...p} />
          <FrameBudget />
          <AdaptiveDpr />
        </Canvas>
      )}
    </Boundary>
  );
}
