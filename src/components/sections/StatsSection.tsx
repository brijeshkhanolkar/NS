"use client";
import { useEffect, useRef, useState } from "react";
import { TrendingUp } from "lucide-react";

function useCountUp(target: number, duration: number = 2000, start: boolean = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

const STATS = [
  { value: 15000, suffix: "+", label: "Jobs Completed", desc: "Successfully delivered services" },
  { value: 4.9, suffix: "★", label: "Average Rating", desc: "From verified customers" },
  { value: 100, suffix: "+", label: "Professionals", desc: "Verified & background-checked" },
  { value: 8, suffix: "+", label: "Years Experience", desc: "In the industry" },
];

function StatCard({ stat, index, started }: { stat: typeof STATS[0]; index: number; started: boolean }) {
  const count = useCountUp(
    Number.isInteger(stat.value) ? stat.value : Math.floor(stat.value * 10),
    2000 + index * 200,
    started
  );
  const display = Number.isInteger(stat.value) ? count : (count / 10).toFixed(1);

  return (
    <div
      className="text-center p-8 rounded-2xl relative overflow-hidden group"
      style={{
        background: "var(--card-bg)",
        border: "1px solid var(--border)",
        transition: "all 0.3s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(212,175,55,0.4)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
      }}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
        style={{ background: "radial-gradient(circle at 50% 0%, rgba(212,175,55,0.08) 0%, transparent 70%)" }} />
      <div className="font-black mb-2 gradient-text-gold" style={{ fontSize: "clamp(40px, 5vw, 64px)", lineHeight: 1 }}>
        {display}{stat.suffix}
      </div>
      <div className="font-semibold text-lg mb-1">{stat.label}</div>
      <div className="text-sm" style={{ color: "var(--text-gray)" }}>{stat.desc}</div>
    </div>
  );
}

export function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 relative" style={{ background: "var(--bg-primary)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(212,175,55,0.04) 0%, transparent 70%)" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="section-tag justify-center">
            <TrendingUp size={10} />
            Trusted by Thousands
          </div>
          <h2 className="section-title">
            Numbers That Speak<br />
            <span className="gradient-text">For Themselves</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`transition-all duration-700`}
              style={{ transitionDelay: `${i * 100}ms`, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)" }}
            >
              <StatCard stat={stat} index={i} started={visible} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
