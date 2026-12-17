"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CENTER_HUB, ISLAND_ZONES, type IslandZone } from "@/data/islands";
import { IslandIconBadge } from "./IslandIconBadge";
import { CampusAtmosphereCanvas } from "./CampusAtmosphereCanvas";

const LIVE_3D_SLUGS = new Set([
  "i-have-an-idea",
  "grow-my-business",
  "too-much-time-wasted",
  "better-control-of-business",
  "something-isnt-working",
  "help-figuring-things-out",
]);

const SUB_ISLAND_IMAGE_MAP: Record<string, string> = {
  "i-have-an-idea": "/images/sd-idea-hd.webp?v=3",
  "grow-my-business": "/images/sd-grow-hd.webp?v=3",
  "too-much-time-wasted": "/images/sd-efficiency-hd.webp?v=3",
  "better-control-of-business": "/images/sd-control-hd.webp?v=3",
  "something-isnt-working": "/images/sd-fix-hd.webp?v=3",
  "help-figuring-things-out": "/images/sd-clarity-hd.webp?v=3",
};

export function CampusExperience() {
  const stageRef = useRef<HTMLDivElement>(null);
  const motionLayerRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const warmedImagesRef = useRef<Set<string>>(new Set());

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(media.matches);
    const listener = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, []);

  // 60fps damped lerp loop for silky 3D depth parallax without React re-renders
  useEffect(() => {
    if (prefersReducedMotion) return;
    let rafId = 0;

    const tick = () => {
      const curr = currentRef.current;
      const target = targetRef.current;
      curr.x += (target.x - curr.x) * 0.075;
      curr.y += (target.y - curr.y) * 0.075;

      const el = stageRef.current;
      if (el) {
        el.style.setProperty("--cam-x", curr.x.toFixed(4));
        el.style.setProperty("--cam-y", curr.y.toFixed(4));
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  const warmIslandImage = useCallback((slug: string) => {
    const src = SUB_ISLAND_IMAGE_MAP[slug];
    if (!src || warmedImagesRef.current.has(src) || typeof window === "undefined") {
      return;
    }
    warmedImagesRef.current.add(src);
    const img = new window.Image();
    img.decoding = "async";
    img.src = src;
  }, []);

  // Warm all sub-island 4K assets during idle so even unhovered clicks render instantly
  useEffect(() => {
    const warmAll = () => {
      for (const island of ISLAND_ZONES) {
        warmIslandImage(island.slug);
      }
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(warmAll, { timeout: 1200 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(warmAll, 600);
    return () => window.clearTimeout(timer);
  }, [warmIslandImage]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      targetRef.current = {
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
      };
    },
    [prefersReducedMotion]
  );

  const handleMouseLeave = useCallback(() => {
    targetRef.current = { x: 0, y: 0 };
    setHoveredId(null);
  }, []);

  const handleIslandHover = useCallback(
    (island: IslandZone) => {
      setHoveredId(island.id);
      warmIslandImage(island.slug);
    },
    [warmIslandImage]
  );

  const activeHoveredIsland =
    hoveredId === CENTER_HUB.id
      ? CENTER_HUB
      : ISLAND_ZONES.find((z) => z.id === hoveredId) ?? null;

  return (
    <section
      aria-label="SD Explore Interactive 3D Campus"
      className="relative h-full w-full overflow-hidden bg-[#dff0fc]"
    >
      {/* =====================================================================
          DESKTOP & TABLET — TRUE 16:9 ZERO-STRETCH FULL-SCREEN COVER STAGE
          • 0% image distortion (always locked to natural 16:9 ratio!)
          • 100% edge-to-edge full viewport (no side bars, no scrollbars!)
          • All pills & hitboxes stay locked inside the exact 16:9 stage!
         ===================================================================== */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ containerType: "size" }}
        className="relative hidden h-full w-full overflow-hidden select-none md:block"
      >
        <div
          ref={stageRef}
          style={
            {
              containerType: "inline-size",
              width: "max(100cqw, calc(100cqh * 16 / 9))",
              height: "max(100cqh, calc(100cqw * 9 / 16))",
              left: "calc((100cqw - max(100cqw, calc(100cqh * 16 / 9))) / 2)",
              top: "calc((100cqh - max(100cqh, calc(100cqw * 9 / 16))) * 0.58)",
              "--cam-x": "0",
              "--cam-y": "0",
              perspective: "1800px",
            } as React.CSSProperties
          }
          className="absolute"
        >
          {/* 3D Camera Motion Layer */}
          <div
            ref={motionLayerRef}
            className="relative h-full w-full"
            style={{
              transform: prefersReducedMotion
                ? "scale(1)"
                : "scale(1.01) rotateX(calc(var(--cam-y) * -0.35deg)) rotateY(calc(var(--cam-x) * 0.45deg)) translate3d(calc(var(--cam-x) * -4px), calc(var(--cam-y) * -3px), 0)",
            }}
          >
            {/* High-Resolution 3840x2160 4K Campus Master — TRUE 16:9, ZERO Stretch */}
            <img
              src="/images/sd-campus-hd.webp?v=3"
              alt="Sentient Digital 3D Interactive Campus Island"
              draggable={false}
              decoding="sync"
              fetchPriority="high"
              className="pointer-events-none h-full w-full object-cover"
            />

            {/* Live Atmospheric Canvas */}
            <CampusAtmosphereCanvas
              hoveredId={hoveredId}
              islands={ISLAND_ZONES}
              reducedMotion={prefersReducedMotion}
            />

            {/* Animated SVG Pathway Connectors */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[8] h-full w-full"
            >
              <defs>
                <filter
                  id="sd-energy-glow"
                  x="-30%"
                  y="-30%"
                  width="160%"
                  height="160%"
                >
                  <feGaussianBlur stdDeviation="0.45" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <ellipse
                cx="50"
                cy="55.3"
                rx="8.4"
                ry="6.6"
                fill="none"
                stroke={
                  hoveredId === CENTER_HUB.id
                    ? "rgba(20, 184, 166, 0.95)"
                    : hoveredId
                      ? "rgba(250, 204, 21, 0.65)"
                      : "rgba(253, 224, 71, 0.25)"
                }
                strokeWidth={hoveredId === CENTER_HUB.id ? "0.45" : "0.22"}
                className="transition-all duration-300"
              />

              {ISLAND_ZONES.map((island) => {
                const isActive = hoveredId === island.id;
                const strokeColor =
                  island.accentTone === "teal" ? "#14b8a6" : "#f59e0b";

                return (
                  <g key={island.id}>
                    <path
                      d={island.pathFromCenter}
                      fill="none"
                      stroke={strokeColor}
                      strokeOpacity={isActive ? 0.34 : 0}
                      strokeWidth="0.95"
                      strokeLinecap="round"
                      className="transition-opacity duration-300"
                    />
                    {isActive && (
                      <path
                        d={island.pathFromCenter}
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth="0.42"
                        strokeDasharray="1.9 1.4"
                        strokeLinecap="round"
                        filter="url(#sd-energy-glow)"
                        className="sd-path-flow"
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Clickable 3D Building Hitboxes */}
            {ISLAND_ZONES.map((island) => {
              const isActive = hoveredId === island.id;
              const auraColor =
                island.accentTone === "teal"
                  ? "rgba(20, 184, 166, 0.24)"
                  : "rgba(250, 204, 21, 0.26)";
              const ringColor =
                island.accentTone === "teal"
                  ? "rgba(20, 184, 166, 0.58)"
                  : "rgba(245, 158, 11, 0.58)";

              return (
                <Link
                  key={`hitbox-${island.id}`}
                  href={`/explore/${island.slug}`}
                  prefetch
                  draggable={false}
                  onMouseEnter={() => handleIslandHover(island)}
                  onMouseLeave={() =>
                    setHoveredId((curr) => (curr === island.id ? null : curr))
                  }
                  onFocus={() => handleIslandHover(island)}
                  onBlur={() =>
                    setHoveredId((curr) => (curr === island.id ? null : curr))
                  }
                  onTouchStart={() => warmIslandImage(island.slug)}
                  aria-label={`${island.fullTitle} — ${island.buildingName}`}
                  style={{
                    left: `${island.buildingBox.x}%`,
                    top: `${island.buildingBox.y}%`,
                    width: `${island.buildingBox.width}%`,
                    height: `${island.buildingBox.height}%`,
                    borderRadius: island.buildingBox.borderRadius ?? "36%",
                    background: isActive
                      ? `radial-gradient(ellipse at 50% 54%, ${auraColor} 0%, rgba(255,255,255,0.03) 62%, transparent 100%)`
                      : "transparent",
                    boxShadow: isActive
                      ? `inset 0 0 28px ${auraColor}, 0 0 0 1.25px ${ringColor}`
                      : "none",
                  }}
                  className="group absolute z-10 cursor-pointer transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d7377]"
                >
                  <span className="sr-only">{island.fullTitle}</span>
                </Link>
              );
            })}

            {/* Clickable Center "SD Explore" Monument Hub */}
            <Link
              href={`/explore/${CENTER_HUB.slug}`}
              prefetch
              draggable={false}
              onMouseEnter={() => handleIslandHover(CENTER_HUB)}
              onMouseLeave={() =>
                setHoveredId((curr) => (curr === CENTER_HUB.id ? null : curr))
              }
              onFocus={() => handleIslandHover(CENTER_HUB)}
              onBlur={() =>
                setHoveredId((curr) => (curr === CENTER_HUB.id ? null : curr))
              }
              aria-label="SD Explore Central Hub"
              style={{
                left: `${CENTER_HUB.buildingBox.x}%`,
                top: `${CENTER_HUB.buildingBox.y}%`,
                width: `${CENTER_HUB.buildingBox.width}%`,
                height: `${CENTER_HUB.buildingBox.height}%`,
                borderRadius: "50%",
                background:
                  hoveredId === CENTER_HUB.id
                    ? "radial-gradient(circle, rgba(20, 184, 166, 0.24) 0%, transparent 72%)"
                    : "transparent",
              }}
              className="group absolute z-10 cursor-pointer transition-all duration-300 focus:outline-none"
            >
              {hoveredId === CENTER_HUB.id && (
                <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/95 bg-white/95 px-3.5 py-1 text-[11.5px] font-bold text-[#0d7377] shadow-[0_8px_24px_rgba(11,25,44,0.18)] backdrop-blur-md">
                  SD Explore Hub • View All →
                </span>
              )}
            </Link>

            {/* Architectural Hover Callout Over Building */}
            {ISLAND_ZONES.map((island) => {
              const isActive = hoveredId === island.id;
              const ringStroke =
                island.accentTone === "teal"
                  ? "border-[#14b8a6]/80 bg-[#14b8a6]/15"
                  : "border-[#f59e0b]/80 bg-[#f59e0b]/15";

              return (
                <div
                  key={`arch-pin-${island.id}`}
                  aria-hidden="true"
                  style={{
                    left: `${island.beaconPoint.x}%`,
                    top: `${island.beaconPoint.y}%`,
                  }}
                  className={`pointer-events-none absolute z-[15] -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
                    isActive ? "scale-100 opacity-100" : "scale-75 opacity-0"
                  }`}
                >
                  <span
                    className={`sd-beacon-ring absolute -inset-3 rounded-full border ${ringStroke}`}
                  />
                  <span className="relative flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/95 bg-white/96 px-2.5 py-1 text-[11px] font-bold text-[#0b192c] shadow-[0_10px_28px_rgba(11,25,44,0.22)] backdrop-blur-md">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        island.accentTone === "teal"
                          ? "bg-[#0d9488]"
                          : "bg-[#d97706]"
                      }`}
                    />
                    {island.buildingName}
                  </span>
                </div>
              );
            })}
          </div>

          {/* 6 Luxury Floating Island Pill Cards (Locked to true 16:9 stage!) */}
          {ISLAND_ZONES.map((island) => {
            const isActive = hoveredId === island.id;
            const isOtherHovered = hoveredId !== null && hoveredId !== island.id;

            return (
              <Link
                key={`pill-${island.id}`}
                href={`/explore/${island.slug}`}
                prefetch
                draggable={false}
                onMouseEnter={() => handleIslandHover(island)}
                onMouseLeave={() =>
                  setHoveredId((curr) => (curr === island.id ? null : curr))
                }
                onFocus={() => handleIslandHover(island)}
                onBlur={() =>
                  setHoveredId((curr) => (curr === island.id ? null : curr))
                }
                onTouchStart={() => warmIslandImage(island.slug)}
                style={{
                  left: `${island.pillPosition.x}%`,
                  top: `${island.pillPosition.y}%`,
                  transform: prefersReducedMotion
                    ? "translate(-50%, -50%)"
                    : `translate(calc(-50% + var(--cam-x) * 4px), calc(-50% + var(--cam-y) * 2.5px)) ${
                        isActive ? "scale(1.05) translateY(-2px)" : "scale(1)"
                      }`,
                }}
                className={`group absolute z-20 flex cursor-pointer items-center gap-[0.65cqw] overflow-hidden rounded-[clamp(11px,1.0cqw,16px)] py-[0.44cqw] pl-[0.48cqw] pr-[0.92cqw] text-left backdrop-blur-xl transition-[box-shadow,opacity,transform] duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d7377] ${
                  isActive ? "sd-pill-luxury-active z-30" : "sd-pill-luxury"
                } ${isOtherHovered ? "opacity-88" : "opacity-100"}`}
              >
                <span
                  aria-hidden="true"
                  className="sd-pill-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent opacity-0 group-hover:opacity-100"
                />

                <IslandIconBadge type={island.iconType} size="md" />

                <span className="relative whitespace-nowrap text-[clamp(10px,0.92cqw,15px)] font-bold leading-[1.2] tracking-[-0.015em] text-[#0b192c]">
                  {island.titleLines.map((line, i) => (
                    <React.Fragment key={line}>
                      {line}
                      {i < island.titleLines.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </span>

                <ArrowRight
                  strokeWidth={2.25}
                  className={`relative ml-[0.2cqw] h-[clamp(13px,1.02cqw,17px)] w-[clamp(13px,1.02cqw,17px)] shrink-0 text-[#0d7377] transition-transform duration-300 ${
                    isActive ? "translate-x-1" : "group-hover:translate-x-1"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Soft Viewport Top-Left Sky Veil for crisp headline readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-[15] h-[40%] w-[48%]"
          style={{
            background:
              "radial-gradient(ellipse 85% 80% at 15% 15%, rgba(242, 249, 255, 0.72) 0%, rgba(242, 249, 255, 0.25) 55%, rgba(242, 249, 255, 0) 100%)",
          }}
        />

        {/* Viewport-Pinned Hero Typography (NEVER cropped off top edge on any monitor!) */}
        <div className="pointer-events-none absolute left-[3.2%] top-[4.2%] z-20">
          <div className="flex items-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#0d7377] to-[#14b8a6]" />
            <span className="text-[clamp(10px,1.6cqh,14px)] font-bold tracking-[-0.01em] text-[#0d7377]">
              SD Explore
            </span>
          </div>

          <h1 className="mt-[0.5cqh] text-[clamp(20px,4.0cqh,42px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0b192c] drop-shadow-[0_1px_14px_rgba(255,255,255,0.92)]">
            <span className="block whitespace-nowrap">
              Where would you like to take
            </span>
            <span className="block whitespace-nowrap">your business?</span>
          </h1>

          <p className="mt-[0.6cqh] max-w-[30rem] text-[clamp(10px,1.5cqh,14.5px)] font-medium leading-[1.35] text-[#233349] drop-shadow-[0_1px_8px_rgba(255,255,255,0.85)]">
            Explore opportunities. Discover solutions. Find the right
            technology to achieve your business goals.
          </p>
        </div>

        {/* Viewport-Pinned Bottom-Left Architectural Preview Callout */}
        <div
          className={`pointer-events-none absolute bottom-4 left-5 z-20 transition-all duration-300 ${
            activeHoveredIsland
              ? "translate-y-0 opacity-100"
              : "translate-y-2 opacity-0"
          }`}
        >
          {activeHoveredIsland && (
            <div className="flex items-center gap-3 rounded-2xl border border-white/95 bg-white/94 py-2 pl-2.5 pr-4 shadow-[0_18px_40px_-8px_rgba(11,25,44,0.26)] backdrop-blur-xl">
              <IslandIconBadge type={activeHoveredIsland.iconType} size="sm" />
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-[12.5px] font-bold text-[#0b192c]">
                    {activeHoveredIsland.buildingName}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold ${
                      LIVE_3D_SLUGS.has(activeHoveredIsland.slug)
                        ? "bg-teal-50 text-[#0d7377] ring-1 ring-teal-200/80"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {LIVE_3D_SLUGS.has(activeHoveredIsland.slug)
                      ? "3D Interactive"
                      : "Open"}
                    <ArrowRight className="h-2.5 w-2.5" />
                  </span>
                </div>
                <span className="text-[11px] font-medium text-slate-600">
                  {activeHoveredIsland.shortTag}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Viewport-Pinned Bottom-Right Live Status Pill */}
        <div className="pointer-events-none absolute bottom-4 right-5 z-20">
          <div className="flex items-center gap-2 rounded-full border border-white/90 bg-white/90 px-3.5 py-1.5 text-[11.5px] font-semibold text-[#1e293b] shadow-[0_10px_28px_-6px_rgba(11,25,44,0.2)] backdrop-blur-xl">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0d9488]" />
            </span>
            <span>6 / 6 Interactive 3D Islands Live</span>
          </div>
        </div>
      </div>

      {/* =====================================================================
          MOBILE & SMALL TABLET RESPONSIVE VIEW (< md)
         ===================================================================== */}
      <div className="block bg-gradient-to-b from-[#eff8fe] to-[#f4f9fe] md:hidden">
        <div className="px-5 pb-4 pt-6">
          <div className="flex items-center gap-2">
            <span className="h-[2px] w-5 rounded-full bg-[#0d7377]" />
            <span className="text-xs font-semibold text-[#0d7377]">
              SD Explore
            </span>
          </div>
          <h1 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-[#0b192c] sm:text-3xl">
            Where would you like to take your business?
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#28384d]">
            Explore opportunities. Discover solutions. Find the right technology
            to achieve your business goals.
          </p>
        </div>

        <div className="relative mx-4 overflow-hidden rounded-2xl border border-white shadow-[0_18px_40px_-12px_rgba(11,25,44,0.22)]">
          <div className="relative aspect-[16/9] w-full">
            <img
              src="/images/sd-campus-hd.webp?v=3"
              alt="Sentient Digital Interactive Campus"
              decoding="sync"
              className="h-full w-full object-cover"
            />
            {[...ISLAND_ZONES, CENTER_HUB].map((island) => (
              <Link
                key={`mobile-beacon-${island.id}`}
                href={`/explore/${island.slug}`}
                prefetch
                onTouchStart={() => warmIslandImage(island.slug)}
                aria-label={island.fullTitle}
                style={{
                  left: `${island.beaconPoint.x}%`,
                  top: `${island.beaconPoint.y}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 p-2.5 focus:outline-none"
              >
                <span className="relative flex h-4 w-4 items-center justify-center">
                  <span
                    className={`sd-beacon-ring absolute inline-flex h-full w-full rounded-full ${
                      island.accentTone === "teal"
                        ? "bg-[#0d9488]/55"
                        : "bg-[#f5b731]/60"
                    }`}
                  />
                  <span
                    className={`relative inline-flex h-2.5 w-2.5 rounded-full border-2 border-white shadow ${
                      island.accentTone === "teal"
                        ? "bg-[#0d9488]"
                        : "bg-[#e59d14]"
                    }`}
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 px-4 pb-8 pt-5 sm:grid-cols-2">
          {ISLAND_ZONES.map((island) => (
            <Link
              key={`mobile-pill-${island.id}`}
              href={`/explore/${island.slug}`}
              prefetch
              onTouchStart={() => warmIslandImage(island.slug)}
              className="sd-pill-luxury flex items-center gap-3 rounded-2xl p-3.5 text-left transition-transform active:scale-[0.98]"
            >
              <IslandIconBadge type={island.iconType} size="md" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <p className="truncate text-[14px] font-bold leading-snug text-[#0b192c]">
                    {island.fullTitle}
                  </p>
                  {LIVE_3D_SLUGS.has(island.slug) && (
                    <span className="shrink-0 rounded-full bg-teal-50 px-1.5 py-0.5 text-[9.5px] font-bold text-[#0d7377] ring-1 ring-teal-200/70">
                      3D
                    </span>
                  )}
                </div>
                <p className="truncate text-[11.5px] font-medium text-slate-500">
                  {island.buildingName}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#0d7377]" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
