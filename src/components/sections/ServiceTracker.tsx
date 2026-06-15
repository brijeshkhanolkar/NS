"use client";
import { useState, useRef, useEffect } from "react";
import { CheckCircle2, Circle, Clock, MapPin, Star, Zap } from "lucide-react";

const STEPS = [
  { icon: CheckCircle2, label: "Booking Confirmed", desc: "Your booking has been received and confirmed.", color: "#34d399", done: true },
  { icon: CheckCircle2, label: "Professional Assigned", desc: "We've matched you with the best available expert.", color: "#00D4FF", done: true },
  { icon: MapPin, label: "On The Way", desc: "Your professional is en-route to your location.", color: "#D4AF37", active: true },
  { icon: Zap, label: "Service Started", desc: "The professional has arrived and begun work.", color: "#a78bfa", done: false },
  { icon: Star, label: "Service Completed", desc: "Job done! Rate your experience.", color: "#f97316", done: false },
];

export function ServiceTracker() {
  const [activeStep, setActiveStep] = useState(2);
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

  // Demo: cycle through steps
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % STEPS.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={sectionRef} className="py-32 relative" style={{ background: "var(--bg-secondary)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)" }} />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="section-tag justify-center">
            <Clock size={10} />
            Live Service Tracker
          </div>
          <h2 className="section-title">
            Track Your Service<br />
            <span className="gradient-text">In Real Time</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Know exactly what&apos;s happening with your booking at every step of the journey.
          </p>
        </div>

        <div className={`transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div
            className="max-w-2xl mx-auto rounded-3xl p-8 md:p-12"
            style={{
              background: "var(--card-bg)",
              border: "1px solid var(--border)",
              boxShadow: "0 40px 80px rgba(0,0,0,0.3)",
            }}
          >
            {/* Mock booking info */}
            <div
              className="flex items-center justify-between mb-10 p-4 rounded-xl"
              style={{ background: "rgba(212,175,55,0.05)", border: "1px solid rgba(212,175,55,0.15)" }}
            >
              <div>
                <div className="font-semibold text-sm">AC Maintenance</div>
                <div className="text-xs mt-0.5" style={{ color: "var(--text-gray)" }}>Booking #NSG-2024-1587</div>
              </div>
              <div className="text-right">
                <div className="text-xs" style={{ color: "var(--text-gray)" }}>Professional</div>
                <div className="font-semibold text-sm" style={{ color: "var(--gold)" }}>Rajesh Kumar</div>
              </div>
            </div>

            {/* Timeline */}
            <div className="relative">
              {STEPS.map((step, i) => {
                const Icon = step.icon;
                const isActive = i === activeStep;
                const isDone = i < activeStep;
                return (
                  <div key={step.label} className="flex gap-5 relative">
                    {/* Connector line */}
                    {i < STEPS.length - 1 && (
                      <div
                        className="absolute left-5 top-10 w-0.5 transition-all duration-500"
                        style={{
                          height: "60px",
                          background: isDone
                            ? `linear-gradient(to bottom, ${step.color}, ${STEPS[i + 1].color}50)`
                            : "rgba(255,255,255,0.08)",
                        }}
                      />
                    )}

                    {/* Icon */}
                    <div
                      className="relative w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500"
                      style={{
                        background: isDone || isActive ? `${step.color}20` : "rgba(255,255,255,0.05)",
                        border: `2px solid ${isDone || isActive ? step.color : "rgba(255,255,255,0.1)"}`,
                        boxShadow: isActive ? `0 0 20px ${step.color}60` : "none",
                      }}
                    >
                      <Icon
                        size={16}
                        style={{ color: isDone || isActive ? step.color : "var(--text-gray)" }}
                      />
                      {isActive && (
                        <span
                          className="absolute inset-0 rounded-full animate-ping"
                          style={{ background: `${step.color}30` }}
                        />
                      )}
                    </div>

                    {/* Content */}
                    <div className="pb-8 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="font-semibold text-sm transition-colors"
                          style={{ color: isDone || isActive ? "#fff" : "var(--text-gray)" }}
                        >
                          {step.label}
                        </span>
                        {isActive && (
                          <span
                            className="px-2 py-0.5 rounded-full text-xs font-semibold"
                            style={{ background: `${step.color}20`, color: step.color }}
                          >
                            Live
                          </span>
                        )}
                        {isDone && (
                          <CheckCircle2 size={12} style={{ color: step.color }} />
                        )}
                      </div>
                      <p className="text-xs" style={{ color: "var(--text-gray)" }}>{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
