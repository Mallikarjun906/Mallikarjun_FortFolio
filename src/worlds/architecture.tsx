import { useMemo, useEffect } from "react";
import * as T from "three";
export type V = [number, number, number];
export function Block({
  at,
  size,
  color,
  lit = false,
}: {
  at: V;
  size: V;
  color: string;
  lit?: boolean;
}) {
  return (
    <mesh position={at}>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        emissive={lit ? color : "#000"}
        emissiveIntensity={0.75}
      />
    </mesh>
  );
}
export function Label({
  text,
  at,
  width = 2.3,
}: {
  text: string;
  at: V;
  width?: number;
}) {
  const map = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 76;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#172130";
    ctx.fillRect(0, 0, 512, 76);
    ctx.strokeStyle = "#516374";
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, 508, 72);
    ctx.font = '600 29px "Chakra Petch", sans-serif';
    ctx.fillStyle = "#ecf1f5";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 256, 39, 480);
    const texture = new T.CanvasTexture(canvas);
    texture.colorSpace = T.SRGBColorSpace;
    return texture;
  }, [text]);
  useEffect(() => () => map.dispose(), [map]);
  return (
    <sprite position={at} scale={[width, (width * 76) / 512, 1]}>
      <spriteMaterial map={map} transparent depthWrite={false} />
    </sprite>
  );
}
export function Arch({
  at,
  color,
  r = 4,
}: {
  at: V;
  color: string;
  r?: number;
}) {
  return (
    <mesh position={at}>
      <torusGeometry args={[r, 0.1, 8, 64]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.46}
      />
    </mesh>
  );
}
export function Plant({ at }: { at: V }) {
  return (
    <group position={at}>
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.46, 0.34, 0.82, 12]} />
        <meshStandardMaterial color="#b7836b" />
      </mesh>
      {Array.from({ length: 7 }, (_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos(i) * 0.32,
            1.27 + Math.sin(i) * 0.13,
            Math.sin(i) * 0.3,
          ]}
          rotation={[Math.sin(i) * 0.42, i, Math.cos(i) * 0.6]}
          scale={[0.21, 0.7, 0.14]}
        >
          <sphereGeometry args={[1, 10, 8]} />
          <meshStandardMaterial color={i % 2 ? "#69a879" : "#508369"} />
        </mesh>
      ))}
    </group>
  );
}
