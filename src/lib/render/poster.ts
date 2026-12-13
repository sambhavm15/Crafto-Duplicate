import type { FontKey, PosterOptions } from "../types";
import { PAINTERS, luminance, rgba } from "./painters";

export const POSTER_W = 1080;
export const POSTER_H = 1350;

export type FontStacks = Record<FontKey | "ui", string>;

export interface RenderAssets {
  photo?: HTMLImageElement | ImageBitmap | null;
  bgImage?: HTMLImageElement | ImageBitmap | null;
  watermark: boolean;
  brand: string;
  fonts: FontStacks;
  seed: number;
}

type Ctx = CanvasRenderingContext2D;

const sizeOf = (img: HTMLImageElement | ImageBitmap) =>
  "naturalWidth" in img ? { w: img.naturalWidth, h: img.naturalHeight } : { w: img.width, h: img.height };

/** Greedy word wrap. Falls back to breaking long words by character. */
export function wrapText(ctx: Pick<Ctx, "measureText">, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  for (const para of text.split("\n")) {
    const words = para.split(/\s+/).filter(Boolean);
    let line = "";
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width <= maxWidth || !line) {
        if (!line && ctx.measureText(word).width > maxWidth) {
          // hard-break a single very long word
          let chunk = "";
          for (const ch of Array.from(word)) {
            if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
              lines.push(chunk);
              chunk = ch;
            } else chunk += ch;
          }
          line = chunk;
        } else line = test;
      } else {
        lines.push(line);
        line = word;
      }
    }
    if (line) lines.push(line);
  }
  return lines;
}

/** Find the largest font size (<= start) at which text fits in maxLines. */
function fit(ctx: Ctx, text: string, font: (px: number) => string, start: number, min: number, maxWidth: number, maxLines: number) {
  let px = start;
  let lines: string[] = [];
  while (px >= min) {
    ctx.font = font(px);
    lines = wrapText(ctx, text, maxWidth);
    if (lines.length <= maxLines) break;
    px -= 4;
  }
  return { px: Math.max(px, min), lines };
}

