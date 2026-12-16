"use client";

import { useEffect, useRef } from "react";

/**
 * "Signal over noise": a field of jittered dots. A beam sweeps across it;
 * dots it passes snap into an ordered grid and glow in the accent colour,
 * then slowly drift back to noise. Pure canvas, no dependencies.
 *
 * - Pauses when off-screen or when the tab is hidden.
 * - Reduced motion: draws one still frame (half scanned, half noise).
 * - Reads colours from CSS variables.
 */

const SWEEP_MS = 3400;
const PAUSE_MS = 2200;
const DECAY_MS = 4800;

type Dot = { gx: number; gy: number; jx: number; jy: number; a: number; order: number; mask: number };

function readRgb(name: string): [number, number, number] {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const hex = v.replace("#", "");
  const n = parseInt(hex.length === 3 ? hex.replace(/./g, "$&$&") : hex, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function ScanField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let dots: Dot[] = [];
    const fg = readRgb("--fg");
    const accent = readRgb("--accent-ink");
    let raf = 0;
    let running = false;
    let visible = true;
    const start = performance.now();
    let last = start;

    function layout() {
      const rect = canvas!.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const small = w < 640;
      const s = small ? 24 : 22;
      // Field is strongest towards the right (behind empty space), fading under the text.
      const cx = small ? w * 0.6 : w * 0.74;
      const cy = small ? h * 0.12 : h * 0.46;
      const maxR = Math.max(w, h) * (small ? 0.55 : 0.6);
      dots = [];
      for (let y = s / 2; y < h; y += s) {
        for (let x = s / 2; x < w; x += s) {
          const d = Math.hypot(x - cx, (y - cy) * 1.25) / maxR;
          const mask = Math.max(0, 1 - d);
          if (mask <= 0.02) continue;
          dots.push({
            gx: x,
            gy: y,
            jx: (Math.random() - 0.5) * s * 0.85,
            jy: (Math.random() - 0.5) * s * 0.85,
            a: 0.14 + Math.random() * 0.5,
            order: 0,
            mask: mask * mask,
          });
        }
      }
    }

    function draw(beamX: number, beamW: number) {
      ctx!.clearRect(0, 0, w, h);
      const [fr, fgc, fb] = fg;
      const [ar, ag, ab] = accent;

      for (const d of dots) {
        const o = d.order;
        const x = d.gx + d.jx * (1 - o);
        const y = d.gy + d.jy * (1 - o);
        const dx = Math.abs(d.gx - beamX);
        const glow = dx < beamW ? 1 - dx / beamW : 0;
        const alpha = Math.min(1, (d.a * (1 - o) + 0.42 * o + glow * 0.5) * d.mask);
        if (alpha < 0.015) continue;
        const size = 1.5 + glow * 1.3;
        ctx!.fillStyle =
          glow > 0.05 || o > 0.6
            ? `rgba(${ar},${ag},${ab},${Math.min(1, alpha + glow * 0.3)})`
            : `rgba(${fr},${fgc},${fb},${alpha})`;
        ctx!.fillRect(x - size / 2, y - size / 2, size, size);
      }

      // The beam line itself
      if (beamX > -beamW && beamX < w + beamW) {
        const g = ctx!.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, `rgba(${ar},${ag},${ab},0)`);
        g.addColorStop(0.5, `rgba(${ar},${ag},${ab},0.45)`);
        g.addColorStop(1, `rgba(${ar},${ag},${ab},0)`);
        ctx!.fillStyle = g;
        ctx!.fillRect(beamX, 0, 1, h);
      }
    }

    function frame(now: number) {
      const dt = Math.min(now - last, 64);
      last = now;
      const t = (now - start) % (SWEEP_MS + PAUSE_MS);
      const beamW = Math.max(70, w * 0.07);
      const p = t / SWEEP_MS;
      const beamX = p <= 1 ? -beamW + p * (w + beamW * 2) : -9999;

      for (const d of dots) {
        if (Math.abs(d.gx - beamX) < beamW * 0.5) d.order = 1;
        else if (d.order > 0) d.order = Math.max(0, d.order - dt / DECAY_MS);
      }
      draw(beamX, beamW);
      raf = requestAnimationFrame(frame);
    }

    function drawStill() {
      const beamX = w * 0.62;
      for (const d of dots) d.order = d.gx < beamX ? Math.min(1, (beamX - d.gx) / (w * 0.25)) : 0;
      draw(beamX, Math.max(70, w * 0.07));
    }

    function play() {
      if (running || reduce || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    layout();
    if (reduce) drawStill();
    else play();

    const ro = new ResizeObserver(() => {
      layout();
      if (reduce || !running) drawStill();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) play();
      else stop();
    });
    io.observe(canvas);

    const onVis = () => (document.hidden ? stop() : play());
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none block h-full w-full ${className}`} />;
}
