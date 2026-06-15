"use client";
import { useState, useRef, useEffect } from "react";
import { ShieldCheck, Clock, Star, Zap, Users, Headphones, Award, Wallet } from "lucide-react";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Verified Professionals",
    desc: "Every professional undergoes background checks, skill tests, and continuous training before joining our network.",
    color: "#00D4FF",
  },
  {
    icon: Wallet,
    title: "Transparent Pricing",
    desc: "No hidden charges. Get a precise quote before the service starts. Pay only for what's agreed.",
    color: "#D4AF37",
  },
  {
    icon: Zap,
    title: "Same-Day Service",
    desc: "Need it fast? Book before noon and get your service completed the same day across all major areas.",
    color: "#f97316",
  },
  {
    icon: Award,
    title: "Service Warranty",
    desc: "Not satisfied? We'll redo your service for free within 48 hours. No questions asked.",
    color: "#a78bfa",
  },
  {
    icon: Users,
    title: "Trained Experts",
    desc: "Our professionals hold industry certifications and average 5+ years of hands-on field experience.",
    color: "#34d399",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Our customer success team is available round the clock via chat, call, or email.",
    color: "#f43f5e",
  },
];

export function WhyChooseUs() {
  const [hovered, setHovered] = useState<number | null>(null);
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
    <section id="why-us" ref={sectionRef} className="py-32 relative" style={{ background: "var(--bg-secondary)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)" }} />
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-20 items-center`}>
          {/* Left */}
          <div className={`transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
            <div className="section-tag">
              <Star size={10} />
              Why NS Group
            </div>
            <h2 className="section-title">
              The Standard Others<br />
              <span className="gradient-text">Try to Match</span>
            </h2>
            <p className="section-subtitle mb-8">
              We&apos;ve built a platform where quality, transparency, and speed come standard — not as extras.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { n: "15K+", l: "Jobs Done" },
                { n: "4.9★", l: "Rating" },
                { n: "8 Yrs", l: "Experience" },
              ].map(({ n, l }) => (
                <div
                  key={l}
                  className="p-4 rounded-xl text-center"
                  style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
                >
                  <div className="font-black text-2xl gradient-text-gold">{n}</div>
                  <div className="text-xs mt-1" style={{ color: "var(--text-gray)" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Feature Grid */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              const isHovered = hovered === i;
              return (
                <div
                  key={f.title}
                  className="p-5 rounded-xl cursor-pointer"
                  style={{
                    background: isHovered ? `${f.color}08` : "var(--card-bg)",
                    border: `1px solid ${isHovered ? f.color + "40" : "rgba(255,255,255,0.07)"}`,
                    transition: "all 0.3s ease",
                    transform: isHovered ? "translateY(-4px)" : "translateY(0)",
                  }}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                    style={{
                      background: `${f.color}15`,
                      border: `1px solid ${f.color}30`,
                      boxShadow: isHovered ? `0 0 20px ${f.color}40` : "none",
                      transition: "all 0.3s ease",
                    }}
                  >
                    <Icon size={18} style={{ color: f.color }} />
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{f.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-gray)" }}>{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
