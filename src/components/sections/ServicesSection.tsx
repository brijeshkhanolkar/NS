"use client";
import { useState, useRef, useEffect } from "react";
import {
  Wind, Wrench, Settings, Droplets, Plug, Sparkles,
  Sofa, UtensilsCrossed, Bath, Car, ShieldCheck, Zap,
} from "lucide-react";

const SERVICES = [
  {
    icon: Wind,
    title: "AC Services",
    color: "#00D4FF",
    items: ["Installation", "Repair", "Maintenance", "Gas Refilling"],
    desc: "Expert AC care keeping your space perfectly cool year-round.",
  },
  {
    icon: Droplets,
    title: "Plumbing",
    color: "#60a5fa",
    items: ["Leak Repairs", "Pipe Installation", "Bathroom Fixtures", "Emergency Fix"],
    desc: "Fast, reliable plumbing solutions for homes and businesses.",
  },
  {
    icon: Plug,
    title: "Electrician",
    color: "#fbbf24",
    items: ["Wiring", "Fan Installation", "Switchboards", "Safety Audit"],
    desc: "Certified electricians for safe, compliant electrical work.",
  },
  {
    icon: Sparkles,
    title: "Deep Cleaning",
    color: "#a78bfa",
    items: ["Home Cleaning", "Move-in/out", "Post-Construction", "Regular Plans"],
    desc: "Professional deep cleaning that transforms your living spaces.",
  },
  {
    icon: Sofa,
    title: "Sofa Cleaning",
    color: "#f97316",
    items: ["Fabric Sofas", "Leather Sofas", "Stain Removal", "Sanitization"],
    desc: "Restore your furniture to showroom-fresh condition.",
  },
  {
    icon: UtensilsCrossed,
    title: "Kitchen Cleaning",
    color: "#D4AF37",
    items: ["Deep Degrease", "Chimney Clean", "Cabinet Wipe", "Appliance Clean"],
    desc: "Thorough kitchen cleaning using professional-grade products.",
  },
  {
    icon: Bath,
    title: "Bathroom Cleaning",
    color: "#34d399",
    items: ["Tile & Grout", "Sanitization", "Fixture Polish", "Drain Cleaning"],
    desc: "Hygienic, deep-cleaned bathrooms done to hotel standards.",
  },
  {
    icon: Car,
    title: "Car Wash",
    color: "#f43f5e",
    items: ["Exterior Wash", "Interior Cleaning", "Premium Detailing", "Foam Wash"],
    desc: "Professional car care that keeps your vehicle looking its best.",
  },
];

export function ServicesSection() {
  const [activeCard, setActiveCard] = useState<number | null>(null);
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

  return (
    <section id="services" ref={sectionRef} className="py-32 relative" style={{ background: "var(--bg-primary)" }}>
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.5), transparent)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div
          className={`text-center mb-20 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="section-tag justify-center">
            <Sparkles size={10} />
            Our Premium Services
          </div>
          <h2 className="section-title">
            Everything Your Home<br />
            <span className="gradient-text">Deserves</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            From AC repairs to deep cleaning, our verified professionals handle every service
            with precision and care.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            const isActive = activeCard === i;
            return (
              <div
                key={service.title}
                className="service-card relative rounded-2xl p-6 cursor-pointer overflow-hidden"
                style={{
                  background: "var(--card-bg)",
                  border: "1px solid var(--border)",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  transitionDelay: `${i * 60}ms`,
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(30px)",
                }}
                onMouseEnter={() => setActiveCard(i)}
                onMouseLeave={() => setActiveCard(null)}
              >
                {/* Glow overlay */}
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-400 rounded-2xl"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${service.color}15 0%, transparent 70%)`,
                    opacity: isActive ? 1 : 0,
                  }}
                />

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300"
                  style={{
                    background: `${service.color}15`,
                    border: `1px solid ${service.color}30`,
                    boxShadow: isActive ? `0 0 20px ${service.color}40` : "none",
                    transform: isActive ? "scale(1.1)" : "scale(1)",
                  }}
                >
                  <Icon size={22} style={{ color: service.color }} />
                </div>

                <h3 className="font-bold text-lg mb-2">{service.title}</h3>
                <p className="text-sm mb-4" style={{ color: "var(--text-gray)" }}>{service.desc}</p>

                {/* Sub-items */}
                <ul className="space-y-1.5">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs" style={{ color: "var(--text-gray)" }}>
                      <span
                        className="w-1 h-1 rounded-full flex-shrink-0"
                        style={{ background: service.color }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                {/* Book CTA */}
                <a
                  href="#booking"
                  className="mt-5 flex items-center gap-1 text-xs font-semibold transition-all duration-200"
                  style={{
                    color: isActive ? service.color : "var(--text-gray)",
                  }}
                >
                  Book Now →
                </a>

                {/* Bottom glow line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${service.color}, transparent)`,
                    opacity: isActive ? 1 : 0,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-sm mb-6" style={{ color: "var(--text-gray)" }}>
            Not sure what service you need? Our experts will guide you.
          </p>
          <a href="#booking" className="btn-primary">
            Book a Free Consultation <Zap size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
