"use client";

import { useEffect, useRef } from "react";

/**
 * Fundo ASCII/dithered - substituto fiel do GradientAscii do LOOP (o source
 * WebGL nao veio no mirror). Um flow-field barato (dominio-warp senoidal)
 * gera luminancia por celula, quantizada numa ramp de glyphs mono. Throttle
 * ~15fps, pausa fora da viewport, estatico em reduced-motion / save-data.
 */
const RAMP = " .:-=+*oxO#%@";

export default function AsciiField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const saveData = nav.connection?.saveData ?? false;
    const staticOnly = reduce || saveData;

    const CELL = 14;
    const maxIdx = RAMP.length - 1;
    let cols = 0;
    let rows = 0;
    let dpr = 1;
    let raf = 0;
    let running = true;
    let last = 0;
    const t0 = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.ceil(rect.width * dpr);
      canvas.height = Math.ceil(rect.height * dpr);
      cols = Math.ceil(rect.width / CELL);
      rows = Math.ceil(rect.height / CELL);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${CELL}px var(--l-mono, ui-monospace, monospace)`;
      ctx.textBaseline = "top";
      ctx.fillStyle = "rgba(244, 244, 244, 0.9)";
    };

    const field = (x: number, y: number, t: number) => {
      const a = Math.sin(x * 7 + Math.sin(y * 5 + t * 0.6));
      const b = Math.sin(y * 6 + x * 1.1 + t * 0.4);
      const c = Math.sin((x + y) * 4 - t * 0.3);
      return (a * b + c) * 0.25 + 0.5;
    };

    const draw = (t: number) => {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);
      const invCols = 1 / Math.max(cols, 1);
      const invRows = 1 / Math.max(rows, 1);
      for (let gy = 0; gy < rows; gy++) {
        const ny = gy * invRows;
        const py = gy * CELL;
        for (let gx = 0; gx < cols; gx++) {
          let v = field(gx * invCols, ny, t);
          if (v < 0) v = 0;
          else if (v > 1) v = 1;
          const idx = (v * maxIdx) | 0;
          const ch = RAMP.charAt(idx);
          if (ch === " ") continue;
          ctx.fillText(ch, gx * CELL, py);
        }
      }
    };

    const loop = (now: number) => {
      if (!running) return;
      if (now - last >= 66) {
        last = now;
        draw((now - t0) / 1000);
      }
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries[0]?.isIntersecting ?? false;
        if (staticOnly) return;
        if (vis) start();
        else stop();
      },
      { rootMargin: "120px" },
    );

    const ro = new ResizeObserver(() => {
      resize();
      if (staticOnly) draw(0);
    });

    resize();
    ro.observe(canvas);
    if (staticOnly) {
      running = false;
      draw(0);
    } else {
      running = true;
      raf = requestAnimationFrame(loop);
      io.observe(canvas);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
