"use client";

import { useEffect, useRef } from "react";

/** 8×8 Bayer matrix for ordered dithering. */
const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36,
  14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41,
  51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23,
  61, 29, 53, 21,
];

/**
 * Pixelated dither on the hero's left and right edges: dense at the sides,
 * dissolving towards the centre so the copy stays clean.
 */
export function HeroDither() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const px = width < 640 ? 3 : 4; // pixel size
      const cols = Math.ceil(width / px);
      const rows = Math.ceil(height / px);
      canvas.width = cols;
      canvas.height = rows;
      ctx.clearRect(0, 0, cols, rows);
      const img = ctx.createImageData(cols, rows);
      // How far in from each side the pattern reaches.
      const reach = width < 640 ? 0.16 : 0.27;

      for (let y = 0; y < rows; y++) {
        const vy = y / rows;
        // Fade out towards the bottom so it melts into the product frame.
        const vertical = Math.max(0, 1 - Math.pow(vy / 0.85, 2));
        for (let x = 0; x < cols; x++) {
          const vx = x / cols;
          const edge = Math.min(vx, 1 - vx) / reach; // 0 at edge, 1 at reach
          if (edge >= 1) continue;
          const value = Math.pow(1 - edge, 1.6) * vertical * 0.9;
          const threshold = (BAYER[(y % 8) * 8 + (x % 8)] + 0.5) / 64;
          if (value > threshold) {
            const i = (y * cols + x) * 4;
            img.data[i] = 0;
            img.data[i + 1] = 118;
            img.data[i + 2] = 108;
            img.data[i + 3] = Math.round(60 + 110 * value);
          }
        }
      }
      ctx.putImageData(img, 0, 0);
    };

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] w-full opacity-[0.55] [image-rendering:pixelated]"
    />
  );
}
