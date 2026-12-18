"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Cpu,
  Layers,
  Server,
} from "lucide-react";
import {
  AI_CAPABILITIES,
  INDUSTRY_VERTICALS,
  SERVICES_PORTFOLIO,
  TECHNOLOGY_PLATFORMS,
} from "@/data/portfolio";

export function ServicesPortfolioView() {
  const [selectedIndustryId, setSelectedIndustryId] = useState(
    INDUSTRY_VERTICALS[0].id
  );

  const activeIndustry =
    INDUSTRY_VERTICALS.find((ind) => ind.id === selectedIndustryId) ??
    INDUSTRY_VERTICALS[0];

  return (
    <div className="space-y-12">
      {/* 01-03 Services Pillars */}
      <section aria-label="Core Services">
        <div className="grid gap-6 lg:grid-cols-3">
          {SERVICES_PORTFOLIO.map((svc) => (
            <div
              key={svc.id}
              id={svc.id}
              className="scroll-mt-20 flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_44px_-18px_rgba(11,25,44,0.12)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#0d7377]/10 px-3 py-1 text-xs font-extrabold text-[#0d7377]">
                    {svc.code} · {svc.tagline}
                  </span>
                </div>
                <h2 className="mt-3 text-xl font-extrabold tracking-tight text-[#0b192c]">
                  {svc.title}
                </h2>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  {svc.detailedTitle}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {svc.summary}
                </p>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Service Offerings
                  </h3>
                  <ul className="mt-2.5 space-y-1.5">
                    {svc.offerings.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs font-semibold text-[#0b192c]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0d9488]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Underlying Capabilities
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {svc.underlyingCapabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-full border border-[#0d7377]/20 bg-[#f0fafa] px-2.5 py-0.5 text-[11px] font-semibold text-[#0d7377]"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 04 AI Capabilities */}
      <section
        id="capabilities"
        className="scroll-mt-20 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_44px_-18px_rgba(11,25,44,0.1)] sm:p-8"
      >
        <div className="flex flex-col justify-between gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0d7377]">
              <Cpu className="h-4 w-4" />
              AI Capabilities · How We Deliver
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0b192c]">
              Core AI &amp; Engineering Capabilities
            </h2>
          </div>
          <Link
            href="/solutions"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#0d7377] hover:underline"
          >
            <span>See Applied Business Solutions</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {AI_CAPABILITIES.map((cap) => (
            <div
              key={cap.id}
              className="rounded-2xl border border-slate-100 bg-[#f8fbfe] p-4"
            >
              <span className="text-[11px] font-extrabold text-[#0d7377]">
                {cap.number}
              </span>
              <h3 className="mt-1 text-sm font-extrabold text-[#0b192c]">
                {cap.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 Industries — Interactive Selector */}
      <section
        id="industries"
        className="scroll-mt-20 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_44px_-18px_rgba(11,25,44,0.1)] sm:p-8"
      >
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0d7377]">
            <Building2 className="h-4 w-4" />
            Industries · Who We Serve
          </span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0b192c]">
            Industry-Tailored AI Solutions Across 8 Verticals
          </h2>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {INDUSTRY_VERTICALS.map((ind) => {
            const active = ind.id === activeIndustry.id;
            return (
              <button
                key={ind.id}
                type="button"
                onClick={() => setSelectedIndustryId(ind.id)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
                  active
                    ? "border-[#0d7377] bg-[#0d7377] text-white shadow-sm"
                    : "border-slate-200 bg-slate-50 text-[#0b192c] hover:border-[#0d7377]/45 hover:bg-white"
                }`}
              >
                {ind.number}. {ind.title}
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-slate-100 bg-[#f8fbfe] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 pb-4">
            <div>
              <h3 className="text-lg font-extrabold text-[#0b192c]">
                {activeIndustry.title}
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {activeIndustry.servicesApplicable.map((svc) => (
                  <span
                    key={svc}
                    className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200"
                  >
                    {svc}
                  </span>
                ))}
              </div>
            </div>
            <Link
              href="/explore/help-figuring-things-out/talk"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0d6e71] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#095557]"
            >
              <span>Discuss {activeIndustry.title}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {activeIndustry.solutionGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-slate-200/75 bg-white p-4"
              >
                <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#0d7377]">
                  <Layers className="h-3.5 w-3.5" />
                  <span>{group.category}</span>
                </h4>
                <ul className="mt-2.5 space-y-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs font-medium text-[#0b192c]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0d9488]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-slate-200/70 pt-4">
            <span className="mr-1 text-xs font-bold text-slate-500">
              Underlying AI:
            </span>
            {activeIndustry.underlyingCapabilities.map((cap) => (
              <span
                key={cap}
                className="rounded-full border border-[#0d7377]/20 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#0d7377]"
              >
                {cap}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 05 Platforms & Technology */}
      <section
        id="technology"
        className="scroll-mt-20 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_44px_-18px_rgba(11,25,44,0.1)] sm:p-8"
      >
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0d7377]">
          <Server className="h-4 w-4" />
          Platforms &amp; Technology · What Powers Our Solutions
        </span>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0b192c]">
          Enterprise Technology Foundation
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {TECHNOLOGY_PLATFORMS.map((tech) => (
            <div
              key={tech.id}
              className="rounded-2xl border border-slate-100 bg-[#f8fbfe] p-4"
            >
              <span className="text-[11px] font-extrabold text-[#0d7377]">
                {tech.number}
              </span>
              <h3 className="mt-1 text-sm font-extrabold text-[#0b192c]">
                {tech.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {tech.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
