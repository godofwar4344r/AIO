"use client";

import React, { useState } from "react";
import {
  Code,
  Terminal,
  Cpu,
  Layers,
  ChevronDown,
  CheckCircle2,
  Sliders,
  Sparkles,
  Zap,
  FolderTree,
  FileCode2,
  Check,
  Flame,
} from "lucide-react";

const VALUE_PILLARS = [
  {
    icon: Code,
    title: "Source code you own",
    tag: "Zero Lock-In",
    description:
      "No black-box npm runtime packages or locked dependencies. The component files are copied directly into your components folder. Inspect every line, tweak easing curves, and commit to your repo.",
  },
  {
    icon: Terminal,
    title: "One command. Real files.",
    tag: "Modern CLI",
    description:
      "Install directly via `npx hyperiux add <effect>`. Tailored for modern Next.js 14+ App Router, Tailwind CSS, and TypeScript right out of the box.",
  },
  {
    icon: Cpu,
    title: "Dependency-honest",
    tag: "Performance First",
    description:
      "We tell you exactly what each component needs—whether it's GSAP, Framer Motion, Lenis, or Three.js. No hidden peer dependency nightmares.",
  },
  {
    icon: Layers,
    title: "Motion identity, not decoration",
    tag: "Design Cohesion",
    description:
      "Crafted by creative frontend specialists who build award-winning client launches. Designed to elevate brand perception, not distract users.",
  },
  {
    icon: Sparkles,
    title: "Free entry, clear upgrade",
    tag: "70+ Free Forever",
    description:
      "Start with 70+ free core effects for everyday interactions. Upgrade to Pro when you need complex WebGL shaders, 3D mesh portals, and custom physics systems.",
  },
];

const FAQS = [
  {
    q: "What is Hyperiux Vault?",
    a: "Vault is a source-first interaction effects library for React and Next.js. It covers scroll effects, text animations, cursor systems, page transitions, WebGL scenes, backgrounds, navigations, creative components. Effects install as editable code inside your project.",
  },
  {
    q: "How does Vault fit with a UI component library?",
    a: "Keep the UI library. Your design system handles interface primitives such as buttons, forms, cards, grids, and tabs. Vault handles how parts of the interface enter, respond, transition, and move through time.",
  },
  {
    q: "Why use Vault if I already know GSAP, Motion, or Three.js?",
    a: "Those tools give you animation and rendering primitives. Vault gives you composed interaction patterns with a working structure, production decisions, and implementation guidance already in place. You still have the source, so the underlying tools remain fully available.",
  },
  {
    q: "Do I own the code?",
    a: "The effect source is installed inside your project and can be inspected and modified locally. Usage rights follow the Free Core or Pro license attached to the effect.",
  },
  {
    q: "Will Vault effects hurt performance?",
    a: "Any interaction can hurt performance when used badly. A text reveal and a continuous WebGL scene have very different costs. Vault exposes dependencies and implementation notes so your team can make that decision with the page, device, and performance budget in mind. Test production pages on real devices before shipping.",
  },
  {
    q: "Does Vault support reduced motion?",
    a: "Effects with significant motion should include a reduced-motion strategy or implementation guidance. The final behaviour remains under your control because the source lives in your project.",
  },
];

const KINETIC_STATEMENT =
  "Scroll systems, cursor effects, text reveals, page transitions, and WebGL scenes, refined on real client launches. Preview the moment you need, install it with one command, then tune it in your own repo. It’s not a black box. It’s not another UI kit. It’s real, inspectable code you own.";

