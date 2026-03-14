import { X, Calendar, Clock, User, Phone, Mail, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useBooking } from "../contexts/BookingContext";

export default function BookingModal() {
  const { isOpen, closeBooking, selectedService } = useBooking();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  const nextStep = () => setStep(step + 1);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg bg-[oklch(0.985_0.008_85)] rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <button
          onClick={closeBooking}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/5 transition-colors"
        >
          <X className="w-6 h-6 text-[oklch(0.22_0.015_55)]" />
        </button>

        <div className="p-8">
          {step === 1 && (
            <div className="animate-in slide-in-from-right-4 duration-300">
              <h2 className="font-display text-3xl font-500 text-[oklch(0.22_0.015_55)] mb-2">Book an Appointment</h2>
              <p className="font-body text-[oklch(0.52_0.02_55)] mb-8">
                {selectedService ? `You're booking: ${selectedService}` : "Select a date and time for your visit."}
              </p>

              <div className="space-y-4">
                <div>
                  <label className="block font-body text-sm font-600 text-[oklch(0.22_0.015_55)] mb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> Select Date
                  </label>
                  <input
                    type="date"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[oklch(0.9_0.015_75)] bg-white font-body text-[oklch(0.22_0.015_55)] focus:ring-2 focus:ring-[oklch(0.62_0.09_15)] focus:border-transparent outline-none transition-all"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block font-body text-sm font-600 text-[oklch(0.22_0.015_55)] mb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4" /> Select Time
                  </label>
                  <select
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[oklch(0.9_0.015_75)] bg-white font-body text-[oklch(0.22_0.015_55)] focus:ring-2 focus:ring-[oklch(0.62_0.09_15)] focus:border-transparent outline-none transition-all"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  >
                    <option value="">Choose a time...</option>
                    <option value="09:00">9:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="13:00">1:00 PM</option>
                    <option value="14:00">2:00 PM</option>
                    <option value="15:00">3:00 PM</option>
                  </select>
                </div>
                <button
                  onClick={nextStep}
                  disabled={!formData.date || !formData.time}
                  className="w-full mt-6 py-4 rounded-xl bg-[oklch(0.62_0.09_15)] text-white font-body font-600 hover:bg-[oklch(0.55_0.09_15)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="animate-in slide-in-from-right-4 duration-300">
              <h2 className="font-display text-3xl font-500 text-[oklch(0.22_0.015_55)] mb-2">Your Details</h2>
              <p className="font-body text-[oklch(0.52_0.02_55)] mb-8">We'll send a confirmation to your email.</p>

              <div className="space-y-4">
                <div>
                  <label className="block font-body text-sm font-600 text-[oklch(0.22_0.015_55)] mb-2 flex items-center gap-2">
                    <User className="w-4 h-4" /> Full Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[oklch(0.9_0.015_75)] bg-white font-body text-[oklch(0.22_0.015_55)] focus:ring-2 focus:ring-[oklch(0.62_0.09_15)] focus:border-transparent outline-none transition-all"
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block font-body text-sm font-600 text-[oklch(0.22_0.015_55)] mb-2 flex items-center gap-2">
                    <Mail className="w-4 h-4" /> Email Address
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[oklch(0.9_0.015_75)] bg-white font-body text-[oklch(0.22_0.015_55)] focus:ring-2 focus:ring-[oklch(0.62_0.09_15)] focus:border-transparent outline-none transition-all"
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block font-body text-sm font-600 text-[oklch(0.22_0.015_55)] mb-2 flex items-center gap-2">
                    <Phone className="w-4 h-4" /> Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[oklch(0.9_0.015_75)] bg-white font-body text-[oklch(0.22_0.015_55)] focus:ring-2 focus:ring-[oklch(0.62_0.09_15)] focus:border-transparent outline-none transition-all"
                    placeholder="(204) 555-0123"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="flex gap-4 mt-6">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 py-4 rounded-xl border border-[oklch(0.9_0.015_75)] text-[oklch(0.22_0.015_55)] font-body font-600 hover:bg-black/5 transition-all"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-[2] py-4 rounded-xl bg-[oklch(0.62_0.09_15)] text-white font-body font-600 hover:bg-[oklch(0.55_0.09_15)] transition-all shadow-lg shadow-[oklch(0.62_0.09_15)]/20"
                  >
                    Confirm Booking
                  </button>
                </div>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="text-center py-8 animate-in zoom-in-95 duration-500">
              <div className="w-20 h-20 bg-[oklch(0.88_0.04_145)] rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-[oklch(0.28_0.04_145)]" />
              </div>
              <h2 className="font-display text-3xl font-500 text-[oklch(0.22_0.015_55)] mb-2">Booking Confirmed!</h2>
              <p className="font-body text-[oklch(0.52_0.02_55)] mb-8">
                Thank you, {formData.name}. Your appointment for {selectedService || "a treatment"} on {formData.date} at {formData.time} is scheduled.
              </p>
              <button
                onClick={closeBooking}
                className="w-full py-4 rounded-xl border border-[oklch(0.9_0.015_75)] text-[oklch(0.22_0.015_55)] font-body font-600 hover:bg-black/5 transition-all"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
