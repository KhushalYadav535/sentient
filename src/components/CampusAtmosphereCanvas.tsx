"use client";

import React, { useEffect, useRef } from "react";
import type { IslandZone } from "@/data/islands";

interface CampusAtmosphereCanvasProps {
  hoveredId: string | null;
  islands: IslandZone[];
  reducedMotion: boolean;
}

interface FloatingMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  warm: boolean;
}

interface WaterGlint {
  x: number;
  y: number;
  width: number;
  speed: number;
  phase: number;
}

interface RoadParticle {
  islandIndex: number;
  t: number;
  speed: number;
}

/** Coordinates in normalized [0..1] stage space */
const BUILDING_GLOWS: Array<{
  id: string;
  x: number;
  y: number;
  r: number;
  color: [number, number, number];
  baseAlpha: number;
}> = [
  { id: "idea", x: 0.292, y: 0.445, r: 0.068, color: [255, 204, 82], baseAlpha: 0.22 },
  { id: "grow", x: 0.562, y: 0.365, r: 0.065, color: [255, 200, 75], baseAlpha: 0.16 },
  { id: "efficiency", x: 0.78, y: 0.475, r: 0.062, color: [251, 191, 36], baseAlpha: 0.14 },
  { id: "control", x: 0.218, y: 0.692, r: 0.065, color: [56, 189, 248], baseAlpha: 0.18 },
  { id: "fix", x: 0.528, y: 0.818, r: 0.06, color: [251, 176, 52], baseAlpha: 0.15 },
  { id: "clarity", x: 0.775, y: 0.695, r: 0.065, color: [255, 210, 102], baseAlpha: 0.16 },
  { id: "sd-explore", x: 0.5, y: 0.552, r: 0.095, color: [253, 212, 104], baseAlpha: 0.22 },
];

/** Quadratic bezier control points matching ISLAND_ZONES.pathFromCenter (0..1 space) */
const ROAD_CURVES: Array<{
  id: string;
  p0: [number, number];
  p1: [number, number];
  p2: [number, number];
  color: string;
}> = [
  { id: "idea", p0: [0.5, 0.54], p1: [0.4, 0.48], p2: [0.29, 0.46], color: "250, 204, 21" },
  { id: "grow", p0: [0.5, 0.54], p1: [0.51, 0.43], p2: [0.52, 0.335], color: "20, 184, 166" },
  { id: "efficiency", p0: [0.5, 0.54], p1: [0.65, 0.51], p2: [0.785, 0.475], color: "245, 158, 11" },
  { id: "control", p0: [0.5, 0.54], p1: [0.35, 0.61], p2: [0.22, 0.71], color: "20, 184, 166" },
  { id: "fix", p0: [0.5, 0.54], p1: [0.5, 0.68], p2: [0.5, 0.815], color: "245, 158, 11" },
  { id: "clarity", p0: [0.5, 0.54], p1: [0.65, 0.61], p2: [0.775, 0.7], color: "250, 204, 21" },
];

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

