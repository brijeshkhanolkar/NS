"use client";
import { useRef, useEffect, useState, useCallback } from "react";
import { Star, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Rahul Sharma",
    role: "Homeowner, Mumbai",
    rating: 5,
    text: "NS Group completely transformed my living room AC experience. The technician arrived on time, was incredibly professional, and explained every step. Service quality is truly world-class.",
    service: "AC Maintenance",
    avatar: "RS",
    color: "#00D4FF",
  },
  {
    name: "Priya Patel",
    role: "Business Owner, Pune",
    rating: 5,
    text: "I had a serious plumbing emergency at midnight. NS Group's 24/7 service team responded within 20 minutes and had everything fixed in 2 hours. Absolute lifesavers.",
    service: "Emergency Plumbing",
    avatar: "PP",
    color: "#D4AF37",
  },
  {
    name: "Arjun Mehta",
    role: "Apartment Resident, Bangalore",
    rating: 5,
    text: "The deep cleaning service was phenomenal. They cleaned areas I didn't even know needed cleaning. My apartment literally looks brand new. Will definitely book again.",
    service: "Deep Cleaning",
    avatar: "AM",
    color: "#a78bfa",
  },
  {
    name: "Sneha Reddy",
    role: "Villa Owner, Hyderabad",
    rating: 5,
    text: "Car detailing service exceeded my expectations. The team was meticulous, used premium products, and my car looks better than the day I bought it. Highly recommended!",
    service: "Car Detailing",
    avatar: "SR",
    color: "#f97316",
  },
  {
    name: "Vikram Singh",
    role: "Office Manager, Delhi",
    rating: 5,
    text: "We use NS Group for all our office facility management. Consistent quality, professional staff, and they always deliver on schedule. Perfect for corporate clients.",
    service: "Facility Management",
    avatar: "VS",
    color: "#34d399",
  },
];

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const goTo = useCallback((i: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrent(i);
      setIsAnimating(false);
    }, 300);
  }, [isAnimating]);

  const goNext = useCallback(() => goTo((current + 1) % TESTIMONIALS.length), [goTo, current]);
  const goPrev = useCallback(() => goTo((current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length), [goTo, current]);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      goNext();
    }, 5000);
    return () => clearInterval(intervalRef.current);
  }, [goNext]);

  const t = TESTIMONIALS[current];

  return (
    <section id="testimonials" ref={sectionRef} className="py-32 relative overflow-hidden" style={{ background: "var(--bg-secondary)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)" }} />
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="section-tag justify-center">
            <Star size={10} />
            Customer Stories
          </div>
          <h2 className="section-title">
            What Our Clients<br />
            <span className="gradient-text">Say About Us</span>
          </h2>
        </div>

        {/* Main Testimonial */}
        <div
          className={`max-w-4xl mx-auto transition-all duration-300 ${isAnimating ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}
        >
          <div
            className="relative p-10 rounded-3xl mb-8"
            style={{
              background: "var(--card-bg)",
              border: "1px solid var(--border)",
              boxShadow: `0 40px 80px rgba(0,0,0,0.3), 0 0 0 1px ${t.color}20`,
            }}
          >
            {/* Quote icon */}
            <div
              className="absolute top-8 right-8 w-12 h-12 rounded-xl flex items-center justify-center opacity-20"
              style={{ background: t.color }}
            >
              <Quote size={20} style={{ color: "#000" }} />
            </div>

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} size={18} className="fill-current" style={{ color: "#fbbf24" }} />
              ))}
            </div>

            <p className="text-xl font-light leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.9)", fontSize: "clamp(16px, 2.5vw, 20px)" }}>
              &ldquo;{t.text}&rdquo;
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm"
                  style={{ background: `${t.color}25`, border: `2px solid ${t.color}50`, color: t.color }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm" style={{ color: "var(--text-gray)" }}>{t.role}</div>
                </div>
              </div>
              <div
                className="px-4 py-2 rounded-full text-xs font-semibold"
                style={{ background: `${t.color}15`, border: `1px solid ${t.color}30`, color: t.color }}
              >
                {t.service}
              </div>
            </div>
          </div>
        </div>

        {/* Dots & Nav */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={goPrev}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
            style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; }}
          >
            ←
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === current ? "24px" : "8px",
                  height: "8px",
                  background: i === current ? "var(--gold)" : "rgba(255,255,255,0.2)",
                }}
              />
            ))}
          </div>
          <button
            onClick={goNext}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
            style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; }}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
