import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Compass } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { IslandIconBadge } from "@/components/IslandIconBadge";
import { SubIslandExperience } from "@/components/SubIslandExperience";
import { CENTER_HUB, ISLAND_ZONES, getIslandBySlug } from "@/data/islands";
import { SUB_ISLANDS } from "@/data/subIslands";

export function generateStaticParams() {
  return [...ISLAND_ZONES, CENTER_HUB].map((island) => ({
    slug: island.slug,
  }));
}

export default async function IslandDestinationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const subIsland = SUB_ISLANDS[slug];

  if (subIsland) {
    return (
      <div className="flex min-h-screen flex-col bg-[#eaf4fe] text-[#0b192c] md:h-dvh md:overflow-hidden">
        <Navbar activeNavId="explore" />
        <main className="min-h-0 flex-1 overflow-hidden">
          <SubIslandExperience config={subIsland} />
        </main>
      </div>
    );
  }

  const island = getIslandBySlug(slug);

  if (!island) {
    notFound();
  }

  const otherIslands = ISLAND_ZONES.filter((z) => z.slug !== island.slug);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f4f9fe] via-white to-[#eef7fd] text-[#0b192c]">
      <Navbar activeNavId="explore" />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0b192c] shadow-sm transition-all hover:border-[#0d7377]/40 hover:text-[#0d7377]"
        >
          <ArrowLeft className="h-4 w-4 text-[#0d7377]" />
          <span>Back to SD Explore Campus</span>
        </Link>

        <section className="mt-7 overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-7 shadow-[0_20px_50px_-15px_rgba(11,25,44,0.1)] sm:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span className="h-[2px] w-6 rounded-full bg-[#0d7377]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#0d7377]">
                  {island.buildingName}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-4">
                <IslandIconBadge type={island.iconType} size="lg" />
                <div>
                  <span className="inline-block rounded-full bg-[#0d7377]/10 px-3 py-0.5 text-xs font-semibold text-[#0d7377]">
                    {island.shortTag}
                  </span>
                  <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0b192c] sm:text-4xl">
                    {island.fullTitle}
                  </h1>
                </div>
              </div>

              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                {island.summary}
              </p>
            </div>

            <div className="shrink-0 rounded-2xl border border-[#0d7377]/15 bg-[#f4fbfb] p-5 md:w-72">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0d7377]">
                <Compass className="h-4 w-4" />
                Ready for Island Screen
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Drop the screenshot for{" "}
                <span className="font-semibold text-[#0b192c]">{island.fullTitle}</span>{" "}
                to activate its full interactive 3D sub-island view.
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-7">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Key Capabilities for this Island
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {island.focusAreas.map((area) => (
                <div
                  key={area}
                  className="flex items-start gap-2.5 rounded-2xl border border-slate-100 bg-[#f8fbfe] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0d7377]" />
                  <span className="text-sm font-semibold text-[#0b192c]">
                    {area}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Jump to Another Campus Island
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {otherIslands.map((other) => {
              const hasFullScreen = Boolean(SUB_ISLANDS[other.slug]);
              return (
                <Link
                  key={other.id}
                  href={`/explore/${other.slug}`}
                  className="group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0d7377]/35 hover:shadow-md"
                >
                  <IslandIconBadge type={other.iconType} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-sm font-bold text-[#0b192c] group-hover:text-[#0d7377]">
                        {other.fullTitle}
                      </p>
                      {hasFullScreen && (
                        <span className="shrink-0 rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-[#0d7377]">
                          3D
                        </span>
                      )}
                    </div>
                    <p className="truncate text-xs text-slate-500">
                      {other.buildingName}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#0d7377] transition-transform group-hover:translate-x-0.5" />
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
