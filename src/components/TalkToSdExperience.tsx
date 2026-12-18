"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Mail,
  MessageSquare,
  MonitorPlay,
  Pencil,
  Phone,
  PhoneCall,
  Target,
  User,
} from "lucide-react";
import type { IslandZone } from "@/data/islands";
import type { SubIslandConfig, SubIslandOption } from "@/data/subIslands";
import {
  parseOutcomeIds,
  readStoredOutcomes,
  resolveSelectedOptions,
  saveStoredOutcomes,
} from "@/data/journey";
import { IslandIconBadge } from "./IslandIconBadge";
import { JourneyStepper } from "./JourneyStepper";

type ConnectOptionId = "consultation" | "demo" | "callback";

const CONNECT_OPTIONS: Array<{
  id: ConnectOptionId;
  title: string;
  subtitle: string;
  icon: typeof CalendarCheck2;
}> = [
  {
    id: "consultation",
    title: "Schedule a Consultation",
    subtitle: "Discuss your business requirements.",
    icon: CalendarCheck2,
  },
  {
    id: "demo",
    title: "Request a Demo",
    subtitle: "See a relevant solution in action.",
    icon: MonitorPlay,
  },
  {
    id: "callback",
    title: "Request a Callback",
    subtitle: "Let our team contact you.",
    icon: PhoneCall,
  },
];

interface TalkToSdExperienceProps {
  island: IslandZone;
  subIsland: SubIslandConfig;
}

