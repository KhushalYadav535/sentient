"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Search, X } from "lucide-react";
import { CENTER_HUB, ISLAND_ZONES } from "@/data/islands";
import { IslandIconBadge } from "./IslandIconBadge";
import { SentientLogoMark } from "./Navbar";

interface ModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchSpotlightModal({ open, onClose }: ModalProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const allZones = useMemo(() => [...ISLAND_ZONES, CENTER_HUB], []);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allZones;
    return allZones.filter(
      (z) =>
        z.fullTitle.toLowerCase().includes(q) ||
        z.buildingName.toLowerCase().includes(q) ||
        z.shortTag.toLowerCase().includes(q) ||
        z.summary.toLowerCase().includes(q) ||
        z.focusAreas.some((f) => f.toLowerCase().includes(q))
    );
  }, [allZones, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0b192c]/35 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_28px_60px_-15px_rgba(11,25,44,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5">
          <Search className="h-5 w-5 text-[#0d7377]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search islands, business goals, or capabilities..."
            className="w-full bg-transparent text-[15px] text-[#0b192c] placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[380px] overflow-y-auto p-2.5">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">
              No matching island pathways found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="flex flex-col gap-1">
              {filtered.map((island) => (
                <button
                  key={island.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    router.push(`/explore/${island.slug}`);
                  }}
                  className="group flex w-full items-center gap-3.5 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[#f0fafa]"
                >
                  <IslandIconBadge type={island.iconType} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-[14px] font-semibold text-[#0b192c] group-hover:text-[#0d7377]">
                        {island.fullTitle}
                      </span>
                      <span className="hidden rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 sm:inline-block">
                        {island.buildingName}
                      </span>
                    </div>
                    <p className="truncate text-[12px] text-slate-500">
                      {island.summary}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#0d7377] opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function TalkToSdModal({ open, onClose }: ModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(ISLAND_ZONES[0].fullTitle);

  if (!open) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b192c]/35 px-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_28px_60px_-15px_rgba(11,25,44,0.28)] sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-wider text-[#0d7377]">
              <SentientLogoMark className="h-5 w-5" />
              Talk to Sentient Digital
            </div>
            <h2 className="mt-1.5 text-xl font-bold text-[#0b192c]">
              Start a conversation with our team
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              onClose();
            }}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#0d7377]" />
            <h3 className="mt-3 text-base font-bold text-[#0b192c]">
              Request received
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Our strategists will reach out shortly regarding{" "}
              <span className="font-semibold text-[#0b192c]">{selectedGoal}</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#0d6e71] px-4 py-2 text-sm font-semibold text-white hover:bg-[#095557]"
            >
              Back to SD Explore
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Primary Business Goal
              </label>
              <select
                value={selectedGoal}
                onChange={(e) => setSelectedGoal(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm font-medium text-[#0b192c] focus:border-[#0d7377] focus:bg-white focus:outline-none"
              >
                {ISLAND_ZONES.map((island) => (
                  <option key={island.id} value={island.fullTitle}>
                    {island.fullTitle}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Your Name
                </label>
                <input
                  required
                  type="text"
                  placeholder="Alex Morgan"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-[#0b192c] focus:border-[#0d7377] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Work Email
                </label>
                <input
                  required
                  type="email"
                  placeholder="alex@company.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-[#0b192c] focus:border-[#0d7377] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                How can we help?
              </label>
              <textarea
                rows={3}
                placeholder="Tell us about your project, challenge, or goal..."
                className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-[#0b192c] focus:border-[#0d7377] focus:bg-white focus:outline-none"
              />
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0d6e71] px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#095557]"
              >
                <span>Send Message</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
