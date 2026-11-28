"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Sparkles, Zap, ArrowRight, Shield, CheckCircle2, Lock } from "lucide-react";
import { HyperiuxButton } from "./HyperiuxButton";

export function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"quarterly" | "yearly">("yearly");
  const [checkoutModalPlan, setCheckoutModalPlan] = useState<string | null>(null);

  const plans = [
    {
      id: "pro",
      name: "Pro",
      tagline: "For developers shipping polished interfaces",
      priceQuarterly: 79,
      priceYearly: 229,
      period: billingCycle === "yearly" ? "/year" : "/quarter",
      savings: billingCycle === "yearly" ? "Save 27%" : null,
      ctaText: "Start Pro",
      highlight: false,
      features: [
        "Access to 180+ source-first interaction effects",
        "Direct copy-paste and CLI install (`npx hyperiux add`)",
        "React, Next.js, and TypeScript ready",
        "Tailwind CSS styling and customization tokens",
        "Perpetual ownership of installed source code",
        "Free updates during active subscription",
        "Community Discord access & component requests",
      ],
    },
    {
      id: "pro_plus",
      name: "Pro+",
      tagline: "For builders who ship whole sites and full experiences",
      priceQuarterly: 149,
      priceYearly: 399,
      period: billingCycle === "yearly" ? "/year" : "/quarter",
      savings: billingCycle === "yearly" ? "Save 33%" : null,
      ctaText: "Get Pro+",
      highlight: true,
      badge: "Most Popular",
      features: [
        "Everything in Pro tier included",
        "Full production website templates",
        "Complete agency-grade creative WebGL scenes",
        "Multi-seat commercial license for client projects",
        "Priority Discord engineering channel & direct creator access",
        "Direct requests for new physics presets & shaders",
        "Early access to new weekly effect drops",
      ],
    },
  ];

  return (
    <section id="pricing" className="relative py-28 border-t border-white/[0.08] bg-[#111111] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] bg-[#FF6B00]/[0.07] blur-[170px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/20">
            <Sparkles className="w-3.5 h-3.5" /> Simple, Transparent Pricing
          </span>
          <h2 className="type-h1 text-white tracking-tight">
            Two Plans. <br />
            <span className="text-gradient-orange">Every Moment Covered.</span>
          </h2>
          <p className="type-body-lg text-white/60">
            Upgrade to Pro to unlock our full vault of 180+ agency-grade interactions, or stick with
            70+ free effects forever.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="pt-4 flex items-center justify-center">
            <div className="flex items-center p-1 rounded-2xl bg-white/[0.05] border border-white/[0.1] text-xs font-medium shadow-inner">
              <button
                type="button"
                onClick={() => setBillingCycle("quarterly")}
                className={`px-5 py-2.5 rounded-xl transition-all font-medium ${
                  billingCycle === "quarterly"
                    ? "bg-white text-black font-semibold shadow-md"
                    : "text-white/60 hover:text-white"
                }`}
              >
                Quarterly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("yearly")}
                className={`relative px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 font-medium ${
                  billingCycle === "yearly"
                    ? "bg-white text-black font-semibold shadow-md"
                    : "text-white/60 hover:text-white"
                }`}
              >
                <span>Yearly</span>
                <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded-md bg-[#FF6B00] text-black">
                  Save 27%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => {
            const price = billingCycle === "yearly" ? plan.priceYearly : plan.priceQuarterly;

            return (
              <div
                key={plan.id}
                className={`rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 relative ${
                  plan.highlight
                    ? "bg-gradient-to-b from-[#1b1b1b] to-[#131313] border-2 border-[#FF6B00] shadow-[0_0_50px_-10px_rgba(255,107,0,0.3)]"
                    : "bg-[#151515] border border-white/[0.1] hover:border-white/[0.2]"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3.5 right-8 px-3.5 py-1 rounded-full bg-[#FF6B00] text-black text-[11px] font-mono uppercase tracking-wider font-extrabold shadow-lg">
                    {plan.badge}
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white tracking-tight">{plan.name}</h3>
                    <p className="text-xs text-white/50 mt-2 leading-relaxed">{plan.tagline}</p>
                  </div>

                  {/* Price Display */}
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                      ${price}
                    </span>
                    <span className="text-sm font-mono text-white/50">{plan.period}</span>
                    {plan.savings && (
                      <span className="text-xs font-mono font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                        {plan.savings}
                      </span>
                    )}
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
                  <button
                    type="button"
                    onClick={() => setCheckoutModalPlan(plan.name)}
                    className={`w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer ${
                      plan.highlight
                        ? "bg-[#FF6B00] hover:bg-[#ff8533] text-black font-bold shadow-[0_0_25px_-3px_rgba(255,107,0,0.6)] hover:scale-[1.02]"
                        : "bg-white text-black hover:bg-neutral-200 hover:scale-[1.02]"
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Free Core Guarantee Banner */}
        <div className="mt-14 max-w-5xl mx-auto rounded-2xl border border-white/[0.08] bg-[#161616]/70 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Need just the essentials?</h4>
              <p className="text-xs text-white/60">
                70+ effects are free forever. No credit card required. Single command CLI install.
              </p>
            </div>
          </div>

          <Link
            href="#effects"
            className="px-4 py-2 rounded-xl text-xs font-mono bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-white transition-colors whitespace-nowrap"
          >
            Browse Free Catalog →
          </Link>
        </div>
      </div>

      {/* Interactive Mock Checkout Modal */}
      {checkoutModalPlan && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-hx-fade"
          onClick={() => setCheckoutModalPlan(null)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-white/[0.12] bg-[#141414] p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#FF6B00]" />
                <h3 className="text-base font-semibold text-white">Hyperiux Checkout</h3>
              </div>
              <button
                onClick={() => setCheckoutModalPlan(null)}
                className="text-white/40 hover:text-white text-xs font-mono"
              >
                close
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] flex justify-between items-center">
                <div>
                  <div className="text-sm font-semibold text-white">
                    Hyperiux Vault {checkoutModalPlan} ({billingCycle})
                  </div>
                  <div className="text-xs text-white/50">Instant CLI activation token</div>
                </div>
                <div className="text-lg font-bold text-[#FF6B00]">
                  $
                  {checkoutModalPlan === "Pro+"
                    ? billingCycle === "yearly"
                      ? 399
                      : 149
                    : billingCycle === "yearly"
                    ? 229
                    : 79}
                </div>
              </div>

              <p className="text-xs text-white/60 leading-relaxed">
                You will receive your secret authentication token to unlock the Pro registry:
                <code className="block mt-1 p-2 rounded bg-black text-[#FF6B00] font-mono text-xs">
                  npx hyperiux auth login --key=vault_live_...
                </code>
              </p>
            </div>

            <button
              onClick={() => {
                alert("Demo Mode: Checkout simulation complete! You have Pro access.");
                setCheckoutModalPlan(null);
              }}
              className="w-full py-3 rounded-xl bg-[#FF6B00] hover:bg-[#ff8533] text-black font-bold text-sm transition-all"
            >
              Confirm & Activate
            </button>
          </div>
        </div>
      )}
    </section>
  );
}