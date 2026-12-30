import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EngineeringStory from "@/components/EngineeringStory";
import FlagshipProject from "@/components/FlagshipProject";
import AIWorkflow from "@/components/AIWorkflow";
import SystemThinking from "@/components/SystemThinking";
import ImpactMetrics from "@/components/ImpactMetrics";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className='relative'>
      <Navbar />
      <Hero />
      <EngineeringStory />
      <FlagshipProject />
      <AIWorkflow />
      <SystemThinking />
      <ImpactMetrics />
      <Skills />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}
