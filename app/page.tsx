import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ImpactMetrics from "@/components/ImpactMetrics";
import SystemsDeck from "@/components/SystemsDeck";
import CareerTimeline from "@/components/CareerTimeline";
import TechStack from "@/components/TechStack";
import WorkWithMe from "@/components/WorkWithMe";

export default function Home() {
  return (
    <main className="relative dot-grid-bg min-h-screen">
      <Navbar />
      <Hero />
      <ImpactMetrics />
      <SystemsDeck />
      <CareerTimeline />
      <TechStack />
      <WorkWithMe />
    </main>
  );
}
