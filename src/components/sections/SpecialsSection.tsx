/*
 * DESIGN: Modern Botanical Luxury
 * Specials: Warm rose-tinted background, elegant promo cards
 * Gold accent details, Playfair Display headings
 */

import { Gift, Star, Sparkles } from "lucide-react";
import { useBooking } from "../../contexts/BookingContext";

const MASSAGE_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663427286775/jdUZYQDckqgBNCuZnMjLNU/massage-treatment-X54MsLFJWiWrDWWb2owKzy.webp";

export default function SpecialsSection() {
  const { openBooking } = useBooking();

  return (
    <section id="specials" className="py-24 lg:py-32 bg-[oklch(0.97_0.012_15)]">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-10 bg-[oklch(0.72_0.1_75)]" />
            <span className="font-body text-xs tracking-[0.3em] uppercase text-[oklch(0.62_0.09_15)] font-500">
              Limited Time Offers
            </span>
            <div className="h-px w-10 bg-[oklch(0.72_0.1_75)]" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-400 text-[oklch(0.22_0.015_55)] leading-tight">
            March Specials
          </h2>
          <p className="font-body text-sm text-[oklch(0.52_0.02_55)] mt-3">
            Offer expires March 31st. Cannot be combined with other promotions.
          </p>
        </div>

        {/* Specials Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Special 1: NanoInfusion */}
          <div className="reveal bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-[oklch(0.93_0.01_75)]">
            <div className="bg-[oklch(0.62_0.09_15)] p-6 text-center">
              <Sparkles className="w-8 h-8 text-white/80 mx-auto mb-3" />
              <h3 className="font-display text-2xl font-500 text-white">NanoInfusion</h3>
            </div>
            <div className="p-6 text-center">
              <div className="mb-4">
                <span className="font-display text-4xl font-600 text-[oklch(0.62_0.09_15)]">$119.99</span>
                <div className="font-body text-sm text-[oklch(0.65_0.02_55)] line-through mt-1">Reg $180.00</div>
              </div>
              <p className="font-body text-sm text-[oklch(0.52_0.02_55)] leading-relaxed mb-6">
                Resurface & infuse with collagen induction therapy. Customized treatment for radiant, youthful skin.
              </p>
              <button
                onClick={() => openBooking("NanoInfusion Special")}
                className="inline-block font-body text-sm font-600 px-6 py-3 rounded-full bg-[oklch(0.62_0.09_15)] text-white hover:bg-[oklch(0.55_0.09_15)] transition-colors"
              >
                Book Now
              </button>
            </div>
          </div>

          {/* Special 2: Parafango + Facial */}
          <div className="reveal bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-[oklch(0.93_0.01_75)]">
            <div className="bg-[oklch(0.55_0.06_145)] p-6 text-center">
              <Star className="w-8 h-8 text-white/80 mx-auto mb-3" />
              <h3 className="font-display text-2xl font-500 text-white leading-tight">
                Parafango Wrap<br />
                <span className="text-lg font-400">& Pro Skin 30 Facial</span>
              </h3>
            </div>
            <div className="p-6 text-center">
              <div className="mb-4">
                <span className="font-display text-4xl font-600 text-[oklch(0.55_0.06_145)]">$139.99</span>
                <div className="font-body text-sm text-[oklch(0.65_0.02_55)] line-through mt-1">Reg $205.00</div>
              </div>
              <p className="font-body text-sm text-[oklch(0.52_0.02_55)] leading-relaxed mb-6">
                Natural sea mud body wrap for skin rejuvenation combined with a professional 30-minute facial.
              </p>
              <button
                onClick={() => openBooking("Parafango Wrap & Pro Skin 30 Facial Special")}
                className="inline-block font-body text-sm font-600 px-6 py-3 rounded-full bg-[oklch(0.55_0.06_145)] text-white hover:bg-[oklch(0.48_0.06_145)] transition-colors"
              >
                Book Now
              </button>
            </div>
          </div>

          {/* Gift Cards */}
          <div className="reveal bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-[oklch(0.93_0.01_75)]">
            <div className="bg-[oklch(0.72_0.1_75)] p-6 text-center">
              <Gift className="w-8 h-8 text-white/80 mx-auto mb-3" />
              <h3 className="font-display text-2xl font-500 text-white">Gift Cards</h3>
            </div>
            <div className="p-6 text-center">
              <div className="mb-4">
                <span className="font-display text-2xl font-600 text-[oklch(0.45_0.08_75)]">Available!</span>
                <div className="font-body text-sm text-[oklch(0.62_0.09_15)] font-500 mt-1">Never Expire</div>
              </div>
              <p className="font-body text-sm text-[oklch(0.52_0.02_55)] leading-relaxed mb-6">
                Give the gift of relaxation. Zealous Medi Spa gift cards never expire and are perfect for any occasion.
              </p>
              <a
                href="tel:2044153159"
                className="inline-block font-body text-sm font-600 px-6 py-3 rounded-full bg-[oklch(0.72_0.1_75)] text-white hover:bg-[oklch(0.65_0.1_75)] transition-colors"
              >
                Call to Purchase
              </a>
            </div>
          </div>
        </div>

        {/* Customer Appreciation Package */}
        <div className="reveal grid lg:grid-cols-2 gap-12 items-center bg-white rounded-3xl overflow-hidden shadow-sm border border-[oklch(0.93_0.01_75)]">
          <div className="relative h-64 lg:h-full min-h-[300px]">
            <img
              src={MASSAGE_IMAGE}
              alt="Relaxing spa treatment"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20" />
          </div>
          <div className="p-8 lg:p-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-[oklch(0.96_0.015_15)] flex items-center justify-center">
                <Star size={14} className="text-[oklch(0.62_0.09_15)]" />
              </div>
              <span className="font-body text-xs tracking-[0.25em] uppercase text-[oklch(0.62_0.09_15)] font-500">
                Loyalty Reward
              </span>
            </div>
            <h3 className="font-display text-3xl font-500 text-[oklch(0.22_0.015_55)] mb-4 leading-tight">
              Customer Appreciation Package
            </h3>
            <p className="font-display text-xl italic text-[oklch(0.62_0.09_15)] mb-4">
              Book 6 appointments, get your 6th service FREE!
            </p>
            <p className="font-body text-sm text-[oklch(0.52_0.02_55)] leading-relaxed mb-4">
              Our customer appreciation package lets you save money on appointments you're already booking. Pay as you go & get your 6th service for free!
            </p>
            <p className="font-body text-xs text-[oklch(0.55_0.02_55)] mb-6">
              <strong>Services available:</strong> Waxing, Sugaring, Threading, Tinting, Advanced Facials, Massages, Manicures, Pedicures, Ear Candling
            </p>
            <a
              href="tel:2044153159"
              className="inline-flex items-center gap-2 font-body text-sm font-600 text-[oklch(0.62_0.09_15)] hover:text-[oklch(0.45_0.09_15)] transition-colors"
            >
              Call (204) 415-3159 for details
              <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
