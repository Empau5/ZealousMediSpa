/*
 * DESIGN: Modern Botanical Luxury
 * Footer: Dark charcoal background, warm white text, dusty rose accents
 * Elegant minimal layout with botanical divider
 */

import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";

export default function Footer() {
  const scrollToSection = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[oklch(0.18_0.01_55)] text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <div className="font-display text-2xl font-500 text-white">Zealous</div>
              <div className="font-body text-xs tracking-[0.25em] uppercase text-[oklch(0.62_0.09_15)]">Medi Spa</div>
            </div>
            <p className="font-body text-sm text-white/60 leading-relaxed mb-5">
              More than just a spa. We specialize in nonsurgical technology to correct and diminish facial & body concerns.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/zealousmedispa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[oklch(0.62_0.09_15)] transition-colors"
              >
                <Facebook size={14} />
              </a>
              <a
                href="https://www.instagram.com/zealousmedispa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[oklch(0.62_0.09_15)] transition-colors"
              >
                <Instagram size={14} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-600 text-white/90 uppercase tracking-wider mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", id: "#home" },
                { label: "About Us", id: "#about" },
                { label: "Our Services", id: "#services" },
                { label: "Specials", id: "#specials" },
                { label: "Contact", id: "#contact" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="font-body text-sm text-white/60 hover:text-[oklch(0.62_0.09_15)] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-sm font-600 text-white/90 uppercase tracking-wider mb-5">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="tel:2044153159" className="flex items-center gap-3 font-body text-sm text-white/60 hover:text-[oklch(0.62_0.09_15)] transition-colors">
                  <Phone size={13} className="flex-shrink-0" />
                  (204) 415-3159
                </a>
              </li>
              <li>
                <a href="mailto:medispazealous@gmail.com" className="flex items-center gap-3 font-body text-sm text-white/60 hover:text-[oklch(0.62_0.09_15)] transition-colors">
                  <Mail size={13} className="flex-shrink-0" />
                  medispazealous@gmail.com
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 font-body text-sm text-white/60">
                  <MapPin size={13} className="flex-shrink-0 mt-0.5" />
                  <span>390 Provencher Blvd Ste K,<br />Winnipeg, MB R2H 0H1</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display text-sm font-600 text-white/90 uppercase tracking-wider mb-5">
              Hours
            </h4>
            <ul className="space-y-2">
              {[
                { day: "Mon", time: "10am – 5pm" },
                { day: "Tue", time: "10am – 6pm" },
                { day: "Wed", time: "10am – 8pm" },
                { day: "Thu", time: "10am – 6pm" },
                { day: "Fri", time: "10am – 5pm" },
                { day: "Sat", time: "9am – 3pm" },
                { day: "Sun", time: "Closed" },
              ].map((item) => (
                <li key={item.day} className="flex justify-between font-body text-xs text-white/60">
                  <span>{item.day}</span>
                  <span className={item.time === "Closed" ? "text-white/35" : "text-white/80"}>{item.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-white/40">
            © {new Date().getFullYear()} Zealous Medi Spa. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="font-body text-xs text-white/40">We accept Wayspa gift cards</span>
            <a
              href="https://www.vagaro.com/zealousmedispa"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-xs font-600 px-4 py-2 rounded-full bg-[oklch(0.62_0.09_15)] text-white hover:bg-[oklch(0.55_0.09_15)] transition-colors"
            >
              Book Online
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
