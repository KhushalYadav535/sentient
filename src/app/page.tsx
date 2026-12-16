import { Navbar } from "@/components/Navbar";
import { CampusExperience } from "@/components/CampusExperience";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#e9f5fe] md:h-dvh md:overflow-hidden">
      <Navbar activeNavId="explore" />
      <main className="min-h-0 flex-1 overflow-hidden">
        <CampusExperience />
      </main>
    </div>
  );
}
