// Renders placeholder frames for the SpaceAR scroll sequence (a wireframe room: scan → detect → place)
// so the image-sequence pipeline can be built and tested before the real video exists.
// Run: npm run sequence:placeholder   (replace public/sequences/spacear/*.webp with real frames later)
import { mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { withChrome } from "./lib/chrome.mjs";

const OUT = new URL("../public/sequences/spacear/", import.meta.url);
const FRAMES = 120;
const WIDTH = 1280;
const HEIGHT = 720;
const QUALITY = 0.78;

// Runs inside the browser. p = progress 0..1.
function drawFrame(ctx, W, H, p) {
  const C = {
    bg: "#0b0c10",
    grid: "rgba(242,240,232,0.07)",
    edge: "rgba(242,240,232,0.42)",
    fg: "#f2f0e8",
    muted: "#8b8c93",
    accent: "#a78bfa",
    accentFill: "rgba(167,139,250,0.10)",
    teal: "#2dd4bf",
    live: "#a3e635",
  };
  const clamp = (t) => Math.min(1, Math.max(0, t));
  const smooth = (t) => clamp(t) * clamp(t) * (3 - 2 * clamp(t));
  const seg = (a, b) => smooth((p - a) / (b - a));
  const mono = (size, weight = 500) => `${weight} ${size}px ui-monospace, Consolas, monospace`;

  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);

  // Camera: slow dolly + yaw for parallax.
  const camX = -0.2 + 0.5 * smooth(p);
  const camY = 1.45;
  const yawCam = ((-9 + 15 * smooth(p)) * Math.PI) / 180;
  const f = 760;
  const cx = W * 0.5;
  const cy = H * 0.4;
  const proj = (x, y, z) => {
    const dx = x - camX;
    const rx = dx * Math.cos(yawCam) - z * Math.sin(yawCam);
    const rz = Math.max(0.35, dx * Math.sin(yawCam) + z * Math.cos(yawCam));
    return [cx + (f * rx) / rz, cy - (f * (y - camY)) / rz];
  };
  const line = (a, b) => {
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.stroke();
  };
  const poly = (pts, fill) => {
    ctx.beginPath();
    pts.forEach((pt, i) => (i ? ctx.lineTo(pt[0], pt[1]) : ctx.moveTo(pt[0], pt[1])));
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.stroke();
  };
  const box = (x0, x1, y0, y1, z0, z1, fill) => {
    const v = [
      [x0, y0, z0],
      [x1, y0, z0],
      [x1, y0, z1],
      [x0, y0, z1],
      [x0, y1, z0],
      [x1, y1, z0],
      [x1, y1, z1],
      [x0, y1, z1],
    ].map(([x, y, z]) => proj(x, y, z));
    if (fill) poly([v[4], v[5], v[6], v[7]], fill);
    [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 4],
      [0, 4],
      [1, 5],
      [2, 6],
      [3, 7],
    ].forEach(([a, b]) => line(v[a], v[b]));
    return v;
  };

  // Room: floor grid + back wall.
  ctx.lineWidth = 1;
  ctx.strokeStyle = C.grid;
  for (let x = -4; x <= 4.001; x += 0.5) line(proj(x, 0, 1.7), proj(x, 0, 9));
  for (let z = 2; z <= 9.001; z += 0.5) line(proj(-4, 0, z), proj(4, 0, z));
  ctx.strokeStyle = "rgba(242,240,232,0.16)";
  poly([proj(-4, 0, 9), proj(4, 0, 9), proj(4, 3, 9), proj(-4, 3, 9)]);

  // Scan sweep across the floor.
  const scan = seg(0.04, 0.36);
  const zScan = 1.8 + scan * 7;
  ctx.fillStyle = C.teal;
  for (let x = -4; x <= 4.001; x += 0.5) {
    for (let z = 2; z <= zScan; z += 0.5) {
      const [sx, sy] = proj(x, 0, z);
      ctx.globalAlpha = 0.55 * (1 - seg(0.55, 0.8));
      ctx.fillRect(sx - 1.5, sy - 1.5, 3, 3);
    }
  }
  ctx.globalAlpha = 1;
  if (scan > 0 && scan < 1) {
    ctx.strokeStyle = C.teal;
    ctx.lineWidth = 2;
    line(proj(-4, 0, zScan), proj(4, 0, zScan));
  }

  // Existing object: side table, then detection box.
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = C.edge;
  const table = box(-1.5, -0.85, 0, 0.72, 5.6, 6.2);
  const det = seg(0.3, 0.42);
  if (det > 0) {
    const xs = table.map((v) => v[0]);
    const ys = table.map((v) => v[1]);
    const [l, r, t, b] = [
      Math.min(...xs) - 10,
      Math.max(...xs) + 10,
      Math.min(...ys) - 10,
      Math.max(...ys) + 10,
    ];
    ctx.globalAlpha = det * (1 - seg(0.6, 0.72) * 0.6);
    ctx.strokeStyle = C.teal;
    ctx.setLineDash([6, 6]);
    ctx.strokeRect(l, t, r - l, b - t);
    ctx.setLineDash([]);
    ctx.fillStyle = C.teal;
    ctx.font = mono(13);
    ctx.fillText("TABLE  0.94", l, t - 10);
    ctx.globalAlpha = 1;
  }

  // Placement reticle, then the sofa drops in.
  const ret = seg(0.42, 0.52);
  if (ret > 0) {
    ctx.strokeStyle = C.accent;
    ctx.globalAlpha = ret * (0.5 + 0.5 * Math.sin(p * 60) * (1 - seg(0.7, 0.8)));
    ctx.lineWidth = 1.5;
    const ring = [];
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 36)
      ring.push(proj(0.95 + Math.cos(a) * 1.25, 0, 4.9 + Math.sin(a) * 0.7));
    poly(ring);
    ctx.globalAlpha = 1;
  }
  const drop = seg(0.5, 0.74);
  if (drop > 0) {
    const lift = (1 - drop) * 1.4;
    ctx.globalAlpha = drop;
    ctx.strokeStyle = C.accent;
    ctx.lineWidth = 2;
    box(-0.1, 2.0, lift, 0.45 + lift, 4.45, 5.35, C.accentFill);
    box(-0.1, 2.0, 0.45 + lift, 0.88 + lift, 5.15, 5.35, C.accentFill);
    box(-0.1, 0.05, 0.45 + lift, 0.65 + lift, 4.45, 5.15);
    box(1.85, 2.0, 0.45 + lift, 0.65 + lift, 4.45, 5.15);
    ctx.globalAlpha = 1;
  }
  const dims = seg(0.74, 0.84);
  if (dims > 0) {
    const [lx, ly] = proj(-0.1, 0.88, 5.35);
    const [rx] = proj(2.0, 0.88, 5.35);
    ctx.globalAlpha = dims;
    ctx.strokeStyle = C.fg;
    ctx.lineWidth = 1;
    line([lx, ly - 22], [rx, ly - 22]);
    line([lx, ly - 28], [lx, ly - 16]);
    line([rx, ly - 28], [rx, ly - 16]);
    ctx.fillStyle = C.fg;
    ctx.font = mono(14);
    ctx.fillText("SOFA · 210 × 90 CM", lx, ly - 36);
    ctx.globalAlpha = 1;
  }
  const fits = seg(0.86, 0.95);
  if (fits > 0) {
    const [lx, ly] = proj(-0.1, 0, 4.45);
    ctx.globalAlpha = fits;
    ctx.fillStyle = C.live;
    ctx.font = mono(15, 600);
    ctx.fillText("✓ FITS — 34 CM CLEARANCE", lx, ly + 34);
    ctx.globalAlpha = 1;
  }

  // Phone: slides in, turns toward the room, then sways gently.
  const enter = seg(0, 0.26);
  const yaw = ((70 - 62 * seg(0, 0.32)) * Math.PI) / 180 + Math.sin(p * Math.PI * 2) * 0.08 * seg(0.32, 1);
  const pw = 150;
  const ph = 300;
  const px = W * (1.12 - 0.25 * enter);
  const py = H * 0.56 + Math.sin(p * Math.PI * 3) * 6;
  const sx = Math.cos(yaw);
  const depth = 10 * Math.sin(yaw);
  const left = px - (pw * sx) / 2;
  const top = py - ph / 2;
  const scanPhase = scan > 0 && scan < 1;
  if (scanPhase) {
    ctx.fillStyle = "rgba(45,212,191,0.07)";
    ctx.beginPath();
    ctx.moveTo(left + 20 * sx, top + 30);
    const a = proj(-4, 0, zScan);
    const b = proj(4, 0, zScan);
    ctx.lineTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = "#16171d";
  ctx.strokeStyle = C.edge;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(left + pw * sx, top + 4, depth, ph - 8, 6);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(left, top, pw * sx, ph, 22 * sx + 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#0e0f14";
  ctx.beginPath();
  ctx.roundRect(left + 8 * sx, top + 10, (pw - 16) * sx, ph - 20, 16 * sx + 1);
  ctx.fill();
  if (sx > 0.45) {
    const mid = left + (pw * sx) / 2;
    ctx.strokeStyle = C.accent;
    ctx.lineWidth = 1.5;
    line([mid - 14, py], [mid + 14, py]);
    line([mid, py - 14], [mid, py + 14]);
    ctx.fillStyle = C.muted;
    ctx.font = mono(10);
    ctx.textAlign = "center";
    ctx.fillText(
      scanPhase ? "SCANNING" : p < 0.5 ? "DETECTING" : p < 0.86 ? "PLACING" : "PLACED",
      mid,
      top + ph - 26,
    );
    ctx.textAlign = "left";
  }

  ctx.fillStyle = C.muted;
  ctx.font = mono(11);
  ctx.textAlign = "right";
  ctx.fillText("PLACEHOLDER SEQUENCE — REPLACE WITH REAL FRAMES", W - 24, H - 22);
  ctx.textAlign = "left";
}

mkdirSync(OUT, { recursive: true });
for (const file of readdirSync(OUT)) if (/^\d+\.webp$/.test(file)) rmSync(new URL(file, OUT));

await withChrome(async ({ evaluate }) => {
  await evaluate(`
    window.__draw = ${drawFrame.toString()};
    window.__canvas = Object.assign(document.createElement("canvas"), { width: ${WIDTH}, height: ${HEIGHT} });
    true;
  `);
  for (let i = 0; i < FRAMES; i++) {
    const dataUrl = await evaluate(`(() => {
      const ctx = window.__canvas.getContext("2d");
      window.__draw(ctx, ${WIDTH}, ${HEIGHT}, ${i / (FRAMES - 1)});
      return window.__canvas.toDataURL("image/webp", ${QUALITY});
    })()`);
    const name = `${String(i + 1).padStart(4, "0")}.webp`;
    writeFileSync(new URL(name, OUT), Buffer.from(dataUrl.split(",")[1], "base64"));
  }
});

const dir = fileURLToPath(OUT);
const total = readdirSync(dir).reduce((sum, f) => sum + statSync(join(dir, f)).size, 0);
console.log(
  `${FRAMES} frames (${WIDTH}×${HEIGHT}) → public/sequences/spacear, ${(total / 1024 / 1024).toFixed(2)} MB`,
);
