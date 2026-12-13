import type { PainterId, Palette } from "../types";

type Ctx = CanvasRenderingContext2D;

export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    // mulberry32
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgba(hex: string, a: number) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}

/** Relative luminance (0..1) of a hex color. */
export function luminance(hex: string) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function linear(ctx: Ctx, w: number, h: number, colors: string[]) {
  const g = ctx.createLinearGradient(0, 0, w * 0.3, h);
  colors.forEach((c, i) => g.addColorStop(colors.length === 1 ? 0 : i / (colors.length - 1), c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

function vignette(ctx: Ctx, w: number, h: number, a = 0.35) {
  const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, `rgba(0,0,0,${a})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

function petal(ctx: Ctx, len: number, width: number) {
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(width, -len / 2, 0, -len);
  ctx.quadraticCurveTo(-width, -len / 2, 0, 0);
  ctx.closePath();
}

function flower(ctx: Ctx, x: number, y: number, r: number, petals: number, color: string, center: string, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = color;
  for (let i = 0; i < petals; i++) {
    ctx.rotate((Math.PI * 2) / petals);
    petal(ctx, r, r * 0.45);
    ctx.fill();
  }
  ctx.fillStyle = center;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function mandala(ctx: Ctx, x: number, y: number, R: number, color: string, alpha: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = rgba(color, alpha);
  ctx.fillStyle = rgba(color, alpha * 0.5);
  ctx.lineWidth = Math.max(1.5, R / 160);
  const rings = 6;
  for (let k = 1; k <= rings; k++) {
    const r = (R * k) / rings;
    const n = 8 + k * 4;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < n; i++) {
      ctx.save();
      ctx.rotate((i / n) * Math.PI * 2 + k * 0.2);
      ctx.translate(0, -r);
      petal(ctx, R / rings * 0.9, R / rings * 0.35);
      if (k % 2) ctx.fill();
      else ctx.stroke();
      ctx.restore();
    }
  }
  ctx.restore();
}

function diyaShape(ctx: Ctx, x: number, y: number, s: number, accent: string) {
  // flame glow
  const glow = ctx.createRadialGradient(x, y - s * 0.75, 0, x, y - s * 0.75, s * 1.6);
  glow.addColorStop(0, "rgba(255,214,102,0.75)");
  glow.addColorStop(1, "rgba(255,214,102,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y - s * 0.75, s * 1.6, 0, Math.PI * 2);
  ctx.fill();
  // flame
  ctx.fillStyle = "#ffd166";
  ctx.beginPath();
  ctx.moveTo(x, y - s * 1.25);
  ctx.quadraticCurveTo(x + s * 0.28, y - s * 0.7, x, y - s * 0.38);
  ctx.quadraticCurveTo(x - s * 0.28, y - s * 0.7, x, y - s * 1.25);
  ctx.fill();
  ctx.fillStyle = "#ff8c42";
  ctx.beginPath();
  ctx.moveTo(x, y - s * 0.95);
  ctx.quadraticCurveTo(x + s * 0.13, y - s * 0.6, x, y - s * 0.42);
  ctx.quadraticCurveTo(x - s * 0.13, y - s * 0.6, x, y - s * 0.95);
  ctx.fill();
  // bowl
  const bowl = ctx.createLinearGradient(x, y - s * 0.4, x, y + s * 0.3);
  bowl.addColorStop(0, "#d9480f");
  bowl.addColorStop(1, "#7c2d12");
  ctx.fillStyle = bowl;
  ctx.beginPath();
  ctx.moveTo(x - s, y - s * 0.38);
  ctx.quadraticCurveTo(x, y + s * 0.55, x + s, y - s * 0.38);
  ctx.quadraticCurveTo(x + s * 0.6, y - s * 0.3, x + s * 0.95, y - s * 0.5);
  ctx.lineTo(x - s * 0.95, y - s * 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = s * 0.05;
  ctx.beginPath();
  ctx.moveTo(x - s * 0.7, y - s * 0.2);
  ctx.quadraticCurveTo(x, y + s * 0.15, x + s * 0.7, y - s * 0.2);
  ctx.stroke();
}

function heart(ctx: Ctx, x: number, y: number, s: number) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.3);
  ctx.bezierCurveTo(x, y, x - s * 0.5, y, x - s * 0.5, y + s * 0.3);
  ctx.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.8, x, y + s);
  ctx.bezierCurveTo(x, y + s * 0.8, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3);
  ctx.bezierCurveTo(x + s * 0.5, y, x, y, x, y + s * 0.3);
  ctx.fill();
}

function star(ctx: Ctx, x: number, y: number, r: number, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rr = i % 2 ? r * 0.45 : r;
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  ctx.closePath();
  ctx.fill();
}

function cloud(ctx: Ctx, x: number, y: number, s: number) {
  ctx.beginPath();
  ctx.arc(x, y, s * 0.5, Math.PI * 0.5, Math.PI * 1.5);
  ctx.arc(x + s * 0.5, y - s * 0.4, s * 0.55, Math.PI, Math.PI * 2);
  ctx.arc(x + s * 1.15, y - s * 0.15, s * 0.42, Math.PI * 1.2, Math.PI * 0.5);
  ctx.closePath();
  ctx.fill();
}

export interface PaintArgs {
  w: number;
  h: number;
  palette: Palette;
  seed: number;
  bgImage?: CanvasImageSource | null;
  bgImageSize?: { w: number; h: number };
}

export const PAINTERS: Record<PainterId, (ctx: Ctx, a: PaintArgs) => void> = {
  gradient(ctx, { w, h, palette, seed }) {
    linear(ctx, w, h, palette.bg);
    const r = rng(seed);
    ctx.globalCompositeOperation = "overlay";
    for (let i = 0; i < 3; i++) {
      const g = ctx.createRadialGradient(r() * w, r() * h, 0, r() * w, r() * h, w * (0.5 + r() * 0.5));
      g.addColorStop(0, rgba(palette.accent, 0.35));
      g.addColorStop(1, rgba(palette.accent, 0));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.globalCompositeOperation = "source-over";
  },
  sunrise(ctx, { w, h, palette, seed }) {
    linear(ctx, w, h, palette.bg);
    const r = rng(seed);
    const cx = w / 2;
    const cy = h * 0.72;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = rgba(palette.accent, 0.16);
    const rays = 18;
    for (let i = 0; i < rays; i++) {
      ctx.rotate((Math.PI * 2) / rays);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-w * 0.07, -h);
      ctx.lineTo(w * 0.07, -h);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    const sun = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.26);
    sun.addColorStop(0, "rgba(255,250,220,1)");
    sun.addColorStop(0.55, rgba(palette.accent, 0.9));
    sun.addColorStop(1, rgba(palette.accent, 0));
    ctx.fillStyle = sun;
    ctx.beginPath();
    ctx.arc(cx, cy, w * 0.26, 0, Math.PI * 2);
    ctx.fill();
    // hills
    for (let k = 0; k < 3; k++) {
      ctx.fillStyle = rgba(palette.bg[palette.bg.length - 1], 0.45 + k * 0.2);
      ctx.beginPath();
      ctx.moveTo(0, h);
      const base = h * (0.74 + k * 0.06);
      for (let x = 0; x <= w; x += w / 8) ctx.lineTo(x, base - Math.sin(x / w * Math.PI * (1.5 + k) + r() * 2) * h * 0.035);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    }
    // birds
    ctx.strokeStyle = rgba("#000000", 0.35);
    ctx.lineWidth = 4;
    for (let i = 0; i < 4; i++) {
      const bx = w * (0.15 + r() * 0.7);
      const by = h * (0.12 + r() * 0.2);
      const s = 18 + r() * 14;
      ctx.beginPath();
      ctx.moveTo(bx - s, by);
      ctx.quadraticCurveTo(bx - s / 2, by - s / 2, bx, by);
      ctx.quadraticCurveTo(bx + s / 2, by - s / 2, bx + s, by);
      ctx.stroke();
    }
  },
  night(ctx, a) {
    const { w, h, palette, seed } = a;
    linear(ctx, w, h, palette.bg);
    const r = rng(seed);
    for (let i = 0; i < 140; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.7})`;
      ctx.beginPath();
      ctx.arc(r() * w, r() * h * 0.8, r() * 2.6 + 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    // crescent moon
    const mx = w * 0.78;
    const my = h * 0.16;
    const mr = w * 0.1;
    const glow = ctx.createRadialGradient(mx, my, mr * 0.5, mx, my, mr * 3);
    glow.addColorStop(0, rgba(palette.accent, 0.35));
    glow.addColorStop(1, rgba(palette.accent, 0));
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = palette.accent;
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(mx + mr * 0.45, my - mr * 0.25, mr * 0.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "destination-over";
    linear(ctx, w, h, palette.bg);
    ctx.globalCompositeOperation = "source-over";
    // skyline of hills
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += w / 10) ctx.lineTo(x, h * 0.86 - Math.sin(x / w * 7 + r()) * h * 0.02);
    ctx.lineTo(w, h);
    ctx.fill();
  },
  stars(ctx, { w, h, palette, seed }) {
    linear(ctx, w, h, palette.bg);
    const r = rng(seed);
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = rgba(palette.accent, 0.2 + r() * 0.7);
      star(ctx, r() * w, r() * h, 4 + r() * 16);
    }
    ctx.fillStyle = rgba(palette.accent, 0.9);
    star(ctx, w * 0.5, h * 0.1, 46);
  },
  mandala(ctx, { w, h, palette, seed }) {
    linear(ctx, w, h, palette.bg);
    const r = rng(seed);
    const corner = r() > 0.5;
    if (corner) {
      mandala(ctx, 0, 0, w * 0.55, palette.accent, 0.35);
      mandala(ctx, w, h, w * 0.55, palette.accent, 0.35);
    } else {
      mandala(ctx, w / 2, h * 0.45, w * 0.62, palette.accent, 0.22);
    }
    vignette(ctx, w, h, 0.25);
  },
  rangoli(ctx, { w, h, palette, seed }) {
    linear(ctx, w, h, palette.bg);
    const r = rng(seed);
    const colors = [palette.accent, "#f43f5e", "#22c55e", "#3b82f6", "#f59e0b", "#a855f7"];
    const pts: [number, number, number][] = [
      [w * 0.5, h * 0.06, w * 0.16],
      [w * 0.08, h * 0.3, w * 0.12],
      [w * 0.92, h * 0.3, w * 0.12],
      [w * 0.12, h * 0.76, w * 0.14],
      [w * 0.88, h * 0.76, w * 0.14],
    ];
    for (const [x, y, s] of pts) {
      for (let k = 4; k >= 1; k--) {
        flower(ctx, x, y, (s * k) / 4 + s * 0.2, 8 + k * 2, rgba(colors[Math.floor(r() * colors.length)], 0.85), palette.accent, r());
      }
    }
    // dotted border
    ctx.fillStyle = rgba(palette.accent, 0.7);
    for (let x = 30; x < w; x += 36) {
      ctx.beginPath();
      ctx.arc(x, 24, 6, 0, Math.PI * 2);
      ctx.arc(x, h - 24, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  },
  floral(ctx, { w, h, palette, seed }) {
    linear(ctx, w, h, palette.bg);
    const r = rng(seed);
    const colors = ["#f472b6", "#fb7185", "#fbbf24", "#ffffff", "#c084fc", "#fb923c"];
    for (let i = 0; i < 26; i++) {
      // flowers hug the edges, leaving the centre clear for text
      const edge = Math.floor(r() * 4);
      const t = r();
      const x = edge === 0 ? t * w : edge === 1 ? w - r() * w * 0.14 : edge === 2 ? t * w : r() * w * 0.14;
      const y = edge === 0 ? r() * h * 0.1 : edge === 1 ? t * h : edge === 2 ? h - r() * h * 0.1 : t * h;
      // leaves
      ctx.fillStyle = rgba("#15803d", 0.7);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(r() * Math.PI * 2);
      petal(ctx, 70, 26);
      ctx.fill();
      ctx.restore();
      flower(ctx, x, y, 34 + r() * 40, 5 + Math.floor(r() * 4), rgba(colors[Math.floor(r() * colors.length)], 0.92), "#fde047", r() * 6);
    }
  },
  lotus(ctx, { w, h, palette }) {
    linear(ctx, w, h, palette.bg);
    mandala(ctx, w / 2, h * 0.42, w * 0.5, palette.accent, 0.15);
    const cx = w / 2;
    const cy = h * 0.82;
    const s = w * 0.2;
    // water
    ctx.fillStyle = rgba("#ffffff", 0.12);
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(cx, cy + s * 0.15 + i * 18, s * (1.6 + i * 0.5), s * 0.16, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    const layers: [number, number, string][] = [
      [9, 1.1, "#f9a8d4"],
      [7, 0.95, "#f472b6"],
      [5, 0.8, "#ec4899"],
    ];
    for (const [n, k, c] of layers) {
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + ((i - (n - 1) / 2) / n) * Math.PI * 0.95;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(a + Math.PI / 2);
        ctx.fillStyle = c;
        petal(ctx, s * k, s * k * 0.32);
        ctx.fill();
        ctx.restore();
      }
    }
  },
  om(ctx, { w, h, palette, seed }) {
    linear(ctx, w, h, palette.bg);
    mandala(ctx, w / 2, h * 0.42, w * 0.58, palette.accent, 0.18);
    const r = rng(seed);
    ctx.save();
    ctx.fillStyle = rgba(palette.accent, 0.16);
    ctx.font = `${Math.round(w * 0.75)}px serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("ॐ", w / 2, h * 0.43);
    ctx.restore();
    // hanging bells
    ctx.strokeStyle = rgba(palette.accent, 0.6);
    ctx.fillStyle = rgba(palette.accent, 0.8);
    ctx.lineWidth = 3;
    for (let i = 0; i < 7; i++) {
      const x = w * (0.08 + i * 0.14);
      const len = h * (0.04 + r() * 0.05);
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, len);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, len + 10, 12, Math.PI, 0);
      ctx.lineTo(x + 14, len + 18);
      ctx.lineTo(x - 14, len + 18);
      ctx.fill();
    }
  },
  diya(ctx, { w, h, palette, seed }) {
    linear(ctx, w, h, palette.bg);
    const r = rng(seed);
    // bokeh lights
    for (let i = 0; i < 40; i++) {
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      const x = r() * w;
      const y = r() * h * 0.7;
      const s = 10 + r() * 40;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      g.addColorStop(0, rgba(palette.accent, 0.5));
      g.addColorStop(1, rgba(palette.accent, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    // string of lights at top
    ctx.strokeStyle = rgba(palette.accent, 0.5);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.04);
    ctx.quadraticCurveTo(w / 2, h * 0.14, w, h * 0.04);
    ctx.stroke();
    for (let i = 1; i < 12; i++) {
      const t = i / 12;
      const x = t * w;
      const y = (1 - t) * (1 - t) * h * 0.04 + 2 * (1 - t) * t * h * 0.14 + t * t * h * 0.04;
      ctx.fillStyle = ["#fde047", "#f97316", "#f43f5e", "#a3e635"][i % 4];
      ctx.beginPath();
      ctx.arc(x, y + 10, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    const y = h * 0.86;
    diyaShape(ctx, w * 0.2, y, w * 0.08, palette.accent);
    diyaShape(ctx, w * 0.5, y + 10, w * 0.1, palette.accent);
    diyaShape(ctx, w * 0.8, y, w * 0.08, palette.accent);
  },
  confetti(ctx, { w, h, palette, seed }) {
    linear(ctx, w, h, palette.bg);
    const r = rng(seed);
    const colors = ["#f43f5e", "#f59e0b", "#10b981", "#3b82f6", "#a855f7", "#ec4899", palette.accent];
    for (let i = 0; i < 120; i++) {
      ctx.save();
      ctx.translate(r() * w, r() * h);
      ctx.rotate(r() * Math.PI);
      ctx.fillStyle = rgba(colors[Math.floor(r() * colors.length)], 0.85);
      if (r() > 0.5) ctx.fillRect(-6, -14, 12, 28);
      else {
        ctx.beginPath();
        ctx.arc(0, 0, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    // balloons
    for (let i = 0; i < 3; i++) {
      const x = i === 1 ? w * 0.88 : w * (0.08 + i * 0.05);
      const y = h * (0.14 + r() * 0.08);
      ctx.strokeStyle = "rgba(0,0,0,0.25)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y + 60);
      ctx.quadraticCurveTo(x + 20, y + 140, x, y + 220);
      ctx.stroke();
      ctx.fillStyle = colors[i * 2];
      ctx.beginPath();
      ctx.ellipse(x, y, 48, 60, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      ctx.beginPath();
      ctx.ellipse(x - 16, y - 22, 10, 16, -0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  },
  hearts(ctx, { w, h, palette, seed }) {
    linear(ctx, w, h, palette.bg);
    const r = rng(seed);
    for (let i = 0; i < 34; i++) {
      ctx.fillStyle = rgba(palette.accent, 0.12 + r() * 0.45);
      const s = 30 + r() * 90;
      heart(ctx, r() * w, r() * h, s);
    }
  },
  tricolor(ctx, { w, h, seed }) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    const r = rng(seed);
    // flowing bands
    const band = (y: number, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(w * 0.3, y - h * 0.08, w * 0.7, y + h * 0.08, w, y - h * 0.02);
      ctx.lineTo(w, y + h * 0.12);
      ctx.bezierCurveTo(w * 0.7, y + h * 0.18, w * 0.3, y + h * 0.02, 0, y + h * 0.1);
      ctx.closePath();
      ctx.fill();
    };
    band(-h * 0.02, "#ff9933");
    band(h * 0.86, "#138808");
    // chakra
    const cx = w / 2;
    const cy = h * 0.5;
    const R = w * 0.3;
    ctx.strokeStyle = "rgba(0,0,128,0.08)";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
      ctx.stroke();
    }
    void r;
  },
  clouds(ctx, { w, h, palette, seed }) {
    linear(ctx, w, h, palette.bg);
    const r = rng(seed);
    ctx.fillStyle = "rgba(255,213,79,0.95)";
    ctx.beginPath();
    ctx.arc(w * 0.8, h * 0.14, w * 0.09, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.55 + r() * 0.4})`;
      cloud(ctx, r() * w * 0.9, h * (0.05 + r() * 0.9), 70 + r() * 90);
    }
  },
  waves(ctx, { w, h, palette, seed }) {
    linear(ctx, w, h, palette.bg);
    const r = rng(seed);
    for (let k = 0; k < 6; k++) {
      ctx.fillStyle = rgba(palette.accent, 0.06 + k * 0.03);
      ctx.beginPath();
      const base = h * (0.55 + k * 0.08);
      const amp = h * (0.02 + r() * 0.03);
      const freq = 1.5 + r() * 2;
      const phase = r() * Math.PI * 2;
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 10) ctx.lineTo(x, base + Math.sin((x / w) * Math.PI * freq + phase) * amp);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    }
  },
  bokeh(ctx, { w, h, palette, seed }) {
    linear(ctx, w, h, palette.bg);
    const r = rng(seed);
    for (let i = 0; i < 45; i++) {
      const x = r() * w;
      const y = r() * h;
      const s = 20 + r() * 110;
      const g = ctx.createRadialGradient(x, y, 0, x, y, s);
      g.addColorStop(0, rgba(palette.accent, 0.35 * r() + 0.05));
      g.addColorStop(0.7, rgba(palette.accent, 0.08));
      g.addColorStop(1, rgba(palette.accent, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, s, 0, Math.PI * 2);
      ctx.fill();
    }
  },
  colors(ctx, { w, h, palette, seed }) {
    linear(ctx, w, h, palette.bg);
    const r = rng(seed);
    const colors = ["#ec4899", "#f59e0b", "#22c55e", "#3b82f6", "#a855f7", "#ef4444", "#06b6d4"];
    for (let i = 0; i < 22; i++) {
      const x = r() < 0.5 ? r() * w * 0.3 : w - r() * w * 0.3;
      const y = r() * h;
      const s = 60 + r() * 160;
      const c = colors[Math.floor(r() * colors.length)];
      const g = ctx.createRadialGradient(x, y, 0, x, y, s);
      g.addColorStop(0, rgba(c, 0.85));
      g.addColorStop(0.6, rgba(c, 0.4));
      g.addColorStop(1, rgba(c, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, s, 0, Math.PI * 2);
      ctx.fill();
      // splatter
      for (let k = 0; k < 6; k++) {
        ctx.fillStyle = rgba(c, 0.7);
        ctx.beginPath();
        ctx.arc(x + (r() - 0.5) * s * 2.2, y + (r() - 0.5) * s * 2.2, 3 + r() * 9, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  },
  kite(ctx, { w, h, palette, seed }) {
    linear(ctx, w, h, palette.bg);
    const r = rng(seed);
    const colors = ["#ef4444", "#f59e0b", "#22c55e", "#8b5cf6", "#ec4899", "#0ea5e9"];
    for (let i = 0; i < 7; i++) {
      const x = w * (0.1 + r() * 0.8);
      const y = i < 4 ? h * (0.05 + r() * 0.18) : h * (0.62 + r() * 0.15);
      const s = 50 + r() * 50;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((r() - 0.5) * 0.6);
      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(s * 0.75, 0);
      ctx.lineTo(0, s);
      ctx.lineTo(-s * 0.75, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,0.25)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(0, s);
      ctx.moveTo(-s * 0.75, 0);
      ctx.lineTo(s * 0.75, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, s);
      ctx.bezierCurveTo(s * 0.4, s * 1.8, -s * 0.6, s * 2.4, s * 0.2, s * 3.6);
      ctx.stroke();
      ctx.restore();
    }
  },
  paper(ctx, { w, h, palette, seed }) {
    linear(ctx, w, h, palette.bg);
    const r = rng(seed);
    for (let i = 0; i < 2200; i++) {
      ctx.fillStyle = `rgba(0,0,0,${r() * 0.04})`;
      ctx.fillRect(r() * w, r() * h, 2, 2);
    }
    ctx.strokeStyle = rgba(palette.accent, 0.55);
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, w - 72, h - 72);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(52, 52, w - 104, h - 104);
    // corner ornaments
    ctx.fillStyle = rgba(palette.accent, 0.6);
    for (const [x, y] of [
      [52, 52],
      [w - 52, 52],
      [52, h - 52],
      [w - 52, h - 52],
    ]) {
      flower(ctx, x, y, 26, 6, rgba(palette.accent, 0.55), rgba(palette.accent, 0.9));
    }
  },
  image(ctx, { w, h, palette, bgImage, bgImageSize }) {
    if (bgImage && bgImageSize) {
      const s = Math.max(w / bgImageSize.w, h / bgImageSize.h);
      const dw = bgImageSize.w * s;
      const dh = bgImageSize.h * s;
      ctx.drawImage(bgImage, (w - dw) / 2, (h - dh) / 2, dw, dh);
      ctx.fillStyle = "rgba(0,0,0,0.25)";
      ctx.fillRect(0, 0, w, h);
    } else {
      linear(ctx, w, h, palette.bg);
    }
  },
};