function roundRect(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawPhoto(ctx: Ctx, opts: PosterOptions, assets: RenderAssets, cx: number, cy: number, d: number, ring: string, ringW: number) {
  ctx.save();
  // ring
  ctx.fillStyle = ring;
  if (opts.photoShape === "circle") {
    ctx.beginPath();
    ctx.arc(cx, cy, d / 2 + ringW, 0, Math.PI * 2);
  } else roundRect(ctx, cx - d / 2 - ringW, cy - d / 2 - ringW, d + ringW * 2, d + ringW * 2, d * 0.18 + ringW);
  ctx.shadowColor = "rgba(0,0,0,0.35)";
  ctx.shadowBlur = 24;
  ctx.fill();
  ctx.shadowColor = "transparent";
  // clip
  if (opts.photoShape === "circle") {
    ctx.beginPath();
    ctx.arc(cx, cy, d / 2, 0, Math.PI * 2);
  } else roundRect(ctx, cx - d / 2, cy - d / 2, d, d, d * 0.18);
  ctx.clip();
  const photo = assets.photo;
  if (photo) {
    const { w, h } = sizeOf(photo);
    const s = Math.max(d / w, d / h) * opts.photoZoom;
    const dw = w * s;
    const dh = h * s;
    const ox = ((dw - d) / 2) * opts.photoX;
    const oy = ((dh - d) / 2) * opts.photoY;
    ctx.drawImage(photo, cx - dw / 2 + ox, cy - dh / 2 + oy, dw, dh);
  } else {
    const g = ctx.createLinearGradient(cx - d / 2, cy - d / 2, cx + d / 2, cy + d / 2);
    g.addColorStop(0, "#fb923c");
    g.addColorStop(1, "#db2777");
    ctx.fillStyle = g;
    ctx.fillRect(cx - d / 2, cy - d / 2, d, d);
    ctx.fillStyle = "#ffffff";
    ctx.font = `700 ${Math.round(d * 0.42)}px ${assets.fonts.ui}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(Array.from(opts.name.trim() || "?")[0].toUpperCase(), cx, cy + d * 0.03);
  }
  ctx.restore();
}

function drawNameBlock(ctx: Ctx, opts: PosterOptions, assets: RenderAssets, x: number, yMid: number, maxW: number, align: CanvasTextAlign, color: string, sub: string) {
  const name = opts.name.trim() || "Your Name";
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  const n = fit(ctx, name, (px) => `700 ${px}px ${assets.fonts.ui}`, 58, 30, maxW, 1);
  ctx.font = `700 ${n.px}px ${assets.fonts.ui}`;
  ctx.fillStyle = color;
  const hasSub = !!opts.subtitle.trim();
  ctx.fillText(n.lines[0] ?? name, x, hasSub ? yMid - 4 : yMid + n.px * 0.35);
  if (hasSub) {
    const s = fit(ctx, opts.subtitle.trim(), (px) => `500 ${px}px ${assets.fonts.ui}`, 34, 22, maxW, 1);
    ctx.font = `500 ${s.px}px ${assets.fonts.ui}`;
    ctx.fillStyle = sub;
    ctx.fillText(s.lines[0] ?? "", x, yMid + s.px + 6);
  }
}

function drawFrame(ctx: Ctx, opts: PosterOptions, assets: RenderAssets) {
  const W = POSTER_W;
  const H = POSTER_H;
  const right = opts.photoSide === "right";
  const showPhoto = opts.showPhoto;
  switch (opts.frame) {
    case "none":
      return;
    case "classic": {
      const bandH = H * 0.16;
      const g = ctx.createLinearGradient(0, H - bandH * 1.6, 0, H);
      g.addColorStop(0, "rgba(0,0,0,0)");
      g.addColorStop(0.45, "rgba(0,0,0,0.55)");
      g.addColorStop(1, "rgba(0,0,0,0.8)");
      ctx.fillStyle = g;
      ctx.fillRect(0, H - bandH * 1.6, W, bandH * 1.6);
      const d = W * 0.28;
      const px = right ? W - d / 2 - 40 : d / 2 + 40;
      const py = H - d / 2 - 36;
      if (showPhoto) drawPhoto(ctx, opts, assets, px, py, d, "#ffffff", 8);
      const textX = showPhoto ? (right ? 56 : d + 96) : W / 2;
      drawNameBlock(ctx, opts, assets, textX, H - bandH / 2 - 10, showPhoto ? W - d - 150 : W - 120, showPhoto ? "left" : "center", "#ffffff", "rgba(255,255,255,0.82)");
      return;
    }
    case "minimal": {
      const d = W * 0.2;
      const px = right ? W - d / 2 - 44 : d / 2 + 44;
      const py = H - d / 2 - 44;
      if (showPhoto) drawPhoto(ctx, opts, assets, px, py, d, "rgba(255,255,255,0.9)", 5);
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.55)";
      ctx.shadowBlur = 14;
      const textX = showPhoto ? (right ? W - d - 76 : d + 76) : W / 2;
      drawNameBlock(ctx, opts, assets, textX, py, W * 0.62, showPhoto ? (right ? "right" : "left") : "center", "#ffffff", "rgba(255,255,255,0.9)");
      ctx.restore();
      return;
    }
    case "badge": {
      const bh = 150;
      const bw = W - 120;
      const bx = 60;
      const by = H - bh - 40;
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.3)";
      ctx.shadowBlur = 30;
      ctx.fillStyle = "rgba(255,255,255,0.95)";
      roundRect(ctx, bx, by, bw, bh, bh / 2);
      ctx.fill();
      ctx.restore();
      const d = 190;
      const px = right ? bx + bw - d / 2 + 10 : bx + d / 2 - 10;
      if (showPhoto) drawPhoto(ctx, opts, assets, px, by + bh / 2 - 12, d, "#ffffff", 8);
      const textX = showPhoto ? (right ? bx + 60 : bx + d + 30) : W / 2;
      drawNameBlock(ctx, opts, assets, textX, by + bh / 2, bw - d - 100, showPhoto ? "left" : "center", "#111827", "#4b5563");
      return;
    }
    case "gold": {
      const bandH = 190;
      const y = H - bandH;
      const g = ctx.createLinearGradient(0, y, 0, H);
      g.addColorStop(0, "#1c1917");
      g.addColorStop(1, "#0c0a09");
      ctx.fillStyle = g;
      ctx.fillRect(0, y, W, bandH);
      const gold = ctx.createLinearGradient(0, 0, W, 0);
      gold.addColorStop(0, "#a16207");
      gold.addColorStop(0.5, "#fde68a");
      gold.addColorStop(1, "#a16207");
      ctx.fillStyle = gold;
      ctx.fillRect(0, y - 8, W, 8);
      const d = W * 0.27;
      const px = right ? W - d / 2 - 50 : d / 2 + 50;
      if (showPhoto) drawPhoto(ctx, opts, assets, px, y - d * 0.12, d, "#f59e0b", 10);
      const textX = showPhoto ? (right ? 60 : d + 110) : W / 2;
      drawNameBlock(ctx, opts, assets, textX, y + bandH / 2 - 6, showPhoto ? W - d - 170 : W - 120, showPhoto ? "left" : "center", "#fde68a", "rgba(254,243,199,0.8)");
      return;
    }
    case "ribbon": {
      const rh = 140;
      const y = H - rh - 60;
      const color = opts.palette.accent;
      const textColor = luminance(color) > 0.5 ? "#111827" : "#ffffff";
      ctx.fillStyle = rgba(color, 0.75);
      // folded ends
      ctx.beginPath();
      ctx.moveTo(0, y + 30);
      ctx.lineTo(70, y + 30);
      ctx.lineTo(70, y + rh + 30);
      ctx.lineTo(0, y + rh + 30);
      ctx.lineTo(30, y + rh / 2 + 30);
      ctx.closePath();
      ctx.moveTo(W, y + 30);
      ctx.lineTo(W - 70, y + 30);
      ctx.lineTo(W - 70, y + rh + 30);
      ctx.lineTo(W, y + rh + 30);
      ctx.lineTo(W - 30, y + rh / 2 + 30);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = color;
      ctx.fillRect(50, y, W - 100, rh);
      const d = W * 0.24;
      const px = right ? W - d / 2 - 80 : d / 2 + 80;
      if (showPhoto) drawPhoto(ctx, opts, assets, px, y + rh / 2 - 20, d, "#ffffff", 8);
      const textX = showPhoto ? (right ? 100 : d + 130) : W / 2;
      drawNameBlock(ctx, opts, assets, textX, y + rh / 2, showPhoto ? W - d - 260 : W - 200, showPhoto ? "left" : "center", textColor, textColor === "#ffffff" ? "rgba(255,255,255,0.85)" : "rgba(17,24,39,0.75)");
      return;
    }
  }
}

export function renderPoster(ctx: Ctx, opts: PosterOptions, assets: RenderAssets) {
  const W = POSTER_W;
  const H = POSTER_H;
  ctx.save();
  ctx.clearRect(0, 0, W, H);
  const bg = assets.bgImage ?? null;
  PAINTERS[opts.painter](ctx, {
    w: W,
    h: H,
    palette: opts.palette,
    seed: assets.seed,
    bgImage: bg,
    bgImageSize: bg ? sizeOf(bg) : undefined,
  });

  // ---- text ----
  const fontStack = assets.fonts[opts.font];
  const titleWeight = opts.font === "display" || opts.font === "script" ? 400 : 700;
  const scale = opts.textScale;
  const maxW = W * 0.84;
  const top = H * 0.08;
  const bottom = opts.frame === "none" ? H * 0.92 : H * 0.74;
  const color = opts.textColor;
  const dark = luminance(color) < 0.4;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.shadowColor = dark ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.45)";
  ctx.shadowBlur = 18;

  const title = opts.title.trim();
  const quote = opts.quote.trim();
  const author = opts.author.trim();

  const titleFit = title
    ? fit(ctx, title, (px) => `${titleWeight} ${px}px ${fontStack}`, Math.round((quote ? 104 : 140) * scale), 40, maxW, quote ? 2 : 4)
    : { px: 0, lines: [] as string[] };
  const quoteFit = quote
    ? fit(ctx, quote, (px) => `500 ${px}px ${fontStack}`, Math.round(58 * scale), 28, maxW, 7)
    : { px: 0, lines: [] as string[] };
  const authorPx = Math.round(38 * scale);

  const titleLH = titleFit.px * 1.28;
  const quoteLH = quoteFit.px * 1.5;
  const gap = title && quote ? 44 : 0;
  const blockH =
    titleFit.lines.length * titleLH + gap + quoteFit.lines.length * quoteLH + (author ? authorPx * 1.9 : 0);

  let y = top + Math.max(0, (bottom - top - blockH) / 2);
  ctx.fillStyle = color;
  if (title) {
    ctx.font = `${titleWeight} ${titleFit.px}px ${fontStack}`;
    for (const line of titleFit.lines) {
      y += titleLH;
      ctx.fillText(line, W / 2, y - titleLH * 0.22);
    }
  }
  if (title && quote) {
    // ornament divider
    y += gap / 2;
    ctx.save();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = rgba(color, 0.7);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 110, y);
    ctx.lineTo(W / 2 - 18, y);
    ctx.moveTo(W / 2 + 18, y);
    ctx.lineTo(W / 2 + 110, y);
    ctx.stroke();
    ctx.fillStyle = rgba(color, 0.85);
    ctx.beginPath();
    ctx.moveTo(W / 2, y - 9);
    ctx.lineTo(W / 2 + 9, y);
    ctx.lineTo(W / 2, y + 9);
    ctx.lineTo(W / 2 - 9, y);
    ctx.fill();
    ctx.restore();
    y += gap / 2;
  }
  if (quote) {
    ctx.font = `500 ${quoteFit.px}px ${fontStack}`;
    for (const line of quoteFit.lines) {
      y += quoteLH;
      ctx.fillText(line, W / 2, y - quoteLH * 0.25);
    }
  }
  if (author) {
    ctx.font = `italic 500 ${authorPx}px ${fontStack}`;
    y += authorPx * 1.9;
    ctx.fillStyle = rgba(color, 0.85);
    ctx.fillText(`— ${author}`, W / 2, y - authorPx * 0.4);
  }
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;

  drawFrame(ctx, opts, assets);

  if (assets.watermark) {
    ctx.font = `600 26px ${assets.fonts.ui}`;
    const label = `Made with ${assets.brand}`;
    const tw = ctx.measureText(label).width;
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    roundRect(ctx, W - tw - 64, 28, tw + 36, 46, 23);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(label, W - tw - 46, 52);
  }
  ctx.restore();
}

/** Make sure every font face the poster needs is loaded before drawing. */
export async function ensureFonts(opts: PosterOptions, fonts: FontStacks) {
  if (typeof document === "undefined" || !document.fonts) return;
  const sample = `${opts.title} ${opts.quote} ${opts.author} ${opts.name} ${opts.subtitle} Made with`;
  const stack = fonts[opts.font];
  await Promise.all([
    document.fonts.load(`700 40px ${stack}`, sample),
    document.fonts.load(`400 40px ${stack}`, sample),
    document.fonts.load(`700 40px ${fonts.ui}`, sample),
    document.fonts.load(`500 40px ${fonts.ui}`, sample),
  ]).catch(() => undefined);
}
