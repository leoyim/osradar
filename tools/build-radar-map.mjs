/**
 * 生成两份「马赛克/点阵」世界陆地底图（Natural Earth 1:110m land，公有领域，仅陆地轮廓、无国界）：
 *   public/radar-map.svg  —— 雷达用：太平洋/中国居中伪圆柱投影，圆形裁切
 *   public/globe-map.png  —— 3D 地球用：2:1 等距圆柱（equirectangular）透明贴图
 *
 * 用法：node tools/build-radar-map.mjs [<本地 land-110m.json 路径或 URL>]
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = 'https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json';
const input = process.argv[2] || SOURCE;

const raw = /^https?:\/\//.test(input)
  ? await (await fetch(input)).text()
  : fs.readFileSync(path.resolve(ROOT, input), 'utf8');

const topo = JSON.parse(raw);
const [sx, sy] = topo.transform.scale;
const [tx, ty] = topo.transform.translate;

const arcs = topo.arcs.map((arc) => {
  let x = 0;
  let y = 0;
  return arc.map(([dx, dy]) => {
    x += dx;
    y += dy;
    return [x * sx + tx, y * sy + ty];
  });
});

const ringOf = (ids) => {
  const pts = [];
  for (const id of ids) {
    const arc = id < 0 ? arcs[~id].slice().reverse() : arcs[id];
    for (const p of arc) {
      if (!pts.length || p[0] !== pts.at(-1)[0] || p[1] !== pts.at(-1)[1]) pts.push(p);
    }
  }
  return pts;
};

/** 展开跨 ±180° 经线的环，避免首尾闭合时横穿地图产生假线 */
const unwrapRing = (pts) => {
  let prev = pts[0]?.[0] ?? 0;
  return pts.map(([lon, lat], i) => {
    if (i === 0) return [lon, lat];
    let l = lon;
    while (l - prev > 180) l -= 360;
    while (l - prev < -180) l += 360;
    prev = l;
    return [l, lat];
  });
};

const polygons = topo.objects.land.geometries[0].arcs.map((poly) => poly.map((ring) => unwrapRing(ringOf(ring))));
const boxes = polygons.map((rings) => {
  let minX = 180, maxX = -180, minY = 90, maxY = -90;
  for (const [x, y] of rings[0]) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  return { rings, minX, maxX, minY, maxY };
});

function inRing(lon, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function inLand(lon, lat) {
  for (const shift of [0, 360, -360]) {
    const L = lon + shift;
    for (const b of boxes) {
      if (L < b.minX || L > b.maxX || lat < b.minY || lat > b.maxY) continue;
      let inside = false;
      for (const ring of b.rings) if (inRing(L, lat, ring)) inside = !inside;
      if (inside) return true;
    }
  }
  return false;
}

const wrapLon = (lon, center) => {
  let d = lon - center;
  while (d > 180) d -= 360;
  while (d < -180) d += 360;
  return d;
};

/* ---------- 1. 雷达底图：太平洋/中国居中马赛克投影 ---------- */
const CX = 200;
const CY = 200;
const R = 152;
const LON0 = 150; // 中国标准世界地图常见中央经线附近，太平洋居中
const radarCells = [];
const LON_STEP = 2.4;
const LAT_STEP = 1.8;
const DW = 2.3;
const DH = 2.7;

for (let lat = -84; lat <= 84; lat += LAT_STEP) {
  for (let lon = -180; lon < 180; lon += LON_STEP) {
    if (!inLand(lon + LON_STEP / 2, lat + LAT_STEP / 2)) continue;
    const x = CX + (wrapLon(lon, LON0) / 180) * (R * 0.96);
    const y = CY - (lat / 90) * (R * 0.9);
    const dx = x - CX;
    const dy = y - CY;
    if (dx * dx + dy * dy > (R - 2) * (R - 2)) continue;
    radarCells.push(`M${(x - DW / 2).toFixed(1)} ${(y - DH / 2).toFixed(1)}h${DW}v${DH}h-${DW}Z`);
  }
}

const radarSvg = `<!-- Natural Earth 1:110m land (public domain). Pacific/China-centered pseudocylindrical mosaic, no political borders. -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs>
    <clipPath id="land-clip"><circle cx="200" cy="200" r="${R}" /></clipPath>
    <radialGradient id="land-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#33f078" stop-opacity=".55" />
      <stop offset="100%" stop-color="#158c42" stop-opacity=".28" />
    </radialGradient>
  </defs>
  <g clip-path="url(#land-clip)">
    <path d="${radarCells.join('')}" fill="url(#land-glow)" />
  </g>
</svg>
`;
fs.writeFileSync(path.join(ROOT, 'public', 'radar-map.svg'), radarSvg);

/* ---------- 2. 3D 地球贴图：2:1 等距圆柱马赛克 PNG ---------- */
const W = 2048;
const H = 1024;
const rgba = Buffer.alloc(W * H * 4);
const G_STEP = 0.35;
const DOT = 3;

const putDot = (px, py) => {
  for (let dy = 0; dy < DOT; dy++) {
    const y = py + dy;
    if (y < 0 || y >= H) continue;
    for (let dx = 0; dx < DOT; dx++) {
      const x = px + dx;
      if (x < 0 || x >= W) continue;
      const i = (y * W + x) * 4;
      rgba[i] = 54;
      rgba[i + 1] = 232;
      rgba[i + 2] = 118;
      rgba[i + 3] = Math.max(rgba[i + 3], 190);
    }
  }
};

for (let lat = -85; lat <= 85; lat += G_STEP) {
  for (let lon = -180; lon < 180; lon += G_STEP) {
    if (!inLand(lon + G_STEP / 2, lat + G_STEP / 2)) continue;
    const x = Math.round(((lon + 180) / 360) * W);
    const y = Math.round(((90 - lat) / 180) * H);
    putDot(x, y);
  }
}

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
  const t = Buffer.from(type, 'ascii');
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])));
  return Buffer.concat([len, t, data, crc]);
};

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 6; // RGBA
const scan = Buffer.alloc((W * 4 + 1) * H);
for (let y = 0; y < H; y++) {
  rgba.copy(scan, y * (W * 4 + 1) + 1, y * W * 4, (y + 1) * W * 4);
}
const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk('IHDR', ihdr),
  chunk('IDAT', zlib.deflateSync(scan, { level: 9 })),
  chunk('IEND', Buffer.alloc(0)),
]);
fs.writeFileSync(path.join(ROOT, 'public', 'globe-map.png'), png);

console.log(
  `radar-map.svg: ${radarCells.length} cells (${(radarSvg.length / 1024).toFixed(1)} KB); globe-map.png: ${W}x${H} (${(png.length / 1024).toFixed(1)} KB)`
);
