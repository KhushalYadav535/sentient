import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { BusinessPrioritiesExperience } from "@/components/BusinessPrioritiesExperience";
import { ISLAND_ZONES, getIslandBySlug } from "@/data/islands";
import { SUB_ISLANDS } from "@/data/subIslands";

export function generateStaticParams() {
  return ISLAND_ZONES.filter((z) => Boolean(SUB_ISLANDS[z.slug])).map(
    (island) => ({
      slug: island.slug,
    })
  );
}

export default async function PrioritiesPage({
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
    <div className="flex min-h-screen flex-col bg-[#eaf3fd] text-[#0b192c] md:h-dvh md:overflow-hidden">
      <Navbar activeNavId="explore" />
      <main className="min-h-0 flex-1 md:overflow-hidden">
        <BusinessPrioritiesExperience island={island} subIsland={subIsland} />
      </main>
    </div>
  );
}
