import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Cpu, Layers } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { BUSINESS_SOLUTIONS } from "@/data/portfolio";

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f4f9fe] via-white to-[#eef7fd] text-[#0b192c]">
      <Navbar activeNavId="solutions" />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0b192c] shadow-sm transition-all hover:border-[#0d7377]/40 hover:text-[#0d7377]"
          >
            <ArrowLeft className="h-4 w-4 text-[#0d7377]" />
            <span>Back to SD Explore Campus</span>
          </Link>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0d7377]/10 px-4 py-2 text-xs font-bold text-[#0d7377] transition-colors hover:bg-[#0d7377]/15"
          >
            <span>Explore Services &amp; AI Capabilities</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <header className="mt-7 max-w-3xl">
          <div className="flex items-center gap-2.5">
            <span className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#0d7377] to-[#14b8a6]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#0d7377]">
              Solutions · What We Solve
            </span>
          </div>
          <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0b192c] sm:text-4xl">
            Business &amp; AI Solutions Built for Measurable Impact
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Explore Sentient Digital&apos;s six core solution suites across
            customer experience, revenue growth, document automation, finance,
            collections, and enterprise intelligence.
          </p>
        </header>

        {/* Quick Jump Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {BUSINESS_SOLUTIONS.map((sol) => (
            <a
              key={`jump-${sol.id}`}
              href={`#${sol.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-3.5 py-1.5 text-xs font-bold text-[#0b192c] shadow-xs transition-all hover:border-[#0d7377]/45 hover:text-[#0d7377]"
            >
              <span className="text-[#0d7377]">{sol.number}</span>
              <span>{sol.title}</span>
            </a>
          ))}
        </div>

        {/* Solution Cards */}
        <div className="mt-8 space-y-6">
          {BUSINESS_SOLUTIONS.map((sol) => (
            <section
              key={sol.id}
              id={sol.id}
              className="scroll-mt-20 overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_46px_-18px_rgba(11,25,44,0.12)] sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-center">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0d7377]/10 px-3 py-1 text-xs font-extrabold text-[#0d7377]">
                    <Layers className="h-3.5 w-3.5" />
                    Solution {sol.number}
                  </span>
                  <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#0b192c] sm:text-2xl">
                    {sol.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    {sol.shortDescription}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2">
                  <Link
                    href={`/explore/${sol.relatedIslandSlug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#0b192c] transition-colors hover:border-[#0d7377]/45 hover:text-[#0d7377]"
                  >
                    <span>3D Island View</span>
                  </Link>
                  <Link
                    href={`/explore/${sol.relatedIslandSlug}/talk`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0d6e71] to-[#10898d] px-4 py-2 text-xs font-bold text-white shadow-sm hover:from-[#095557] hover:to-[#0d7174]"
                  >
                    <span>Talk to SD</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Solution Scope &amp; Deliverables
                  </h3>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {sol.offerings.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 rounded-xl border border-slate-100 bg-[#f8fbfe] px-3.5 py-2.5"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0d9488]" />
                        <span className="text-xs font-semibold leading-snug text-[#0b192c]">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                    <Cpu className="h-3.5 w-3.5 text-[#0d7377]" />
                    <span>Underlying AI Capabilities</span>
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {sol.underlyingCapabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-full border border-[#0d7377]/20 bg-[#f0fafa] px-3 py-1 text-xs font-semibold text-[#0d7377]"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
