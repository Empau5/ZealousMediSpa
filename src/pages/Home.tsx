/*
 * DESIGN: Modern Botanical Luxury
 * Main page composition — all sections assembled in order
 * Scroll reveal animations initialized here
 */

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import SpecialsSection from "@/components/sections/SpecialsSection";
import DermalogicaSection from "@/components/sections/DermalogicaSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

export default function Home() {
  // Initialize scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[oklch(0.985_0.008_85)]">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <SpecialsSection />
      <DermalogicaSection />
      <ContactSection />
      <Footer />
      <FloatingCTA />
    </div>
  );
}