export function TalkToSdExperience({
  island,
  subIsland,
}: TalkToSdExperienceProps) {
  const [outcomeIds, setOutcomeIds] = useState<string[]>(() =>
    subIsland.options.slice(0, 1).map((o) => o.id)
  );
  const [editingOutcomes, setEditingOutcomes] = useState(false);
  const [connectMode, setConnectMode] =
    useState<ConnectOptionId>("consultation");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [comments, setComments] = useState("");
  const [submitted, setSubmitted] = useState(false);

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

  const selectedOptions = useMemo<SubIslandOption[]>(
    () => resolveSelectedOptions(subIsland, outcomeIds),
    [subIsland, outcomeIds]
  );

  const outcomesQuery = useMemo(
    () => selectedOptions.map((o) => o.id).join(","),
    [selectedOptions]
  );

  const editHref = `/explore/${island.slug}?outcomes=${encodeURIComponent(outcomesQuery)}`;

  const selectedConnect =
    CONNECT_OPTIONS.find((c) => c.id === connectMode) ?? CONNECT_OPTIONS[0];

  function toggleInlineOutcome(id: string) {
    setOutcomeIds((prev) => {
      const exists = prev.includes(id);
      if (exists && prev.length === 1) return prev;
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      saveStoredOutcomes(subIsland.slug, next);
      return next;
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      aria-label="Talk to Sentient Digital"
      className="relative flex min-h-full w-full overflow-y-auto overflow-x-hidden bg-[linear-gradient(125deg,#eaf4fe_0%,#e2eefd_46%,#f1ecfe_100%)] lg:h-full"
    >
      {/* Left Sentient Digital Lounge Column (non-overlapping flex sibling on xl+) */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative hidden shrink-0 overflow-hidden xl:block xl:w-[24.5%] xl:max-w-[370px]"
        style={{
          maskImage:
            "linear-gradient(to right, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%)",
        }}
      >
        <img
          src="/images/sd-lounge-hd.webp?v=3"
          alt=""
          draggable={false}
          decoding="sync"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex min-w-0 w-full max-w-[1140px] flex-1 flex-col justify-center px-4 pb-6 pt-4 sm:px-6 lg:px-8 xl:pl-4 xl:pr-8">
        {/* Top 3-Step Journey Progress Bar */}
        <div className="flex justify-center">
          <JourneyStepper
            islandSlug={island.slug}
            entryPointLabel={island.fullTitle}
            outcomeCount={selectedOptions.length}
            outcomesQuery={outcomesQuery}
            stepLabel="Talk to SD"
          />
        </div>

        {/* Two-Column Main Stage */}
        <div className="mt-4 grid grid-cols-1 items-start gap-4 lg:mt-5 lg:grid-cols-12 lg:gap-5">
          {/* Left Column: Heading + Business Priorities + Connection Mode */}
          <div className="space-y-3.5 lg:col-span-6">
            <div>
              <h1 className="text-2xl font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0b192c] sm:text-[28px] xl:text-[30px] 2xl:text-[34px]">
                Let&apos;s turn your priorities into{" "}
                <span className="relative inline-block">
                  possibilities.
                  <svg
                    viewBox="0 0 180 12"
                    aria-hidden="true"
                    className="mt-0.5 block h-2 w-full text-[#14b8a6]"
                  >
                    <path
                      d="M 4 8 Q 90 1 176 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p className="mt-1.5 text-sm font-medium leading-snug text-slate-600 sm:text-[15px]">
                Tell us a little about yourself. Our team will connect with you to
                explore how SD can help.
              </p>
            </div>

            {/* Your Business Priorities Card */}
            <div className="rounded-2xl border border-white/95 bg-white/90 p-4 shadow-[0_14px_34px_-10px_rgba(11,25,44,0.14),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-xl">
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0d7377]/12 text-[#0d7377]">
                    <Target className="h-4 w-4" strokeWidth={2.2} />
                  </span>
                  <h2 className="text-[15px] font-extrabold text-[#0b192c]">
                    Your Business Priorities
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingOutcomes((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white px-2.5 py-1 text-xs font-bold text-[#0b192c] shadow-xs transition-colors hover:border-[#0d7377]/45 hover:bg-[#f0fafa] hover:text-[#0d7377]"
                >
                  {editingOutcomes ? (
                    <>
                      <Check className="h-3 w-3 text-[#0d7377]" />
                      <span>Done</span>
                    </>
                  ) : (
                    <>
                      <Pencil className="h-3 w-3 text-[#0d7377]" />
                      <span>Edit</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-3 space-y-2.5">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                    <span className="w-36 shrink-0 text-xs font-semibold text-slate-500">
                      Entry Point
                    </span>
                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200/85 bg-white px-2.5 py-1 shadow-xs">
                      <IslandIconBadge type={island.iconType} size="sm" />
                      <span className="text-xs font-bold text-[#0b192c]">
                        {island.fullTitle}
                      </span>
                    </div>
                  </div>
                  {editingOutcomes && (
                    <Link
                      href="/"
                      className="text-[11px] font-bold text-[#0d7377] hover:underline"
                    >
                      Change Entry Point
                    </Link>
                  )}
                </div>

                <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-3">
                  <span className="w-36 shrink-0 pt-1 text-xs font-semibold text-slate-500">
                    {editingOutcomes
                      ? `Select Outcomes (${selectedOptions.length})`
                      : `Desired Outcomes (${selectedOptions.length})`}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {editingOutcomes
                      ? subIsland.options.map((opt) => {
                          const active = selectedOptions.some(
                            (s) => s.id === opt.id
                          );
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => toggleInlineOutcome(opt.id)}
                              aria-pressed={active}
                              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold transition-all ${
                                active
                                  ? "border-[#0d7377] bg-emerald-50/70 text-[#0b192c] shadow-xs"
                                  : "border-slate-200 bg-slate-50 text-slate-500 hover:border-[#0d7377]/45 hover:text-[#0b192c]"
                              }`}
                            >
                              <CheckCircle2
                                className={`h-3.5 w-3.5 shrink-0 ${
                                  active ? "text-[#0d9488]" : "text-slate-300"
                                }`}
                                strokeWidth={2.4}
                              />
                              <span>{opt.fullLabel}</span>
                            </button>
                          );
                        })
                      : selectedOptions.map((opt) => (
                          <span
                            key={opt.id}
                            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/85 bg-white px-2.5 py-1 text-xs font-bold text-[#0b192c] shadow-xs"
                          >
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0 text-[#0d9488]"
                              strokeWidth={2.4}
                            />
                            <span>{opt.fullLabel}</span>
                          </span>
                        ))}
                  </div>
                </div>
              </div>
            </div>

            {/* How Would You Like to Connect? Card */}
            <div className="rounded-2xl border border-white/95 bg-white/90 p-4 shadow-[0_14px_34px_-10px_rgba(11,25,44,0.14),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-xl">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#0d7377]" />
                <h2 className="text-[15px] font-extrabold text-[#0b192c]">
                  How would you like to connect?
                </h2>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {CONNECT_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = connectMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setConnectMode(opt.id)}
                      aria-pressed={active}
                      className={`relative flex cursor-pointer flex-col items-center rounded-xl border p-3 text-center transition-all ${
                        active
                          ? "border-[#0d7377] bg-gradient-to-b from-[#effcfb] to-white shadow-[0_8px_20px_-6px_rgba(13,115,119,0.28)] ring-1 ring-[#0d7377]/35"
                          : "border-slate-200/90 bg-white hover:border-[#0d7377]/45 hover:bg-slate-50/70"
                      }`}
                    >
                      <span
                        className={`absolute right-2 top-2 inline-flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${
                          active
                            ? "border-[#0d7377] bg-[#0d7377] text-white"
                            : "border-slate-300 bg-white"
                        }`}
                      >
                        {active && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                      </span>

                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${
                          active
                            ? "bg-[#0d7377]/12 text-[#0d7377]"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
                      </span>

                      <span className="mt-2 text-xs font-extrabold leading-tight text-[#0b192c]">
                        {opt.title}
                      </span>
                      <span className="mt-1 text-[11px] leading-snug text-slate-500">
                        {opt.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Your Details Form Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/95 bg-white/95 p-5 shadow-[0_24px_56px_-14px_rgba(11,25,44,0.2),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-xl sm:p-6">
              {submitted ? (
                <div className="py-6 text-center">
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-[#0d7377] ring-1 ring-emerald-200">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="mt-4 text-xl font-extrabold text-[#0b192c]">
                    Conversation Request Received
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                    Thank you{name ? `, ${name}` : ""}. Our team will connect with
                    you regarding{" "}
                    <span className="font-semibold text-[#0b192c]">
                      {selectedConnect.title}
                    </span>{" "}
                    for{" "}
                    <span className="font-semibold text-[#0b192c]">
                      {island.fullTitle}
                    </span>{" "}
                    ({selectedOptions.length}{" "}
                    {selectedOptions.length === 1 ? "outcome" : "outcomes"}).
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                    <Link
                      href={editHref}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0b192c] hover:bg-slate-50"
                    >
                      <ArrowLeft className="h-4 w-4 text-[#0d7377]" />
                      <span>Back to Outcomes</span>
                    </Link>
                    <Link
                      href="/"
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0d6e71] to-[#10898d] px-5 py-2 text-sm font-bold text-white shadow-sm hover:from-[#095557] hover:to-[#0d7174]"
                    >
                      <span>Explore More Islands</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0b192c]">
                      Your Details
                    </h2>
                    <Link
                      href={editHref}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0d7377] hover:underline"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>Back</span>
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-[#0b192c]">
                        Your Name <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative mt-1">
                        <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          required
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your name"
                          className="w-full rounded-xl border border-slate-200/90 bg-slate-50/70 py-2.5 pl-9 pr-3 text-sm text-[#0b192c] placeholder:text-slate-400 focus:border-[#0d7377] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7377]/15"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0b192c]">
                        Company / Organisation{" "}
                        <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative mt-1">
                        <Building2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          required
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Enter company name"
                          className="w-full rounded-xl border border-slate-200/90 bg-slate-50/70 py-2.5 pl-9 pr-3 text-sm text-[#0b192c] placeholder:text-slate-400 focus:border-[#0d7377] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7377]/15"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0b192c]">
                        Business Email <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative mt-1">
                        <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter business email"
                          className="w-full rounded-xl border border-slate-200/90 bg-slate-50/70 py-2.5 pl-9 pr-3 text-sm text-[#0b192c] placeholder:text-slate-400 focus:border-[#0d7377] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7377]/15"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0b192c]">
                        Mobile Number <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative mt-1">
                        <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          required
                          type="tel"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          placeholder="Enter mobile number"
                          className="w-full rounded-xl border border-slate-200/90 bg-slate-50/70 py-2.5 pl-9 pr-3 text-sm text-[#0b192c] placeholder:text-slate-400 focus:border-[#0d7377] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7377]/15"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-bold text-[#0b192c]">
                      <MessageSquare className="h-3.5 w-3.5 text-slate-400" />
                      <span>Additional Comments (Optional)</span>
                    </label>
                    <textarea
                      rows={3}
                      value={comments}
                      onChange={(e) => setComments(e.target.value)}
                      placeholder="Tell us about your requirements, timeline or any specific questions..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-slate-200/90 bg-slate-50/70 px-3.5 py-2.5 text-sm text-[#0b192c] placeholder:text-slate-400 focus:border-[#0d7377] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7377]/15"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0d7377] via-[#0e8d92] to-[#0d7377] px-5 py-3 text-[15px] font-bold text-white shadow-[0_12px_28px_-6px_rgba(13,115,119,0.5)] transition-all hover:from-[#095c5f] hover:to-[#0a6c70] active:scale-[0.99]"
                  >
                    <span>Request a Conversation</span>
                    <ArrowRight className="h-4.5 w-4.5" strokeWidth={2.3} />
                  </button>

                  <p className="flex items-center justify-center gap-1.5 pt-0.5 text-center text-xs font-medium text-slate-500">
                    <Calendar className="h-3.5 w-3.5 text-[#0d7377]" />
                    <span>
                      We&apos;ll get in touch with you shortly to take this forward.
                    </span>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
