"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Sparkles, Zap, ArrowRight, Shield } from "lucide-react";

export function PricingPlaceholder() {
  const [billingCycle, setBillingCycle] = useState<"quarterly" | "yearly">("yearly");

  const plans = [
    {
      id: "pro",
      name: "Pro",
      description: "For individual builders and creative developers crafting top-tier web experiences.",
      price: billingCycle === "yearly" ? 289 : 99,
      period: billingCycle === "yearly" ? "/year" : "/quarter",
      savings: billingCycle === "yearly" ? "Save 27%" : null,
      ctaText: "Start Pro",
      highlight: false,
      features: [
        "180+ Pro interactive effects and WebGL components",
        "70+ Free effects with lifetime access",
        "Full source code ownership (direct copy into your repo)",
        "Single-command installation via `npx hyperiux add`",
        "Commercial license for unlimited personal & client projects",
        "Regular drops of new interactive components",
        "Community Discord access",
      ],
    },
    {
      id: "pro-plus",
      name: "Pro+",
      description: "For studios, digital agencies, and high-growth frontend engineering teams.",
      price: billingCycle === "yearly" ? 499 : 199,
      period: billingCycle === "yearly" ? "/year" : "/quarter",
      savings: billingCycle === "yearly" ? "Save 37%" : null,
      ctaText: "Get Pro+",
      highlight: true,
      features: [
        "Everything included in Pro",
        "Team & Studio multi-seat license (up to 10 devs)",
        "Priority 1-on-1 animation & shader support",
        "Private Discord engineering channel with core creators",
        "Early access to beta interaction kits & design files",
        "Direct requests for new effects and physics presets",
        "Custom billing & invoicing",
      ],
    },
  ];

  return (
    <section id="pricing" className="relative py-28 border-t border-white/[0.08] bg-[#111111] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#FF6B00]/[0.06] blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/20">
            <Sparkles className="w-3.5 h-3.5" /> Simple, Transparent Pricing
          </span>
          <h2 className="type-h1 text-white tracking-tight">
            Two Plans. <br />
            <span className="text-gradient-orange">Every Moment Covered.</span>
          </h2>
          <p className="type-body-lg text-white/60">
            Upgrade to Pro to unlock our full vault of 180+ agency-grade interactions, or stick with 70+ free effects forever.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="pt-4 flex items-center justify-center">
            <div className="flex items-center p-1 rounded-2xl bg-white/[0.05] border border-white/[0.1] text-xs font-medium">
              <button
                onClick={() => setBillingCycle("quarterly")}
                className={`px-4 py-2 rounded-xl transition-all ${
                  billingCycle === "quarterly"
                    ? "bg-white text-black font-semibold shadow-md"
                    : "text-white/60 hover:text-white"
                }`}
              >
                Quarterly
              </button>
              <button
                onClick={() => setBillingCycle("yearly")}
                className={`relative px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
                  billingCycle === "yearly"
                    ? "bg-white text-black font-semibold shadow-md"
                    : "text-white/60 hover:text-white"
                }`}
              >
                <span>Yearly</span>
                <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold rounded-md bg-[#FF6B00] text-white">
                  Save 27%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 relative ${
                plan.highlight
                  ? "bg-gradient-to-b from-[#1c1c1c] to-[#141414] border-2 border-[#FF6B00] shadow-[0_0_40px_-10px_rgba(255,107,0,0.3)]"
                  : "bg-[#151515] border border-white/[0.1] hover:border-white/[0.2]"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 right-8 px-3 py-1 rounded-full bg-[#FF6B00] text-white text-[11px] font-mono uppercase tracking-wider font-semibold shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">{plan.name}</h3>
                  <p className="text-xs text-white/50 mt-2 leading-relaxed">{plan.description}</p>
                </div>

                {/* Price Display */}
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                    ${plan.price}
                  </span>
                  <span className="text-sm font-mono text-white/50">{plan.period}</span>
                </div>

                <div className="h-[1px] bg-white/[0.08]" />

                {/* Features List */}
                <div className="space-y-3.5">
                  <span className="text-xs font-mono uppercase tracking-wider text-white/40 block">
                    What&apos;s included:
                  </span>
                  {plan.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-3 text-xs sm:text-sm text-white/80">
                      <div className="mt-0.5 p-0.5 rounded-full bg-[#FF6B00]/20 text-[#FF6B00] shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="leading-snug">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-8 mt-8 border-t border-white/[0.06]">
                <Link
                  href={`#checkout-${plan.id}`}
                  className={`w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
                    plan.highlight
                      ? "bg-[#FF6B00] hover:bg-[#ff8533] text-white shadow-[0_0_20px_-3px_rgba(255,107,0,0.6)] hover:scale-[1.02]"
                      : "bg-white text-black hover:bg-neutral-200 hover:scale-[1.02]"
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <p className="text-[11px] text-center text-white/40 mt-3 font-mono">
                  Instant repository access • Cancel anytime
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
