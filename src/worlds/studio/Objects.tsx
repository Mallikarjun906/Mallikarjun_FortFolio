import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
export type V = [number, number, number];
export type Build = (s: Studio) => void;
type Motion = (t: number, active: boolean, phase: number) => void;
// Batch stationary parts by finish within each moving assembly.
export class Studio {
  root = new T.Group();
  parent = this.root;
  motions: Motion[] = [];
  private materials = new Map<string, T.Material>();
  private textures: T.Texture[] = [];
  private add(
    g: T.BufferGeometry,
    p: V,
    c: string,
    rot: V = [0, 0, 0],
    metal = 0,
    glow = false,
  ) {
    const key = [c, metal, glow].join();
    let mat = this.materials.get(key);
    if (!mat) {
      mat = new T.MeshStandardMaterial({
        color: c,
        roughness: metal ? 0.3 : 0.68,
        metalness: metal,
        emissive: glow ? c : "#000",
        emissiveIntensity: glow ? 0.6 : 0,
      });
      this.materials.set(key, mat);
    }
    const m = new T.Mesh(g, mat);
    m.position.set(...p);
    m.rotation.set(...rot);
    this.parent.add(m);
    return m;
  }
  box(p: V, size: V, c: string, metal = 0, rot: V = [0, 0, 0], glow = false) {
    return this.add(new T.BoxGeometry(...size), p, c, rot, metal, glow);
  }
  round(p: V, size: V, c: string, r = 0.05, metal = 0.35) {
    return this.add(
      new RoundedBoxGeometry(...size, 2, r),
      p,
      c,
      [0, 0, 0],
      metal,
    );
  }
  tube(
    p: V,
    top: number,
    bottom: number,
    h: number,
    c: string,
    metal = 0.4,
    rot: V = [0, 0, 0],
    sides = 20,
  ) {
    return this.add(
      new T.CylinderGeometry(top, bottom, h, sides),
      p,
      c,
      rot,
      metal,
    );
  }
  ball(p: V, size: V, c: string, metal = 0) {
    const m = this.add(new T.SphereGeometry(1, 16, 12), p, c, [0, 0, 0], metal);
    m.scale.set(...size);
    return m;
  }
  hoop(p: V, r: number, thick: number, c: string, rot: V = [0, 0, 0]) {
    return this.add(new T.TorusGeometry(r, thick, 8, 40), p, c, rot, 0.62);
  }
  rod(a: V, b: V, r: number, c: string) {
    const start = new T.Vector3(...a),
      end = new T.Vector3(...b),
      d = end.sub(start),
      mid = start.addScaledVector(d, 0.5);
    const m = this.tube(mid.toArray() as V, r, r, d.length(), c);
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
    return m;
  }
  group(
    p: V,
    build: () => void,
    motion?: (g: T.Group, t: number, active: boolean, phase: number) => void,
  ) {
    const prev = this.parent,
      g = new T.Group();
    g.position.set(...p);
    prev.add(g);
    this.parent = g;
    build();
    this.parent = prev;
    if (motion) this.motions.push((t, a, phase) => motion(g, t, a, phase));
    return g;
  }
  display(
    p: V,
    w: number,
    h: number,
    title: string,
    lines: string[],
    accent = "#9ae5cc",
  ) {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = Math.max(128, Math.round((512 * h) / w));
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#0c1923";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, 8, canvas.height);
    ctx.font = "bold 32px monospace";
    ctx.fillText(title, 24, 48, 470);
    ctx.font = "23px monospace";
    lines.forEach((l, i) => {
      ctx.fillStyle = i % 2 ? "#e5e9e8" : accent;
      ctx.fillText(l, 24, 88 + i * 35, 465);
    });
    const tex = new T.CanvasTexture(canvas);
    tex.colorSpace = T.SRGBColorSpace;
    this.textures.push(tex);
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map: tex, toneMapped: false }),
    );
    m.position.set(...p);
    this.parent.add(m);
    return m;
  }
  screen(
    p: V,
    w: number,
    h: number,
    title: string,
    lines: string[],
    accent?: string,
  ) {
    this.round(p, [w + 0.07, h + 0.07, 0.09], "#29323c");
    this.display([p[0], p[1], p[2] + 0.05], w, h, title, lines, accent);
  }
  batch(parent = this.root) {
    const groups = new Map<T.Material, T.BufferGeometry[]>();
    for (const obj of [...parent.children]) {
      if (obj instanceof T.Group) {
        this.batch(obj);
        continue;
      }
      if (
        !(obj instanceof T.Mesh) ||
        !(obj.material instanceof T.MeshStandardMaterial)
      )
        continue;
      obj.updateMatrix();
      const geo: T.BufferGeometry = obj.geometry.index
        ? obj.geometry.toNonIndexed()
        : obj.geometry;
      geo.applyMatrix4(obj.matrix);
      if (geo !== obj.geometry) obj.geometry.dispose();
      parent.remove(obj);
      const list = groups.get(obj.material) || [];
      list.push(geo);
      groups.set(obj.material, list);
    }
    groups.forEach((geos, mat) => {
      const merged = mergeGeometries(geos)!;
      const mesh = new T.Mesh(merged, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      geos.forEach((g) => g.dispose());
    });
  }
  dispose() {
    const mats = new Set<T.Material>();
    this.root.traverse((o) => {
      if (o instanceof T.Mesh) {
        o.geometry.dispose();
        mats.add(o.material);
      }
    });
    mats.forEach((m) => m.dispose());
    this.textures.forEach((t) => t.dispose());
  }
}
export function Assembly({
  build,
  active = true,
  phase = 0,
  rotation = 0,
}: {
  build: Build;
  active?: boolean;
  phase?: number;
  rotation?: number;
}) {
  const studio = useMemo(() => {
    const s = new Studio();
    build(s);
    s.batch();
    return s;
  }, [build]);
  const t = useRef(0);
  useEffect(() => () => studio.dispose(), [studio]);
  useFrame((_, dt) => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      t.current += Math.min(dt, 0.1);
    studio.motions.forEach((fn) => fn(t.current, active, phase));
  });
  return (
    <group rotation={[0, rotation, 0]}>
      <primitive object={studio.root} dispose={null} />
    </group>
  );
}
export function table(s: Studio, w = 2, d = 1.22) {
  s.round([0, 0.7, 0], [w, 0.13, d], "#687b83");
  for (const x of [-1, 1])
    for (const z of [-1, 1])
      s.box(
        [x * (w / 2 - 0.13), 0.34, z * (d / 2 - 0.12)],
        [0.09, 0.68, 0.09],
        "#47545b",
        0.7,
      );
}
export function screenStand(
  s: Studio,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  title: string,
  lines: string[],
) {
  s.box([x, y - 0.28, z], [0.07, 0.44, 0.09], "#65717e", 0.65);
  s.screen([x, y, z], w, h, title, lines);
}
export function person(
  s: Studio,
  x: number,
  z: number,
  c: string,
  work = false,
) {
  s.group([x, 0, z], () => {
    s.ball([0, 0.37, 0], [0.092, 0.14, 0.07], c);
    s.ball([0, 0.56, 0], [0.076, 0.085, 0.071], "#ac7956");
    for (const k of [-1, 1]) {
      s.rod([k * 0.04, 0.26, 0], [k * 0.058, 0.065, 0], 0.032, "#384357");
      s.group(
        [k * 0.074, 0.43, 0],
        () => s.rod([0, 0, 0], [k * 0.055, -0.1, 0.075], 0.025, c),
        (g, t) => {
          if (work) g.rotation.x = Math.sin(t * 3) * 0.52;
        },
      );
    }
  });
}
