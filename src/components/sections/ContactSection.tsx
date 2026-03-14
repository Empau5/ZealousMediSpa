/*
 * DESIGN: Modern Botanical Luxury
 * Contact: Split layout — info left, form right
 * Warm ivory background, sage green accents, gold details
 */

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from "lucide-react";

const hours = [
  { day: "Monday", time: "10:00 am – 5:00 pm" },
  { day: "Tuesday", time: "10:00 am – 6:00 pm" },
  { day: "Wednesday", time: "10:00 am – 8:00 pm" },
  { day: "Thursday", time: "10:00 am – 6:00 pm" },
  { day: "Friday", time: "10:00 am – 5:00 pm" },
  { day: "Saturday", time: "9:00 am – 3:00 pm" },
  { day: "Sunday", time: "Closed" },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ firstName: "", lastName: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-[oklch(0.985_0.008_85)]">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-10 bg-[oklch(0.72_0.1_75)]" />
            <span className="font-body text-xs tracking-[0.3em] uppercase text-[oklch(0.62_0.09_15)] font-500">
              Get In Touch
            </span>
            <div className="h-px w-10 bg-[oklch(0.72_0.1_75)]" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-400 text-[oklch(0.22_0.015_55)] leading-tight">
            Contact Us
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Contact Info */}
          <div className="reveal space-y-8">
            {/* Contact Details */}
            <div className="space-y-4">
              <a
                href="tel:2044153159"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-[oklch(0.96_0.015_15)] flex items-center justify-center flex-shrink-0 group-hover:bg-[oklch(0.62_0.09_15)] transition-colors">
                  <Phone size={18} className="text-[oklch(0.62_0.09_15)] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="font-body text-xs text-[oklch(0.65_0.02_55)] uppercase tracking-wider mb-0.5">Phone</div>
                  <div className="font-body text-base font-600 text-[oklch(0.22_0.015_55)] group-hover:text-[oklch(0.62_0.09_15)] transition-colors">
                    (204) 415-3159
                  </div>
                </div>
              </a>

              <a
                href="mailto:medispazealous@gmail.com"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-[oklch(0.96_0.015_15)] flex items-center justify-center flex-shrink-0 group-hover:bg-[oklch(0.62_0.09_15)] transition-colors">
                  <Mail size={18} className="text-[oklch(0.62_0.09_15)] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="font-body text-xs text-[oklch(0.65_0.02_55)] uppercase tracking-wider mb-0.5">Email</div>
                  <div className="font-body text-base font-600 text-[oklch(0.22_0.015_55)] group-hover:text-[oklch(0.62_0.09_15)] transition-colors">
                    medispazealous@gmail.com
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[oklch(0.96_0.015_15)] flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-[oklch(0.62_0.09_15)]" />
                </div>
                <div>
                  <div className="font-body text-xs text-[oklch(0.65_0.02_55)] uppercase tracking-wider mb-0.5">Address</div>
                  <div className="font-body text-base font-600 text-[oklch(0.22_0.015_55)]">
                    390 Provencher Blvd Ste K
                  </div>
                  <div className="font-body text-sm text-[oklch(0.52_0.02_55)]">
                    Winnipeg, MB R2H 0H1
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/zealousmedispa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[oklch(0.96_0.015_15)] flex items-center justify-center hover:bg-[oklch(0.62_0.09_15)] transition-colors group"
              >
                <Facebook size={16} className="text-[oklch(0.62_0.09_15)] group-hover:text-white transition-colors" />
              </a>
              <a
                href="https://www.instagram.com/zealousmedispa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[oklch(0.96_0.015_15)] flex items-center justify-center hover:bg-[oklch(0.62_0.09_15)] transition-colors group"
              >
                <Instagram size={16} className="text-[oklch(0.62_0.09_15)] group-hover:text-white transition-colors" />
              </a>
              <span className="font-body text-sm text-[oklch(0.52_0.02_55)]">Follow us for updates & specials</span>
            </div>

            {/* Opening Hours */}
            <div className="bg-white rounded-2xl p-6 border border-[oklch(0.93_0.01_75)]">
              <div className="flex items-center gap-3 mb-5">
                <Clock size={16} className="text-[oklch(0.62_0.09_15)]" />
                <h3 className="font-display text-lg font-500 text-[oklch(0.22_0.015_55)]">Opening Hours</h3>
              </div>
              <div className="space-y-2">
                {hours.map((item) => (
                  <div key={item.day} className="flex justify-between items-center py-1.5 border-b border-[oklch(0.95_0.008_85)] last:border-0">
                    <span className="font-body text-sm text-[oklch(0.45_0.015_55)] font-500">{item.day}</span>
                    <span className={`font-body text-sm ${item.time === "Closed" ? "text-[oklch(0.65_0.02_55)]" : "text-[oklch(0.22_0.015_55)] font-600"}`}>
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="reveal">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-[oklch(0.93_0.01_75)]">
              <h3 className="font-display text-2xl font-500 text-[oklch(0.22_0.015_55)] mb-2">
                Send Us a Message
              </h3>
              <p className="font-body text-sm text-[oklch(0.52_0.02_55)] mb-6">
                Have a question or want to book a free consultation? We'd love to hear from you.
              </p>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[oklch(0.96_0.015_15)] flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">✓</span>
                  </div>
                  <h4 className="font-display text-xl font-500 text-[oklch(0.22_0.015_55)] mb-2">
                    Thank you!
                  </h4>
                  <p className="font-body text-sm text-[oklch(0.52_0.02_55)]">
                    We'll get back to you as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="font-body text-xs font-600 text-[oklch(0.45_0.015_55)] uppercase tracking-wider block mb-1.5">
                        First Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="w-full font-body text-sm px-4 py-3 rounded-xl border border-[oklch(0.9_0.015_75)] bg-[oklch(0.985_0.008_85)] text-[oklch(0.22_0.015_55)] placeholder:text-[oklch(0.75_0.01_55)] focus:outline-none focus:border-[oklch(0.62_0.09_15)] focus:ring-1 focus:ring-[oklch(0.62_0.09_15)] transition-colors"
                        placeholder="Jane"
                      />
                    </div>
                    <div>
                      <label className="font-body text-xs font-600 text-[oklch(0.45_0.015_55)] uppercase tracking-wider block mb-1.5">
                        Last Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="w-full font-body text-sm px-4 py-3 rounded-xl border border-[oklch(0.9_0.015_75)] bg-[oklch(0.985_0.008_85)] text-[oklch(0.22_0.015_55)] placeholder:text-[oklch(0.75_0.01_55)] focus:outline-none focus:border-[oklch(0.62_0.09_15)] focus:ring-1 focus:ring-[oklch(0.62_0.09_15)] transition-colors"
                        placeholder="Doe"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-body text-xs font-600 text-[oklch(0.45_0.015_55)] uppercase tracking-wider block mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full font-body text-sm px-4 py-3 rounded-xl border border-[oklch(0.9_0.015_75)] bg-[oklch(0.985_0.008_85)] text-[oklch(0.22_0.015_55)] placeholder:text-[oklch(0.75_0.01_55)] focus:outline-none focus:border-[oklch(0.62_0.09_15)] focus:ring-1 focus:ring-[oklch(0.62_0.09_15)] transition-colors"
                      placeholder="jane@example.com"
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs font-600 text-[oklch(0.45_0.015_55)] uppercase tracking-wider block mb-1.5">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full font-body text-sm px-4 py-3 rounded-xl border border-[oklch(0.9_0.015_75)] bg-[oklch(0.985_0.008_85)] text-[oklch(0.22_0.015_55)] placeholder:text-[oklch(0.75_0.01_55)] focus:outline-none focus:border-[oklch(0.62_0.09_15)] focus:ring-1 focus:ring-[oklch(0.62_0.09_15)] transition-colors resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full font-body text-sm font-600 py-4 rounded-xl bg-[oklch(0.62_0.09_15)] text-white hover:bg-[oklch(0.55_0.09_15)] transition-all duration-300 shadow-sm hover:shadow-md tracking-wide"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Cancellation Policy Note */}
            <div className="mt-6 p-5 bg-[oklch(0.96_0.008_85)] rounded-2xl border border-[oklch(0.9_0.015_75)]">
              <h4 className="font-display text-sm font-600 text-[oklch(0.35_0.015_55)] mb-2">
                24-Hour Cancellation Policy
              </h4>
              <p className="font-body text-xs text-[oklch(0.55_0.015_55)] leading-relaxed">
                Failure to give proper notice before any missed appointment will result in a fee of 50% of the service(s) booked. We do not offer refunds. We reserve the right to request a deposit for any appointment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
