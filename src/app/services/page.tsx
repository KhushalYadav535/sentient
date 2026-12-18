import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ServicesPortfolioView } from "@/components/ServicesPortfolioView";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f4f9fe] via-white to-[#eef7fd] text-[#0b192c]">
      <Navbar activeNavId="services" />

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
            href="/solutions"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0d7377]/10 px-4 py-2 text-xs font-bold text-[#0d7377] transition-colors hover:bg-[#0d7377]/15"
          >
            <span>Explore Business Solutions</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <header className="mb-8 mt-7 max-w-3xl">
          <div className="flex items-center gap-2.5">
            <span className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#0d7377] to-[#14b8a6]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#0d7377]">
              Services &amp; Capabilities
            </span>
          </div>
          <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0b192c] sm:text-4xl">
            From AI Strategy to Production Engineering &amp; Automation
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Three end-to-end service pillars—AI Advisory, AI Engineering, and AI
            Automation—backed by seven core AI capabilities and eight industry
            blueprints.
          </p>
        </header>

        <ServicesPortfolioView />
      </main>
    </div>
  );
}
