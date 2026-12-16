// Usage: node scripts/bake-reflections.mjs input.hdr output.hdr
// Bake the cube-UV atlas once so mobile GPUs can sample it directly.
import fs from "node:fs";
import { FloatType } from "three";
import { HDRLoader } from "three/examples/jsm/loaders/HDRLoader.js";
const input = fs.readFileSync(process.argv[2]);
const hdr = new HDRLoader()
  .setDataType(FloatType)
  .parse(
    input.buffer.slice(input.byteOffset, input.byteOffset + input.byteLength),
  );
const size = 64,
  width = 336,
  height = size * 4,
  atlas = Buffer.alloc(width * height * 4);
for (let mip = 6; mip >= -2; mip--) {
  const side = 2 ** Math.max(mip, 4),
    spread = [1.55, 1.18, 0.87, 0.65, 0.45, 0.3, 0.19, 0.095, 0.035][mip + 2];
  for (let face = 0; face < 6; face++)
    for (let y = 0; y < side; y++)
      for (let x = 0; x < side; x++) {
        const u = ((x - 0.5) / (side - 2)) * 2 - 1,
          v = ((y - 0.5) / (side - 2)) * 2 - 1;
        let [a, b, c] = [
          [1, v, u],
          [-u, 1, -v],
          [-u, v, 1],
          [-1, v, -u],
          [-u, -1, v],
          [u, v, -1],
        ][face];
        const mag = Math.hypot(a, b, c);
        a /= mag;
        b /= mag;
        c /= mag;
        const axis = Math.hypot(a, c) || 1,
          tx = c / axis,
          tz = -a / axis,
          ox = b * tz,
          oy = c * tx - a * tz,
          oz = -b * tx;
        const rgb = [0, 0, 0];
        for (let j = 0; j < 64; j++) {
          const angle = j * 2.399963,
            r = Math.sqrt((j + 0.5) / 64) * spread,
            dx = Math.cos(angle) * r,
            dy = Math.sin(angle) * r;
          const X = a + tx * dx + ox * dy,
            Y = b + oy * dy,
            Z = c + tz * dx + oz * dy;
          const px =
              Math.floor((Math.atan2(Z, X) / (Math.PI * 2) + 0.5) * hdr.width) %
              hdr.width,
            py = Math.min(
              hdr.height - 1,
              Math.floor(
                (0.5 - Math.asin(Y / Math.hypot(X, Y, Z)) / Math.PI) *
                  hdr.height,
              ),
            );
          const i = 4 * (px + py * hdr.width);
          for (let k = 0; k < 3; k++) rgb[k] += hdr.data[i + k] / 64;
        }
        const exponent = Math.ceil(Math.log2(Math.max(0.00001, ...rgb))),
          col = x + (face % 3) * side + Math.max(0, 4 - mip) * 48,
          row =
            height - 1 - (y + Math.floor(face / 3) * side + 4 * (size - side)),
          offset = (row * width + col) * 4;
        rgb.forEach(
          (val, k) =>
            (atlas[offset + k] = Math.min(
              255,
              Math.round((val * 255) / 2 ** exponent),
            )),
        );
        atlas[offset + 3] = exponent + 128;
      }
}
const bytes = [
  Buffer.from(
    "#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y " +
      height +
      " +X " +
      width +
      "\n",
  ),
];
for (let y = 0; y < height; y++) {
  bytes.push(Buffer.from([2, 2, width >> 8, width & 255]));
  for (let c = 0; c < 4; c++) {
    for (let x = 0; x < width; x += 127) {
      const n = Math.min(127, width - x),
        out = Buffer.alloc(n + 1);
      out[0] = n;
      for (let j = 0; j < n; j++)
        out[j + 1] = atlas[4 * (y * width + x + j) + c];
      bytes.push(out);
    }
  }
}
fs.writeFileSync(process.argv[3], Buffer.concat(bytes));
