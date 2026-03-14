/*
 * DESIGN: Modern Botanical Luxury
 * Navbar: Transparent on hero, white on scroll, Playfair Display logo
 * Colors: Ivory/white bg, dusty rose accents, sage green hover
 */

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { useBooking } from "../contexts/BookingContext";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Specials", href: "#specials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openBooking } = useBooking();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[oklch(0.9_0.015_75)]"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button
              onClick={() => handleNavClick("#home")}
              className="flex flex-col items-start"
            >
              <span
                className={`font-display text-xl font-semibold tracking-wide transition-colors duration-300 ${
                  scrolled ? "text-[oklch(0.22_0.015_55)]" : "text-white"
                }`}
              >
                Zealous
              </span>
              <span
                className={`font-body text-xs tracking-[0.2em] uppercase transition-colors duration-300 ${
                  scrolled ? "text-[oklch(0.62_0.09_15)]" : "text-white/80"
                }`}
              >
                Medi Spa
              </span>
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`font-body text-sm font-500 tracking-wide link-underline transition-colors duration-300 ${
                    scrolled
                      ? "text-[oklch(0.35_0.015_55)] hover:text-[oklch(0.62_0.09_15)]"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <a
                href="tel:2044153159"
                className={`hidden lg:flex items-center gap-1.5 font-body text-sm transition-colors duration-300 ${scrolled ? 'text-[oklch(0.52_0.02_55)] hover:text-[oklch(0.62_0.09_15)]' : 'text-white/80 hover:text-white'}`}
              >
                <Phone size={13} />
                <span>204-415-3159</span>
              </a>
              <button
                onClick={() => openBooking("Website Inquiry")}
                className={`font-body text-sm font-600 px-5 py-2.5 rounded-full transition-all duration-300 ${
                  scrolled
                    ? "bg-[oklch(0.62_0.09_15)] text-white hover:bg-[oklch(0.55_0.09_15)] shadow-sm"
                    : "bg-white/20 text-white border border-white/40 hover:bg-white/30 backdrop-blur-sm"
                }`}
              >
                Book Online
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                scrolled ? "text-[oklch(0.22_0.015_55)]" : "text-white"
              }`}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-white transition-all duration-400 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          <div className="flex flex-col items-center mb-4">
            <span className="font-display text-3xl font-semibold text-[oklch(0.22_0.015_55)]">
              Zealous
            </span>
            <span className="font-body text-sm tracking-[0.2em] uppercase text-[oklch(0.62_0.09_15)]">
              Medi Spa
            </span>
          </div>
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="font-display text-2xl text-[oklch(0.22_0.015_55)] hover:text-[oklch(0.62_0.09_15)] transition-colors"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => {
              setMenuOpen(false);
              openBooking("Mobile Menu Inquiry");
            }}
            className="mt-4 font-body text-base font-600 px-8 py-3 rounded-full bg-[oklch(0.62_0.09_15)] text-white"
          >
            Book Online
          </button>
          <a
            href="tel:2044153159"
            className="flex items-center gap-2 font-body text-sm text-[oklch(0.52_0.02_55)]"
          >
            <Phone size={14} />
            204-415-3159
          </a>
        </div>
      </div>
    </>
  );
}
