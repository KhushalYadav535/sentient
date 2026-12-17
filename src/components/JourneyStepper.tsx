"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

interface JourneyStepperProps {
  islandSlug: string;
  entryPointLabel: string;
  outcomeCount: number;
  outcomesQuery: string;
  stepLabel: "Your Business Priorities" | "Talk to SD";
}

export function JourneyStepper({
  islandSlug,
  entryPointLabel,
  outcomeCount,
  outcomesQuery,
  stepLabel,
}: JourneyStepperProps) {
  const step2Href = outcomesQuery
    ? `/explore/${islandSlug}?outcomes=${encodeURIComponent(outcomesQuery)}`
    : `/explore/${islandSlug}`;

  return (
    <nav
      aria-label="Exploration Progress"
      className="mx-auto inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/95 bg-white/86 px-3 py-1.5 shadow-[0_12px_32px_-8px_rgba(11,25,44,0.16),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl sm:flex-nowrap sm:gap-3 sm:px-4 sm:py-1.5"
    >
      {/* Step 1: Entry Point */}
      <Link
        href="/"
        className="group flex items-center gap-2 rounded-full px-2 py-0.5 transition-colors hover:bg-[#0d7377]/8"
      >
        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0d9488] to-[#0d7377] text-white shadow-sm">
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
        <span className="text-left leading-tight">
          <span className="block text-[11px] font-bold text-[#0b192c] group-hover:text-[#0d7377]">
            <span className="mr-1 font-extrabold">1</span>
            Entry Point
          </span>
          <span className="hidden max-w-[160px] truncate text-[10.5px] font-medium text-slate-600 sm:block">
            {entryPointLabel}
          </span>
        </span>
      </Link>

      <ArrowRight
        className="h-3.5 w-3.5 shrink-0 text-[#0d7377]/70"
        strokeWidth={2}
      />

      {/* Step 2: Business Outcomes */}
      <Link
        href={step2Href}
        className="group flex items-center gap-2 rounded-full px-2 py-0.5 transition-colors hover:bg-[#0d7377]/8"
      >
        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0d9488] to-[#0d7377] text-white shadow-sm">
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
        <span className="text-left leading-tight">
          <span className="block text-[11px] font-bold text-[#0b192c] group-hover:text-[#0d7377]">
            <span className="mr-1 font-extrabold">2</span>
            Business Outcomes
          </span>
          <span className="hidden text-[10.5px] font-medium text-slate-600 sm:block">
            {outcomeCount} selected
          </span>
        </span>
      </Link>

      <ArrowRight
        className="h-3.5 w-3.5 shrink-0 text-[#0d7377]/70"
        strokeWidth={2}
      />

      {/* Step 3: Active Destination */}
      <div className="flex items-center gap-2 rounded-full border border-[#38bdf8]/45 bg-[linear-gradient(90deg,rgba(219,246,253,0.96)_0%,rgba(191,241,252,0.98)_55%,rgba(222,247,254,0.96)_100%)] px-3.5 py-1 shadow-[0_6px_18px_-6px_rgba(13,148,136,0.35),inset_0_1px_0_rgba(255,255,255,0.9)]">
        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#14b8a6] to-[#0d7377] text-[12px] font-extrabold text-white shadow-sm">
          3
        </span>
        <span className="whitespace-nowrap text-[12px] font-extrabold tracking-[-0.01em] text-[#0b192c] sm:text-[13px]">
          {stepLabel}
        </span>
      </div>
    </nav>
  );
}
