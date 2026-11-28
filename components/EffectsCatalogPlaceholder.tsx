"use client";

import React, { useState, useMemo } from "react";
import { Search, Terminal, Copy, Check, Sparkles, Filter, ExternalLink, ArrowRight } from "lucide-react";
import { EffectDetailModal, EffectItem } from "./EffectDetailModal";

const DEFAULT_EFFECTS: EffectItem[] = [
  {
    name: "scroll-distortion",
    title: "Scroll Distortion",
    category: "scroll-effects",
    tier: "free",
    dependencies: ["gsap", "three"],
    description: "Fluid WebGL mesh distortion responding to scroll velocity and inertia.",
    version: "1.0.4",
  },
  {
    name: "horizontal-feature-reveal",
    title: "Horizontal Feature Reveal",
    category: "scroll-effects",
    tier: "free",
    dependencies: ["gsap", "lenis"],
    description: "Pin-section horizontal card layout with progressive depth reveal.",
    version: "1.0.2",
  },
  {
    name: "rotation-slider",
    title: "Rotation Slider",
    category: "scroll-effects",
    tier: "free",
    dependencies: ["gsap"],
    description: "3D circular wheel carousel with smooth momentum and snapping.",
    version: "1.1.0",
  },
  {
    name: "parallax-slider",
    title: "Parallax Slider",
    category: "scroll-effects",
    tier: "free",
    dependencies: ["framer-motion"],
    description: "Multi-layered depth parallax slider with directional cursor velocity.",
    version: "1.0.0",
  },
  {
    name: "ribbon-drift",
    title: "Ribbon Drift",
    category: "scroll-effects",
    tier: "free",
    dependencies: ["three", "gsap"],
    description: "Shader ribbon wave simulating silk drift across page scroll bounds.",
    version: "1.0.5",
  },
  {
    name: "split-roll",
    title: "Split Roll",
    category: "text-animations",
    tier: "free",
    dependencies: ["gsap", "lenis"],
    description: "Dual-cylinder text and asset roll with offset counter-rotation.",
    version: "1.0.2",
  },
  {
    name: "magnetic-cursor",
    title: "Magnetic Cursor",
    category: "cursor-effects",
    tier: "free",
    dependencies: ["framer-motion"],
    description: "Spring-snapping magnetic cursor with target bounding box absorption.",
    version: "1.0.1",
  },
  {
    name: "fluid-cursor",
    title: "Fluid Cursor",
    category: "cursor-effects",
    tier: "free",
    dependencies: ["three"],
    description: "Fluid simulation cursor trail with organic dissipation physics.",
    version: "1.2.0",
  },
  {
    name: "animated-split-text",
    title: "Animated Split Text",
    category: "text-animations",
    tier: "free",
    dependencies: ["gsap"],
    description: "Letter-by-letter kinetic stagger with customizable easing curves.",
    version: "1.0.0",
  },
  {
    name: "scramble-text",
    title: "Scramble Text",
    category: "text-animations",
    tier: "free",
    dependencies: ["framer-motion"],
    description: "Glyph scramble and decode sequence for headlines.",
    version: "1.0.3",
  },
  {
    name: "block-transition",
    title: "Block Transition",
    category: "page-transitions",
    tier: "free",
    dependencies: ["framer-motion"],
    description: "Multi-slice curtain wipe for Next.js App Router page navigation.",
    version: "1.0.1",
  },
  {
    name: "grid-tunnel",
    title: "Grid Tunnel",
    category: "webgl-effects",
    tier: "free",
    dependencies: ["three", "@react-three/fiber"],
    description: "Infinite refractive tunnel with real-time depth parallax.",
    version: "1.1.2",
  },
];

const CATEGORIES = [
  { id: "all", label: "All Effects" },
  { id: "scroll", label: "Scroll Systems" },
  { id: "cursor", label: "Cursor Effects" },
  { id: "text", label: "Text Reveals" },
  { id: "transitions", label: "Page Transitions" },
  { id: "webgl", label: "WebGL Scenes" },
];

