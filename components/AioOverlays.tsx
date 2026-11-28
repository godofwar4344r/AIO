"use client";

import React, { useEffect, useState } from "react";
import { X, Send, Sparkles, CheckCircle2, Bot, Calendar, ArrowRight, ShieldCheck } from "lucide-react";
import confetti from "canvas-confetti";
import { SpotTheJankModal } from "./SpotTheJankModal";

type ChatMsg = { role: "bot" | "user"; text: string; meta?: string };

const BOT_PRESETS: Record<string, { intro: string; sampleReply: string; outcome: string }> = {
  Hospitals: {
    intro: "AIO Medical Triage Desk online. Ask about specialist slots, diagnostics, or insurance pre-auth.",
    sampleReply:
      "Verified Dr. Mehta (Cardiology) has 11:30 AM & 4:15 PM slots tomorrow. Sent automated WhatsApp confirmation & intake form to patient.",
    outcome: "Appointment Confirmed · <12s Response · EHR Synced",
  },
  Hotels: {
    intro: "AIO Luxury Concierge active. Check suite availability, airport transfers, or event banquets.",
    sampleReply:
      "3 Royal Heritage Suites available Dec 12–15 at ₹24,500/night. Applied corporate perk & dispatched instant Razorpay booking link.",
    outcome: "Direct Booking Captured · +18% Margin · CRM Logged",
  },
  "Real Estate": {
    intro: "AIO Property Qualifier ready. Let's qualify budget, floorplan preference, and book a site visit.",
    sampleReply:
      "Qualified buyer profile (3BHK Skyline Tower, ₹2.4Cr budget). Scheduled VIP Saturday 10:30 AM site visit with Senior Advisor.",
    outcome: "Lead Scored 94/100 · Site Visit Booked · HubSpot Synced",
  },
  Education: {
    intro: "AIO Admissions Counselor ready. Inquire about eligibility, fee structure, or campus tour.",
    sampleReply:
      "Evaluated MBA 2026 eligibility. Shared personalized brochure, scholarship checklist, and scheduled 1-on-1 counselor call for 3 PM.",
    outcome: "Applicant Qualified · Prospectus Sent · Call Scheduled",
  },
};

