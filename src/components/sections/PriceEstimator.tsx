"use client";
import { useState, useRef, useEffect } from "react";
import { Calculator, ChevronDown } from "lucide-react";

const SERVICES = [
  { label: "AC Installation", base: 3500 },
  { label: "AC Repair", base: 800 },
  { label: "AC Maintenance", base: 600 },
  { label: "AC Gas Refilling", base: 1500 },
  { label: "Plumbing Service", base: 700 },
  { label: "Electrician", base: 600 },
  { label: "Home Deep Cleaning", base: 2000 },
  { label: "Sofa Cleaning", base: 800 },
  { label: "Kitchen Cleaning", base: 1200 },
  { label: "Bathroom Cleaning", base: 500 },
  { label: "Car Wash", base: 400 },
  { label: "Car Detailing", base: 3000 },
];

const SIZES = [
  { label: "Studio / 1BHK", multiplier: 1 },
  { label: "2BHK", multiplier: 1.4 },
  { label: "3BHK", multiplier: 1.8 },
  { label: "4BHK / Villa", multiplier: 2.4 },
  { label: "Commercial", multiplier: 3 },
];

const URGENCIES = [
  { label: "Flexible (3-5 days)", multiplier: 1 },
  { label: "This Week", multiplier: 1.1 },
  { label: "Tomorrow", multiplier: 1.25 },
  { label: "Same Day", multiplier: 1.5 },
];

export function PriceEstimator() {
  const [service, setService] = useState(0);
  const [size, setSize] = useState(0);
  const [urgency, setUrgency] = useState(0);
  const [calculated, setCalculated] = useState(false);
  const [animating, setAnimating] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const estimate = Math.round(
    SERVICES[service].base * SIZES[size].multiplier * URGENCIES[urgency].multiplier
  );

  const handleCalculate = () => {
    setAnimating(true);
    setTimeout(() => {
      setCalculated(true);
      setAnimating(false);
    }, 600);
  };

  return (
    <section id="estimator" ref={sectionRef} className="py-32 relative" style={{ background: "var(--bg-primary)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(212,175,55,0.05) 0%, transparent 70%)" }} />
      </div>

      <div className="max-w-5xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="section-tag justify-center">
            <Calculator size={10} />
            Instant Price Estimator
          </div>
          <h2 className="section-title">
            Know Your Price<br />
            <span className="gradient-text">Before You Book</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Get an instant estimate in seconds. No hidden fees, no surprises.
          </p>
        </div>

        <div
          className={`rounded-3xl p-8 md:p-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{
            background: "var(--card-bg)",
            border: "1px solid var(--border)",
            boxShadow: "0 40px 80px rgba(0,0,0,0.3)",
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Service */}
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: "var(--gold)" }}>
                Service Type
              </label>
              <div className="relative">
                <select
                  value={service}
                  onChange={(e) => { setService(Number(e.target.value)); setCalculated(false); }}
                  className="w-full appearance-none px-4 py-3 rounded-xl text-sm outline-none transition-all cursor-pointer"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "#fff",
                  }}
                >
                  {SERVICES.map((s, i) => (
                    <option key={s.label} value={i} style={{ background: "#111" }}>{s.label}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-gray)" }} />
              </div>
            </div>

            {/* Property Size */}
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: "var(--gold)" }}>
                Property Size
              </label>
              <div className="relative">
                <select
                  value={size}
                  onChange={(e) => { setSize(Number(e.target.value)); setCalculated(false); }}
                  className="w-full appearance-none px-4 py-3 rounded-xl text-sm outline-none transition-all cursor-pointer"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "#fff",
                  }}
                >
                  {SIZES.map((s, i) => (
                    <option key={s.label} value={i} style={{ background: "#111" }}>{s.label}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-gray)" }} />
              </div>
            </div>

            {/* Urgency */}
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: "var(--gold)" }}>
                Urgency Level
              </label>
              <div className="relative">
                <select
                  value={urgency}
                  onChange={(e) => { setUrgency(Number(e.target.value)); setCalculated(false); }}
                  className="w-full appearance-none px-4 py-3 rounded-xl text-sm outline-none transition-all cursor-pointer"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "#fff",
                  }}
                >
                  {URGENCIES.map((u, i) => (
                    <option key={u.label} value={i} style={{ background: "#111" }}>{u.label}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-gray)" }} />
              </div>
            </div>
          </div>

          {/* Calculate Button */}
          <div className="text-center mb-8">
            <button
              onClick={handleCalculate}
              className="btn-primary"
              style={{ minWidth: "200px" }}
            >
              {animating ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  Calculating...
                </span>
              ) : "Get Instant Estimate"}
            </button>
          </div>

          {/* Result */}
          {calculated && (
            <div
              className="text-center p-8 rounded-2xl"
              style={{
                background: "rgba(212,175,55,0.06)",
                border: "1px solid rgba(212,175,55,0.3)",
                animation: "fadeInUp 0.4s ease",
              }}
            >
              <div className="text-sm mb-2" style={{ color: "var(--text-gray)" }}>Estimated Price</div>
              <div className="font-black mb-1 gradient-text-gold" style={{ fontSize: "clamp(40px, 6vw, 72px)" }}>
                ₹{estimate.toLocaleString("en-IN")}
              </div>
              <div className="text-sm mb-6" style={{ color: "var(--text-gray)" }}>
                for {SERVICES[service].label} · {SIZES[size].label} · {URGENCIES[urgency].label}
              </div>
              <p className="text-xs mb-6" style={{ color: "var(--text-gray)" }}>
                * Final price confirmed after professional assessment. Includes labour and standard materials.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href="#booking" className="btn-primary">Book This Service</a>
                <a href="tel:+919999999999" className="btn-secondary">Call for Custom Quote</a>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
