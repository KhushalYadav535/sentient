"use client";

import React, { useEffect, useRef } from "react";
import type { SubIslandConfig } from "@/data/subIslands";

interface SubIslandAtmosphereCanvasProps {
  config: SubIslandConfig;
  hoveredId: string | null;
  selectedIds: string[];
  reducedMotion: boolean;
}

interface Mote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
  warm: boolean;
}

interface WaterGlint {
  x: number;
  y: number;
  w: number;
  speed: number;
  phase: number;
}

function parseQuadPoints(d: string): [[number, number], [number, number], [number, number]] {
  const nums = d.match(/-?\d+(\.\d+)?/g)?.map(Number) ?? [50, 52, 50, 52, 50, 52];
  return [
    [nums[0] / 100, nums[1] / 100],
    [nums[2] / 100, nums[3] / 100],
    [nums[4] / 100, nums[5] / 100],
  ];
}

function evalQuad(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  t: number
): [number, number] {
  const u = 1 - t;
  return [
    u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
    u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
  ];
}

export function SubIslandAtmosphereCanvas({
  config,
  hoveredId,
  selectedIds,
  reducedMotion,
}: SubIslandAtmosphereCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hoveredRef = useRef<string | null>(hoveredId);
  const selectedRef = useRef<string[]>(selectedIds);

  useEffect(() => {
    hoveredRef.current = hoveredId;
  }, [hoveredId]);

  useEffect(() => {
    selectedRef.current = selectedIds;
  }, [selectedIds]);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const curves = config.options.map((o) => ({
      id: o.id,
      pts: parseQuadPoints(o.pathFromCenter),
      rgb: o.glowRgb,
    }));

    const beads = curves.flatMap((c, idx) => [
      { idx, t: (idx * 0.17) % 1, speed: 0.18 },
      { idx, t: (idx * 0.17 + 0.5) % 1, speed: 0.18 },
    ]);

    const motes: Mote[] = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random(),
      y: 0.18 + Math.random() * 0.72,
      vx: (Math.random() - 0.35) * 0.007,
      vy: -0.004 - Math.random() * 0.007,
      r: 1.0 + Math.random() * 2.0,
      alpha: 0.16 + Math.random() * 0.32,
      phase: i * 0.85,
      warm: i % 3 !== 0,
    }));

    const glints: WaterGlint[] = [
      ...Array.from({ length: 14 }, (_, i) => ({
        x: 0.03 + Math.random() * 0.24,
        y: 0.82 + Math.random() * 0.15,
        w: 0.014 + Math.random() * 0.028,
        speed: 0.75 + Math.random() * 1.1,
        phase: i * 0.8,
      })),
      ...Array.from({ length: 14 }, (_, i) => ({
        x: 0.73 + Math.random() * 0.24,
        y: 0.82 + Math.random() * 0.15,
        w: 0.014 + Math.random() * 0.028,
        speed: 0.7 + Math.random() * 1.1,
        phase: i * 1.1,
      })),
    ];

    let last = performance.now();

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const tSec = now * 0.001;

      ctx.clearRect(0, 0, width, height);
      if (width <= 0 || height <= 0) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      const hId = hoveredRef.current;
      const selSet = new Set(selectedRef.current);

      ctx.save();
      ctx.globalCompositeOperation = "screen";

      // 1. Center monument organic glow pulse
      const cx = (config.centerPoint.x / 100) * width;
      const cy = (config.centerPoint.y / 100) * height;
      const cPulse = 0.86 + 0.14 * Math.sin(tSec * 1.9);
      const cRad = width * 0.115 * cPulse;
      const cGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, cRad);
      cGrad.addColorStop(0, `rgba(${config.centerGlowRgb}, ${0.22 * cPulse})`);
      cGrad.addColorStop(0.5, `rgba(${config.centerGlowRgb}, ${0.08 * cPulse})`);
      cGrad.addColorStop(1, `rgba(${config.centerGlowRgb}, 0)`);
      ctx.fillStyle = cGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, cRad, 0, Math.PI * 2);
      ctx.fill();

      // 2. Water moat sunlit shimmer glints
      for (const g of glints) {
        const wave = Math.max(0, Math.sin(tSec * g.speed + g.phase));
        const alpha = wave * wave * 0.34;
        if (alpha < 0.02) continue;
        const gx = (g.x + Math.sin(tSec * 0.6 + g.phase) * 0.004) * width;
        const gy = g.y * height;
        const gw = g.w * width;
        const lg = ctx.createLinearGradient(gx - gw, gy, gx + gw, gy);
        lg.addColorStop(0, "rgba(255,255,255,0)");
        lg.addColorStop(0.5, `rgba(232,248,255,${alpha})`);
        lg.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = lg;
        ctx.fillRect(gx - gw, gy - 1, gw * 2, 2.2);
      }

      // 3. Flowing light beads along pathways (brighten on hover or selection)
      for (const b of beads) {
        const curve = curves[b.idx];
        const active = hId === curve.id || selSet.has(curve.id);
        b.t = (b.t + dt * (active ? b.speed * 2.15 : b.speed * 0.85)) % 1;
        const [nx, ny] = evalQuad(curve.pts[0], curve.pts[1], curve.pts[2], b.t);
        const px = nx * width;
        const py = ny * height;
        const edge = Math.sin(b.t * Math.PI);
        const alpha = (active ? 0.85 : 0.22) * edge;
        const sz = (active ? 11 : 6) * (width / 1440);
        const pg = ctx.createRadialGradient(px, py, 0, px, py, sz);
        pg.addColorStop(0, `rgba(255,255,255,${alpha})`);
        pg.addColorStop(0.45, `rgba(${curve.rgb},${alpha * 0.82})`);
        pg.addColorStop(1, `rgba(${curve.rgb},0)`);
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(px, py, sz, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Floating pastel golden-hour motes
      for (const m of motes) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.y < 0.14) {
          m.y = 0.88;
          m.x = Math.random();
        }
        if (m.x < -0.02) m.x = 1.02;
        if (m.x > 1.02) m.x = -0.02;
        const tw = 0.55 + 0.45 * Math.sin(tSec * 2.1 + m.phase);
        const mx = m.x * width;
        const my = m.y * height;
        const mg = ctx.createRadialGradient(mx, my, 0, mx, my, m.r * 2.3);
        const col = m.warm ? "255,230,165" : "212,240,255";
        mg.addColorStop(0, `rgba(${col},${m.alpha * tw})`);
        mg.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(mx, my, m.r * 2.3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [config, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
    />
  );
}
