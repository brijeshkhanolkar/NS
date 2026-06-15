"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Star, CheckCircle, Zap, Shield } from "lucide-react";

const STATS = [
  { label: "Jobs Completed", value: "15,000+" },
  { label: "Rating", value: "4.9★" },
  { label: "Professionals", value: "100+" },
];

/* Animated floating 3D house scene using pure CSS + canvas-like effects */
function House3DScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const animRef = useRef<number>(0);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    };
    canvas.addEventListener("mousemove", handleMouseMove);

    let t = 0;

    function draw() {
      if (!canvas || !ctx) return;
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      t += 0.01;

      ctx.clearRect(0, 0, W, H);

      // Background gradient
      const bg = ctx.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, W * 0.8);
      bg.addColorStop(0, "rgba(17,17,17,1)");
      bg.addColorStop(1, "rgba(5,5,5,1)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Grid lines (parallax)
      ctx.strokeStyle = "rgba(212,175,55,0.06)";
      ctx.lineWidth = 1;
      const gridShiftX = (mx - 0.5) * 30;
      const gridShiftY = (my - 0.5) * 30;
      for (let i = -2; i <= 12; i++) {
        const x = (W / 10) * i + gridShiftX;
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let i = -2; i <= 12; i++) {
        const y = (H / 10) * i + gridShiftY;
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // House position (mouse parallax)
      const cx = W * 0.5 + (mx - 0.5) * -20;
      const cy = H * 0.5 + (my - 0.5) * -10 + Math.sin(t) * 5;

      // House shadow / glow
      const houseGlow = ctx.createRadialGradient(cx, cy + 80, 10, cx, cy + 80, 160);
      houseGlow.addColorStop(0, "rgba(212,175,55,0.15)");
      houseGlow.addColorStop(1, "transparent");
      ctx.fillStyle = houseGlow;
      ctx.fillRect(cx - 160, cy - 40, 320, 240);

      // House body
      ctx.fillStyle = "rgba(30,28,24,0.95)";
      ctx.strokeStyle = "rgba(212,175,55,0.5)";
      ctx.lineWidth = 1.5;
      const hW = 160, hH = 100;
      ctx.beginPath();
      ctx.roundRect(cx - hW / 2, cy - hH / 2 + 20, hW, hH, 4);
      ctx.fill();
      ctx.stroke();

      // Roof
      ctx.fillStyle = "rgba(212,175,55,0.15)";
      ctx.strokeStyle = "rgba(212,175,55,0.7)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - hW / 2 - 15, cy - hH / 2 + 22);
      ctx.lineTo(cx, cy - hH / 2 - 50);
      ctx.lineTo(cx + hW / 2 + 15, cy - hH / 2 + 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Windows (glow effect)
      const winPulse = 0.6 + Math.sin(t * 2) * 0.4;
      const winGlow1 = ctx.createRadialGradient(cx - 35, cy, 0, cx - 35, cy, 25);
      winGlow1.addColorStop(0, `rgba(0,212,255,${winPulse * 0.8})`);
      winGlow1.addColorStop(1, "transparent");
      ctx.fillStyle = winGlow1;
      ctx.fillRect(cx - 60, cy - 25, 50, 40);

      ctx.fillStyle = `rgba(0,212,255,${0.2 + winPulse * 0.15})`;
      ctx.strokeStyle = "rgba(0,212,255,0.7)";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.roundRect(cx - 52, cy - 20, 34, 26, 3); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(cx + 18, cy - 20, 34, 26, 3); ctx.fill(); ctx.stroke();

      // Door
      ctx.fillStyle = "rgba(212,175,55,0.2)";
      ctx.strokeStyle = "rgba(212,175,55,0.8)";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(cx - 15, cy + 5, 30, 42, [4, 4, 0, 0]); ctx.fill(); ctx.stroke();
      // Door knob
      ctx.fillStyle = "rgba(212,175,55,1)";
      ctx.beginPath(); ctx.arc(cx + 9, cy + 28, 3, 0, Math.PI * 2); ctx.fill();

      // AC unit on wall (animated glow)
      const acPulse = 0.5 + Math.sin(t * 3) * 0.5;
      ctx.fillStyle = `rgba(0,212,255,${0.1 + acPulse * 0.1})`;
      ctx.strokeStyle = `rgba(0,212,255,${0.4 + acPulse * 0.6})`;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.roundRect(cx + 55, cy - 30, 25, 15, 2); ctx.fill(); ctx.stroke();
      // AC lines
      for (let i = 0; i < 4; i++) {
        ctx.strokeStyle = `rgba(0,212,255,${0.3 + acPulse * 0.3})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(cx + 57 + i * 5, cy - 26);
        ctx.lineTo(cx + 57 + i * 5, cy - 18);
        ctx.stroke();
      }

      // Car in front
      const carX = cx - 50 + (mx - 0.5) * 15;
      const carY = cy + 80;
      ctx.fillStyle = "rgba(25,25,25,0.9)";
      ctx.strokeStyle = "rgba(212,175,55,0.5)";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(carX, carY, 100, 30, [6, 6, 3, 3]); ctx.fill(); ctx.stroke();
      // Cabin
      ctx.fillStyle = "rgba(35,35,35,0.9)";
      ctx.beginPath(); ctx.roundRect(carX + 15, carY - 20, 60, 23, [6, 6, 0, 0]); ctx.fill(); ctx.stroke();
      // Wheels
      [carX + 18, carX + 72].forEach((wx) => {
        ctx.fillStyle = "#1a1a1a";
        ctx.strokeStyle = "rgba(212,175,55,0.7)";
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(wx, carY + 30, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "rgba(212,175,55,0.5)";
        ctx.beginPath(); ctx.arc(wx, carY + 30, 4, 0, Math.PI * 2); ctx.fill();
      });
      // Headlights
      const headPulse = 0.7 + Math.sin(t * 2.5) * 0.3;
      ctx.fillStyle = `rgba(255,240,150,${headPulse})`;
      ctx.beginPath(); ctx.ellipse(carX + 100, carY + 15, 6, 4, 0, 0, Math.PI * 2); ctx.fill();

      // Water pipe animation
      const pipeAlpha = 0.3 + Math.sin(t * 4) * 0.3;
      ctx.strokeStyle = `rgba(0,150,255,${pipeAlpha})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 4]);
      ctx.lineDashOffset = -t * 20;
      ctx.beginPath();
      ctx.moveTo(cx - hW / 2 - 5, cy + 50);
      ctx.lineTo(cx - hW / 2 - 5, cy + 80);
      ctx.lineTo(cx - hW / 2 + 30, cy + 80);
      ctx.stroke();
      ctx.setLineDash([]);

      // Electrical sparks on roof
      if (Math.sin(t * 5) > 0.8) {
        ctx.fillStyle = "rgba(255,255,0,0.9)";
        ctx.beginPath();
        ctx.arc(cx + 20 + Math.random() * 20, cy - hH / 2 - 20, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Floating particles
      for (let i = 0; i < 6; i++) {
        const px = cx + Math.cos(t + i * 1.05) * (80 + i * 20);
        const py = cy + Math.sin(t * 0.7 + i * 1.05) * (40 + i * 10);
        const alpha = 0.2 + Math.sin(t + i) * 0.15;
        ctx.fillStyle = i % 2 === 0 ? `rgba(212,175,55,${alpha})` : `rgba(0,212,255,${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, 2 + Math.sin(t + i) * 1, 0, Math.PI * 2);
        ctx.fill();
      }

      animRef.current = requestAnimationFrame(draw);
    }

    draw();
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full rounded-2xl cursor-crosshair"
      style={{ background: "transparent" }}
    />
  );
}

export function HeroSection() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setTimeout(() => setMounted(true), 100); }, []);

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "var(--bg-primary)", paddingTop: "80px" }}
    >
      {/* Background radials */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-10"
          style={{ background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20">
        {/* Left — Content */}
        <div className={`transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="section-tag">
            <Zap size={10} />
            India&apos;s #1 Home Services Platform
          </div>

          <h1 className="font-black tracking-tight mb-6" style={{ fontSize: "clamp(40px, 6vw, 80px)", lineHeight: 1.05 }}>
            Premium Home &<br />
            <span className="gradient-text">Facility Services</span>
          </h1>

          <p className="text-lg mb-10 max-w-xl" style={{ color: "var(--text-gray)", lineHeight: 1.75 }}>
            AC Maintenance, Plumbing, Electrical, Deep Cleaning and Car Care Services
            Delivered By Verified Professionals. Same-day service available.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a href="#booking" className="btn-primary">
              Book a Service <ArrowRight size={16} />
            </a>
            <a href="#estimator" className="btn-secondary">
              Get Instant Quote
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-6">
            <div
              className="flex items-center gap-3 px-4 py-3 rounded-xl"
              style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
            >
              <div className="text-yellow-400 text-lg">★★★★★</div>
              <div>
                <div className="font-bold text-sm">4.9 Rating</div>
                <div className="text-xs" style={{ color: "var(--text-gray)" }}>12,000+ reviews</div>
              </div>
            </div>
            <div
              className="flex items-center gap-3 px-4 py-3 rounded-xl"
              style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
            >
              <CheckCircle size={22} style={{ color: "var(--gold)" }} />
              <div>
                <div className="font-bold text-sm">15,000+ Jobs</div>
                <div className="text-xs" style={{ color: "var(--text-gray)" }}>Completed</div>
              </div>
            </div>
            <div
              className="flex items-center gap-3 px-4 py-3 rounded-xl"
              style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
            >
              <Shield size={22} style={{ color: "var(--accent)" }} />
              <div>
                <div className="font-bold text-sm">100+ Experts</div>
                <div className="text-xs" style={{ color: "var(--text-gray)" }}>Verified</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right — 3D Canvas */}
        <div
          className={`relative transition-all duration-1000 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          style={{ height: "520px" }}
        >
          <div
            className="w-full h-full rounded-2xl overflow-hidden"
            style={{ border: "1px solid rgba(212,175,55,0.2)", boxShadow: "0 40px 100px rgba(0,0,0,0.5), 0 0 60px rgba(212,175,55,0.08)" }}
          >
            <House3DScene />
          </div>

          {/* Floating label */}
          <div
            className="absolute top-4 left-4 px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2"
            style={{ background: "rgba(5,5,5,0.8)", border: "1px solid var(--border)", color: "var(--text-gray)" }}
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Interactive 3D Preview — Move Your Cursor
          </div>

          {/* Service tags floating */}
          {[
            { label: "AC Service", top: "20%", right: "-10px", color: "var(--accent)" },
            { label: "Plumbing", bottom: "30%", right: "-10px", color: "#60a5fa" },
            { label: "Car Detailing", bottom: "12%", left: "10px", color: "var(--gold)" },
          ].map((tag) => (
            <div
              key={tag.label}
              className="absolute px-3 py-1 rounded-full text-xs font-semibold animate-float"
              style={{
                background: "rgba(5,5,5,0.9)",
                border: `1px solid ${tag.color}`,
                color: tag.color,
                top: tag.top,
                right: tag.right,
                bottom: tag.bottom,
                left: tag.left,
                boxShadow: `0 0 15px ${tag.color}30`,
              }}
            >
              {tag.label}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="text-xs tracking-widest uppercase" style={{ color: "var(--text-gray)" }}>Scroll</div>
        <div
          className="w-5 h-9 rounded-full border flex items-start justify-center p-1"
          style={{ borderColor: "rgba(255,255,255,0.2)" }}
        >
          <div className="w-1.5 h-2.5 rounded-full animate-bounce" style={{ background: "var(--gold)" }} />
        </div>
      </div>
    </section>
  );
}
