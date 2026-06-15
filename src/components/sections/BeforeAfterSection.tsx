"use client";
import { useState, useRef, useCallback, useEffect } from "react";
import { ArrowLeftRight, Layers } from "lucide-react";

const COMPARISONS = [
  {
    label: "Kitchen Deep Cleaning",
    before: { bg: "#1a1a0a", desc: "Greasy, dirty kitchen" },
    after: { bg: "#0a1a0a", desc: "Spotless, sanitized kitchen" },
    emoji: "🍳",
  },
  {
    label: "Sofa Cleaning",
    before: { bg: "#1a1208", desc: "Stained, dull fabric" },
    after: { bg: "#0a0f1a", desc: "Fresh, vibrant sofa" },
    emoji: "🛋️",
  },
  {
    label: "Bathroom Sanitization",
    before: { bg: "#111118", desc: "Grout stains, hard water marks" },
    after: { bg: "#081a14", desc: "Hotel-clean finish" },
    emoji: "🚿",
  },
  {
    label: "Car Premium Detailing",
    before: { bg: "#181210", desc: "Dusty, scratched exterior" },
    after: { bg: "#081018", desc: "Mirror-shine polish" },
    emoji: "🚗",
  },
];

function BeforeAfterSlider({ comparison }: { comparison: typeof COMPARISONS[0] }) {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setPosition(pct);
  }, []);

  const onMouseDown = () => setDragging(true);
  const onMouseUp = () => setDragging(false);
  const onMouseMove = (e: React.MouseEvent) => { if (dragging) updatePosition(e.clientX); };
  const onTouchMove = (e: React.TouchEvent) => updatePosition(e.touches[0].clientX);

  useEffect(() => {
    window.addEventListener("mouseup", () => setDragging(false));
    return () => window.removeEventListener("mouseup", () => setDragging(false));
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl overflow-hidden cursor-col-resize select-none"
      style={{ height: "320px", userSelect: "none" }}
      onMouseMove={onMouseMove}
      onTouchMove={onTouchMove}
    >
      {/* Before (full width) */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{ background: `radial-gradient(circle at 30% 50%, ${comparison.before.bg}, #050505)` }}
      >
        <div style={{ fontSize: "80px", opacity: 0.3 }}>{comparison.emoji}</div>
        <div className="mt-4 px-4 py-2 rounded-full text-xs font-semibold" style={{ background: "rgba(255,100,100,0.2)", color: "#ff6b6b", border: "1px solid rgba(255,100,100,0.3)" }}>
          BEFORE
        </div>
        <p className="mt-2 text-xs" style={{ color: "var(--text-gray)" }}>{comparison.before.desc}</p>
        {/* Grime effect */}
        <div className="absolute inset-0 opacity-20" style={{ background: "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(139,90,43,0.05) 10px, rgba(139,90,43,0.05) 20px)" }} />
      </div>

      {/* After (clipped) */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{
          background: `radial-gradient(circle at 70% 50%, ${comparison.after.bg}, #050505)`,
          clipPath: `inset(0 ${100 - position}% 0 0)`,
        }}
      >
        <div style={{ fontSize: "80px", opacity: 0.6, filter: "drop-shadow(0 0 20px rgba(52,211,153,0.5))" }}>{comparison.emoji}</div>
        <div className="mt-4 px-4 py-2 rounded-full text-xs font-semibold" style={{ background: "rgba(52,211,153,0.2)", color: "#34d399", border: "1px solid rgba(52,211,153,0.3)" }}>
          AFTER
        </div>
        <p className="mt-2 text-xs" style={{ color: "var(--text-gray)" }}>{comparison.after.desc}</p>
        {/* Clean shimmer */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(52,211,153,0.03) 0%, transparent 50%, rgba(0,212,255,0.03) 100%)" }} />
      </div>

      {/* Slider Handle */}
      <div
        className="absolute top-0 bottom-0 flex items-center justify-center"
        style={{ left: `${position}%`, transform: "translateX(-50%)", zIndex: 10 }}
        onMouseDown={onMouseDown}
        onTouchStart={() => setDragging(true)}
        onTouchEnd={() => setDragging(false)}
      >
        <div className="w-0.5 h-full" style={{ background: "rgba(255,255,255,0.4)" }} />
        <div
          className="absolute w-10 h-10 rounded-full flex items-center justify-center shadow-xl"
          style={{
            background: "linear-gradient(135deg, var(--gold), var(--gold-light))",
            boxShadow: "0 0 30px rgba(212,175,55,0.6)",
            transform: dragging ? "scale(1.15)" : "scale(1)",
            transition: "transform 0.2s ease",
          }}
        >
          <ArrowLeftRight size={16} color="#000" />
        </div>
      </div>

      {/* Labels */}
      <div className="absolute bottom-4 left-4 text-xs font-semibold" style={{ color: "#ff6b6b", opacity: position > 20 ? 1 : 0, transition: "opacity 0.3s" }}>← Before</div>
      <div className="absolute bottom-4 right-4 text-xs font-semibold" style={{ color: "#34d399", opacity: position < 80 ? 1 : 0, transition: "opacity 0.3s" }}>After →</div>
    </div>
  );
}

export function BeforeAfterSection() {
  const [active, setActive] = useState(0);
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
    <section ref={sectionRef} className="py-32 relative" style={{ background: "var(--bg-primary)" }}>
      <div className="max-w-5xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="section-tag justify-center">
            <Layers size={10} />
            Before & After
          </div>
          <h2 className="section-title">
            See the NS Group<br />
            <span className="gradient-text">Difference</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Drag the slider to reveal the transformation. Real results from real customers.
          </p>
        </div>

        {/* Tabs */}
        <div className={`flex flex-wrap gap-3 justify-center mb-10 transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {COMPARISONS.map((c, i) => (
            <button
              key={c.label}
              onClick={() => setActive(i)}
              className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200"
              style={{
                background: active === i ? "var(--gold)" : "var(--card-bg)",
                color: active === i ? "#000" : "var(--text-gray)",
                border: `1px solid ${active === i ? "var(--gold)" : "var(--border)"}`,
              }}
            >
              {c.emoji} {c.label}
            </button>
          ))}
        </div>

        <div className={`transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div style={{ border: "1px solid var(--border)", borderRadius: "20px", overflow: "hidden" }}>
            <BeforeAfterSlider comparison={COMPARISONS[active]} />
          </div>
          <p className="text-center text-xs mt-4" style={{ color: "var(--text-gray)" }}>
            💡 Drag the gold handle left or right to compare before & after
          </p>
        </div>
      </div>
    </section>
  );
}
