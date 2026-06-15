"use client";
import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

const FAQ_RESPONSES: Record<string, string> = {
  price: "Our prices start from ₹400 for basic services. Use our Price Estimator above for an instant quote based on your specific needs! 💰",
  book: "Booking is easy! Click 'Book a Service' on our website, choose your service, date, time, and address. We'll confirm within minutes! 📅",
  ac: "We offer AC Installation, Repair, Maintenance, and Gas Refilling services. Our certified technicians handle all brands including Daikin, LG, Samsung, Voltas, and more. ❄️",
  clean: "Our deep cleaning services cover your entire home. We use professional-grade, eco-friendly products. Prices start at ₹2,000 for 1BHK. 🧹",
  plumb: "Our plumbers handle everything from leaks to full pipe installations. We offer 24/7 emergency plumbing services! 🔧",
  electric: "Certified electricians for wiring, fan installation, switchboards, and safety audits. All work is ISI compliant. ⚡",
  car: "We offer exterior wash, interior cleaning, and full premium detailing. Starting from ₹400 for a basic wash. 🚗",
  time: "We offer same-day service if you book before noon! Otherwise, we can schedule within 24-48 hours at your convenience. ⏰",
  warranty: "All our services come with a 48-hour service warranty. Not satisfied? We'll redo it for free! ✅",
  default: "Thanks for reaching out! Our team is available 24/7. For immediate assistance, call us at +91 99999 99999 or I can help you with pricing, booking, or service information. What would you like to know? 😊",
};

function getResponse(msg: string): string {
  const lower = msg.toLowerCase();
  if (lower.includes("price") || lower.includes("cost") || lower.includes("charge") || lower.includes("rate")) return FAQ_RESPONSES.price;
  if (lower.includes("book") || lower.includes("schedule") || lower.includes("appoint")) return FAQ_RESPONSES.book;
  if (lower.includes("ac") || lower.includes("air condition")) return FAQ_RESPONSES.ac;
  if (lower.includes("clean")) return FAQ_RESPONSES.clean;
  if (lower.includes("plumb") || lower.includes("pipe") || lower.includes("leak") || lower.includes("water")) return FAQ_RESPONSES.plumb;
  if (lower.includes("electric") || lower.includes("wiring") || lower.includes("fan")) return FAQ_RESPONSES.electric;
  if (lower.includes("car") || lower.includes("vehicle") || lower.includes("wash") || lower.includes("detail")) return FAQ_RESPONSES.car;
  if (lower.includes("time") || lower.includes("when") || lower.includes("how long") || lower.includes("same day")) return FAQ_RESPONSES.time;
  if (lower.includes("warrant") || lower.includes("guarantee") || lower.includes("refund")) return FAQ_RESPONSES.warranty;
  return FAQ_RESPONSES.default;
}

interface Message { role: "user" | "bot"; text: string; }

const QUICK_REPLIES = ["💰 Price List", "📅 Book Service", "❄️ AC Services", "🧹 Cleaning", "⚡ Electrician"];

export function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: "👋 Hi! I'm your NS Group assistant. I can help with pricing, booking, and service info. What can I help you with today?" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(1);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) { setUnread(0); }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [...prev, { role: "bot", text: getResponse(text) }]);
      if (!open) setUnread((u) => u + 1);
    }, 1200 + Math.random() * 800);
  };

  return (
    <>
      {/* Floating Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {!open && (
          <div
            className="px-4 py-2 rounded-full text-xs font-semibold animate-bounce"
            style={{ background: "var(--gold)", color: "#000", boxShadow: "0 4px 20px rgba(212,175,55,0.5)" }}
          >
            Chat with us!
          </div>
        )}
        <button
          onClick={() => setOpen(!open)}
          className="relative w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
          style={{
            background: "linear-gradient(135deg, var(--gold), var(--gold-light))",
            boxShadow: "0 8px 32px rgba(212,175,55,0.5)",
          }}
        >
          {open ? <X size={22} color="#000" /> : <MessageCircle size={22} color="#000" />}
          {unread > 0 && !open && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center text-white font-bold">
              {unread}
            </span>
          )}
        </button>
      </div>

      {/* Chat Panel */}
      {open && (
        <div
          className="fixed bottom-24 right-6 z-50 flex flex-col rounded-2xl overflow-hidden"
          style={{
            width: "360px",
            height: "500px",
            background: "#0a0a0a",
            border: "1px solid rgba(212,175,55,0.3)",
            boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(212,175,55,0.1)",
            animation: "slideUp 0.3s ease",
          }}
        >
          {/* Header */}
          <div
            className="px-5 py-4 flex items-center gap-3"
            style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.15), rgba(0,212,255,0.05))", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
          >
            <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "rgba(212,175,55,0.2)" }}>
              <Bot size={18} style={{ color: "var(--gold)" }} />
            </div>
            <div>
              <div className="font-semibold text-sm">NS Group Assistant</div>
              <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--text-gray)" }}>
                <span className="w-2 h-2 rounded-full bg-green-400" />
                Online · Replies instantly
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ scrollbarWidth: "thin" }}>
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                {msg.role === "bot" && (
                  <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(212,175,55,0.15)", border: "1px solid rgba(212,175,55,0.3)" }}>
                    <Bot size={12} style={{ color: "var(--gold)" }} />
                  </div>
                )}
                <div
                  className="max-w-xs px-4 py-2.5 rounded-2xl text-sm"
                  style={{
                    background: msg.role === "user"
                      ? "linear-gradient(135deg, var(--gold), var(--gold-light))"
                      : "rgba(255,255,255,0.07)",
                    color: msg.role === "user" ? "#000" : "#fff",
                    borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                  }}
                >
                  {msg.text}
                </div>
                {msg.role === "user" && (
                  <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(255,255,255,0.1)" }}>
                    <User size={12} />
                  </div>
                )}
              </div>
            ))}
            {typing && (
              <div className="flex gap-2 items-center">
                <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "rgba(212,175,55,0.15)" }}>
                  <Bot size={12} style={{ color: "var(--gold)" }} />
                </div>
                <div className="px-4 py-3 rounded-2xl" style={{ background: "rgba(255,255,255,0.07)" }}>
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick Replies */}
          <div className="px-4 pb-2 flex gap-2 flex-wrap">
            {QUICK_REPLIES.map((r) => (
              <button
                key={r}
                onClick={() => sendMessage(r)}
                className="px-3 py-1 rounded-full text-xs transition-all duration-200 hover:scale-105"
                style={{
                  background: "rgba(212,175,55,0.1)",
                  border: "1px solid rgba(212,175,55,0.3)",
                  color: "var(--gold)",
                }}
              >
                {r}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="px-4 py-3" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                placeholder="Ask anything..."
                className="flex-1 px-4 py-2.5 rounded-xl text-sm outline-none"
                style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }}
              />
              <button
                onClick={() => sendMessage(input)}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105"
                style={{ background: "var(--gold)" }}
              >
                <Send size={15} color="#000" />
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </>
  );
}
