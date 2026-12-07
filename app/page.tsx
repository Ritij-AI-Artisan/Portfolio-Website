import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import ImpactMetrics from "@/components/ImpactMetrics";
import SystemsDeck from "@/components/SystemsDeck";
import CareerTimeline from "@/components/CareerTimeline";
import TechStack from "@/components/TechStack";
import WorkWithMe from "@/components/WorkWithMe";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#F7F2EA]">
      <Navbar />
      <Hero />
      <Intro />
      <ImpactMetrics />
      <SystemsDeck />
      <CareerTimeline />
      <TechStack />
      <WorkWithMe />
      <Footer />
    </main>
  );
}
