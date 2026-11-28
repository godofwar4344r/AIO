"use client";

import React, { useState } from "react";
import { Terminal, Code, Cpu, ShieldCheck, Layers, ChevronDown, CheckCircle2 } from "lucide-react";

const VALUE_PILLARS = [
  {
    icon: Code,
    title: "Source code you own",
    description: "No black-box npm runtime packages or locked dependencies. The component files are copied directly into your components folder. Inspect every line, tweak easing curves, and commit to your repo.",
  },
  {
    icon: Terminal,
    title: "One command. Real files.",
    description: "Install directly via `npx hyperiux add <effect>`. Tailored for modern Next.js 14+ App Router, Tailwind CSS, and TypeScript right out of the box.",
  },
  {
    icon: Cpu,
    title: "Dependency-honest",
    description: "We tell you exactly what each component needs—whether it's GSAP, Framer Motion, Lenis, or Three.js. No hidden peer dependency nightmares.",
  },
  {
    icon: Layers,
    title: "Motion identity, not decoration",
    description: "Crafted by creative frontend specialists who build award-winning client launches. Designed to elevate brand perception, not distract users.",
  },
];

const FAQS = [
  {
    q: "What is Hyperiux Vault?",
    a: "Hyperiux Vault is a source-first interaction engineering library for React and Next.js. Rather than offering basic form buttons, Vault gives you high-end scroll systems, cursor physics, text kinetic reveals, and WebGL scenes that turn frontend into brand value.",
  },
  {
    q: "How does Vault fit with a UI component library?",
    a: "Vault is designed to work seamlessly alongside shadcn/ui, Tailwind, and Radix. While standard UI kits handle static inputs and modals, Vault handles the dynamic interaction layer—the motion and kinetic feel that gives a product its soul.",
  },
  {
    q: "Why use Vault if I already know GSAP, Motion, or Three.js?",
    a: "Building agency-grade physics from scratch takes days per component: tuning bezier curves, ensuring mobile responsive fallback, and handling scroll synchronization. Vault provides production-tested, performant implementations ready to customize in seconds.",
  },
  {
    q: "Do I own the code?",
    a: "Yes. Every component is copied directly into your repository. You have 100% ownership, zero external vendor lock-in, and full freedom to modify the code for client or commercial projects.",
  },
  {
    q: "Will Vault effects hurt performance?",
    a: "All Vault effects run on GPU composite layers (transforms and opacity) without triggering layout recalculations. They support reduced-motion media queries and degrade gracefully on low-power devices.",
  },
  {
    q: "Does Vault support reduced motion?",
    a: "Yes. Every effect includes built-in respect for the `prefers-reduced-motion` media query, collapsing complex motion into clean, instantaneous transitions for users who require accessibility settings.",
  },
];

export function ValuePropsPlaceholder() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="relative py-28 border-t border-white/[0.08] bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28">
        {/* Section 1: Pillars */}
        <div>
          <div className="max-w-3xl mb-16">
            <span className="text-xs font-mono uppercase tracking-wider text-[#FF6B00]">Engineering Standard</span>
            <h2 className="type-h1 text-white tracking-tight mt-2">
              Built for Teams Where the <br />
              <span className="text-white/60">Frontend is the Brand.</span>
            </h2>
            <p className="type-body-lg text-white/60 mt-4">
              Generic templates don&apos;t cut it anymore. Hyperiux Vault gives you creative agency frontend without the agency timeline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="vault-card p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-[#FF6B00]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
                    <p className="text-xs text-white/60 leading-relaxed">{pillar.description}</p>
                  </div>
                  <div className="pt-2 flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Zero lock-in</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 2: FAQ Accordion */}
        <div id="faq" className="max-w-4xl mx-auto">
          <div className="text-center mb-12 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-[#FF6B00]">Clarity & Guarantees</span>
            <h2 className="type-h1 text-white">Questions, Answered.</h2>
            <p className="text-sm text-white/60">Everything you need to know about Hyperiux Vault integration and licensing.</p>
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