export function ValueProps() {
  const [activeTab, setActiveTab] = useState<"library" | "ownership" | "tuning">("library");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [hoveredWordIndex, setHoveredWordIndex] = useState<number | null>(null);

  // Easing playground state for "tuning" tab
  const [easingDuration, setEasingDuration] = useState(0.8);
  const [easingTension, setEasingTension] = useState(120);

  const words = KINETIC_STATEMENT.split(" ");

  return (
    <section id="why" className="relative py-28 border-t border-white/[0.08] bg-[#0e0e0e] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[400px] bg-[#FF6B00]/[0.05] blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32 relative z-10">
        {/* Section 1: Interactive Brand Showcase with Tab Switcher */}
        <div>
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF6B00]">
              Creative Frontend Philosophy
            </span>
            <h2 className="type-h1 text-white tracking-tight mt-2">
              Built for Teams Where the <br />
              <span className="text-white/60">Frontend is the Brand.</span>
            </h2>
            <p className="type-body-lg text-white/60 mt-3">
              Standard SaaS layouts have collapsed into identical templates. Hyperiux Vault gives you
              the kinetic craft that separates category leaders from commodity software.
            </p>
          </div>

          {/* Interactive Feature Switcher Card */}
          <div className="rounded-3xl border border-white/[0.1] bg-[#141414] shadow-2xl overflow-hidden">
            {/* Tab navigation headers */}
            <div className="flex border-b border-white/[0.08] bg-[#181818]/60 overflow-x-auto no-scrollbar">
              <button
                onClick={() => setActiveTab("library")}
                className={`flex-1 min-w-[200px] px-6 py-4 text-left border-r border-white/[0.06] transition-all ${
                  activeTab === "library"
                    ? "bg-[#141414] border-t-2 border-t-[#FF6B00] text-white"
                    : "text-white/50 hover:text-white hover:bg-white/[0.02]"
                }`}
              >
                <div className="text-xs font-mono text-[#FF6B00] uppercase">01 • Depth</div>
                <div className="text-base font-semibold mt-1">180+ Effects</div>
              </button>

              <button
                onClick={() => setActiveTab("ownership")}
                className={`flex-1 min-w-[200px] px-6 py-4 text-left border-r border-white/[0.06] transition-all ${
                  activeTab === "ownership"
                    ? "bg-[#141414] border-t-2 border-t-[#FF6B00] text-white"
                    : "text-white/50 hover:text-white hover:bg-white/[0.02]"
                }`}
              >
                <div className="text-xs font-mono text-[#FF6B00] uppercase">02 • Architecture</div>
                <div className="text-base font-semibold mt-1">Code you own</div>
              </button>

              <button
                onClick={() => setActiveTab("tuning")}
                className={`flex-1 min-w-[200px] px-6 py-4 text-left transition-all ${
                  activeTab === "tuning"
                    ? "bg-[#141414] border-t-2 border-t-[#FF6B00] text-white"
                    : "text-white/50 hover:text-white hover:bg-white/[0.02]"
                }`}
              >
                <div className="text-xs font-mono text-[#FF6B00] uppercase">03 • Control</div>
                <div className="text-base font-semibold mt-1">Tune everything</div>
              </button>
            </div>

            {/* Tab Content Display */}
            <div className="p-8 sm:p-12">
              {activeTab === "library" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-white tracking-tight">
                      Every Interaction Touchpoint Covered
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      From micro-cursor gravity to full-viewport WebGL fluid simulations, Vault spans 11
                      curated categories. Each component is tuned to 60 FPS composite standards on real client
                      launches.
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                      <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                        <span className="text-2xl font-extrabold text-[#FF6B00]">25</span>
                        <p className="text-xs font-mono text-white/60">Scroll Systems</p>
                      </div>
                      <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                        <span className="text-2xl font-extrabold text-[#FF6B00]">17</span>
                        <p className="text-xs font-mono text-white/60">Cursor Physics</p>
                      </div>
                      <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                        <span className="text-2xl font-extrabold text-[#FF6B00]">18</span>
                        <p className="text-xs font-mono text-white/60">WebGL Shaders</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-black/60 border border-white/[0.08] space-y-3 font-mono text-xs">
                    <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] text-white/50">
                      <span>CATALOG BREAKDOWN</span>
                      <span className="text-emerald-400">185 READY</span>
                    </div>
                    <div className="space-y-2 text-white/80">
                      <div className="flex justify-between">
                        <span>Free Core Effects</span>
                        <span className="text-emerald-400 font-bold">75</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Pro Agency Effects</span>
                        <span className="text-[#FF6B00] font-bold">110</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Zero NPM Dependency Overhead</span>
                        <span className="text-white">100% Files</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "ownership" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-white tracking-tight">
                      Plain Code in Your Repository
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      Unlike traditional NPM packages that hide CSS and render black-box DOM nodes, Vault
                      copies uncompiled, fully typed TypeScript into your project directory.
                    </p>
                    <ul className="space-y-2.5 text-xs text-white/80 pt-1">
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>Zero external vendor telemetry or licensing server pings</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>Modify CSS keyframes, easing beziers, and uniforms anytime</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>Commit directly to GitHub / GitLab with your codebase</span>
                      </li>
                    </ul>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/[0.08] font-mono text-xs text-white/80 space-y-2">
                    <div className="text-white/40 pb-2 border-b border-white/[0.08]">
                      PROJECT REPOSITORY TREE
                    </div>
                    <div className="space-y-1.5 pl-2 text-white/90">
                      <div className="flex items-center gap-2 text-white/50">
                        <FolderTree className="w-4 h-4" />
                        <span>src/components/</span>
                      </div>
                      <div className="flex items-center gap-2 pl-4 text-[#FF6B00]">
                        <FolderTree className="w-4 h-4" />
                        <span>hyperiux/</span>
                      </div>
                      <div className="flex items-center gap-2 pl-8 text-emerald-400">
                        <FileCode2 className="w-3.5 h-3.5" />
                        <span>scroll-distortion.tsx</span>
                      </div>
                      <div className="flex items-center gap-2 pl-8 text-emerald-400">
                        <FileCode2 className="w-3.5 h-3.5" />
                        <span>horizontal-feature-reveal.tsx</span>
                      </div>
                      <div className="flex items-center gap-2 pl-8 text-emerald-400">
                        <FileCode2 className="w-3.5 h-3.5" />
                        <span>liquid-glass-cursor.tsx</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "tuning" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-white tracking-tight">
                      Total Parameter Access
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      Every curve is exposed. Every shader uniform is yours to adjust. You aren&apos;t stuck
                      with opinionated defaults that don&apos;t match your brand design language.
                    </p>
                    <div className="space-y-3 pt-2">
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-mono text-white/70">
                          <span>Transition Duration:</span>
                          <span className="text-[#FF6B00]">{easingDuration}s</span>
                        </div>
                        <input
                          type="range"
                          min="0.2"
                          max="2.0"
                          step="0.1"
                          value={easingDuration}
                          onChange={(e) => setEasingDuration(parseFloat(e.target.value))}
                          className="w-full h-1.5 bg-white/[0.1] rounded-lg appearance-none cursor-pointer accent-[#FF6B00]"
                        />
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-mono text-white/70">
                          <span>Spring Tension:</span>
                          <span className="text-[#FF6B00]">{easingTension}</span>
                        </div>
                        <input
                          type="range"
                          min="40"
                          max="260"
                          step="10"
                          value={easingTension}
                          onChange={(e) => setEasingTension(parseInt(e.target.value))}
                          className="w-full h-1.5 bg-white/[0.1] rounded-lg appearance-none cursor-pointer accent-[#FF6B00]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-black/60 border border-white/[0.08] flex flex-col items-center justify-center text-center h-[200px] relative overflow-hidden">
                    <div
                      className="w-14 h-14 rounded-2xl bg-[#FF6B00] shadow-[0_0_30px_rgba(255,107,0,0.5)] transition-all flex items-center justify-center text-black"
                      style={{
                        transitionDuration: `${easingDuration}s`,
                        transitionTimingFunction: `cubic-bezier(0.16, 1, 0.3, 1)`,
                      }}
                    >
                      <Sliders className="w-6 h-6" />
                    </div>
                    <span className="mt-4 text-xs font-mono text-white/50">
                      Live Bezier cubic-bezier(0.16, 1, 0.3, 1)
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Section 2: Large Kinetic Text Reveal Scrub */}
        <div className="max-w-5xl mx-auto text-center space-y-6 py-12">
          <span className="text-xs font-mono uppercase tracking-widest text-[#FF6B00] block">
            The Hyperiux Standard
          </span>

          <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.3] text-white/30 cursor-default select-none">
            {words.map((word, idx) => {
              const isHovered = hoveredWordIndex === idx;
              return (
                <span
                  key={`${word}-${idx}`}
                  onMouseEnter={() => setHoveredWordIndex(idx)}
                  onMouseLeave={() => setHoveredWordIndex(null)}
                  className={`inline-block mr-2.5 transition-all duration-300 ${
                    isHovered
                      ? "text-white scale-110 drop-shadow-[0_0_12px_rgba(255,107,0,0.8)]"
                      : "hover:text-white"
                  }`}
                >
                  {word}
                </span>
              );
            })}
          </p>
        </div>

        {/* Section 3: The 5 Engineering Guarantees */}
        <div>
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF6B00]">
              Engineering Guarantees
            </span>
            <h2 className="type-h1 text-white tracking-tight mt-2">
              Good Motion is Harder <br />
              <span className="text-white/60">Than it Looks.</span>
            </h2>
            <p className="type-body-lg text-white/60 mt-3">
              We did the heavy mathematical lifting so your team doesn&apos;t have to reinvent coordinate math on every project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="vault-card p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-[#FF6B00]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/[0.04] text-white/50 border border-white/[0.06]">
                        {pillar.tag}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-white tracking-tight">{pillar.title}</h3>
                    <p className="text-xs text-white/60 leading-relaxed">{pillar.description}</p>
                  </div>

                  <div className="pt-2 flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified Production Ready</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 4: FAQ Accordion */}
        <div id="faq" className="max-w-4xl mx-auto">
          <div className="text-center mb-12 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF6B00]">
              Clarity & Guarantees
            </span>
            <h2 className="type-h1 text-white">Questions, Answered.</h2>
            <p className="text-sm text-white/60">
              Everything you need to know about Hyperiux Vault integration and licensing.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-xl border border-white/[0.08] bg-[#141414] overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 hover:bg-white/[0.02] transition-colors"
                  >
                    <span className="text-base font-medium text-white">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-white/50 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[#FF6B00]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-white/70 leading-relaxed border-t border-white/[0.04] pt-4 animate-hx-fade">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}