export function EffectsCatalogPlaceholder({ initialEffects }: { initialEffects?: EffectItem[] }) {
  const [effectsList] = useState<EffectItem[]>(initialEffects && initialEffects.length > 0 ? initialEffects : DEFAULT_EFFECTS);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedTier, setSelectedTier] = useState<"all" | "free" | "pro">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeModalEffect, setActiveModalEffect] = useState<EffectItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredEffects = useMemo(() => {
    return effectsList.filter((eff) => {
      const matchesCat =
        selectedCategory === "all" ||
        eff.category.toLowerCase().includes(selectedCategory.toLowerCase());
      const matchesTier = selectedTier === "all" || eff.tier === selectedTier;
      const matchesQuery =
        searchQuery === "" ||
        eff.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        eff.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (eff.description && eff.description.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCat && matchesTier && matchesQuery;
    });
  }, [effectsList, selectedCategory, selectedTier, searchQuery]);

  const handleCopyCmd = (e: React.MouseEvent, effName: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`npx hyperiux add ${effName}`);
    setCopiedId(effName);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="effects" className="relative py-24 border-t border-white/[0.08] bg-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/20 mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Interactive Library
            </div>
            <h2 className="type-h1 text-white tracking-tight">
              Explore the Moments <br />
              <span className="text-white/60">Your Website is Missing.</span>
            </h2>
          </div>

          <p className="text-sm text-white/60 max-w-md">
            Click any effect to view source code, adjust animation parameters, and install directly into your Next.js project with real files.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? "bg-white text-black font-semibold shadow-md"
                    : "text-white/60 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search & Tier filter */}
          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by name..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#FF6B00] transition-colors"
              />
            </div>

            {/* Tier filter pill buttons */}
            <div className="flex items-center p-1 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-mono">
              <button
                onClick={() => setSelectedTier("all")}
                className={`px-2.5 py-1 rounded-lg transition-colors ${
                  selectedTier === "all" ? "bg-white/[0.12] text-white" : "text-white/40 hover:text-white"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setSelectedTier("free")}
                className={`px-2.5 py-1 rounded-lg transition-colors ${
                  selectedTier === "free" ? "bg-emerald-500/20 text-emerald-400" : "text-white/40 hover:text-white"
                }`}
              >
                Free
              </button>
              <button
                onClick={() => setSelectedTier("pro")}
                className={`px-2.5 py-1 rounded-lg transition-colors ${
                  selectedTier === "pro" ? "bg-[#FF6B00]/20 text-[#FF6B00]" : "text-white/40 hover:text-white"
                }`}
              >
                Pro
              </button>
            </div>
          </div>
        </div>

        {/* Effects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEffects.map((eff) => (
            <div
              key={eff.name}
              onClick={() => setActiveModalEffect(eff)}
              className="vault-card group cursor-pointer p-5 flex flex-col justify-between h-[230px] overflow-hidden"
            >
              {/* Card Top: Badges & Category */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider font-semibold ${
                      eff.tier === "pro"
                        ? "bg-[#FF6B00]/15 text-[#FF6B00] border border-[#FF6B00]/30"
                        : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                    }`}
                  >
                    {eff.tier}
                  </span>
                  <span className="text-[11px] font-mono text-white/40 uppercase">{eff.category}</span>
                </div>

                <h3 className="text-base font-semibold text-white group-hover:text-[#FF6B00] transition-colors capitalize">
                  {eff.name.replace(/-/g, " ")}
                </h3>

                <p className="text-xs text-white/50 mt-1.5 line-clamp-2 leading-relaxed">
                  {eff.description || "Production-grade interactive component with fluid interpolation."}
                </p>
              </div>

              {/* Card Bottom: Dependencies & CLI copy */}
              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 overflow-hidden">
                  {eff.dependencies?.map((dep) => (
                    <span
                      key={dep}
                      className="px-1.5 py-0.5 text-[10px] font-mono bg-white/[0.04] text-white/60 rounded border border-white/[0.06]"
                    >
                      {dep}
                    </span>
                  ))}
                </div>

                <button
                  onClick={(e) => handleCopyCmd(e, eff.name)}
                  className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] hover:border-white/[0.2] rounded-md text-white/70 hover:text-white transition-colors"
                  title="Copy install command"
                >
                  <Terminal className="w-3 h-3 text-[#FF6B00]" />
                  <span>{copiedId === eff.name ? "Copied" : "add"}</span>
                  {copiedId === eff.name ? (
                    <Check className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <Copy className="w-3 h-3 opacity-60" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredEffects.length === 0 && (
          <div className="py-20 text-center border border-white/[0.08] rounded-2xl bg-white/[0.02]">
            <p className="text-base text-white/60">No effects found matching your filter criteria.</p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSelectedTier("all");
                setSearchQuery("");
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-[#FF6B00] bg-[#FF6B00]/10 border border-[#FF6B00]/20 rounded-lg hover:bg-[#FF6B00]/20 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Modal Container */}
      <EffectDetailModal effect={activeModalEffect} onClose={() => setActiveModalEffect(null)} />
    </section>
  );
}
