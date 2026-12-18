"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Pencil,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import { ISLAND_ZONES, type IslandZone } from "@/data/islands";
import type { SubIslandConfig, SubIslandOption } from "@/data/subIslands";
import {
  buildPriorityHeadlineSummary,
  parseOutcomeIds,
  readStoredOutcomes,
  resolveSelectedOptions,
  saveStoredOutcomes,
} from "@/data/journey";
import { IslandIconBadge } from "./IslandIconBadge";
import { SubIslandIconBadge } from "./SubIslandIconBadge";
import { JourneyStepper } from "./JourneyStepper";

interface BusinessPrioritiesExperienceProps {
  island: IslandZone;
  subIsland: SubIslandConfig;
}

export function BusinessPrioritiesExperience({
  island,
  subIsland,
}: BusinessPrioritiesExperienceProps) {
  const [outcomeIds, setOutcomeIds] = useState<string[]>(() =>
    subIsland.options.slice(0, 3).map((o) => o.id)
  );
  const [activeDrawer, setActiveDrawer] = useState<
    "explore-further" | "solutions" | null
  >(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = parseOutcomeIds(params.get("outcomes"), subIsland);
    if (fromQuery.length > 0) {
      setOutcomeIds(fromQuery);
      saveStoredOutcomes(subIsland.slug, fromQuery);
      return;
    }
    const fromStorage = readStoredOutcomes(subIsland.slug, subIsland);
    if (fromStorage.length > 0) {
      setOutcomeIds(fromStorage);
    }
  }, [subIsland]);

  // Warm Talk to SD lounge asset in background for instant step-through
  useEffect(() => {
    const img = new window.Image();
    img.decoding = "async";
    img.src = "/images/sd-lounge-hd.webp?v=3";
  }, []);

  const selectedOptions = useMemo<SubIslandOption[]>(
    () => resolveSelectedOptions(subIsland, outcomeIds),
    [subIsland, outcomeIds]
  );

  const outcomesQuery = useMemo(
    () => selectedOptions.map((o) => o.id).join(","),
    [selectedOptions]
  );

  const editHref = `/explore/${island.slug}?outcomes=${encodeURIComponent(outcomesQuery)}`;
  const talkHref = `/explore/${island.slug}/talk?outcomes=${encodeURIComponent(outcomesQuery)}`;

  const summarySentence = useMemo(
    () => buildPriorityHeadlineSummary(island, selectedOptions),
    [island, selectedOptions]
  );

  const adjacentIslands = useMemo(
    () => ISLAND_ZONES.filter((z) => z.slug !== island.slug).slice(0, 3),
    [island.slug]
  );

  return (
    <section
      aria-label="Your Business Priorities"
      className="relative h-full w-full overflow-y-auto overflow-x-hidden bg-[#eaf3fd] md:overflow-hidden"
    >
      {/* =====================================================================
          DESKTOP & TABLET — TRUE 16:9 STAGE LOCKED TO 4K PRIORITIES ARTWORK
         ===================================================================== */}
      <div
        style={{ containerType: "size" }}
        className="relative hidden h-full w-full overflow-hidden md:block"
      >
        <div
          style={
            {
              containerType: "inline-size",
              width: "max(100cqw, calc(100cqh * 16 / 9))",
              height: "max(100cqh, calc(100cqw * 9 / 16))",
              left: "calc((100cqw - max(100cqw, calc(100cqh * 16 / 9))) / 2)",
              top: "calc((100cqh - max(100cqh, calc(100cqw * 9 / 16))) * 0.56)",
            } as React.CSSProperties
          }
          className="absolute"
        >
          {/* Clean 4K Background Scene (Sunset Sky + Mascot + 3 Glowing 3D Dioramas) */}
          <img
            src="/images/sd-priorities-hd.webp?v=2"
            alt="Your Business Priorities — Sentient Digital 3D Pathways"
            draggable={false}
            decoding="sync"
            fetchPriority="high"
            className="pointer-events-none h-full w-full object-cover"
          />

          {/* Top 3-Step Journey Progress Bar */}
          <div className="absolute inset-x-0 top-[5.6%] z-20 flex justify-center px-[4cqw]">
            <JourneyStepper
              islandSlug={island.slug}
              entryPointLabel={island.fullTitle}
              outcomeCount={selectedOptions.length}
              outcomesQuery={outcomesQuery}
              stepLabel="Your Business Priorities"
            />
          </div>

          {/* Center Hero Title & Dynamic Priority Summary */}
          <div className="pointer-events-none absolute inset-x-[23%] top-[16.2%] z-20 text-center">
            <h1 className="text-[clamp(22px,2.85cqw,44px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0b192c]">
              Your Business Priorities
            </h1>
            <p className="mx-auto mt-[0.55cqw] max-w-[44cqw] text-[clamp(11px,1.02cqw,16px)] font-medium leading-[1.38] text-[#1e293b]">
              {summarySentence}
            </p>
            <svg
              viewBox="0 0 180 12"
              aria-hidden="true"
              className="mx-auto mt-[0.35cqw] h-[0.65cqw] w-[10cqw] text-[#14b8a6]"
            >
              <path
                d="M 6 8 Q 90 2 174 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Frosted "Your Selections" Summary Strip */}
          <div className="absolute inset-x-[3.8%] top-[34.2%] z-20">
            <div className="flex items-center justify-between gap-[1.1cqw] rounded-[1.15cqw] border border-white/95 bg-white/88 px-[1.35cqw] py-[0.68cqw] shadow-[0_14px_34px_-10px_rgba(11,25,44,0.16),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-xl">
              <div className="flex min-w-0 flex-1 items-center gap-[1.1cqw]">
                <div className="flex shrink-0 items-center gap-[0.5cqw]">
                  <span className="inline-flex h-[1.9cqw] w-[1.9cqw] items-center justify-center rounded-full bg-[#0d7377]/12 text-[#0d7377]">
                    <Target className="h-[1.05cqw] w-[1.05cqw]" strokeWidth={2.2} />
                  </span>
                  <span className="whitespace-nowrap text-[clamp(11px,1.02cqw,15.5px)] font-extrabold text-[#0b192c]">
                    Your Selections
                  </span>
                </div>

                <span className="h-[2.4cqw] w-px shrink-0 bg-slate-200/90" />

                <div className="shrink-0">
                  <span className="block text-[clamp(9px,0.72cqw,11px)] font-semibold text-slate-500">
                    Entry Point
                  </span>
                  <div className="mt-[0.18cqw] inline-flex items-center gap-[0.42cqw] rounded-full border border-slate-200/90 bg-white px-[0.65cqw] py-[0.22cqw] shadow-xs">
                    <IslandIconBadge type={island.iconType} size="sm" />
                    <span className="max-w-[14cqw] truncate text-[clamp(10px,0.82cqw,13px)] font-bold text-[#0b192c]">
                      {island.fullTitle}
                    </span>
                  </div>
                </div>

                <span className="h-[2.4cqw] w-px shrink-0 bg-slate-200/90" />

                <div className="min-w-0 flex-1">
                  <span className="block text-[clamp(9px,0.72cqw,11px)] font-semibold text-slate-500">
                    Business Outcomes ({selectedOptions.length})
                  </span>
                  <div className="mt-[0.18cqw] flex items-center gap-[0.45cqw] overflow-x-auto pb-0.5 [scrollbar-width:none]">
                    {selectedOptions.map((opt) => (
                      <span
                        key={opt.id}
                        className="inline-flex shrink-0 items-center gap-[0.35cqw] rounded-full border border-emerald-200/85 bg-white px-[0.65cqw] py-[0.24cqw] text-[clamp(9.5px,0.8cqw,12.5px)] font-bold text-[#0b192c] shadow-xs"
                      >
                        <CheckCircle2
                          className="h-[0.95cqw] w-[0.95cqw] shrink-0 text-[#0d9488]"
                          strokeWidth={2.4}
                        />
                        <span className="whitespace-nowrap">{opt.fullLabel}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                href={editHref}
                prefetch
                className="inline-flex shrink-0 items-center gap-[0.38cqw] rounded-[0.65cqw] border border-slate-200/90 bg-white px-[0.95cqw] py-[0.45cqw] text-[clamp(10px,0.84cqw,13px)] font-bold text-[#0b192c] shadow-xs transition-all hover:border-[#0d7377]/45 hover:bg-[#f0fafa] hover:text-[#0d7377]"
              >
                <Pencil className="h-[0.88cqw] w-[0.88cqw] text-[#0d7377]" />
                <span>Edit Selections</span>
              </Link>
            </div>
          </div>

          {/* "Where would you like to go next?" Divider */}
          <div className="pointer-events-none absolute inset-x-[20%] top-[45.8%] z-20 flex items-center justify-center gap-[1.1cqw]">
            <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#0d7377]/45 to-[#0d7377]/65" />
            <h2 className="whitespace-nowrap text-[clamp(13px,1.45cqw,23px)] font-extrabold tracking-[-0.02em] text-[#0b192c]">
              Where would you like to go next?
            </h2>
            <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#0d7377]/45 to-[#0d7377]/65" />
          </div>

          {/* 3 Pixel-Locked Interactive Podium Action Cards */}
          {/* Card 1: Explore Further */}
          <button
            type="button"
            onClick={() => setActiveDrawer("explore-further")}
            style={{ left: "5.2%", top: "73.1%", width: "26.6%", height: "17.8%" }}
            className="group absolute z-20 flex cursor-pointer items-center justify-between gap-[0.85cqw] rounded-[1.35cqw] border border-amber-100/90 bg-white/98 px-[1.35cqw] py-[1cqw] text-left shadow-[0_14px_34px_-8px_rgba(11,25,44,0.18),0_0_0_1px_rgba(255,255,255,0.9)] transition-all duration-250 hover:-translate-y-0.5 hover:shadow-[0_20px_42px_-8px_rgba(13,115,119,0.32),0_0_0_1.5px_rgba(13,115,119,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d7377]"
          >
            <div className="min-w-0 flex-1">
              <h3 className="text-[clamp(12px,1.25cqw,20px)] font-extrabold tracking-[-0.02em] text-[#0b192c] group-hover:text-[#0d7377]">
                Explore Further
              </h3>
              <p className="mt-[0.3cqw] text-[clamp(9.5px,0.84cqw,13.5px)] font-medium leading-[1.32] text-slate-600">
                Discover relevant business areas, identify specific challenges and
                refine your priorities.
              </p>
            </div>
            <span className="inline-flex h-[2.4cqw] w-[2.4cqw] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#14b8a6] to-[#0d7377] text-white shadow-[0_6px_16px_-3px_rgba(13,115,119,0.5)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:scale-105">
              <ArrowRight className="h-[1.1cqw] w-[1.1cqw]" strokeWidth={2.4} />
            </span>
          </button>

          {/* Card 2: Explore Possible Solutions */}
          <button
            type="button"
            onClick={() => setActiveDrawer("solutions")}
            style={{ left: "36.1%", top: "73.1%", width: "28.2%", height: "17.8%" }}
            className="group absolute z-20 flex cursor-pointer items-center justify-between gap-[0.85cqw] rounded-[1.35cqw] border border-amber-100/90 bg-white/98 px-[1.35cqw] py-[1cqw] text-left shadow-[0_14px_34px_-8px_rgba(11,25,44,0.18),0_0_0_1px_rgba(255,255,255,0.9)] transition-all duration-250 hover:-translate-y-0.5 hover:shadow-[0_20px_42px_-8px_rgba(13,115,119,0.32),0_0_0_1.5px_rgba(13,115,119,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d7377]"
          >
            <div className="min-w-0 flex-1">
              <h3 className="text-[clamp(12px,1.25cqw,20px)] font-extrabold tracking-[-0.02em] text-[#0b192c] group-hover:text-[#0d7377]">
                Explore Possible Solutions
              </h3>
              <p className="mt-[0.3cqw] text-[clamp(9.5px,0.84cqw,13.5px)] font-medium leading-[1.32] text-slate-600">
                See relevant use cases, discover SD solutions and explore live
                demonstrations.
              </p>
            </div>
            <span className="inline-flex h-[2.4cqw] w-[2.4cqw] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#14b8a6] to-[#0d7377] text-white shadow-[0_6px_16px_-3px_rgba(13,115,119,0.5)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:scale-105">
              <ArrowRight className="h-[1.1cqw] w-[1.1cqw]" strokeWidth={2.4} />
            </span>
          </button>

          {/* Card 3: Talk to SD -> Navigates directly to Talk to SD Screen */}
          <Link
            href={talkHref}
            prefetch
            style={{ left: "68.5%", top: "73.1%", width: "27.1%", height: "17.8%" }}
            className="group absolute z-20 flex cursor-pointer items-center justify-between gap-[0.85cqw] rounded-[1.35cqw] border border-amber-100/90 bg-white/98 px-[1.35cqw] py-[1cqw] text-left shadow-[0_14px_34px_-8px_rgba(11,25,44,0.18),0_0_0_1px_rgba(255,255,255,0.9)] transition-all duration-250 hover:-translate-y-0.5 hover:shadow-[0_20px_42px_-8px_rgba(13,115,119,0.32),0_0_0_1.5px_rgba(13,115,119,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d7377]"
          >
            <div className="min-w-0 flex-1">
              <h3 className="text-[clamp(12px,1.25cqw,20px)] font-extrabold tracking-[-0.02em] text-[#0b192c] group-hover:text-[#0d7377]">
                Talk to SD
              </h3>
              <p className="mt-[0.3cqw] text-[clamp(9.5px,0.84cqw,13.5px)] font-medium leading-[1.32] text-slate-600">
                Discuss your business priorities, get expert guidance and request a
                solution demonstration.
              </p>
            </div>
            <span className="inline-flex h-[2.4cqw] w-[2.4cqw] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#14b8a6] to-[#0d7377] text-white shadow-[0_6px_16px_-3px_rgba(13,115,119,0.5)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:scale-105">
              <ArrowRight className="h-[1.1cqw] w-[1.1cqw]" strokeWidth={2.4} />
            </span>
          </Link>
        </div>
      </div>

      {/* =====================================================================
          MOBILE & SMALL TABLET VIEW (< md)
         ===================================================================== */}
      <div className="block bg-gradient-to-b from-[#edf6fe] via-[#f5f9fe] to-[#eef7fd] px-4 pb-10 pt-5 md:hidden">
        <JourneyStepper
          islandSlug={island.slug}
          entryPointLabel={island.fullTitle}
          outcomeCount={selectedOptions.length}
          outcomesQuery={outcomesQuery}
          stepLabel="Your Business Priorities"
        />

        <div className="mt-5 text-center">
          <h1 className="text-2xl font-extrabold tracking-tight text-[#0b192c]">
            Your Business Priorities
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {summarySentence}
          </p>
        </div>

        <div className="mt-5 rounded-2xl border border-white bg-white/95 p-4 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-sm font-extrabold text-[#0b192c]">
              <Target className="h-4 w-4 text-[#0d7377]" />
              Your Selections
            </span>
            <Link
              href={editHref}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-bold text-[#0d7377]"
            >
              <Pencil className="h-3 w-3" />
              Edit
            </Link>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-[#0b192c]">
              <IslandIconBadge type={island.iconType} size="sm" />
              {island.fullTitle}
            </span>
            {selectedOptions.map((opt) => (
              <span
                key={`m-${opt.id}`}
                className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50/70 px-2.5 py-1 text-xs font-semibold text-[#0b192c]"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[#0d9488]" />
                {opt.fullLabel}
              </span>
            ))}
          </div>
        </div>

        <h2 className="mt-6 text-center text-base font-extrabold text-[#0b192c]">
          Where would you like to go next?
        </h2>

        <div className="mt-3 space-y-3">
          <button
            type="button"
            onClick={() => setActiveDrawer("explore-further")}
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-white bg-white p-4 text-left shadow-sm"
          >
            <div>
              <p className="text-base font-extrabold text-[#0b192c]">
                Explore Further
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Discover relevant business areas, identify specific challenges and
                refine your priorities.
              </p>
            </div>
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0d7377] text-white">
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveDrawer("solutions")}
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-white bg-white p-4 text-left shadow-sm"
          >
            <div>
              <p className="text-base font-extrabold text-[#0b192c]">
                Explore Possible Solutions
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                See relevant use cases, discover SD solutions and explore live
                demonstrations.
              </p>
            </div>
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0d7377] text-white">
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>

          <Link
            href={talkHref}
            prefetch
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#0d7377]/25 bg-white p-4 text-left shadow-md"
          >
            <div>
              <p className="text-base font-extrabold text-[#0b192c]">Talk to SD</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Discuss your business priorities, get expert guidance and request a
                solution demonstration.
              </p>
            </div>
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0d7377] text-white">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>

      {/* =====================================================================
          INTERACTIVE DRAWER FOR "EXPLORE FURTHER" & "EXPLORE POSSIBLE SOLUTIONS"
         ===================================================================== */}
      {activeDrawer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b192c]/45 px-4 py-6 backdrop-blur-sm"
          onClick={() => setActiveDrawer(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_32px_70px_-15px_rgba(11,25,44,0.35)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0d7377]">
                  {activeDrawer === "solutions" ? (
                    <Sparkles className="h-4 w-4" />
                  ) : (
                    <Compass className="h-4 w-4" />
                  )}
                  <span>
                    {activeDrawer === "solutions"
                      ? "Recommended SD Solutions & Use Cases"
                      : "Explore Adjacent Areas & Refine"}
                  </span>
                </div>
                <h2 className="mt-1.5 text-xl font-extrabold text-[#0b192c] sm:text-2xl">
                  {activeDrawer === "solutions"
                    ? `Possible Solutions for "${island.fullTitle}"`
                    : "Explore Further Across Sentient Digital"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveDrawer(null)}
                aria-label="Close panel"
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {activeDrawer === "solutions" ? (
              <div className="mt-5 space-y-3">
                {selectedOptions.map((opt, idx) => (
                  <div
                    key={`sol-${opt.id}`}
                    className="rounded-2xl border border-slate-200/85 bg-gradient-to-r from-[#f8fbfe] to-white p-4"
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
                        <h3 className="text-sm font-bold text-[#0b192c]">
                          {opt.fullLabel}
                        </h3>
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
            ) : (
              <div className="mt-5 space-y-4">
                <p className="text-sm text-slate-600">
                  Want to refine your selected outcomes on{" "}
                  <span className="font-semibold text-[#0b192c]">
                    {island.fullTitle}
                  </span>
                  , or inspect related capabilities across the SD campus?
                </p>

                <div className="grid gap-2.5 sm:grid-cols-3">
                  {adjacentIslands.map((other) => (
                    <Link
                      key={other.id}
                      href={`/explore/${other.slug}`}
                      className="group rounded-2xl border border-slate-200/90 bg-[#f8fbfe] p-3.5 transition-all hover:border-[#0d7377]/45 hover:bg-white hover:shadow-md"
                    >
                      <IslandIconBadge type={other.iconType} size="sm" />
                      <p className="mt-2.5 text-sm font-bold text-[#0b192c] group-hover:text-[#0d7377]">
                        {other.fullTitle}
                      </p>
                      <p className="mt-1 line-clamp-2 text-[11.5px] text-slate-500">
                        {other.summary}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <Link
                href={editHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-[#0b192c] hover:bg-slate-50"
              >
                <Pencil className="h-3.5 w-3.5 text-[#0d7377]" />
                <span>Refine Outcomes</span>
              </Link>
              <Link
                href={talkHref}
                prefetch
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0d6e71] to-[#10898d] px-5 py-2.5 text-sm font-bold text-white shadow-[0_6px_18px_-4px_rgba(13,115,119,0.5)] hover:from-[#095557] hover:to-[#0d7174]"
              >
                <span>Talk to SD</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
