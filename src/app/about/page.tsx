import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Navbar, SentientLogoMark } from "@/components/Navbar";
import {
  AI_CAPABILITIES,
  BUSINESS_SOLUTIONS,
  INDUSTRY_VERTICALS,
  SERVICES_PORTFOLIO,
  TECHNOLOGY_PLATFORMS,
} from "@/data/portfolio";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f4f9fe] via-white to-[#eef7fd] text-[#0b192c]">
      <Navbar activeNavId="about" />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0b192c] shadow-sm transition-all hover:border-[#0d7377]/40 hover:text-[#0d7377]"
        >
          <ArrowLeft className="h-4 w-4 text-[#0d7377]" />
          <span>Back to SD Explore Campus</span>
        </Link>

        <section className="mt-7 rounded-3xl border border-slate-200/90 bg-white p-7 shadow-[0_20px_50px_-15px_rgba(11,25,44,0.1)] sm:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <SentientLogoMark className="h-11 w-11" />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0d7377]">
                    About Sentient Digital
                  </span>
                  <h1 className="text-2xl font-extrabold tracking-tight text-[#0b192c] sm:text-4xl">
                    Practical AI, Engineering &amp; Automation for Modern Business
                  </h1>
                </div>
              </div>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Sentient Digital helps organizations move from strategic clarity
                to production AI applications and automated workflows—combining
                advisory, custom engineering, and intelligent operations across
                8 major industries.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row md:flex-col">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0d6e71] to-[#10898d] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:from-[#095557] hover:to-[#0d7174]"
              >
                <span>Explore 3D Campus</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/explore/help-figuring-things-out/talk"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-[#0b192c] hover:border-[#0d7377]/45 hover:text-[#0d7377]"
              >
                <span>Talk to SD</span>
              </Link>
            </div>
          </div>

          <div className="mt-8 grid gap-4 border-t border-slate-100 pt-7 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-100 bg-[#f8fbfe] p-4">
              <p className="text-2xl font-extrabold text-[#0d7377]">
                {SERVICES_PORTFOLIO.length}
              </p>
              <p className="mt-1 text-sm font-bold text-[#0b192c]">
                Service Pillars
              </p>
              <p className="mt-1 text-xs text-slate-500">
                AI Advisory, AI Engineering &amp; AI Automation
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-[#f8fbfe] p-4">
              <p className="text-2xl font-extrabold text-[#0d7377]">
                {BUSINESS_SOLUTIONS.length}
              </p>
              <p className="mt-1 text-sm font-bold text-[#0b192c]">
                Solution Suites
              </p>
              <p className="mt-1 text-xs text-slate-500">
                CX, Growth, Document AI, Finance, Collections &amp; BI
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-[#f8fbfe] p-4">
              <p className="text-2xl font-extrabold text-[#0d7377]">
                {AI_CAPABILITIES.length}
              </p>
              <p className="mt-1 text-sm font-bold text-[#0b192c]">
                AI Capabilities
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Agents, Voice, LLMs, OCR, RAG, Predictive &amp; Workflows
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-[#f8fbfe] p-4">
              <p className="text-2xl font-extrabold text-[#0d7377]">
                {INDUSTRY_VERTICALS.length}
              </p>
              <p className="mt-1 text-sm font-bold text-[#0b192c]">
                Industries Served
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Healthcare, BFSI, Education, Real Estate, Manufacturing &amp; more
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-7">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Platforms &amp; Technology Stack
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {TECHNOLOGY_PLATFORMS.map((tech) => (
                <div
                  key={tech.id}
                  className="flex items-start gap-2.5 rounded-2xl border border-slate-100 bg-[#f8fbfe] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0d7377]" />
                  <div>
                    <p className="text-sm font-bold text-[#0b192c]">
                      {tech.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {tech.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
