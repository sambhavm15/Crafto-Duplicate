"use client";

import { posterFonts } from "@/app/fonts";
import { SITE } from "../site";
import type { PosterOptions } from "../types";
import { loadImage } from "../image";
import { canvasToBlob } from "../share";
import { POSTER_H, POSTER_W, ensureFonts, renderPoster } from "./poster";

export interface DrawInput {
  options: PosterOptions;
  seed: number;
  photo: string | null;
  watermark: boolean;
}

async function assetsFor(input: DrawInput) {
  const [photo, bgImage] = await Promise.all([
    input.photo ? loadImage(input.photo).catch(() => null) : null,
    input.options.painter === "image" && input.options.bgImage ? loadImage(input.options.bgImage).catch(() => null) : null,
  ]);
  await ensureFonts(input.options, posterFonts);
  return { photo, bgImage, watermark: input.watermark, brand: SITE.name, fonts: posterFonts, seed: input.seed };
}

/** Draw a poster into `canvas` at `scale` of full size (1080×1350). */
export async function drawPoster(canvas: HTMLCanvasElement, input: DrawInput, scale = 1) {
  const assets = await assetsFor(input);
  const w = Math.round(POSTER_W * scale);
  const h = Math.round(POSTER_H * scale);
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  renderPoster(ctx, input.options, assets);
}

/** Render at full resolution and return a PNG blob. */
export async function exportPoster(input: DrawInput): Promise<Blob> {
  const canvas = document.createElement("canvas");
  await drawPoster(canvas, input, 1);
  return canvasToBlob(canvas, "image/png");
}

export const posterFilename = (title: string) =>
  `${SITE.name.toLowerCase()}-${(title || "poster").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "").slice(0, 40) || "poster"}.png`;
