import { deflateSync } from "node:zlib"
import { writeFileSync } from "node:fs"
const W = 1240, H = 1754
const crcT = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c })
const crc = (b) => { let c = -1; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0 }
const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]) }
const lerp = (a, b, t) => a + (b - a) * t
const top = [14, 38, 102], bottom = [4, 11, 32]
const glows = [{ x: 0.92, y: 0.08, r: 0.75, c: [15, 101, 244], a: 0.55 }, { x: 0.05, y: 0.98, r: 0.6, c: [255, 107, 74], a: 0.10 }]
let seed = 7; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296
const raw = Buffer.alloc((W * 3 + 1) * H)
for (let y = 0; y < H; y++) {
  raw[y * (W * 3 + 1)] = 0
  for (let x = 0; x < W; x++) {
    const t = Math.min(1, Math.max(0, (y / H) * 0.85 + (1 - x / W) * 0.15))
    let c = [0, 1, 2].map((i) => lerp(top[i], bottom[i], t))
    for (const g of glows) {
      const dx = x / W - g.x, dy = (y / H - g.y) * (H / W), d = Math.sqrt(dx * dx + dy * dy) / g.r
      const k = Math.max(0, 1 - d) ** 2 * g.a
      c = c.map((v, i) => lerp(v, g.c[i], k))
    }
    const n = (rnd() - 0.5) * 22
    const o = y * (W * 3 + 1) + 1 + x * 3
    for (let i = 0; i < 3; i++) raw[o + i] = Math.max(0, Math.min(255, Math.round(c[i] + n)))
  }
}
const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 2
writeFileSync(process.argv[2], Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]))
console.log("bg written")
