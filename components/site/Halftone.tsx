"use client";

import { useEffect, useRef } from "react";

// A field of tiny square dots that gathers under the cursor: densest at the pointer,
// thinning and flickering toward the edge, fading away once the pointer leaves.
// Drawn on a canvas that fills its (positioned) parent.
const Halftone = ({ color = "233, 227, 220" }: { color?: string }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0;
    let h = 0;
    let gap = 10;
    let seeds: number[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = host.clientWidth;
      h = host.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Dot pitch follows the root size, so the pattern scales with the layout.
      gap = Math.max(5, parseFloat(getComputedStyle(document.documentElement).fontSize) * 0.42);
      const n = Math.ceil(w / gap) * Math.ceil(h / gap);
      seeds = Array.from({ length: n }, () => Math.random());
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    // Where the pointer is, where the glow is (it trails a little), and how strong it is.
    const target = { x: w / 2, y: h / 3 };
    const pos = { ...target };
    let inside = false;
    let strength = 0;
    let raf = 0;

    const frame = (t: number) => {
      pos.x += (target.x - pos.x) * 0.14;
      pos.y += (target.y - pos.y) * 0.14;
      strength += ((inside ? 1 : 0) - strength) * 0.07;
      ctx.clearRect(0, 0, w, h);

      const radius = Math.min(w * 0.95, h * 0.42);
      const cols = Math.ceil(w / gap);
      const rows = Math.ceil(h / gap);
      ctx.fillStyle = `rgb(${color})`;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * gap + gap / 2;
          const y = r * gap + gap / 2;
          const v = strength * (1 - Math.hypot(x - pos.x, y - pos.y) / radius);
          if (v <= 0) continue;
          const seed = seeds[r * cols + c] ?? 0;
          // Each dot has its own threshold, nudged over time, so the edge sparkles
          // while the core stays nearly solid.
          const flicker = Math.sin(t * 0.006 + seed * 40) * 0.15;
          if (v * 1.6 + flicker < seed) continue;
          const s = gap * (0.32 + Math.min(v, 1) * 0.36);
          ctx.globalAlpha = Math.min(1, 0.45 + v * 1.2);
          ctx.fillRect(x - s / 2, y - s / 2, s, s);
        }
      }
      ctx.globalAlpha = 1;
      raf = inside || strength > 0.01 ? requestAnimationFrame(frame) : 0;
    };

    const move = (e: PointerEvent) => {
      const b = host.getBoundingClientRect();
      target.x = e.clientX - b.left;
      target.y = e.clientY - b.top;
    };
    const enter = (e: PointerEvent) => {
      move(e);
      // Start from the pointer instead of sweeping in from the last spot.
      if (strength < 0.05) Object.assign(pos, target);
      inside = true;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const leave = () => {
      inside = false;
    };

    host.addEventListener("pointerenter", enter);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener("pointerenter", enter);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [color]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
};

export default Halftone;
