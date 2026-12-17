import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { TalkToSdExperience } from "@/components/TalkToSdExperience";
import { ISLAND_ZONES, getIslandBySlug } from "@/data/islands";
import { SUB_ISLANDS } from "@/data/subIslands";

export function generateStaticParams() {
  return ISLAND_ZONES.filter((z) => Boolean(SUB_ISLANDS[z.slug])).map(
    (island) => ({
      slug: island.slug,
    })
  );
}

export default async function TalkToSdPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const island = getIslandBySlug(slug);
  const subIsland = SUB_ISLANDS[slug];

  if (!island || !subIsland) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#eaf4fe] text-[#0b192c] lg:h-dvh lg:overflow-hidden">
      <Navbar activeNavId="explore" />
      <main className="min-h-0 flex-1 lg:overflow-hidden">
        <TalkToSdExperience island={island} subIsland={subIsland} />
      </main>
    </div>
  );
}
