"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Copy, Check, Terminal, Play, Sparkles, Zap, ArrowRight } from "lucide-react";
import { VaultAtom } from "./icons/VaultAtom";

export function HeroPlaceholder({ onOpenJankModal }: { onOpenJankModal?: () => void }) {
  const [copied, setCopied] = useState(false);
  const cliCommand = "npx hyperiux add scroll-distortion";

  const handleCopy = () => {
    navigator.clipboard.writeText(cliCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background radial orange glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-[#FF6B00]/[0.12] blur-[150px] rounded-full pointer-events-none" />

      {/* Grid pattern background */}
      <div className="absolute inset-0 bg-dot-grid opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          {/* Announcement / Easter Egg Trigger Pill */}
          <div className="inline-flex items-center gap-2 p-1 pl-2.5 pr-3 rounded-full bg-white/[0.04] border border-white/[0.08] hover:border-[#FF6B00]/40 transition-colors">
            <span className="flex h-2 w-2 rounded-full bg-[#FF6B00] animate-pulse" />
            <span className="text-xs font-mono text-white/70">
              Easter Egg:{" "}
              <button
                onClick={onOpenJankModal}
                className="underline underline-offset-2 decoration-[#FF6B00] text-white hover:text-[#FF6B00] transition-colors egg-glint"
              >
                Spot the Jank?
              </button>
            </span>
            <span className="text-xs bg-[#FF6B00]/20 text-[#FF6B00] px-2 py-0.5 rounded-full font-mono uppercase text-[10px]">
              60fps
            </span>
          </div>

          {/* Main H1 Headline */}
          <h1 className="type-display text-white tracking-tight font-semibold">
            The Interaction Layer <br />
            <span className="text-gradient-orange">Your Website Is Missing.</span>
          </h1>

          {/* Subtitle */}
          <p className="type-body-lg text-white/70 max-w-2xl mx-auto">
            Scroll systems, cursor effects, text reveals, page transitions, and WebGL scenes, refined on real client launches. Real, inspectable code you own.
          </p>

          {/* CTAs & CLI Install Command */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="#effects"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#FF6B00] hover:bg-[#ff8533] text-white font-semibold text-sm transition-all duration-200 shadow-[0_0_25px_-3px_rgba(255,107,0,0.5)] hover:shadow-[0_0_30px_-2px_rgba(255,107,0,0.8)] hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <span>Browse 70+ Free Effects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="#pricing"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.1] text-white font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#FF6B00]" />
              <span>Explore Pro</span>
            </Link>
          </div>

          {/* Fast CLI Copy Pill */}
          <div className="pt-2 flex justify-center">
            <button
              onClick={handleCopy}
              className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-lg bg-[#161616] border border-white/[0.08] hover:border-white/[0.2] transition-colors text-xs font-mono text-white/80 shadow-md"
              title="Click to copy install command"
            >
              <Terminal className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>{cliCommand}</span>
              <div className="p-1 rounded bg-white/[0.06] group-hover:bg-white/[0.1] transition-colors">
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-white/50 group-hover:text-white" />
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Hero Interactive Canvas Showcase Container */}
        <div className="mt-14 max-w-5xl mx-auto">
          <div className="relative rounded-2xl border border-white/[0.1] bg-[#141414] shadow-2xl overflow-hidden group">
            {/* Window titlebar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08] bg-[#181818]/80 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-2 text-xs font-mono text-white/40">hyperiux-vault-preview.tsx</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-white/50">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>60 FPS • GPU ACCELERATED</span>
              </div>
            </div>

            {/* Showcase Visual Area */}
            <div className="relative h-[320px] sm:h-[440px] flex items-center justify-center p-6 bg-gradient-to-b from-[#141414] to-[#0d0d0d] overflow-hidden">
              <div className="absolute inset-0 bg-dot-grid-dense opacity-20" />
              
              {/* Central Glowing Atom with interactive orbits */}
              <div className="relative flex flex-col items-center justify-center space-y-4 text-center z-10">
                <div className="relative p-6 rounded-3xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl group-hover:border-[#FF6B00]/40 transition-colors duration-500 shadow-2xl">
                  <VaultAtom className="h-20 w-20 text-[#FF6B00] animate-pulse-glow" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-medium text-white">Scroll Distortion & Fluid Mesh</h3>
                  <p className="text-xs text-white/50 font-mono">React 18 • Framer Motion • WebGL Shader</p>
                </div>
              </div>

              {/* Decorative side badges */}
              <div className="absolute bottom-6 left-6 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/60 border border-white/[0.08] backdrop-blur text-xs font-mono text-white/70">
                <Zap className="w-3.5 h-3.5 text-[#FF6B00]" />
                <span>Zero runtime bloat</span>
              </div>

              <div className="absolute bottom-6 right-6 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/60 border border-white/[0.08] backdrop-blur text-xs font-mono text-white/70">
                <span className="text-[#FF6B00]">70+</span> Free Catalog Items
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