export function CampusAtmosphereCanvas({
  hoveredId,
  reducedMotion,
}: CampusAtmosphereCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hoveredRef = useRef<string | null>(hoveredId);

  useEffect(() => {
    hoveredRef.current = hoveredId;
  }, [hoveredId]);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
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

    // Sunlit atmospheric floating light motes
    const motes: FloatingMote[] = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random(),
      y: 0.14 + Math.random() * 0.74,
      vx: (Math.random() - 0.3) * 0.008,
      vy: -0.004 - Math.random() * 0.008,
      radius: 1.1 + Math.random() * 2.1,
      alpha: 0.18 + Math.random() * 0.35,
      phase: i * 0.7,
      warm: i % 3 !== 0,
    }));

    // Water specular glints concentrated along foreground moat (bottom left & right water)
    const waterGlints: WaterGlint[] = [
      ...Array.from({ length: 14 }, (_, i) => ({
        x: 0.04 + Math.random() * 0.24,
        y: 0.88 + Math.random() * 0.1,
        width: 0.015 + Math.random() * 0.028,
        speed: 0.8 + Math.random() * 1.1,
        phase: i * 0.9,
      })),
      ...Array.from({ length: 16 }, (_, i) => ({
        x: 0.66 + Math.random() * 0.31,
        y: 0.87 + Math.random() * 0.11,
        width: 0.015 + Math.random() * 0.03,
        speed: 0.7 + Math.random() * 1.2,
        phase: i * 1.1,
      })),
      ...Array.from({ length: 8 }, (_, i) => ({
        x: 0.33 + Math.random() * 0.3,
        y: 0.945 + Math.random() * 0.045,
        width: 0.018 + Math.random() * 0.026,
        speed: 0.9 + Math.random() * 0.8,
        phase: i * 1.3,
      })),
    ];

    // Road photon particles traveling from SD Explore center to each island
    const roadParticles: RoadParticle[] = ROAD_CURVES.flatMap((_, idx) => [
      { islandIndex: idx, t: (idx * 0.19) % 1, speed: 0.16 },
      { islandIndex: idx, t: ((idx * 0.19) + 0.5) % 1, speed: 0.16 },
    ]);

    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const tSec = now * 0.001;

      ctx.clearRect(0, 0, width, height);

      if (width <= 0 || height <= 0) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const activeHover = hoveredRef.current;

      ctx.save();
      ctx.globalCompositeOperation = "screen";

      // 1. Soft morning sun-ray wash from upper-left sky
      const sunGrad = ctx.createRadialGradient(
        width * 0.08,
        height * 0.05,
        0,
        width * 0.22,
        height * 0.25,
        width * 0.55
      );
      sunGrad.addColorStop(0, "rgba(255, 248, 224, 0.16)");
      sunGrad.addColorStop(0.5, "rgba(255, 244, 204, 0.06)");
      sunGrad.addColorStop(1, "rgba(255, 244, 204, 0)");
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Organic breathing architectural light blooms
      for (const g of BUILDING_GLOWS) {
        const isHot = activeHover === g.id;
        const pulse = 0.88 + 0.12 * Math.sin(tSec * 1.8 + g.x * 12);
        const alpha = (isHot ? Math.min(0.45, g.baseAlpha * 2.15) : g.baseAlpha) * pulse;
        const cx = g.x * width;
        const cy = g.y * height;
        const radius = g.r * width * (isHot ? 1.25 : 1);

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, `rgba(${g.color[0]}, ${g.color[1]}, ${g.color[2]}, ${alpha})`);
        grad.addColorStop(0.48, `rgba(${g.color[0]}, ${g.color[1]}, ${g.color[2]}, ${alpha * 0.35})`);
        grad.addColorStop(1, `rgba(${g.color[0]}, ${g.color[1]}, ${g.color[2]}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Water shimmer glints along foreground moat
      for (const glint of waterGlints) {
        const wave = Math.max(0, Math.sin(tSec * glint.speed + glint.phase));
        const alpha = wave * wave * 0.38;
        if (alpha < 0.02) continue;

        const gx = (glint.x + Math.sin(tSec * 0.7 + glint.phase) * 0.004) * width;
        const gy = glint.y * height;
        const gw = glint.width * width;

        const gGrad = ctx.createLinearGradient(gx - gw, gy, gx + gw, gy);
        gGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
        gGrad.addColorStop(0.5, `rgba(224, 247, 255, ${alpha})`);
        gGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = gGrad;
        ctx.fillRect(gx - gw, gy - 1, gw * 2, 2.2);
      }

      // 4. Traveling light beads along the curved campus pathways
      for (const p of roadParticles) {
        const curve = ROAD_CURVES[p.islandIndex];
        const isCurveHovered = activeHover === curve.id;
        p.t = (p.t + dt * (isCurveHovered ? p.speed * 2.2 : p.speed)) % 1;

        const [nx, ny] = evalQuad(curve.p0, curve.p1, curve.p2, p.t);
        const px = nx * width;
        const py = ny * height;
        const fadeEdge = Math.sin(p.t * Math.PI);
        const alpha = (isCurveHovered ? 0.78 : 0.24) * fadeEdge;
        const size = (isCurveHovered ? 11 : 6.5) * (width / 1440);

        const pGrad = ctx.createRadialGradient(px, py, 0, px, py, size);
        pGrad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
        pGrad.addColorStop(0.4, `rgba(${curve.color}, ${alpha * 0.8})`);
        pGrad.addColorStop(1, `rgba(${curve.color}, 0)`);
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Drifting golden sunlight motes across the campus air
      for (const m of motes) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.y < 0.1) {
          m.y = 0.88;
          m.x = Math.random();
        }
        if (m.x > 1.02) m.x = -0.02;
        if (m.x < -0.02) m.x = 1.02;

        const twinkle = 0.55 + 0.45 * Math.sin(tSec * 2.2 + m.phase);
        const alpha = m.alpha * twinkle;
        const mx = m.x * width;
        const my = m.y * height;

        const mGrad = ctx.createRadialGradient(mx, my, 0, mx, my, m.radius * 2.4);
        const rgb = m.warm ? "255, 232, 163" : "215, 245, 255";
        mGrad.addColorStop(0, `rgba(${rgb}, ${alpha})`);
        mGrad.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = mGrad;
        ctx.beginPath();
        ctx.arc(mx, my, m.radius * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      ro.disconnect();
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
    />
  );
}
