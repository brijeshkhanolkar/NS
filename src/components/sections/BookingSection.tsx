"use client";
import { useState, useRef, useEffect } from "react";
import { Calendar, Clock, MapPin, CreditCard, CheckCircle, ChevronRight, ArrowLeft, Wind, Droplets, Plug, Sparkles, Sofa, UtensilsCrossed, Bath, Car } from "lucide-react";

const SERVICES_LIST = [
  { icon: Wind, label: "AC Services", color: "#00D4FF", sub: ["Installation", "Repair", "Maintenance", "Gas Refilling"] },
  { icon: Droplets, label: "Plumbing", color: "#60a5fa", sub: ["Leak Repair", "Pipe Install", "Bathroom Fixtures"] },
  { icon: Plug, label: "Electrical", color: "#fbbf24", sub: ["Wiring", "Fan Install", "Switchboard"] },
  { icon: Sparkles, label: "Deep Cleaning", color: "#a78bfa", sub: ["Full Home", "Move-in/out"] },
  { icon: Sofa, label: "Sofa Cleaning", color: "#f97316", sub: ["Fabric", "Leather", "Stain Removal"] },
  { icon: UtensilsCrossed, label: "Kitchen Cleaning", color: "#D4AF37", sub: ["Deep Clean", "Chimney", "Appliances"] },
  { icon: Bath, label: "Bathroom Cleaning", color: "#34d399", sub: ["Full Clean", "Tile & Grout"] },
  { icon: Car, label: "Car Wash", color: "#f43f5e", sub: ["Basic Wash", "Interior", "Full Detailing"] },
];

const TIMES = ["08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM"];

const STEP_LABELS = ["Service", "Date", "Time", "Address", "Payment", "Confirmed"];
const STEP_ICONS = [Sparkles, Calendar, Clock, MapPin, CreditCard, CheckCircle];

