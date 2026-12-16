import { create } from "zustand";
export const controls = {
  x: 0,
  z: 0,
  jump: false,
  altitudeStep: 0,
  target: null as [number, number] | null,
  skip: false,
  near: -1,
  galaxyOverview: false,
};
export const limit = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));
export function validWorlds(v: unknown): number[] {
  return Array.isArray(v)
    ? [...new Set(v.filter((n) => Number.isInteger(n) && n >= 0 && n < 7))]
    : [];
}
function saved() {
  if (typeof window === "undefined") return [];
  try {
    return validWorlds(
      JSON.parse(localStorage.getItem("mu-discoveries") || "[]"),
    );
  } catch {
    return [];
  }
}
export const useGame = create<{
  visited: number[];
  discover: (w: number) => void;
}>((set) => ({
  visited: saved(),
  discover: (w) =>
    set((s) => {
      const visited = validWorlds([...s.visited, w]);
      try {
        localStorage.setItem("mu-discoveries", JSON.stringify(visited));
      } catch {
        /* Storage may be disabled. */
      }
      return { visited };
    }),
}));
export function spot(i: number, count: number, world = -1): [number, number] {
  if (world === 0) return i === 0 ? [0, -1.8] : [-4.3, -10.49];
  const cols = Math.ceil(Math.sqrt(count));
  return [
    ((i % cols) - (cols - 1) / 2) * 3.3,
    (Math.floor(i / cols) - (Math.ceil(count / cols) - 1) / 2) * 3.3 - 1.8,
  ];
}
export function walkable(x: number, z: number, points: [number, number][]) {
  return (
    Math.abs(x) < 11.4 &&
    Math.abs(z) < 11.4 &&
    points.every(([a, b]) => Math.hypot(x - a, z - b) > 0.98)
  );
}
