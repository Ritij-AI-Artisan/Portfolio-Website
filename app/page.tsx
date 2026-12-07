import PageIntro from "@/components/PageIntro";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import ImpactMetrics from "@/components/ImpactMetrics";
import SystemsDeck from "@/components/SystemsDeck";
import Services from "@/components/Services";
import Process from "@/components/Process";
import About from "@/components/About";
import CareerTimeline from "@/components/CareerTimeline";
import TechStack from "@/components/TechStack";
import FAQ from "@/components/FAQ";
import WorkWithMe from "@/components/WorkWithMe";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main id="top" className="bg-[#F7F2EA]">
      <PageIntro />
      <SmoothScroll />
      <Navbar />
      <Hero />
      <Intro />
      <ImpactMetrics />
      <SystemsDeck />
      <Services />
      <Process />
      <About />
      <CareerTimeline />
      <TechStack />
      <FAQ />
      <WorkWithMe />
      <Footer />
    </main>
  );
}