export function BookingSection() {
  const [step, setStep] = useState(0);
  const [service, setService] = useState<number | null>(null);
  const [subService, setSubService] = useState<number | null>(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState<string | null>(null);
  const [address, setAddress] = useState({ line1: "", city: "", pincode: "" });
  const [payment, setPayment] = useState<"online" | "cash" | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const canNext = () => {
    if (step === 0) return service !== null && subService !== null;
    if (step === 1) return !!date;
    if (step === 2) return !!time;
    if (step === 3) return !!address.line1 && !!address.city && !!name && !!phone;
    if (step === 4) return !!payment;
    return true;
  };

  const next = () => { if (canNext()) setStep((s) => Math.min(s + 1, 5)); };
  const back = () => setStep((s) => Math.max(s - 1, 0));

  // Get today + 30 days range for date picker
  const today = new Date().toISOString().split("T")[0];
  const maxDate = new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0];

  const selectedService = service !== null ? SERVICES_LIST[service] : null;

  return (
    <section id="booking" ref={sectionRef} className="py-32 relative" style={{ background: "var(--bg-primary)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,212,255,0.04) 0%, transparent 60%)" }} />
      </div>

      <div className="max-w-4xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="section-tag justify-center">
            <Calendar size={10} />
            Book a Service
          </div>
          <h2 className="section-title">
            Book in Minutes,<br />
            <span className="gradient-text">Done in Hours</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Simple, fast booking. Our professionals will be at your door when you need them.
          </p>
        </div>

        <div
          className={`rounded-3xl overflow-hidden transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ background: "var(--card-bg)", border: "1px solid var(--border)", boxShadow: "0 40px 100px rgba(0,0,0,0.4)" }}
        >
          {/* Progress Bar */}
          <div style={{ borderBottom: "1px solid var(--border)" }} className="px-8 py-6">
            <div className="flex items-center justify-between">
              {STEP_LABELS.map((label, i) => {
                const Icon = STEP_ICONS[i];
                const isDone = i < step;
                const isActive = i === step;
                return (
                  <div key={label} className="flex flex-col items-center gap-1.5 flex-1">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
                      style={{
                        background: isDone ? "var(--gold)" : isActive ? "rgba(212,175,55,0.2)" : "rgba(255,255,255,0.05)",
                        border: `2px solid ${isDone || isActive ? "var(--gold)" : "rgba(255,255,255,0.1)"}`,
                      }}
                    >
                      <Icon size={13} style={{ color: isDone ? "#000" : isActive ? "var(--gold)" : "var(--text-gray)" }} />
                    </div>
                    <span className="text-xs hidden sm:block" style={{ color: isActive ? "#fff" : "var(--text-gray)" }}>
                      {label}
                    </span>
                    {i < STEP_LABELS.length - 1 && (
                      <div
                        className="absolute"
                        style={{ display: "none" }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-4 h-1 rounded-full" style={{ background: "rgba(255,255,255,0.08)" }}>
              <div
                className="h-1 rounded-full transition-all duration-500"
                style={{ width: `${(step / 5) * 100}%`, background: "linear-gradient(90deg, var(--gold), var(--gold-light))" }}
              />
            </div>
          </div>

          {/* Step Content */}
          <div className="p-8 min-h-[380px]">
            {/* Step 0: Service */}
            {step === 0 && (
              <div>
                <h3 className="font-bold text-xl mb-6">Select Your Service</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                  {SERVICES_LIST.map((s, i) => {
                    const Icon = s.icon;
                    return (
                      <button
                        key={s.label}
                        onClick={() => { setService(i); setSubService(null); }}
                        className="p-4 rounded-xl text-left transition-all duration-200"
                        style={{
                          background: service === i ? `${s.color}15` : "rgba(255,255,255,0.04)",
                          border: `1px solid ${service === i ? s.color + "60" : "rgba(255,255,255,0.08)"}`,
                          transform: service === i ? "scale(1.02)" : "scale(1)",
                        }}
                      >
                        <Icon size={20} style={{ color: s.color }} className="mb-2" />
                        <div className="text-xs font-semibold">{s.label}</div>
                      </button>
                    );
                  })}
                </div>
                {selectedService && (
                  <div>
                    <p className="text-sm mb-3" style={{ color: "var(--text-gray)" }}>Select sub-service:</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedService.sub.map((sub, i) => (
                        <button
                          key={sub}
                          onClick={() => setSubService(i)}
                          className="px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200"
                          style={{
                            background: subService === i ? selectedService.color : "rgba(255,255,255,0.06)",
                            color: subService === i ? "#000" : "var(--text-gray)",
                            border: `1px solid ${subService === i ? selectedService.color : "rgba(255,255,255,0.1)"}`,
                          }}
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 1: Date */}
            {step === 1 && (
              <div>
                <h3 className="font-bold text-xl mb-6">Choose Your Date</h3>
                <div className="max-w-sm">
                  <input
                    type="date"
                    min={today}
                    max={maxDate}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-5 py-4 rounded-xl text-base outline-none transition-all"
                    style={{
                      background: "rgba(255,255,255,0.07)",
                      border: `1px solid ${date ? "var(--gold)" : "rgba(255,255,255,0.1)"}`,
                      color: "#fff",
                      colorScheme: "dark",
                    }}
                  />
                  {date && (
                    <div className="mt-4 p-4 rounded-xl" style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)" }}>
                      <span className="text-sm" style={{ color: "var(--gold)" }}>
                        📅 {new Date(date).toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Step 2: Time */}
            {step === 2 && (
              <div>
                <h3 className="font-bold text-xl mb-6">Choose Your Time</h3>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {TIMES.map((t) => (
                    <button
                      key={t}
                      onClick={() => setTime(t)}
                      className="py-3 rounded-xl text-sm font-semibold transition-all duration-200"
                      style={{
                        background: time === t ? "var(--gold)" : "rgba(255,255,255,0.06)",
                        color: time === t ? "#000" : "var(--text-gray)",
                        border: `1px solid ${time === t ? "var(--gold)" : "rgba(255,255,255,0.1)"}`,
                        transform: time === t ? "scale(1.05)" : "scale(1)",
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Address */}
            {step === 3 && (
              <div>
                <h3 className="font-bold text-xl mb-6">Your Details & Address</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: "Full Name", key: "name", type: "text", placeholder: "Rahul Sharma", isTop: true },
                    { label: "Phone Number", key: "phone", type: "tel", placeholder: "+91 98765 43210", isTop: true },
                    { label: "Address Line", key: "line1", type: "text", placeholder: "Flat No, Building, Street", isTop: false },
                    { label: "City", key: "city", type: "text", placeholder: "Mumbai", isTop: false },
                    { label: "Pincode", key: "pincode", type: "text", placeholder: "400001", isTop: false },
                  ].map(({ label, key, type, placeholder, isTop }) => (
                    <div key={key} className={isTop && key === "name" ? "sm:col-span-1" : key === "line1" ? "sm:col-span-2" : ""}>
                      <label className="block text-xs font-semibold mb-2" style={{ color: "var(--text-gray)" }}>{label}</label>
                      <input
                        type={type}
                        placeholder={placeholder}
                        value={isTop ? (key === "name" ? name : phone) : address[key as keyof typeof address]}
                        onChange={(e) => isTop ? (key === "name" ? setName(e.target.value) : setPhone(e.target.value)) : setAddress((a) => ({ ...a, [key]: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                        style={{
                          background: "rgba(255,255,255,0.07)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          color: "#fff",
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Payment */}
            {step === 4 && (
              <div>
                <h3 className="font-bold text-xl mb-6">Payment Method</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {[
                    { key: "online", label: "Pay Online", desc: "UPI, Card, Net Banking via Razorpay", color: "var(--gold)" },
                    { key: "cash", label: "Pay on Service", desc: "Cash or UPI after service completion", color: "var(--accent)" },
                  ].map((opt) => (
                    <button
                      key={opt.key}
                      onClick={() => setPayment(opt.key as "online" | "cash")}
                      className="p-5 rounded-xl text-left transition-all duration-200"
                      style={{
                        background: payment === opt.key ? `${opt.color}12` : "rgba(255,255,255,0.04)",
                        border: `2px solid ${payment === opt.key ? opt.color : "rgba(255,255,255,0.08)"}`,
                      }}
                    >
                      <div className="font-semibold mb-1">{opt.label}</div>
                      <div className="text-sm" style={{ color: "var(--text-gray)" }}>{opt.desc}</div>
                    </button>
                  ))}
                </div>

                {/* Order Summary */}
                <div className="p-5 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <div className="text-sm font-semibold mb-3" style={{ color: "var(--gold)" }}>Order Summary</div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span style={{ color: "var(--text-gray)" }}>Service</span>
                      <span>{selectedService?.label}</span>
                    </div>
                    <div className="flex justify-between">
                      <span style={{ color: "var(--text-gray)" }}>Date & Time</span>
                      <span>{date} · {time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span style={{ color: "var(--text-gray)" }}>Location</span>
                      <span>{address.city || "—"}</span>
                    </div>
                    <div className="flex justify-between pt-2 font-bold" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                      <span>Estimated Total</span>
                      <span style={{ color: "var(--gold)" }}>₹800 – ₹2,500</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Confirmed */}
            {step === 5 && (
              <div className="text-center py-8">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{ background: "rgba(52,211,153,0.15)", border: "2px solid #34d399" }}
                >
                  <CheckCircle size={40} style={{ color: "#34d399" }} />
                </div>
                <h3 className="font-black text-2xl mb-2">Booking Confirmed! 🎉</h3>
                <p className="mb-6" style={{ color: "var(--text-gray)" }}>
                  Your booking has been received. A professional will be assigned within 30 minutes and you&apos;ll receive an SMS confirmation.
                </p>
                <div
                  className="inline-block px-6 py-3 rounded-xl mb-8 text-sm"
                  style={{ background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.3)", color: "#34d399" }}
                >
                  Booking Reference: #NSG-{Math.random().toString(36).substring(2, 8).toUpperCase()}
                </div>
                <div>
                  <button
                    onClick={() => { setStep(0); setService(null); setSubService(null); setDate(""); setTime(null); setPayment(null); }}
                    className="btn-secondary"
                  >
                    Book Another Service
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          {step < 5 && (
            <div className="px-8 py-5 flex items-center justify-between" style={{ borderTop: "1px solid var(--border)" }}>
              <button
                onClick={back}
                className="flex items-center gap-2 text-sm transition-all duration-200 hover:text-white"
                style={{ color: step === 0 ? "transparent" : "var(--text-gray)", pointerEvents: step === 0 ? "none" : "auto" }}
              >
                <ArrowLeft size={15} /> Back
              </button>
              <button
                onClick={next}
                disabled={!canNext()}
                className="btn-primary flex items-center gap-2"
                style={{
                  opacity: canNext() ? 1 : 0.4,
                  cursor: canNext() ? "pointer" : "not-allowed",
                  padding: "12px 28px",
                }}
              >
                {step === 4 ? "Confirm Booking" : "Continue"} <ChevronRight size={15} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
