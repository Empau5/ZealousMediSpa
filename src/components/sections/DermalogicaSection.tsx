/*
 * DESIGN: Modern Botanical Luxury
 * Dermalogica Banner: Dark botanical background, white text, gold accents
 * Horizontal scrolling marquee for trust signals
 */

const PRODUCTS_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663427286775/jdUZYQDckqgBNCuZnMjLNU/spa-products-RpCjrCdeppzL8Xxs2sVUVC.webp";

const trustSignals = [
  "Dermalogica Experts",
  "20+ Years Experience",
  "Cruelty-Free",
  "Gluten-Free",
  "Vegan Certified",
  "Clean Since 1986",
  "FSC Certified",
  "Non-Surgical Specialists",
];

export default function DermalogicaSection() {
  return (
    <>
      {/* Trust Signals Marquee */}
      <div className="bg-[oklch(0.22_0.015_55)] py-4 overflow-hidden">
        <div className="flex gap-8 animate-[marquee_25s_linear_infinite] whitespace-nowrap">
          {[...trustSignals, ...trustSignals, ...trustSignals].map((signal, i) => (
            <span key={i} className="flex items-center gap-3 font-body text-xs tracking-[0.2em] uppercase text-white/70">
              <span className="w-1 h-1 rounded-full bg-[oklch(0.62_0.09_15)]" />
              {signal}
            </span>
          ))}
        </div>
      </div>

      {/* Dermalogica Partnership Section */}
      <section className="py-24 lg:py-32 bg-[oklch(0.22_0.015_55)] relative overflow-hidden">
        {/* Background image with overlay */}
        <div
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{ backgroundImage: `url(${PRODUCTS_IMAGE})` }}
        />

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text */}
            <div className="reveal">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-10 bg-[oklch(0.72_0.1_75)]" />
                <span className="font-body text-xs tracking-[0.3em] uppercase text-[oklch(0.72_0.1_75)] font-500">
                  Our Partnership
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-400 text-white leading-tight mb-6">
                Powered by
                <span className="block italic text-[oklch(0.82_0.08_75)]">Dermalogica</span>
              </h2>
              <p className="font-body text-base text-white/70 leading-relaxed mb-4">
                Professional-grade skin care since 1986. Dermalogica is the number one choice of skin care professionals worldwide. We offer professional-grade skin care education, products, and services.
              </p>
              <p className="font-body text-base text-white/70 leading-relaxed mb-8">
                Three of our senior staff are certified <strong className="text-white">Dermalogica Experts</strong> — the highest level of professional recognition in the industry.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Cruelty-Free", desc: "Certified & verified" },
                  { label: "Clean Formulas", desc: "No parabens, no microplastics" },
                  { label: "Vegan", desc: "100% plant-based formulas" },
                  { label: "Sustainable", desc: "FSC certified packaging" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.62_0.09_15)] mt-2 flex-shrink-0" />
                    <div>
                      <div className="font-body text-sm font-600 text-white">{item.label}</div>
                      <div className="font-body text-xs text-white/50">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="reveal">
              <div className="relative rounded-2xl overflow-hidden aspect-square max-w-md mx-auto">
                <img
                  src={PRODUCTS_IMAGE}
                  alt="Premium Dermalogica skincare products"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.22_0.015_55)]/40 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>
    </>
  );
}