export function AioOverlays() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoContext, setDemoContext] = useState("Book Free Demo");
  const [botOpen, setBotOpen] = useState(false);
  const [jankOpen, setJankOpen] = useState(false);

  // Demo form state
  const [vertical, setVertical] = useState("Hospitals & Healthcare");
  const [need, setNeed] = useState("High-Converting Website + AI Agent");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [mapsUrl, setMapsUrl] = useState("");
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  // AI Bot state
  const [sector, setSector] = useState<string>("Hospitals");
  const [botInput, setBotInput] = useState("");
  const [messages, setMessages] = useState<ChatMsg[]>([
    { role: "bot", text: BOT_PRESETS.Hospitals.intro },
  ]);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const onDemo = (e: Event) => {
      const detail = (e as CustomEvent<{ context?: string }>).detail;
      setDemoContext(detail?.context || "Book Free Demo");
      setDemoSubmitted(false);
      setDemoOpen(true);
    };
    const onBot = (e: Event) => {
      const detail = (e as CustomEvent<{ sector?: string }>).detail;
      const sec = detail?.sector && BOT_PRESETS[detail.sector] ? detail.sector : "Hospitals";
      setSector(sec);
      setMessages([{ role: "bot", text: BOT_PRESETS[sec].intro }]);
      setBotOpen(true);
    };
    const onEgg = () => setJankOpen(true);

    window.addEventListener("aio:open-demo", onDemo);
    window.addEventListener("aio:open-bot", onBot);
    window.addEventListener("aio:open-easter-egg", onEgg);
    return () => {
      window.removeEventListener("aio:open-demo", onDemo);
      window.removeEventListener("aio:open-bot", onBot);
      window.removeEventListener("aio:open-easter-egg", onEgg);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDemoOpen(false);
        setBotOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDemoSubmitted(true);
    try {
      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.6 },
        colors: ["#C9A227", "#7A0B1B", "#0A1F44", "#FAF6F1"],
      });
    } catch {}
  };

  const handleSectorSwitch = (sec: string) => {
    setSector(sec);
    setMessages([{ role: "bot", text: BOT_PRESETS[sec].intro }]);
  };

  const sendBotMessage = (textToSend?: string) => {
    const query = (textToSend ?? botInput).trim();
    if (!query || typing) return;
    setBotInput("");
    setMessages((prev) => [...prev, { role: "user", text: query }]);
    setTyping(true);
    window.setTimeout(() => {
      const preset = BOT_PRESETS[sector] || BOT_PRESETS.Hospitals;
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: preset.sampleReply, meta: preset.outcome },
      ]);
      setTyping(false);
    }, 550);
  };

  return (
    <>
      {/* 1. Book Free Demo / Start Project Modal */}
      {demoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={demoContext}
          className="fixed inset-0 z-[99999] flex items-center justify-center p-4 backdrop-blur-md"
          style={{ zIndex: 99999, backgroundColor: "rgba(10, 10, 10, 0.88)" }}
          onClick={() => setDemoOpen(false)}
        >
          <div
            className="relative w-full max-w-xl border border-[#C9A227]/45 p-6 sm:p-8 text-[#1F2937] shadow-2xl"
            style={{ backgroundColor: "#FAF6F1" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#0A1F44]/15 pb-4">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#7A0B1B] font-semibold">
                  AIO — AI Integration & Operations
                </p>
                <h3
                  className="mt-1 text-2xl sm:text-3xl font-semibold text-[#0A1F44]"
                  style={{ fontFamily: 'var(--font-aio-serif), "Playfair Display", serif' }}
                >
                  {demoContext}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDemoOpen(false)}
                aria-label="Close demo dialog"
                className="p-1.5 text-[#0A1F44]/60 hover:text-[#7A0B1B] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {demoSubmitted ? (
              <div className="py-6 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0A1F44] text-[#C9A227] border border-[#C9A227]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4
                  className="text-2xl font-semibold text-[#0A1F44]"
                  style={{ fontFamily: 'var(--font-aio-serif), "Playfair Display", serif' }}
                >
                  Strategy Demo Requested
                </h4>
                <p className="text-sm text-[#1F2937]/80 max-w-md mx-auto leading-relaxed">
                  An AIO solutions architect will prepare a tailored live prototype for{" "}
                  <strong className="text-[#0A1F44]">{vertical}</strong> and reach out via{" "}
                  <strong className="text-[#7A0B1B]">{contact || "your contact info"}</strong>.
                </p>
                <div className="pt-3 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setDemoOpen(false);
                      setBotOpen(true);
                    }}
                    className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#C9A227] text-[#0A0A0A] hover:bg-[#e3be49] cursor-pointer transition-colors"
                  >
                    Test Live AI Bot Now
                  </button>
                  <button
                    type="button"
                    onClick={() => setDemoOpen(false)}
                    className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#0A1F44] text-[#FAF6F1] hover:bg-[#133168] cursor-pointer transition-colors"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
            <form onSubmit={handleDemoSubmit} className="max-h-[75vh] space-y-4 overflow-y-auto pr-1">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#0A1F44]/75 mb-2">
                    Your Industry
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      "Hospitals & Healthcare",
                      "Hotels & Hospitality",
                      "Real Estate Developers",
                      "Educational Institutions",
                    ].map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setVertical(v)}
                        className={`px-3 py-2 text-xs text-left border transition-all cursor-pointer ${
                          vertical === v
                            ? "border-[#7A0B1B] bg-[#0A1F44] text-[#FAF6F1] font-medium"
                            : "border-[#0A1F44]/20 bg-white text-[#1F2937] hover:border-[#C9A227]"
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#0A1F44]/75 mb-1.5">
                    Primary Objective
                  </label>
                  <select
                    value={need}
                    onChange={(e) => setNeed(e.target.value)}
                    className="w-full border border-[#0A1F44]/25 bg-white px-3 py-2.5 text-sm text-[#0A1F44] outline-none focus:border-[#7A0B1B]"
                  >
                    <option>High-Converting Website + AI Agent</option>
                    <option>24/7 WhatsApp & Web AI Receptionist</option>
                    <option>Automated Booking & CRM Pipeline</option>
                    <option>Full AIO Transformation Audit</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#0A1F44]/75 mb-1">
                      Business Name
                    </label>
                    <input
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Your organization"
                      className="w-full border border-[#0A1F44]/25 bg-white px-3 py-2.5 text-sm text-[#0A1F44] outline-none focus:border-[#7A0B1B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#0A1F44]/75 mb-1">
                      Your Name
                    </label>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Dr. / Director / Founder"
                      className="w-full border border-[#0A1F44]/25 bg-white px-3 py-2.5 text-sm text-[#0A1F44] outline-none focus:border-[#7A0B1B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#0A1F44]/75 mb-1">
                      Work Email or WhatsApp
                    </label>
                    <input
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="name@organization.com"
                      className="w-full border border-[#0A1F44]/25 bg-white px-3 py-2.5 text-sm text-[#0A1F44] outline-none focus:border-[#7A0B1B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#0A1F44]/75 mb-1">
                    Google Maps Link
                  </label>
                  <input
                    required
                    type="url"
                    value={mapsUrl}
                    onChange={(e) => setMapsUrl(e.target.value)}
                    placeholder="https://maps.google.com/..."
                    className="w-full border border-[#0A1F44]/25 bg-white px-3 py-2.5 text-sm text-[#0A1F44] outline-none focus:border-[#7A0B1B]"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#1F2937]/70">
                    <ShieldCheck className="w-4 h-4 text-[#7A0B1B]" />
                    Zero lock-in · Custom ROI walkthrough
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#7A0B1B] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#FAF6F1] border border-[#C9A227]/50 hover:bg-[#961025] transition-colors cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#C9A227]" />
                    Book Free Demo
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 2. Test Live AI Bot Interactive Sandbox */}
      {botOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Test Live AI Bot"
          className="fixed inset-0 z-[99999] flex items-center justify-center p-4 backdrop-blur-md"
          style={{ zIndex: 99999, backgroundColor: "rgba(10, 10, 10, 0.88)" }}
          onClick={() => setBotOpen(false)}
        >
          <div
            className="relative flex w-full max-w-xl flex-col border border-[#C9A227]/45 text-[#FAF6F1] shadow-2xl overflow-hidden"
            style={{ backgroundColor: "#0A0A0A" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#C9A227]/25 bg-[#0A1F44] px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center border border-[#C9A227]/60 bg-[#0A0A0A] text-[#C9A227]">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3
                    className="text-base font-semibold text-[#FAF6F1]"
                    style={{ fontFamily: 'var(--font-aio-serif), "Playfair Display", serif' }}
                  >
                    AIO Live Agent Sandbox
                  </h3>
                  <p className="text-[11px] font-mono text-[#C9A227]">
                    Simulate instant customer & booking execution
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBotOpen(false)}
                aria-label="Close AI Bot"
                className="p-1.5 text-[#FAF6F1]/70 hover:text-[#C9A227] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Industry Switcher */}
            <div className="flex flex-wrap gap-1.5 border-b border-white/10 bg-[#101521] px-5 py-3">
              {Object.keys(BOT_PRESETS).map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => handleSectorSwitch(sec)}
                  className={`px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    sector === sec
                      ? "bg-[#C9A227] text-[#0A0A0A] font-semibold"
                      : "bg-white/5 text-[#FAF6F1]/70 hover:text-[#FAF6F1]"
                  }`}
                >
                  {sec}
                </button>
              ))}
            </div>

            {/* Chat Feed */}
            <div className="h-72 space-y-3 overflow-y-auto p-5 bg-[#0A0A0A]">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-2.5 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-[#0A1F44] text-[#FAF6F1] border border-[#C9A227]/30"
                        : "bg-[#121622] text-[#FAF6F1]/90 border border-white/10"
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.meta && (
                    <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-mono text-[#C9A227]">
                      <Sparkles className="w-3 h-3" /> {m.meta}
                    </span>
                  )}
                </div>
              ))}
              {typing && (
                <div className="text-xs font-mono text-[#C9A227]">AIO Agent executing workflow...</div>
              )}
            </div>

            {/* Quick Prompt + Input */}
            <div className="border-t border-white/10 bg-[#101521] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    sendBotMessage(`Check next available ${sector.toLowerCase()} slot & pricing`)
                  }
                  className="text-[11px] font-mono text-[#C9A227] hover:underline cursor-pointer"
                >
                  + Try sample {sector} query
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBotOpen(false);
                    setDemoContext(`Deploy ${sector} AI Agent`);
                    setDemoOpen(true);
                  }}
                  className="text-[11px] font-mono uppercase text-[#FAF6F1]/80 hover:text-[#C9A227] cursor-pointer"
                >
                  Start Project →
                </button>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendBotMessage();
                }}
                className="flex gap-2"
              >
                <input
                  value={botInput}
                  onChange={(e) => setBotInput(e.target.value)}
                  placeholder={`Ask ${sector} AI agent anything...`}
                  className="flex-1 border border-white/15 bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#FAF6F1] placeholder:text-white/40 outline-none focus:border-[#C9A227]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-[#C9A227] px-4 py-2 text-xs font-semibold text-[#0A0A0A] hover:bg-[#e3be49] cursor-pointer"
                >
                  Send <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* 3. AIO Performance Telemetry Easter Egg */}
      <SpotTheJankModal isOpen={jankOpen} onClose={() => setJankOpen(false)} />
    </>
  );
}
