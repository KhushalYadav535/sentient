"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";
import { SearchSpotlightModal, TalkToSdModal } from "./ExploreModals";

interface NavbarProps {
  activeNavId?: string;
}

export function SentientLogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sd-logo-top" x1="8" y1="6" x2="32" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#14B8A6" />
          <stop offset="100%" stopColor="#0D7377" />
        </linearGradient>
        <linearGradient id="sd-logo-bot" x1="10" y1="18" x2="31" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F4C5C" />
          <stop offset="100%" stopColor="#0B192C" />
        </linearGradient>
      </defs>
      {/* Upper curved teal-cyan ribbon of the 'S' */}
      <path
        d="M29.8 11.4c-3.2-3.4-8.8-4.5-13.6-2.5C11.4 10.9 8.7 15.1 10.2 18.8c1.1 2.7 4.2 3.8 8.3 4.3-2.9-1.4-4.1-3.1-3.3-5.2.9-2.3 4.1-3.8 7.8-3.4 2.6.3 4.6 1.5 5.9 2.9l1.8-4.6c-.3-.5-.6-.9-.9-1.4Z"
        fill="url(#sd-logo-top)"
      />
      {/* Lower deep navy ribbon interlocking cleanly */}
      <path
        d="M10.2 28.6c3.2 3.4 8.8 4.5 13.6 2.5 4.8-2 7.5-6.2 6-9.9-1.1-2.7-4.2-3.8-8.3-4.3 2.9 1.4 4.1 3.1 3.3 5.2-.9 2.3-4.1 3.8-7.8 3.4-2.6-.3-4.6-1.5-5.9-2.9l-1.8 4.6c.3.5.6.9.9 1.4Z"
        fill="url(#sd-logo-bot)"
      />
    </svg>
  );
}

export function Navbar({ activeNavId = "explore" }: NavbarProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [talkOpen, setTalkOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <header
        ref={navRef}
        className="sticky top-0 z-40 w-full shrink-0 border-b border-white/80 bg-white/88 shadow-[0_4px_24px_-8px_rgba(11,25,44,0.08)] backdrop-blur-2xl"
      >
        <div className="mx-auto flex h-[56px] max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-9">
          {/* Left: Brand Logo */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
          >
            <SentientLogoMark className="h-7 w-7 transition-transform duration-200 group-hover:scale-105" />
            <span className="text-[17px] font-bold tracking-[-0.02em] text-[#0b192c] sm:text-[18px]">
              Sentient Digital
            </span>
          </Link>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeNavId;
              const hasDropdown = Boolean(item.dropdown?.length);
              const isOpen = openDropdown === item.id;

              if (hasDropdown) {
                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.id)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown(isOpen ? null : item.id)
                      }
                      aria-expanded={isOpen}
                      className={`inline-flex h-[56px] items-center gap-1.5 text-[14px] font-medium transition-colors ${
                        isActive || isOpen
                          ? "text-[#0d7377]"
                          : "text-[#1e293b] hover:text-[#0d7377]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#0d7377]" : "text-slate-500"
                        }`}
                      />
                    </button>

                    {isOpen && item.dropdown && (
                      <div className="absolute left-0 top-full z-50 w-[340px] pt-1">
                        <div className="rounded-2xl border border-slate-200/90 bg-white p-2 shadow-[0_20px_48px_-12px_rgba(11,25,44,0.18)]">
                          {item.dropdown.map((sub) => (
                            <Link
                              key={sub.title}
                              href={sub.href}
                              onClick={() => setOpenDropdown(null)}
                              className="group flex flex-col gap-0.5 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#f0fafa]"
                            >
                              <span className="flex items-center justify-between gap-2 text-[13.5px] font-semibold text-[#0b192c] group-hover:text-[#0d7377]">
                                <span className="flex items-center gap-2 truncate">
                                  <span className="truncate">{sub.title}</span>
                                  {[
                                    "/explore/i-have-an-idea",
                                    "/explore/grow-my-business",
                                    "/explore/too-much-time-wasted",
                                    "/explore/better-control-of-business",
                                    "/explore/something-isnt-working",
                                    "/explore/help-figuring-things-out",
                                  ].includes(sub.href) && (
                                    <span className="shrink-0 rounded-full bg-teal-50 px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wide text-[#0d7377] ring-1 ring-teal-200/70">
                                      3D
                                    </span>
                                  )}
                                </span>
                                <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                              </span>
                              <span className="text-[12px] leading-snug text-slate-500">
                                {sub.description}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`relative inline-flex h-[56px] items-center text-[14px] font-medium transition-colors ${
                    isActive
                      ? "font-semibold text-[#0d7377]"
                      : "text-[#1e293b] hover:text-[#0d7377]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#0d7377] via-[#14b8a6] to-[#0d7377] shadow-[0_0_8px_rgba(20,184,166,0.5)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Search + Talk to SD CTA */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search pathways and solutions"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0b192c]"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={() => setTalkOpen(true)}
              className="group hidden items-center gap-2 rounded-lg bg-gradient-to-r from-[#0d6e71] to-[#0f8588] px-4 py-1.5 text-[13.5px] font-semibold text-white shadow-[0_6px_18px_-4px_rgba(13,115,119,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] transition-all hover:from-[#09595c] hover:to-[#0c7174] hover:shadow-[0_10px_24px_-4px_rgba(13,115,119,0.55)] active:scale-[0.98] sm:inline-flex"
            >
              <span>Talk to SD</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.2} />
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <div key={item.id} className="border-b border-slate-100 last:border-b-0">
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between py-2.5 text-[15px] font-medium ${
                      item.id === activeNavId
                        ? "font-semibold text-[#0d7377]"
                        : "text-[#0b192c]"
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                  {item.dropdown && (
                    <div className="mb-2 ml-3 flex flex-col gap-1 border-l-2 border-[#0d7377]/20 pl-3">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.title}
                          href={sub.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="py-1 text-[13px] text-slate-600 hover:text-[#0d7377]"
                        >
                          {sub.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setTalkOpen(true);
                }}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#0d6e71] px-4 py-2.5 text-[14px] font-semibold text-white"
              >
                <span>Talk to SD</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      <SearchSpotlightModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
      <TalkToSdModal
        open={talkOpen}
        onClose={() => setTalkOpen(false)}
      />
    </>
  );
}
