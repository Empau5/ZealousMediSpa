/*
 * DESIGN: Modern Botanical Luxury
 * Services: Tabbed layout with service cards, dusty rose price highlights
 * Sage green tab indicators, frosted glass card effect
 */

import { useState } from "react";
import { Clock, ChevronRight, CalendarDays } from "lucide-react";
import { useBooking } from "../../contexts/BookingContext";

const PRODUCTS_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663427286775/jdUZYQDckqgBNCuZnMjLNU/spa-products-RpCjrCdeppzL8Xxs2sVUVC.webp";

type Service = {
  name: string;
  price: string;
  duration: string;
  description: string;
};

type ServiceCategory = {
  id: string;
  label: string;
  description: string;
  services: Service[];
};

const serviceCategories: ServiceCategory[] = [
  {
    id: "facials",
    label: "Facials",
    description: "All skin treatments include a professional Dermalogica consultation & detailed face mapping for a personalized treatment plan.",
    services: [
      { name: "Pro Skin 30", price: "$55.00", duration: "30 min", description: "Double cleanse, touch therapy massage, mask, serum, moisturizer, and SPF" },
      { name: "Pro Skin 60", price: "$99.00", duration: "60 min", description: "Double cleanse, professional exfoliant, steam & extractions, touch therapy massage, mask, serum, moisturizer, and SPF" },
      { name: "Pro Skin 90", price: "$139.99", duration: "90 min", description: "Double cleanse, professional exfoliant, steam & extractions, touch therapy massage, mask & deep treatment, serum, moisturizer, and SPF" },
      { name: "Pro Clear Peel 60", price: "$99.00", duration: "60 min", description: "Double cleanse, extractions, salicylic acid 15% gel peel, mask, serum, moisturizer, and SPF" },
      { name: "Vogue Head to Toe", price: "$199.99", duration: "120 min", description: "Customized Pro Skin 60, back facial, full body relaxation massage, hand & foot care" },
      { name: "Pro Skin 90 Lift & Firm", price: "$189.99", duration: "90 min", description: "Double cleanse, professional exfoliant, steam & extractions, touch therapy fascia massage, mask & deep treatment, serum, gua sha contouring, moisturizer, and SPF" },
    ],
  },
  {
    id: "advanced",
    label: "Advanced Facials",
    description: "We offer introductory pricing so you can try a service for the first time at a discounted rate to find your perfect treatment plan.",
    services: [
      { name: "Instant Face Lift", price: "$150.00", duration: "60 min", description: "Customized double cleanse, professional exfoliant, microcurrent lifts, tightens & heals muscle tissue, touch therapy massage, mask, serum, moisturizer, and SPF" },
      { name: "Skin Tightening", price: "$200.00", duration: "60 min", description: "Customized double cleanse, radio frequency increases collagen & elastin in the skin, mask, serum, moisturizer, and SPF" },
      { name: "Dermaplaning", price: "$189.00", duration: "60 min", description: "Customized double cleanse, surgical blade manual exfoliation, touch therapy massage, mask, serum, moisturizer, and SPF" },
      { name: "Microdermabrasion Facial", price: "$150.00", duration: "60 min", description: "Customized double cleanse, deep resurfacing with Microdermabrasion, extractions, touch therapy massage, mask, serum, moisturizer, and SPF" },
      { name: "Pro Power Peel 60", price: "$150.00", duration: "60 min", description: "Customized double cleanse, resurfacing three-acid peel technique, mask, serum, moisturizer, and SPF" },
      { name: "NanoInfusion", price: "$180.00", duration: "60 min", description: "Customized double cleanse, resurface & infuse with collagen induction therapy, touch therapy massage, mask, serum, moisturizer, and SPF" },
      { name: "Microneedling", price: "$275.00", duration: "60 min", description: "Customized double cleanse, resurfacing collagen induction therapy, touch therapy massage, mask, serum, moisturizer, and SPF" },
    ],
  },
  {
    id: "body",
    label: "Body Care",
    description: "All body care treatments include an informative consultation to find the treatments best suited for your individual goals.",
    services: [
      { name: "Eurowave", price: "$60.00", duration: "30 min", description: "Faradic wave penetrates muscle tissue to create muscle memory. Lose up to 1-3 inches after your first treatment" },
      { name: "Lipo Laser", price: "$200.00", duration: "60 min", description: "Low-level laser breaks up fat cells lost through the lymphatic system, lose up to 1/8 of an inch to 2 inches per session" },
      { name: "Curve Laser", price: "$300.00", duration: "60 min", description: "Low-level cold laser breaks up fat cells & toxins lost through the lymphatic system. Results continue 12-24 hours post treatment" },
      { name: "Skin Tightening", price: "$200.00", duration: "60 min", description: "Radio frequency increases collagen & elastin in the skin, can be done on all parts of the body" },
      { name: "Universal Contour Wrap", price: "$200.00", duration: "120 min", description: "Dead sea clay detoxifies the body, losing a minimum of 6 inches" },
      { name: "Parafango Body Wrap", price: "$150.00", duration: "60 min", description: "Natural sea mud for skin rejuvenation. Assists with texture, appearance & hydration of the skin" },
      { name: "Lipo Melt", price: "$200.00", duration: "60 min", description: "Targets stubborn cellulite & spider veins, increases circulation, lymphatic drainage and polishes the skin" },
    ],
  },
  {
    id: "massage",
    label: "Massage",
    description: "Therapeutic massage services designed to relax, restore, and rejuvenate your body and mind.",
    services: [
      { name: "Relaxation Massage", price: "$65.00", duration: "60 min", description: "Full body relaxation massage using smooth, gliding strokes to promote calm and reduce stress. Relaxes muscles and releases built-up tension" },
      { name: "Hot Stone Massage", price: "$75.00", duration: "60 min", description: "Full body hot stone massage. Hot stones ease sore muscles, relieve aches, pains & heal inflamed muscle tissue" },
      { name: "Deep Tissue Massage", price: "$85.00+", duration: "60 min+", description: "Targets deeper layers of muscles and connective tissues, providing relief from chronic tension and stiffness. Relieves aches and improves range of motion" },
      { name: "Cupping", price: "$45.00+", duration: "30 min+", description: "Enhances blood flow to relieve muscle tension and promote cell repair, lymphatic drainage and decrease inflammation" },
      { name: "Moxibustion", price: "$20.00+", duration: "15 min+", description: "Stimulates blood flow and warms the body's energy channels, enhancing overall circulation. Assists with pain, joint problems and chronic conditions like arthritis" },
    ],
  },
  {
    id: "nails",
    label: "Nail Services",
    description: "Luxurious nail care treatments that pamper your hands and feet with premium products and techniques.",
    services: [
      { name: "Luxury Manicure", price: "$50.00", duration: "60 min", description: "Hand soak, file & shape nails, cuticle care, exfoliation & mask, massage, nail polish" },
      { name: "Luxury Pedicure", price: "$55.00", duration: "60 min", description: "Foot soak, file & shape nails, cuticle care, exfoliation, massage, nail polish" },
      { name: "Sports Manicure", price: "$40.00", duration: "45 min", description: "Hand soak, file & shape nails, cuticle care, exfoliation, mask & massage" },
      { name: "Sports Pedicure", price: "$45.00", duration: "45 min", description: "Foot soak, file & shape nails, cuticle care, exfoliation & massage" },
      { name: "Moroccan Manicure", price: "$60.00", duration: "60 min", description: "Dead sea salt hand soak, file & shape nails, cuticle care, deep exfoliation & hydrating mask, massage, nail polish" },
      { name: "Moroccan Pedicure", price: "$70.00", duration: "60 min", description: "Dead sea salt foot soak, file & shape nails, cuticle care, deep exfoliation & hydrating mask, massage, nail polish" },
      { name: "Gel Polish Manicure", price: "$55.00", duration: "60 min", description: "Hand soak, file & shape nails, cuticle care, exfoliation & mask, massage, gel polish" },
      { name: "Gel Polish Pedicure", price: "$60.00", duration: "60 min", description: "Foot soak, file & shape nails, cuticle care, exfoliation, massage, gel polish" },
      { name: "Beauty Manicure", price: "$35.00", duration: "30 min", description: "Hand soak, file & shape nails, cuticle care, massage, nail polish" },
      { name: "Beauty Pedicure", price: "$40.00", duration: "30 min", description: "Foot soak, file & shape nails, cuticle care, massage, nail polish" },
    ],
  },
  {
    id: "esthetic",
    label: "Esthetic Services",
    description: "Precision esthetic treatments to enhance your natural beauty.",
    services: [
      { name: "Tinting", price: "$21.00", duration: "15 min", description: "Natural vegetable dye to temporarily colour the hair of your eyelashes or eyebrows" },
      { name: "Henna Brow", price: "$49.99", duration: "45 min", description: "Henna Brow colours the hair and skin for longer than traditional tint, lasting up to 6 weeks" },
      { name: "Ear Candling", price: "$52.00", duration: "45 min", description: "An ear candle is placed in the ear and lit. The warmth draws wax from your ears up into the candle" },
      { name: "Lash Lift & Tint", price: "$89.99", duration: "60 min", description: "Lash Lift enhances your natural lashes with a beautiful semi-permanent curl & tint that stays for weeks" },
    ],
  },
  {
    id: "hair",
    label: "Hair Removal",
    description: "Professional hair removal services using sugar, wax, threading, and electrolysis techniques.",
    services: [
      { name: "Lip, Chin or Sideburns", price: "$20.00", duration: "15 min+", description: "Sugar, Wax or Threading — gentle and effective facial hair removal" },
      { name: "Brows", price: "$23.00", duration: "15 min+", description: "Sugar, Wax or Threading — precise brow shaping and definition" },
      { name: "Full Face", price: "$45.00", duration: "15 min+", description: "Sugar, Wax or Threading — complete facial hair removal" },
      { name: "Under Arms", price: "$23.00", duration: "15 min+", description: "Sugar or Wax — smooth underarm hair removal" },
      { name: "Full Arms", price: "$56.00", duration: "15 min+", description: "Sugar or Wax — complete arm hair removal" },
      { name: "Full Legs", price: "$77.00", duration: "15 min+", description: "Sugar or Wax — full leg hair removal for silky smooth skin" },
      { name: "Bikini Line", price: "$30.00", duration: "15 min+", description: "Sugar or Wax — clean bikini line definition" },
      { name: "Brazilian", price: "$53.00", duration: "15 min+", description: "Sugar or Wax — complete Brazilian hair removal" },
      { name: "Electrolysis (15 min)", price: "$45.00", duration: "15 min", description: "Permanent hair removal — precise electrolysis treatment" },
      { name: "Electrolysis (30 min)", price: "$55.00", duration: "30 min", description: "Permanent hair removal — extended electrolysis session" },
      { name: "Electrolysis (45 min)", price: "$75.00", duration: "45 min", description: "Permanent hair removal — comprehensive electrolysis treatment" },
    ],
  },
];

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState("facials");
  const { openBooking } = useBooking();

  const activeCategory = serviceCategories.find((c) => c.id === activeTab)!;

  return (
    <section id="services" className="py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-12 reveal">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-10 bg-[oklch(0.72_0.1_75)]" />
            <span className="font-body text-xs tracking-[0.3em] uppercase text-[oklch(0.62_0.09_15)] font-500">
              What We Offer
            </span>
            <div className="h-px w-10 bg-[oklch(0.72_0.1_75)]" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-400 text-[oklch(0.22_0.015_55)] leading-tight">
            Our Services
          </h2>
          <p className="font-body text-base text-[oklch(0.52_0.02_55)] mt-4 max-w-xl mx-auto">
            Carefully selected, rigorously tested treatments that deliver reliable, sustainable results.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 reveal">
          {serviceCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`font-body text-sm px-4 py-2 rounded-full transition-all duration-300 ${
                activeTab === cat.id
                  ? "bg-[oklch(0.62_0.09_15)] text-white shadow-sm"
                  : "bg-[oklch(0.96_0.008_85)] text-[oklch(0.45_0.015_55)] hover:bg-[oklch(0.93_0.015_15)] hover:text-[oklch(0.62_0.09_15)]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Category Description */}
        <div className="max-w-2xl mx-auto text-center mb-10 reveal">
          <p className="font-body text-sm text-[oklch(0.52_0.02_55)] leading-relaxed italic">
            {activeCategory.description}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 reveal">
          {activeCategory.services.map((service, index) => (
            <div
              key={service.name}
              className="group bg-[oklch(0.985_0.008_85)] rounded-2xl p-5 hover:bg-white hover:shadow-md transition-all duration-300 border border-[oklch(0.93_0.01_75)] hover:border-[oklch(0.88_0.04_15)] cursor-pointer"
              style={{ animationDelay: `${index * 0.05}s` }}
              onClick={() => openBooking(service.name)}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-display text-base font-500 text-[oklch(0.22_0.015_55)] group-hover:text-[oklch(0.62_0.09_15)] transition-colors leading-tight pr-2">
                  {service.name}
                </h3>
                <span className="font-body text-base font-700 text-[oklch(0.62_0.09_15)] whitespace-nowrap">
                  {service.price}
                </span>
              </div>
              <p className="font-body text-xs text-[oklch(0.55_0.015_55)] leading-relaxed mb-3">
                {service.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[oklch(0.65_0.02_145)]">
                  <Clock size={12} />
                  <span className="font-body text-xs font-500">{service.duration}</span>
                </div>
                <div className="text-[oklch(0.62_0.09_15)] opacity-0 group-hover:opacity-100 transition-opacity">
                  <CalendarDays size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Book CTA */}
        <div className="text-center mt-12 reveal">
          <button
            onClick={() => openBooking("General Service Inquiry")}
            className="inline-flex items-center gap-2 font-body text-sm font-600 px-8 py-4 rounded-full bg-[oklch(0.62_0.09_15)] text-white hover:bg-[oklch(0.55_0.09_15)] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            Book Any Service Online
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
