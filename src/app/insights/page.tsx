import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { INDUSTRY_VERTICALS, RESOURCE_CATEGORIES } from "@/data/portfolio";

export default function InsightsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f4f9fe] via-white to-[#eef7fd] text-[#0b192c]">
      <Navbar activeNavId="insights" />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0b192c] shadow-sm transition-all hover:border-[#0d7377]/40 hover:text-[#0d7377]"
        >
          <ArrowLeft className="h-4 w-4 text-[#0d7377]" />
          <span>Back to SD Explore Campus</span>
        </Link>

        <header className="mt-7 max-w-3xl">
          <div className="flex items-center gap-2.5">
            <span className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#0d7377] to-[#14b8a6]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#0d7377]">
              Insights &amp; Resources · What We Share
            </span>
          </div>
          <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0b192c] sm:text-4xl">
            Perspectives, Case Studies &amp; Enterprise AI Playbooks
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Explore practical guides, industry use cases, and proven architecture
            patterns designed to accelerate AI adoption and ROI.
          </p>
        </header>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RESOURCE_CATEGORIES.map((res) => (
            <section
              key={res.id}
              id={res.id}
              className="scroll-mt-20 flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_44px_-18px_rgba(11,25,44,0.1)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0d7377]/10 px-3 py-1 text-xs font-extrabold text-[#0d7377]">
                    <BookOpen className="h-3.5 w-3.5" />
                    Resource {res.number}
                  </span>
                </div>
                <h2 className="mt-3 text-lg font-extrabold text-[#0b192c]">
                  {res.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {res.description}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <Link
                  href="/explore/help-figuring-things-out/talk"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0d7377] hover:underline"
                >
                  <span>Request Briefing / Playbook</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </section>
          ))}
        </div>

        <section className="mt-10 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_44px_-18px_rgba(11,25,44,0.1)] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-[#0b192c]">
                Featured Industry Use Case Blueprints
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Deep-dive AI automation &amp; intelligence patterns across 8
                sectors.
              </p>
            </div>
            <Link
              href="/services#industries"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0d6e71] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#095557]"
            >
              <span>Inspect All 8 Industries</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRY_VERTICALS.map((ind) => (
              <Link
                key={ind.id}
                href="/services#industries"
                className="group rounded-2xl border border-slate-100 bg-[#f8fbfe] p-4 transition-all hover:border-[#0d7377]/35 hover:bg-white hover:shadow-md"
              >
                <span className="text-[11px] font-extrabold text-[#0d7377]">
                  {ind.number}
                </span>
                <h3 className="mt-1 text-sm font-extrabold text-[#0b192c] group-hover:text-[#0d7377]">
                  {ind.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {ind.solutionGroups.map((g) => g.category).slice(0, 2).join(" · ")}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
