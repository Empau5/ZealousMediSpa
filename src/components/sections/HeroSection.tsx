/*
 * DESIGN: Modern Botanical Luxury
 * Hero: Full-viewport with generated spa image, dark overlay, elegant centered text
 * Dusty rose CTA button, animated entrance text
 */

import { ChevronDown } from "lucide-react";
import { useBooking } from "../../contexts/BookingContext";

const HERO_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663427286775/jdUZYQDckqgBNCuZnMjLNU/hero-spa-SHEcPHGeTJGWmfDD9NnjwQ.webp";

export default function HeroSection() {
  const { openBooking } = useBooking();

  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/55" />

      {/* Botanical decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 opacity-10">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20,100 Q60,20 100,60 Q140,100 100,140 Q60,180 20,100Z" fill="white" />
          <path d="M40,80 Q80,10 120,50 Q160,90 120,130 Q80,170 40,80Z" fill="white" opacity="0.5" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-4 mb-6 animate-fade-in-up">
          <div className="h-px w-12 bg-white/60" />
          <span className="font-body text-xs tracking-[0.35em] uppercase text-white/80 font-400">
            Winnipeg, Manitoba
          </span>
          <div className="h-px w-12 bg-white/60" />
        </div>

        {/* Main Heading */}
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-400 text-white leading-tight mb-4 animate-fade-in-up delay-100">
          Zealous
          <span className="block italic font-400 text-white/90">Medi Spa</span>
        </h1>

        {/* Tagline */}
        <p className="font-body text-lg md:text-xl text-white/85 font-300 mb-4 animate-fade-in-up delay-200">
          More than Just a Spa
        </p>
        <p className="font-body text-base md:text-lg text-white/75 font-300 max-w-xl mx-auto mb-10 animate-fade-in-up delay-300">
          We specialize in nonsurgical technology to correct and diminish facial & body concerns.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-400">
          <button
            onClick={() => openBooking("General Inquiry")}
            className="font-body text-sm font-600 px-8 py-4 rounded-full bg-[oklch(0.62_0.09_15)] text-white hover:bg-[oklch(0.55_0.09_15)] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 tracking-wide"
          >
            Book Your Appointment
          </button>
          <button
            onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
            className="font-body text-sm font-500 px-8 py-4 rounded-full border border-white/50 text-white hover:bg-white/15 transition-all duration-300 tracking-wide backdrop-blur-sm"
          >
            Explore Services
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 text-white/60 hover:text-white/90 transition-colors animate-bounce z-10"
      >
        <ChevronDown size={28} />
      </button>

      {/* Wave Divider */}
      <div className="wave-divider">
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="oklch(0.985 0.008 85)" />
        </svg>
      </div>
    </section>
  );
}
