"use client";

// Section Components
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Showreel from "@/components/sections/Showreel";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

// UI Components
import CustomCursor from "@/components/ui/CustomCursor";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Loader from "@/components/ui/Loader";

export default function Home() {
  return (
    <SmoothScroll>
      <Loader />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Showreel />
        <Projects />
        <Services />
        <Process />
        <Stats />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
