"use client";
import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, Youtube, ArrowRight } from "lucide-react";
import { useState } from "react";

const services = [
  "AC Installation", "AC Repair", "AC Maintenance",
  "Plumbing Services", "Electrician Services", "Deep Cleaning",
  "Sofa Cleaning", "Kitchen Cleaning", "Car Wash", "Car Detailing",
];

const quickLinks = [
  { href: "#services", label: "Services" },
  { href: "#why-us", label: "Why Choose Us" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#booking", label: "Book a Service" },
  { href: "#estimator", label: "Price Estimator" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(""); }
  };

  return (
    <footer style={{ background: "#080808", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-black font-black text-lg"
                style={{ background: "linear-gradient(135deg, #D4AF37, #E8C84A)" }}
              >
                NS
              </div>
              <span className="font-bold text-lg">NS <span className="gradient-text-gold">Group</span></span>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-gray)" }}>
              Premium home and facility services delivered by verified professionals. Excellence in every service, every time.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "var(--card-bg)",
                    border: "1px solid var(--border)",
                    color: "var(--text-gray)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)";
                    (e.currentTarget as HTMLElement).style.color = "var(--gold)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                    (e.currentTarget as HTMLElement).style.color = "var(--text-gray)";
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-sm mb-6 tracking-wider uppercase" style={{ color: "var(--gold)" }}>
              Services
            </h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm transition-colors duration-200 flex items-center gap-2 group"
                    style={{ color: "var(--text-gray)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-gray)")}
                  >
                    <span className="w-1 h-1 rounded-full" style={{ background: "var(--gold)", opacity: 0.5 }} />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm mb-6 tracking-wider uppercase" style={{ color: "var(--gold)" }}>
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors duration-200 flex items-center gap-2"
                    style={{ color: "var(--text-gray)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-gray)")}
                  >
                    <ArrowRight size={12} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <h3 className="font-semibold text-sm mt-8 mb-4 tracking-wider uppercase" style={{ color: "var(--gold)" }}>
              Contact
            </h3>
            <div className="space-y-3">
              {[
                { icon: Phone, text: "+91 99999 99999" },
                { icon: Mail, text: "hello@nsgroup.in" },
                { icon: MapPin, text: "Mumbai, India" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm" style={{ color: "var(--text-gray)" }}>
                  <Icon size={13} style={{ color: "var(--gold)" }} />
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-sm mb-6 tracking-wider uppercase" style={{ color: "var(--gold)" }}>
              Newsletter
            </h3>
            <p className="text-sm mb-4" style={{ color: "var(--text-gray)" }}>
              Get exclusive offers, service tips, and updates delivered to your inbox.
            </p>
            {subscribed ? (
              <div className="p-4 rounded-xl text-sm font-medium text-center" style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)", color: "var(--gold)" }}>
                ✓ You&apos;re subscribed!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                  style={{
                    background: "var(--card-bg)",
                    border: "1px solid var(--border)",
                    color: "#fff",
                  }}
                />
                <button type="submit" className="btn-primary w-full justify-center" style={{ padding: "12px 24px" }}>
                  Subscribe
                </button>
              </form>
            )}

            <div
              className="mt-6 p-4 rounded-xl text-center"
              style={{ background: "rgba(212,175,55,0.05)", border: "1px solid rgba(212,175,55,0.15)" }}
            >
              <div className="text-xs mb-2" style={{ color: "var(--text-gray)" }}>Quick Booking</div>
              <a href="#booking" className="btn-primary text-xs justify-center" style={{ padding: "10px 20px", fontSize: "12px" }}>
                Book a Service Now
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs"
          style={{ borderTop: "1px solid var(--border)", color: "var(--text-gray)" }}
        >
          <p>© 2026 NS Group. All rights reserved. Premium Home & Facility Services.</p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((t) => (
              <a key={t} href="#" className="hover:text-white transition-colors">{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
