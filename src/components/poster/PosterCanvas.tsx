"use client";

import { useEffect, useRef, useState } from "react";
import { drawPoster } from "@/lib/render/client";
import { isPremiumActive, useAppState } from "@/lib/store";
import type { PosterOptions } from "@/lib/types";

interface Props {
  options: PosterOptions;
  seed: number;
  /** render resolution as a fraction of 1080×1350 */
  resolution?: number;
  lazy?: boolean;
  className?: string;
  label?: string;
}

export function PosterCanvas({ options, seed, resolution = 0.5, lazy = false, className = "", label }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const photo = useAppState((s) => s.profile.photo);
  const premium = useAppState((s) => s.premium);
  const watermark = !isPremiumActive(premium);
  const [visible, setVisible] = useState(!lazy);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!lazy || visible) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [lazy, visible]);

  useEffect(() => {
    if (!visible || !ref.current) return;
    let cancelled = false;
    const canvas = ref.current;
    const id = requestAnimationFrame(() => {
      drawPoster(canvas, { options, seed, photo, watermark }, resolution).then(() => {
        if (!cancelled) setReady(true);
      });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(id);
    };
  }, [visible, options, seed, photo, watermark, resolution]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={label ?? options.title}
      width={Math.round(1080 * resolution)}
      height={Math.round(1350 * resolution)}
      className={`block aspect-[4/5] w-full bg-stone-200 transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-60"} ${className}`}
    />
  );
}
