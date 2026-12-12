"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CENTER_HUB, ISLAND_ZONES, type IslandZone } from "@/data/islands";
import { IslandIconBadge } from "./IslandIconBadge";
import { CampusAtmosphereCanvas } from "./CampusAtmosphereCanvas";

export function CampusExperience() {
  const router = useRouter();
  const stageRef = useRef<HTMLDivElement>(null);
  const motionLayerRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedIsland, setSelectedIsland] = useState<IslandZone | null>(null);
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

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || selectedIsland || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetRef.current = { x: nx, y: ny };
    },
    [prefersReducedMotion, selectedIsland]
  );

  const handleMouseLeave = useCallback(() => {
    targetRef.current = { x: 0, y: 0 };
    setHoveredId(null);
  }, []);

  const handleIslandSelect = useCallback(
    (island: IslandZone) => {
      if (selectedIsland) return;
      setSelectedIsland(island);
      const delay = prefersReducedMotion ? 50 : 340;
      window.setTimeout(() => {
        router.push(`/explore/${island.slug}`);
      }, delay);
    },
    [prefersReducedMotion, router, selectedIsland]
  );

  const activeHoveredIsland =
    hoveredId === CENTER_HUB.id
      ? CENTER_HUB
      : ISLAND_ZONES.find((z) => z.id === hoveredId) ?? null;

  return (
    <section
      aria-label="SD Explore Interactive 3D Campus"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#e4f2fc] via-[#eef7fd] to-[#5e96ba]"
    >
      {/* =====================================================================
          DESKTOP & TABLET INTERACTIVE 16:9 STAGE (FITS CLEANLY ABOVE THE FOLD)
         ===================================================================== */}
      <div className="hidden md:flex md:min-h-[calc(100vh-60px)] md:w-full md:items-center md:justify-center">
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={
            {
              containerType: "inline-size",
              "--cam-x": "0",
              "--cam-y": "0",
              perspective: "1800px",
            } as React.CSSProperties
          }
          className="relative mx-auto aspect-[16/9] w-full max-w-[1920px] overflow-hidden select-none lg:-mt-[2.2%]"
        >
          {/* 3D Camera Motion & Zoom Layer */}
          <div
            ref={motionLayerRef}
            className="relative h-full w-full will-change-transform"
            style={{
              transformOrigin: selectedIsland
                ? selectedIsland.zoomOrigin
                : "50% 50%",
              transition: selectedIsland
                ? "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)"
                : "none",
              transform: selectedIsland
                ? "scale(1.42)"
                : prefersReducedMotion
                  ? "scale(1.01)"
                  : "scale(1.022) rotateX(calc(var(--cam-y) * -0.85deg)) rotateY(calc(var(--cam-x) * 1.15deg)) translate3d(calc(var(--cam-x) * -6px), calc(var(--cam-y) * -4px), 0)",
            }}
          >
            {/* High-Resolution 2688x1512 Remastered 3D Campus Master */}
            <img
              src="/images/sd-campus-hd.webp"
              alt="Sentient Digital 3D Interactive Campus Island"
              draggable={false}
              fetchPriority="high"
              className="pointer-events-none h-full w-full object-cover"
            />

            {/* Live Atmospheric Canvas: Water Shimmer, Road Photons, Blooms & Sun Motes */}
            <CampusAtmosphereCanvas
              hoveredId={hoveredId}
              islands={ISLAND_ZONES}
              reducedMotion={prefersReducedMotion}
            />

            {/* Ultra-Soft Upper-Left Readability Mist (preserves natural sky gradient) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[6]"
              style={{
                background:
                  "radial-gradient(ellipse 42% 34% at 17% 17%, rgba(242, 249, 255, 0.45) 0%, rgba(242, 249, 255, 0.16) 58%, rgba(242, 249, 255, 0) 100%)",
              }}
            />

            {/* Animated SVG Pathway Connectors & Central Roundabout Glow */}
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

              {/* Central SD Explore glowing ring highlight */}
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

              {/* Animated curved energy path from SD Explore center to hovered building */}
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
                      strokeOpacity={isActive ? 0.32 : 0}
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

            {/* Clickable 3D Building / Island Hitboxes (clean architectural spotlight on hover) */}
            {ISLAND_ZONES.map((island) => {
              const isActive = hoveredId === island.id;
              const auraColor =
                island.accentTone === "teal"
                  ? "rgba(20, 184, 166, 0.22)"
                  : "rgba(250, 204, 21, 0.24)";
              const ringColor =
                island.accentTone === "teal"
                  ? "rgba(20, 184, 166, 0.52)"
                  : "rgba(245, 158, 11, 0.52)";

              return (
                <button
                  key={`hitbox-${island.id}`}
                  type="button"
                  onClick={() => handleIslandSelect(island)}
                  onMouseEnter={() => setHoveredId(island.id)}
                  onMouseLeave={() =>
                    setHoveredId((curr) => (curr === island.id ? null : curr))
                  }
                  onFocus={() => setHoveredId(island.id)}
                  onBlur={() =>
                    setHoveredId((curr) => (curr === island.id ? null : curr))
                  }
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
                      ? `inset 0 0 28px ${auraColor}, 0 0 0 1px ${ringColor}`
                      : "none",
                  }}
                  className="group absolute z-10 cursor-pointer transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d7377]"
                >
                  <span className="sr-only">{island.fullTitle}</span>
                </button>
              );
            })}

            {/* Clickable Center "SD Explore" Monument Hub */}
            <button
              type="button"
              onClick={() => handleIslandSelect(CENTER_HUB)}
              onMouseEnter={() => setHoveredId(CENTER_HUB.id)}
              onMouseLeave={() =>
                setHoveredId((curr) => (curr === CENTER_HUB.id ? null : curr))
              }
              onFocus={() => setHoveredId(CENTER_HUB.id)}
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
                <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/90 bg-white/95 px-3.5 py-1 text-[11.5px] font-bold text-[#0d7377] shadow-[0_8px_24px_rgba(11,25,44,0.18)] backdrop-blur-md">
                  SD Explore Hub • View All →
                </span>
              )}
            </button>

            {/* Luxury Architectural Hover Halo Ring (appears cleanly ONLY on hover — no noisy static dots) */}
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
                  <span className="relative flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/90 bg-white/95 px-2.5 py-1 text-[10.5px] font-bold text-[#0b192c] shadow-[0_10px_25px_rgba(11,25,44,0.2)] backdrop-blur-md">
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

          {/* =================================================================
              HERO TYPOGRAPHY OVERLAY (Top-Left, crisp light theme)
             ================================================================= */}
          <div
            className={`pointer-events-none absolute left-[4.8%] top-[7.5%] z-20 max-w-[40cqw] transition-opacity duration-300 ${
              selectedIsland ? "opacity-0" : "opacity-100"
            }`}
          >
            <div className="flex items-center gap-[0.65cqw]">
              <span className="h-[2px] w-[1.8cqw] min-w-[16px] rounded-full bg-[#0d7377]" />
              <span className="text-[clamp(11px,0.98cqw,16px)] font-semibold tracking-[-0.01em] text-[#0d7377]">
                SD Explore
              </span>
            </div>

            <h1 className="mt-[0.55cqw] text-[clamp(22px,3.15cqw,50px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0b192c] drop-shadow-[0_1px_12px_rgba(255,255,255,0.65)]">
              Where would you like to take
              <br />
              your business?
            </h1>

            <p className="mt-[0.8cqw] max-w-[33cqw] text-[clamp(11px,1.02cqw,16px)] font-medium leading-[1.45] text-[#233349]">
              Explore opportunities. Discover solutions. Find the right
              <br className="hidden xl:inline" /> technology to achieve your
              business goals.
            </p>
          </div>

          {/* =================================================================
              THE 6 LUXURY FLOATING ISLAND PILL CARDS (Depth-Separated Parallax)
             ================================================================= */}
          {ISLAND_ZONES.map((island) => {
            const isActive = hoveredId === island.id;
            const isOtherHovered = hoveredId !== null && hoveredId !== island.id;

            return (
              <button
                key={`pill-${island.id}`}
                type="button"
                onClick={() => handleIslandSelect(island)}
                onMouseEnter={() => setHoveredId(island.id)}
                onMouseLeave={() =>
                  setHoveredId((curr) => (curr === island.id ? null : curr))
                }
                onFocus={() => setHoveredId(island.id)}
                onBlur={() =>
                  setHoveredId((curr) => (curr === island.id ? null : curr))
                }
                style={{
                  left: `${island.pillPosition.x}%`,
                  top: `${island.pillPosition.y}%`,
                  transform: prefersReducedMotion
                    ? "translate(-50%, -50%)"
                    : `translate(calc(-50% + var(--cam-x) * 4.5px), calc(-50% + var(--cam-y) * 3px)) ${
                        isActive ? "scale(1.055) translateY(-3px)" : "scale(1)"
                      }`,
                }}
                className={`group absolute z-20 flex cursor-pointer items-center gap-[0.75cqw] overflow-hidden rounded-[15px] py-[0.5cqw] pl-[0.52cqw] pr-[1.0cqw] text-left backdrop-blur-xl transition-[box-shadow,opacity,transform] duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d7377] ${
                  isActive
                    ? "sd-pill-luxury-active z-30"
                    : "sd-pill-luxury"
                } ${isOtherHovered ? "opacity-85" : "opacity-100"} ${
                  selectedIsland ? "pointer-events-none opacity-0" : ""
                }`}
              >
                {/* Specular glass light sweep on hover */}
                <span
                  aria-hidden="true"
                  className="sd-pill-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 group-hover:opacity-100"
                />

                <IslandIconBadge type={island.iconType} size="md" />

                <span className="relative whitespace-nowrap text-[clamp(10.5px,0.96cqw,15.5px)] font-bold leading-[1.22] tracking-[-0.015em] text-[#0b192c]">
                  {island.titleLines.map((line, i) => (
                    <React.Fragment key={line}>
                      {line}
                      {i < island.titleLines.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </span>

                <ArrowRight
                  strokeWidth={2.25}
                  className={`relative ml-[0.25cqw] h-[clamp(13px,1.08cqw,18px)] w-[clamp(13px,1.08cqw,18px)] shrink-0 text-[#0d7377] transition-transform duration-300 ${
                    isActive ? "translate-x-1" : "group-hover:translate-x-1"
                  }`}
                />
              </button>
            );
          })}

          {/* =================================================================
              BOTTOM-LEFT ARCHITECTURAL PREVIEW CALLOUT (Appears cleanly on hover)
             ================================================================= */}
          <div
            className={`pointer-events-none absolute bottom-[3%] left-[3%] z-20 transition-all duration-300 ${
              activeHoveredIsland && !selectedIsland
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-0"
            }`}
          >
            {activeHoveredIsland && (
              <div className="flex items-center gap-3 rounded-2xl border border-white/90 bg-white/92 py-2 pl-2.5 pr-4 shadow-[0_16px_36px_-8px_rgba(11,25,44,0.24)] backdrop-blur-xl">
                <IslandIconBadge type={activeHoveredIsland.iconType} size="sm" />
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-[12.5px] font-bold text-[#0b192c]">
                      {activeHoveredIsland.buildingName}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#0d7377]/10 px-2 py-0.5 text-[10.5px] font-bold text-[#0d7377]">
                      Explore <ArrowRight className="h-2.5 w-2.5" />
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-slate-600">
                    {activeHoveredIsland.shortTag}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* =====================================================================
          MOBILE & SMALL TABLET RESPONSIVE VIEW (< md)
         ===================================================================== */}
      <div className="block bg-gradient-to-b from-[#eff8fe] to-[#f4f9fe] md:hidden">
        {/* Hero Header */}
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

        {/* Interactive Campus Map */}
        <div className="relative mx-4 overflow-hidden rounded-2xl border border-white shadow-[0_18px_40px_-12px_rgba(11,25,44,0.22)]">
          <div className="relative aspect-[16/9] w-full">
            <img
              src="/images/sd-campus-hd.webp"
              alt="Sentient Digital Interactive Campus"
              className="h-full w-full object-cover"
            />
            {[...ISLAND_ZONES, CENTER_HUB].map((island) => (
              <button
                key={`mobile-beacon-${island.id}`}
                type="button"
                onClick={() => handleIslandSelect(island)}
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
              </button>
            ))}
          </div>
        </div>

        {/* All 6 Clickable Luxury Pills */}
        <div className="grid grid-cols-1 gap-3 px-4 pb-8 pt-5 sm:grid-cols-2">
          {ISLAND_ZONES.map((island) => (
            <button
              key={`mobile-pill-${island.id}`}
              type="button"
              onClick={() => handleIslandSelect(island)}
              className="sd-pill-luxury flex items-center gap-3 rounded-2xl p-3.5 text-left transition-transform active:scale-[0.98]"
            >
              <IslandIconBadge type={island.iconType} size="md" />
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-bold leading-snug text-[#0b192c]">
                  {island.fullTitle}
                </p>
                <p className="truncate text-[11.5px] font-medium text-slate-500">
                  {island.buildingName}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#0d7377]" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
