/*
 * DESIGN: Modern Botanical Luxury
 * About: Asymmetric layout with image left, text right
 * Warm ivory background, sage green accents, gold decorative lines
 */

import { Leaf, Award, Heart, BookOpen } from "lucide-react";

const FACIAL_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663427286775/jdUZYQDckqgBNCuZnMjLNU/facial-treatment-RUSFiKzfUmvKcceTxkivHk.webp";

const values = [
  {
    icon: Heart,
    title: "Personalized Care",
    description: "We create highly customized regimens for every individual, because no two skin conditions are the same.",
  },
  {
    icon: BookOpen,
    title: "Rooted in Education",
    description: "Over 20 years of experience. Three of our senior staff are certified Dermalogica Experts.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "Certified cruelty-free, gluten-free, and vegan. Clean formulas since 1986, free of parabens & microplastics.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Our partnership with Dermalogica — the #1 choice of skin care professionals worldwide — ensures quality results.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-[oklch(0.985_0.008_85)]">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-10 bg-[oklch(0.72_0.1_75)]" />
            <span className="font-body text-xs tracking-[0.3em] uppercase text-[oklch(0.62_0.09_15)] font-500">
              Our Story
            </span>
            <div className="h-px w-10 bg-[oklch(0.72_0.1_75)]" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-400 text-[oklch(0.22_0.015_55)] leading-tight">
            Welcome to
            <span className="block italic text-[oklch(0.62_0.09_15)]">Zealous Medi Spa</span>
          </h2>
        </div>

        {/* Main Content: Asymmetric Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          {/* Image */}
          <div className="relative reveal">
            <div className="relative overflow-hidden rounded-2xl aspect-[3/4] max-w-md mx-auto lg:mx-0">
              <img
                src={FACIAL_IMAGE}
                alt="Luxurious facial treatment at Zealous Medi Spa"
                className="w-full h-full object-cover"
              />
              {/* Decorative frame */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-[oklch(0.82_0.08_75)] rounded-2xl -z-10" />
            </div>
            {/* Floating badge */}
            <div className="absolute top-6 -right-4 lg:-right-8 bg-white rounded-xl shadow-lg p-4 max-w-[140px] text-center">
              <div className="font-display text-3xl font-600 text-[oklch(0.62_0.09_15)]">20+</div>
              <div className="font-body text-xs text-[oklch(0.52_0.02_55)] leading-tight mt-1">
                Years of Excellence
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="reveal">
            <p className="font-body text-base lg:text-lg text-[oklch(0.35_0.015_55)] leading-relaxed mb-6">
              At Zealous Medi Spa we are dedicated to helping clients achieve their skincare and body care goals through <strong>advanced, non-invasive, non-surgical technologies</strong>. Our services are carefully selected, rigorously tested, and consistently deliver reliable, sustainable results.
            </p>
            <p className="font-body text-base lg:text-lg text-[oklch(0.35_0.015_55)] leading-relaxed mb-6">
              By staying at the forefront of innovation in facial and body treatments, we ensure every experience reflects our commitment to excellence. At Zealous, integrity is not just part of our name — it defines everything we do.
            </p>
            <p className="font-body text-base text-[oklch(0.35_0.015_55)] leading-relaxed mb-8">
              We use image crafting that looks at the total individual and creates a program based on your goals and needs. That is why our mission is <strong className="text-[oklch(0.62_0.09_15)]">Service, Value, Results</strong>.
            </p>
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-[oklch(0.72_0.1_75)]" />
              <span className="font-display text-lg italic text-[oklch(0.52_0.02_55)]">
                We tailor your birthday suit
              </span>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={value.title}
                className={`reveal bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 border border-[oklch(0.93_0.01_75)]`}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <div className="w-10 h-10 rounded-xl bg-[oklch(0.96_0.015_15)] flex items-center justify-center mb-4">
                  <Icon size={18} className="text-[oklch(0.62_0.09_15)]" />
                </div>
                <h3 className="font-display text-base font-600 text-[oklch(0.22_0.015_55)] mb-2">
                  {value.title}
                </h3>
                <p className="font-body text-sm text-[oklch(0.52_0.02_55)] leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
