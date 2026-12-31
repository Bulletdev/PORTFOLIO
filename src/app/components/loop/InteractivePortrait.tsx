"use client";

import { useEffect, useRef } from "react";

/*
  Retrato interativo: o torso dissolve em particulas (dithering Bayer) reagindo ao
  cursor, o rosto fica intacto. Portado do canvas original do Michael.
  Guarda prefers-reduced-motion: renderiza estatico, sem animar.
*/
export default function InteractivePortrait({
  src = "/avatar-bullet.png",
}: {
  src?: string;
}) {
  const portraitRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shapesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const portrait = portraitRef.current;
    const canvas = canvasRef.current;
    const shapes = shapesRef.current;
    if (!portrait || !canvas || !shapes) return;
    const cx = canvas.getContext("2d", { alpha: true });
    if (!cx) return;

    const source = document.createElement("canvas");
    const sample = document.createElement("canvas");
    const layer = document.createElement("canvas");
    const mask = document.createElement("canvas");
    const sx = source.getContext("2d");
    const ss = sample.getContext("2d", { willReadFrequently: true });
    const lx = layer.getContext("2d");
    const mx = mask.getContext("2d");
    if (!sx || !ss || !lx || !mx) return;

    const W = 571;
    const H = 700;
    const QUALITY = 2;
    const STEP = 3.5;
    const cols = Math.ceil(W / STEP);
    const rows = Math.ceil(H / STEP);
    source.width = layer.width = W * QUALITY;
    source.height = layer.height = H * QUALITY;
    sample.width = W;
    sample.height = H;
    mask.width = cols;
    mask.height = rows;

    const maskData = mx.createImageData(cols, rows);
    const opacity = new Float32Array(cols * rows);
    const lightArr = new Float32Array(cols * rows);
    const amounts = new Float32Array(cols * rows);
    const phases = new Float32Array(cols * rows);
    const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const clamp = (n: number, min = 0, max = 1) =>
      Math.max(min, Math.min(max, n));
    const smooth = (a: number, b: number, v: number) => {
      const t = clamp((v - a) / (b - a));
      return t * t * (3 - 2 * t);
    };

    let ready = false;
    let raf = 0;
    let last = 0;
    let startT = 0;
    let pw = 1;
    let ph = 1;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let paused = reduce.matches;
    const target = { x: W / 2, y: H / 2, engaged: 0 };
    const cursor = { x: W / 2, y: H / 2, engaged: 0 };

    const image = new Image();

    function resize() {
      if (!portrait || !canvas) return;
      const r = portrait.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      pw = Math.max(1, Math.round(r.width * dpr));
      ph = Math.max(1, Math.round(r.height * dpr));
      canvas.width = pw;
      canvas.height = ph;
      if (ready) render(performance.now());
    }
    function requestFrame() {
      if (!raf) raf = requestAnimationFrame(frame);
    }
    function frame(now: number) {
      raf = 0;
      if (!ready || document.hidden) return;
      if (!startT) startT = now;
      if (now - last >= 32) {
        render(now);
        last = now;
      }
      if (!paused) requestFrame();
    }
    function render(now: number) {
      if (!cx || !lx || !mx || !sx) return;
      const t = paused ? 0 : Math.max(0, (now - (startT || now)) / 1000);
      cursor.x += (target.x - cursor.x) * 0.105;
      cursor.y += (target.y - cursor.y) * 0.105;
      cursor.engaged += ((paused ? 0 : target.engaged) - cursor.engaged) * 0.11;
      const radius = 102;
      const dx = paused ? 0 : (cursor.x / W - 0.5) * 13 * cursor.engaged;
      const dy = paused
        ? 0
        : (cursor.y / H - 0.5) * 7 * cursor.engaged + Math.sin(t * 1.1) * 1.8;
      if (shapes)
        shapes.style.transform =
          "translate(" + -dx * 0.7 + "px," + -dy * 0.65 + "px)";

      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const x = (c + 0.5) * STEP;
          const y = (r + 0.5) * STEP;
          const edge =
            H * 0.63 +
            8 * Math.sin(x * 0.018 + t * 0.7) +
            5 * Math.sin(t * 0.9);
          const base = smooth(edge, H * 0.985, y);
          const dist =
            cursor.engaged > 0.005
              ? Math.hypot(x - cursor.x, y - cursor.y)
              : 999;
          const local =
            (1 - smooth(15, radius, dist)) *
            cursor.engaged *
            smooth(H * 0.32, H * 0.53, y) *
            0.96;
          const dissolve = clamp(Math.max(base, local));
          amounts[i] = dissolve;
          maskData.data[i * 4 + 3] = Math.round(
            Math.pow(1 - dissolve, 1.75) * 255,
          );
        }
      mx.putImageData(maskData, 0, 0);
      lx.clearRect(0, 0, layer.width, layer.height);
      lx.globalCompositeOperation = "source-over";
      lx.drawImage(source, 0, 0);
      lx.globalCompositeOperation = "destination-in";
      lx.imageSmoothingEnabled = true;
      lx.drawImage(mask, 0, 0, layer.width, layer.height);
      lx.globalCompositeOperation = "source-over";

      cx.setTransform(pw / W, 0, 0, ph / H, 0, 0);
      cx.clearRect(0, 0, W, H);
      cx.save();
      cx.translate(dx, dy);
      cx.drawImage(layer, 0, 0, W, H);

      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const a = opacity[i];
          const amt = amounts[i];
          if (a < 0.07 || amt < 0.025) continue;
          const x = (c + 0.5) * STEP;
          const y = (r + 0.5) * STEP;
          const l = lightArr[i];
          const fade = 1 - smooth(H * 0.955, H * 1.005, y);
          const density = clamp(0.36 + 0.66 * Math.pow(l, 0.72)) * fade;
          const threshold = (bayer[(r % 4) * 4 + (c % 4)] + 0.5) / 16;
          if (threshold > density) continue;
          const dist =
            cursor.engaged > 0.005
              ? Math.hypot(x - cursor.x, y - cursor.y)
              : 999;
          const push =
            (1 - smooth(12, radius, dist)) *
            cursor.engaged *
            smooth(H * 0.32, H * 0.53, y);
          const vx = (x - cursor.x) / (dist || 1);
          const vy = (y - cursor.y) / (dist || 1);
          const drift = paused ? 0 : Math.sin(t * 1.25 + phases[i]) * 0.6;
          const size = 0.9 + 1.25 * Math.pow(l, 0.64) + push * 0.55;
          cx.globalAlpha = clamp(a * amt * fade * (0.59 + 0.36 * l));
          const v = Math.round(155 + 95 * l);
          cx.fillStyle = "rgb(" + v + "," + v + "," + v + ")";
          cx.fillRect(
            x - size / 2 + vx * push * 9 + drift,
            y - size / 2 + vy * push * 9 + drift,
            size,
            size,
          );
        }
      cx.globalAlpha = 1;
      cx.restore();
    }

    image.onload = () => {
      if (!sx || !ss) return;
      const scale = Math.min(
        source.width / image.width,
        source.height / image.height,
      );
      const dw = image.width * scale;
      const dh = image.height * scale;
      sx.drawImage(image, (source.width - dw) / 2, source.height - dh, dw, dh);
      ss.drawImage(source, 0, 0, W, H);
      const data = ss.getImageData(0, 0, W, H).data;
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const n = i * 4;
          const x = Math.min(W - 1, Math.floor((c + 0.5) * STEP));
          const y = Math.min(H - 1, Math.floor((r + 0.5) * STEP));
          const a = (y * W + x) * 4;
          opacity[i] = data[a + 3] / 255;
          lightArr[i] =
            (0.2126 * data[a] + 0.7152 * data[a + 1] + 0.0722 * data[a + 2]) /
            255;
          phases[i] = (((c * 29 + r * 47) % 113) / 113) * Math.PI * 2;
          maskData.data[n] = maskData.data[n + 1] = maskData.data[n + 2] = 255;
        }
      ready = true;
      resize();
      if (!paused) requestFrame();
      else render(performance.now());
    };
    image.src = src;

    function pointer(e: PointerEvent) {
      if (!portrait) return;
      const r = portrait.getBoundingClientRect();
      target.x = ((e.clientX - r.left) * W) / r.width;
      target.y = ((e.clientY - r.top) * H) / r.height;
      target.engaged =
        target.x >= 0 && target.x <= W && target.y >= 0 && target.y <= H
          ? 1
          : 0;
      if (!paused) requestFrame();
    }
    const onLeave = () => {
      target.engaged = 0;
    };
    window.addEventListener("pointermove", pointer, { passive: true });
    window.addEventListener("pointerdown", pointer, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    const ro = new ResizeObserver(resize);
    ro.observe(portrait);
    const onVis = () => {
      if (document.hidden) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      } else if (!paused) requestFrame();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", pointer);
      window.removeEventListener("pointerdown", pointer);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      ro.disconnect();
    };
  }, [src]);

  return (
    <div
      className="portrait"
      ref={portraitRef}
      role="img"
      aria-label="Ilustracao de Michael Bullet"
    >
      <div className="portrait-shapes" ref={shapesRef} aria-hidden="true">
        <span className="ppanel one" />
        <span className="ppanel two" />
        <span className="ppanel three" />
      </div>
      <canvas className="portrait-canvas" ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
