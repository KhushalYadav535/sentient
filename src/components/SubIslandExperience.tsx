"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  Timer,
  TrendingUp,
  X,
} from "lucide-react";
import type { HeaderIconType, SubIslandConfig, SubIslandOption } from "@/data/subIslands";
import { SubIslandIconBadge } from "./SubIslandIconBadge";
import { SubIslandAtmosphereCanvas } from "./SubIslandAtmosphereCanvas";

interface SubIslandExperienceProps {
  config: SubIslandConfig;
}

function renderHeaderIcon(type: HeaderIconType, className: string) {
  switch (type) {
    case "idea":
      return <Lightbulb className={className} strokeWidth={1.85} />;
    case "control":
      return <TrendingUp className={className} strokeWidth={2.05} />;
    case "timer":
      return <Timer className={className} strokeWidth={1.95} />;
  }
}

export function SubIslandExperience({ config }: SubIslandExperienceProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(media.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    let raf = 0;
    const tick = () => {
      const c = currentRef.current;
      const t = targetRef.current;
      c.x += (t.x - c.x) * 0.08;
      c.y += (t.y - c.y) * 0.08;
      const el = stageRef.current;
      if (el) {
        el.style.setProperty("--cam-x", c.x.toFixed(4));
        el.style.setProperty("--cam-y", c.y.toFixed(4));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [prefersReducedMotion]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || summaryOpen || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      targetRef.current = {
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
      };
    },
    [prefersReducedMotion, summaryOpen]
  );

  const handleMouseLeave = useCallback(() => {
    targetRef.current = { x: 0, y: 0 };
    setHoveredId(null);
  }, []);

  const toggleOption = useCallback((id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleSelectAllToggle = useCallback(() => {
    setSelectedIds((prev) =>
      prev.length === config.options.length
        ? []
        : config.options.map((o) => o.id)
    );
  }, [config.options]);

  const selectedOptions = useMemo<SubIslandOption[]>(
    () => config.options.filter((opt) => selectedIds.includes(opt.id)),
    [config.options, selectedIds]
  );

  const hoveredOption = useMemo<SubIslandOption | null>(
    () => config.options.find((opt) => opt.id === hoveredId) ?? null,
    [config.options, hoveredId]
  );

  const allSelected = selectedIds.length === config.options.length;

  return (
    <section
      aria-label={`${config.title} interactive island`}
      className="relative h-full w-full overflow-hidden bg-[#dff0fc]"
    >
      {/* =====================================================================
          DESKTOP & TABLET — 100% FULL-SCREEN EDGE-TO-EDGE ZERO-SCROLL STAGE
         ===================================================================== */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          {
            containerType: "size",
            "--cam-x": "0",
            "--cam-y": "0",
            perspective: "1800px",
          } as React.CSSProperties
        }
        className="relative hidden h-full w-full overflow-hidden select-none md:block"
      >
        {/* Synchronized 3D Camera Tilt Container (100% edge-to-edge!) */}
        <div
          className="relative h-full w-full will-change-transform"
          style={{
            transform: prefersReducedMotion
              ? "scale(1.01)"
              : "scale(1.018) rotateX(calc(var(--cam-y) * -0.6deg)) rotateY(calc(var(--cam-x) * 0.85deg)) translate3d(calc(var(--cam-x) * -4px), calc(var(--cam-y) * -3px), 0)",
          }}
        >
          {/* High-Resolution 2560x1440 Restored Base Artwork — 100% Full Screen */}
          <img
            src={config.imageSrc}
            alt={config.imageAlt}
            draggable={false}
            fetchPriority="high"
            className="pointer-events-none h-full w-full object-fill"
          />

            {/* Live Ambient Water, Monument Glow, Road Photons & Floating Motes */}
            <SubIslandAtmosphereCanvas
              config={config}
              hoveredId={hoveredId}
              selectedIds={selectedIds}
              reducedMotion={prefersReducedMotion}
            />

            {/* Animated SVG Pathway Connectors for Hovered & Selected Pavilions */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[8] h-full w-full"
            >
              <defs>
                <filter
                  id={`sub-glow-${config.slug}`}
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

              {config.options.map((opt) => {
                const isSelected = selectedIds.includes(opt.id);
                const isHovered = hoveredId === opt.id;
                const active = isSelected || isHovered;
                if (!active) return null;

                const stroke = `rgb(${opt.glowRgb})`;
                return (
                  <g key={`path-${opt.id}`}>
                    <path
                      d={opt.pathFromCenter}
                      fill="none"
                      stroke={stroke}
                      strokeOpacity={isSelected ? 0.44 : 0.3}
                      strokeWidth={isSelected ? "1.1" : "0.85"}
                      strokeLinecap="round"
                    />
                    <path
                      d={opt.pathFromCenter}
                      fill="none"
                      stroke={isSelected ? "#ffffff" : stroke}
                      strokeWidth={isSelected ? "0.42" : "0.38"}
                      strokeDasharray="1.8 1.5"
                      strokeLinecap="round"
                      filter={`url(#sub-glow-${config.slug})`}
                      className="sd-path-flow"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Clickable Glass Pavilion Building Hitboxes */}
            {config.options.map((opt) => {
              const isSelected = selectedIds.includes(opt.id);
              const isHovered = hoveredId === opt.id;
              return (
                <button
                  key={`bldg-${opt.id}`}
                  type="button"
                  onClick={() => toggleOption(opt.id)}
                  onMouseEnter={() => setHoveredId(opt.id)}
                  onMouseLeave={() =>
                    setHoveredId((curr) => (curr === opt.id ? null : curr))
                  }
                  onFocus={() => setHoveredId(opt.id)}
                  onBlur={() =>
                    setHoveredId((curr) => (curr === opt.id ? null : curr))
                  }
                  aria-pressed={isSelected}
                  aria-label={opt.fullLabel}
                  style={{
                    left: `${opt.buildingBox.x}%`,
                    top: `${opt.buildingBox.y}%`,
                    width: `${opt.buildingBox.width}%`,
                    height: `${opt.buildingBox.height}%`,
                    borderRadius: "28% 28% 22% 22%",
                    background:
                      isSelected || isHovered
                        ? `radial-gradient(ellipse at 50% 55%, rgba(${opt.glowRgb}, ${
                            isSelected ? 0.32 : 0.22
                          }) 0%, transparent 72%)`
                        : "transparent",
                    boxShadow: isSelected
                      ? `inset 0 0 28px rgba(${opt.glowRgb}, 0.38), 0 0 0 2px rgba(${opt.glowRgb}, 0.88)`
                      : isHovered
                        ? `inset 0 0 22px rgba(${opt.glowRgb}, 0.26), 0 0 0 1.5px rgba(${opt.glowRgb}, 0.65)`
                        : "none",
                  }}
                  className="absolute z-10 cursor-pointer transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d7377]"
                >
                  <span className="sr-only">{opt.fullLabel}</span>
                </button>
              );
            })}

            {/* Exact Top-Left Hero Typography (cqh-locked, crisp single line!) */}
            <div
              className="pointer-events-none absolute left-[2.4%] z-20"
              style={{
                top: `${Math.max(3.2, config.heroTopPct - 2.4)}%`,
              }}
            >
              <div className="flex items-start gap-[clamp(8px,1.2cqh,14px)]">
                <span className="mt-[0.2cqh] inline-flex shrink-0 items-center justify-center rounded-[clamp(8px,1.3cqh,14px)] bg-white/84 p-[clamp(6px,0.85cqh,10px)] text-[#0d7377] shadow-[0_8px_20px_-6px_rgba(11,25,44,0.14)] ring-1 ring-white/95 backdrop-blur-md">
                  {renderHeaderIcon(
                    config.headerIcon,
                    "h-[clamp(18px,3.2cqh,32px)] w-[clamp(18px,3.2cqh,32px)]"
                  )}
                </span>
                <div>
                  <h1
                    className={`whitespace-nowrap font-extrabold leading-[1.08] tracking-[-0.028em] text-[#0b192c] drop-shadow-[0_1px_14px_rgba(255,255,255,0.92)] ${
                      config.title.length > 30
                        ? "text-[clamp(17px,3.3cqh,34px)]"
                        : "text-[clamp(18px,3.7cqh,38px)]"
                    }`}
                  >
                    {config.title}
                  </h1>
                  <p className="mt-[0.35cqh] whitespace-nowrap text-[clamp(9.5px,1.5cqh,14.5px)] font-medium leading-[1.3] text-[#1e3148] drop-shadow-[0_1px_8px_rgba(255,255,255,0.85)]">
                    {config.subtitleLines.map((line, i) => (
                      <React.Fragment key={line}>
                        {line}
                        {i < config.subtitleLines.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              </div>
            </div>

            {/* Pixel-Locked Opaque Ceramic-White Interactive Pill Cards */}
            {config.options.map((opt) => {
              const isSelected = selectedIds.includes(opt.id);
              const isHovered = hoveredId === opt.id;
              const compact = opt.labelLines.length >= 3;

              return (
                <button
                  key={`pill-${opt.id}`}
                  type="button"
                  onClick={() => toggleOption(opt.id)}
                  onMouseEnter={() => setHoveredId(opt.id)}
                  onMouseLeave={() =>
                    setHoveredId((curr) => (curr === opt.id ? null : curr))
                  }
                  onFocus={() => setHoveredId(opt.id)}
                  onBlur={() =>
                    setHoveredId((curr) => (curr === opt.id ? null : curr))
                  }
                  aria-pressed={isSelected}
                  style={{
                    left: `${opt.pillBox.left}%`,
                    top: `${opt.pillBox.top}%`,
                    width: `${opt.pillBox.width}%`,
                    height: `${opt.pillBox.height}%`,
                    transformOrigin: "center center",
                    transform: isHovered || isSelected ? "scale(1.035)" : "scale(1)",
                    boxShadow: isSelected
                      ? `0 18px 36px -8px rgba(${opt.glowRgb}, 0.45), 0 0 0 2px rgb(${opt.glowRgb}), inset 0 1px 0 rgba(255,255,255,1)`
                      : isHovered
                        ? `0 16px 34px -8px rgba(13,115,119,0.34), 0 0 0 1.8px rgba(13,115,119,0.72), inset 0 1px 0 rgba(255,255,255,1)`
                        : "0 12px 26px -6px rgba(11,25,44,0.22), 0 3px 8px -2px rgba(11,25,44,0.1), inset 0 1px 0 rgba(255,255,255,1)",
                  }}
                  className={`group absolute z-20 flex cursor-pointer items-center justify-between gap-[0.45cqw] overflow-hidden rounded-[999px] bg-white pl-[0.55cqw] pr-[0.7cqw] text-left transition-[transform,box-shadow] duration-250 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d7377] ${
                    isHovered || isSelected ? "z-30" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="sd-pill-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent opacity-0 group-hover:opacity-100"
                  />

                  <div className="relative flex h-full min-w-0 flex-1 items-center gap-[clamp(6px,1.1cqh,11px)]">
                    <SubIslandIconBadge
                      icon={opt.icon}
                      tone={opt.badgeTone}
                      size="md"
                    />
                    <span
                      className={`min-w-0 flex-1 font-bold tracking-[-0.015em] text-[#0b192c] ${
                        compact
                          ? "text-[clamp(8.5px,1.42cqh,12.5px)] leading-[1.12]"
                          : "text-[clamp(9.5px,1.62cqh,14px)] leading-[1.15]"
                      }`}
                    >
                      {opt.labelLines.map((line, i) => (
                        <React.Fragment key={line}>
                          {line}
                          {i < opt.labelLines.length - 1 && <br />}
                        </React.Fragment>
                      ))}
                    </span>
                  </div>

                  {isSelected ? (
                    <span
                      style={{ backgroundColor: `rgb(${opt.glowRgb})` }}
                      className="relative inline-flex h-[clamp(18px,3.0cqh,26px)] w-[clamp(18px,3.0cqh,26px)] shrink-0 items-center justify-center rounded-full text-white shadow-sm"
                    >
                      <Check className="h-[62%] w-[62%]" strokeWidth={3} />
                    </span>
                  ) : (
                    <ArrowRight
                      strokeWidth={2.2}
                      className={`relative h-[clamp(12px,2.0cqh,17px)] w-[clamp(12px,2.0cqh,17px)] shrink-0 text-[#0f172a] transition-transform duration-200 ${
                        isHovered ? "translate-x-0.5 text-[#0d7377]" : ""
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Floating Hover Insight Card (Top-Right Sky Area with Deliverables Preview) */}
          <div
            className={`pointer-events-none absolute right-[2.2%] top-[3.8%] z-30 w-[clamp(220px,22.5cqw,330px)] transition-all duration-250 ${
              hoveredOption
                ? "translate-y-0 opacity-100"
                : "-translate-y-1.5 opacity-0"
            }`}
          >
            {hoveredOption && (
              <div className="rounded-2xl border border-white/95 bg-white/95 p-3 shadow-[0_20px_44px_-10px_rgba(11,25,44,0.24)] backdrop-blur-xl">
                <div className="flex items-center gap-2">
                  <SubIslandIconBadge
                    icon={hoveredOption.icon}
                    tone={hoveredOption.badgeTone}
                    size="sm"
                  />
                  <span className="line-clamp-1 text-[clamp(10.5px,0.85cqw,12.5px)] font-bold text-[#0b192c]">
                    {hoveredOption.fullLabel}
                  </span>
                </div>
                <p className="mt-1.5 text-[clamp(9.5px,0.74cqw,11px)] leading-snug text-slate-600">
                  {hoveredOption.description}
                </p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {hoveredOption.deliverables.slice(0, 2).map((d) => (
                    <span
                      key={d}
                      className="rounded-full bg-[#0d7377]/8 px-2 py-0.5 text-[clamp(8.5px,0.62cqw,10px)] font-semibold text-[#0d7377]"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Premium Floating Bottom Control Dock */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[2.2%] z-30 flex items-center justify-between px-[2.4%]">
            <Link
              href="/"
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/95 bg-white/92 px-3.5 py-1.5 text-[clamp(11px,0.84cqw,12.5px)] font-bold text-[#0b192c] shadow-[0_14px_30px_-6px_rgba(11,25,44,0.26)] backdrop-blur-xl transition-all hover:bg-white hover:text-[#0d7377]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#0d7377]" />
              <span>All Islands</span>
            </Link>

            <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/95 bg-white/94 p-1.5 pl-3.5 shadow-[0_18px_40px_-8px_rgba(11,25,44,0.3)] backdrop-blur-xl">
              {selectedIds.length === 0 ? (
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#0d7377]" />
                  <span className="text-[clamp(10.5px,0.8cqw,12px)] font-semibold text-slate-600">
                    Click any pavilion or card
                  </span>
                  <button
                    type="button"
                    onClick={handleSelectAllToggle}
                    className="rounded-full bg-slate-100 px-2.5 py-1 text-[clamp(10px,0.74cqw,11px)] font-bold text-[#0b192c] transition-colors hover:bg-[#0d7377]/12 hover:text-[#0d7377]"
                  >
                    Select All
                  </button>
                </div>
              ) : (
                <>
                  <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#0d7377] to-[#14b8a6] px-2 text-[11.5px] font-extrabold text-white shadow-sm">
                    {selectedIds.length}
                  </span>
                  <span className="text-[clamp(10.5px,0.82cqw,12.5px)] font-bold text-[#0b192c]">
                    {selectedIds.length === 1 ? "goal selected" : "goals selected"}
                  </span>
                  <button
                    type="button"
                    onClick={handleSelectAllToggle}
                    className="rounded-full px-2 py-1 text-[11px] font-semibold text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0b192c]"
                  >
                    {allSelected ? "Clear All" : "Select All"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSummaryOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0d6e71] to-[#10898d] px-4 py-1.5 text-[clamp(11px,0.82cqw,12.5px)] font-bold text-white shadow-[0_6px_18px_-4px_rgba(13,115,119,0.5)] transition-all hover:from-[#095557] hover:to-[#0d7174] active:scale-[0.98]"
                  >
                    <span>Continue with SD</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </>
              )}
            </div>
          </div>
      </div>

      {/* =====================================================================
          MOBILE & SMALL TABLET EXPERIENCE (< md)
         ===================================================================== */}
      <div className="block bg-gradient-to-b from-[#eff7fe] to-[#f4f9fe] pb-24 md:hidden">
        <div className="px-4 pb-3 pt-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#0b192c] shadow-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#0d7377]" />
            <span>Back to SD Explore</span>
          </Link>

          <div className="mt-4 flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0d7377] shadow-sm ring-1 ring-slate-200/80">
              {renderHeaderIcon(config.headerIcon, "h-5 w-5")}
            </span>
            <div>
              <h1 className="text-xl font-extrabold leading-tight tracking-tight text-[#0b192c]">
                {config.title}
              </h1>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {config.subtitleLines.join(" ")}
              </p>
            </div>
          </div>
        </div>

        <div className="mx-4 overflow-hidden rounded-2xl border border-white shadow-[0_14px_34px_-10px_rgba(11,25,44,0.22)]">
          <div className="relative aspect-[16/9] w-full">
            <img
              src={config.imageSrc}
              alt={config.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2.5 px-4 sm:grid-cols-2">
          {config.options.map((opt) => {
            const isSelected = selectedIds.includes(opt.id);
            return (
              <button
                key={`m-${opt.id}`}
                type="button"
                onClick={() => toggleOption(opt.id)}
                className={`flex items-center gap-3 rounded-2xl border bg-white p-3.5 text-left transition-all active:scale-[0.98] ${
                  isSelected
                    ? "border-[#0d7377] shadow-[0_10px_24px_-8px_rgba(13,115,119,0.3)] ring-1 ring-[#0d7377]/40"
                    : "border-slate-200/80 shadow-sm"
                }`}
              >
                <SubIslandIconBadge
                  icon={opt.icon}
                  tone={opt.badgeTone}
                  size="lg"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[13.5px] font-bold leading-snug text-[#0b192c]">
                    {opt.fullLabel}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-500">
                    {opt.description}
                  </p>
                </div>
                <span
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isSelected
                      ? "border-[#0d7377] bg-[#0d7377] text-white"
                      : "border-slate-300 bg-slate-50 text-slate-400"
                  }`}
                >
                  {isSelected ? (
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  ) : (
                    <ArrowRight className="h-3 w-3" />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-bold text-[#0b192c]">
              {selectedIds.length === 0
                ? "Select one or more goals"
                : `${selectedIds.length} ${
                    selectedIds.length === 1 ? "goal" : "goals"
                  } selected`}
            </span>
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={() => {
                setSubmitted(false);
                setSummaryOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0d6e71] px-4 py-2 text-xs font-bold text-white shadow-sm disabled:cursor-not-allowed disabled:opacity-45"
            >
              <span>Continue</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* =====================================================================
          TAILORED PATHWAY SUMMARY & CONSULTATION MODAL
         ===================================================================== */}
      {summaryOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b192c]/45 px-4 py-6 backdrop-blur-sm"
          onClick={() => setSummaryOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_32px_70px_-15px_rgba(11,25,44,0.35)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0d7377]">
                  <span className="h-[2px] w-5 rounded-full bg-gradient-to-r from-[#0d7377] to-[#14b8a6]" />
                  {config.centerLabel}
                </div>
                <h2 className="mt-1.5 text-xl font-extrabold text-[#0b192c] sm:text-2xl">
                  Your Tailored Pathway Summary
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  {selectedOptions.length}{" "}
                  {selectedOptions.length === 1 ? "priority" : "priorities"} selected
                  from{" "}
                  <span className="font-semibold text-[#0b192c]">{config.title}</span>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSummaryOpen(false)}
                aria-label="Close summary modal"
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/75 p-6 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 text-[#0d7377]" />
                <h3 className="mt-3 text-lg font-extrabold text-[#0b192c]">
                  Pathway Shared with Sentient Digital
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Our team received your {selectedOptions.length} selected{" "}
                  {selectedOptions.length === 1 ? "goal" : "goals"} and will follow up
                  with a custom roadmap.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSummaryOpen(false)}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0b192c] hover:bg-slate-50"
                  >
                    Keep Exploring
                  </button>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0d6e71] to-[#10898d] px-5 py-2 text-sm font-bold text-white shadow-sm hover:from-[#095557] hover:to-[#0d7174]"
                  >
                    <span>Back to All Islands</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="mt-5 space-y-2.5">
                  {selectedOptions.map((opt, idx) => (
                    <div
                      key={`sum-${opt.id}`}
                      className="rounded-2xl border border-slate-200/85 bg-gradient-to-r from-[#f8fbfe] to-white p-4 shadow-sm"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0d7377]/10 text-[11px] font-extrabold text-[#0d7377]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <SubIslandIconBadge
                          icon={opt.icon}
                          tone={opt.badgeTone}
                          size="sm"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-bold text-[#0b192c]">
                              {opt.fullLabel}
                            </h3>
                            <button
                              type="button"
                              onClick={() => toggleOption(opt.id)}
                              className="text-xs font-semibold text-slate-400 hover:text-red-500"
                            >
                              Remove
                            </button>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {opt.description}
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {opt.deliverables.map((d) => (
                              <span
                                key={d}
                                className="rounded-full border border-[#0d7377]/15 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#0d7377]"
                              >
                                {d}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="mt-6 space-y-3 border-t border-slate-100 pt-5"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Get a Customized Action Plan from SD
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      required
                      type="text"
                      placeholder="Your Name"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-[#0b192c] focus:border-[#0d7377] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7377]/15"
                    />
                    <input
                      required
                      type="email"
                      placeholder="Work Email"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-[#0b192c] focus:border-[#0d7377] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7377]/15"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Optional: share timeline, context, or key systems..."
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-[#0b192c] focus:border-[#0d7377] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7377]/15"
                  />
                  <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setSummaryOpen(false)}
                      className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
                    >
                      Modify Selection
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0d6e71] to-[#10898d] px-5 py-2.5 text-sm font-bold text-white shadow-[0_6px_18px_-4px_rgba(13,115,119,0.5)] hover:from-[#095557] hover:to-[#0d7174]"
                    >
                      <span>Request Tailored Plan</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
