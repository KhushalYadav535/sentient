import { Navbar } from "@/components/Navbar";
import { CampusExperience } from "@/components/CampusExperience";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f9fe]">
      <Navbar activeNavId="explore" />
      <main className="flex-1">
        <CampusExperience />
      </main>
    </div>
  );
}
