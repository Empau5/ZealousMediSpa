/*
 * DESIGN: Modern Botanical Luxury
 * Floating CTA: Appears after scrolling past hero, dusty rose pill button
 */

import { useState, useEffect } from "react";
import { CalendarDays } from "lucide-react";
import { useBooking } from "../contexts/BookingContext";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const { openBooking } = useBooking();

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-all duration-500 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <button
        onClick={() => openBooking("Quick Book")}
        className="flex items-center gap-2 font-body text-sm font-600 px-5 py-3 rounded-full bg-[oklch(0.62_0.09_15)] text-white shadow-lg hover:shadow-xl hover:bg-[oklch(0.55_0.09_15)] transition-all duration-300 hover:-translate-y-0.5"
      >
        <CalendarDays size={16} />
        Book Now
      </button>
    </div>
  );
}
