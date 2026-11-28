"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Check,
  Code2,
  Copy,
  Download,
  Film,
  Package,
  Play,
  Sliders,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { EffectInteractiveStage } from "@/components/EffectInteractiveStage";
import { generateEffectCodeBundle } from "@/lib/effect-code-templates";

export interface EffectItem {
  name: string;
  slug?: string;
  title: string;
  category: string;
  categories?: string[];
  tier: "free" | "pro";
  dependencies: string[];
  tags?: string[];
  description: string;
  version?: string;
  exportName?: string;
  coverImage?: string;
  videoUrl?: string;
  isFeatured?: boolean;
  addedAt?: number;
  orderRank?: string;
  installCommand?: string;
}

interface EffectDetailModalProps {
  effect: EffectItem | null;
  onClose: () => void;
  initialTab?: "preview" | "code" | "install";
}

export function EffectDetailModal({
  effect,
  onClose,
  initialTab = "preview",
}: EffectDetailModalProps) {
  const [activeTab, setActiveTab] = useState<"preview" | "code" | "install">(initialTab);
  const [stageMode, setStageMode] = useState<"sandbox" | "video">("sandbox");
  const [speed, setSpeed] = useState(1.0);
  const [intensity, setIntensity] = useState(1.0);
  const [accentColor, setAccentColor] = useState("#C9A227");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
    setStageMode("sandbox");
    setSpeed(1.0);
    setIntensity(1.0);
  }, [effect?.slug, effect?.name, initialTab]);

  useEffect(() => {
    if (!effect) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [effect, onClose]);

  const codeBundle = useMemo(() => {
    if (!effect) return { componentCode: "", usageCode: "", cssCode: "" };
    return generateEffectCodeBundle(effect, { accentColor, speed, intensity });
  }, [effect, accentColor, speed, intensity]);

  if (!effect) return null;

  const effectSlug = effect.slug || effect.name;
  const cliCmd = effect.installCommand || `npx aio-ui add ${effectSlug}`;
  const deps = effect.dependencies?.length ? effect.dependencies : ["framer-motion", "lucide-react"];
  const installDepsCmd = `npm install ${deps.join(" ")}`;

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleDownloadTsx = () => {
    const blob = new Blob([codeBundle.componentCode], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${effectSlug}.tsx`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-effect-title"
      className="fixed inset-0 z-[1000] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div className="absolute inset-0" onClick={onClose} />

      <div
        className="relative z-10 w-full max-w-6xl max-h-[92vh] flex flex-col bg-[#0E1117] border border-white/15 shadow-2xl overflow-hidden text-[#FAF6F1]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-white/10 bg-[#0A0C10]">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider font-bold bg-[#C9A227] text-[#0A0A0A] inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Free & Unlocked
              </span>
              <span className="text-xs font-mono text-white/55 capitalize">
                {effect.category.replace(/-/g, " ")}
              </span>
              <span className="text-xs font-mono text-white/35">v{effect.version || "1.0.0"}</span>
            </div>
            <h2 id="modal-effect-title" className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF6F1] truncate">
              {effect.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#FAF6F1]/65 line-clamp-2 max-w-2xl">
              {effect.description}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleCopy("cli-top", cliCmd)}
              className="flex items-center gap-2 px-3 py-2 bg-[#161B24] hover:bg-[#1F2633] border border-white/15 text-xs font-mono text-[#FAF6F1] transition-colors cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5 text-[#C9A227]" />
              <span>{cliCmd}</span>
              {copiedId === "cli-top" ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-white/50" />
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 bg-white/5 hover:bg-[#C9A227] text-white/80 hover:text-[#0A0A0A] border border-white/15 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Stage Tabs Bar (Matching Original #effect-stage Tabs) */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-2.5 border-b border-white/10 bg-[#0A0A0A]">
          <div className="flex items-center gap-1" role="tablist" aria-label="Stage view">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "preview"}
              onClick={() => setActiveTab("preview")}
              className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeTab === "preview"
                  ? "bg-[#C9A227] text-[#0A0A0A]"
                  : "text-white/65 hover:text-white hover:bg-white/5"
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Interactive Preview
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "code"}
              onClick={() => setActiveTab("code")}
              className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeTab === "code"
                  ? "bg-[#C9A227] text-[#0A0A0A]"
                  : "text-white/65 hover:text-white hover:bg-white/5"
              }`}
            >
              <Code2 className="w-4 h-4" />
              Source Code (Free TSX)
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "install"}
              onClick={() => setActiveTab("install")}
              className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeTab === "install"
                  ? "bg-[#C9A227] text-[#0A0A0A]"
                  : "text-white/65 hover:text-white hover:bg-white/5"
              }`}
            >
              <Package className="w-4 h-4" />
              CLI & Integration
            </button>
          </div>

          {activeTab === "preview" && (
            <div className="flex items-center border border-white/15 bg-white/[0.03] p-0.5 text-xs font-mono">
              <button
                type="button"
                onClick={() => setStageMode("sandbox")}
                className={`inline-flex items-center gap-1.5 px-3 py-1 cursor-pointer transition-colors ${
                  stageMode === "sandbox" ? "bg-[#0A1F44] text-[#C9A227]" : "text-white/60 hover:text-white"
                }`}
              >
                <Sparkles className="w-3 h-3" />
                Playground
              </button>
              <button
                type="button"
                onClick={() => setStageMode("video")}
                className={`inline-flex items-center gap-1.5 px-3 py-1 cursor-pointer transition-colors ${
                  stageMode === "video" ? "bg-[#0A1F44] text-[#C9A227]" : "text-white/60 hover:text-white"
                }`}
              >
                <Film className="w-3 h-3" />
                Motion Video
              </button>
            </div>
          )}
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {activeTab === "preview" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-8 relative min-h-[380px] border border-white/15 bg-[#08090C] overflow-hidden">
                <EffectInteractiveStage
                  effect={effect}
                  mode={stageMode}
                  speed={speed}
                  intensity={intensity}
                  accentColor={accentColor}
                />
              </div>

              {/* Right Sidebar: Live Remixer Controls */}
              <div className="lg:col-span-4 flex flex-col justify-between gap-5 p-5 border border-white/12 bg-[#0A0C10]">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/75">
                      <Sliders className="w-4 h-4 text-[#C9A227]" />
                      Live Controls
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400">60 FPS Unlocked</span>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-white/60">Motion Speed</span>
                      <span className="font-mono text-[#C9A227]">{speed.toFixed(1)}x</span>
                    </div>
                    <input
                      type="range"
                      min="0.3"
                      max="2.5"
                      step="0.1"
                      value={speed}
                      onChange={(e) => setSpeed(parseFloat(e.target.value))}
                      className="w-full accent-[#C9A227] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-white/60">Effect Intensity</span>
                      <span className="font-mono text-[#C9A227]">{intensity.toFixed(1)}x</span>
                    </div>
                    <input
                      type="range"
                      min="0.4"
                      max="2.2"
                      step="0.1"
                      value={intensity}
                      onChange={(e) => setIntensity(parseFloat(e.target.value))}
                      className="w-full accent-[#C9A227] cursor-pointer"
                    />
                  </div>

                  <div>
                    <span className="block text-xs text-white/60 mb-2">Accent Color</span>
                    <div className="flex items-center gap-2.5">
                      {["#C9A227", "#7A0B1B", "#FAF6F1", "#3B82F6", "#10B981"].map((color) => (
                        <button
                          key={color}
                          type="button"
                          onClick={() => setAccentColor(color)}
                          aria-label={`Select accent color ${color}`}
                          style={{ backgroundColor: color }}
                          className={`w-7 h-7 cursor-pointer transition-transform ${
                            accentColor === color
                              ? "scale-110 ring-2 ring-white ring-offset-2 ring-offset-[#0A0C10]"
                              : "opacity-75 hover:opacity-100"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {deps.map((dep) => (
                      <span
                        key={dep}
                        className="px-2 py-0.5 text-[11px] font-mono border border-white/10 bg-white/5 text-white/75"
                      >
                        {dep}
                      </span>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveTab("code")}
                      className="flex items-center justify-center gap-1.5 bg-[#C9A227] px-3 py-2 text-xs font-semibold text-[#0A0A0A] hover:bg-[#E3BE49] cursor-pointer"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      Get TSX Code
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadTsx}
                      className="flex items-center justify-center gap-1.5 border border-white/20 bg-white/5 px-3 py-2 text-xs font-mono text-[#FAF6F1] hover:border-[#C9A227] cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "code" && (
            <div className="space-y-5">
              {/* Component Code */}
              <div className="border border-white/12 bg-[#08090C] overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#10141D]">
                  <span className="text-xs font-mono text-white/75">
                    components/aio/{effectSlug}.tsx — Ready to Paste
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleDownloadTsx}
                      className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono border border-white/15 text-white/80 hover:border-[#C9A227] cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      .tsx
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy("tsx-code", codeBundle.componentCode)}
                      className="flex items-center gap-1.5 px-3 py-1 text-xs font-mono bg-[#C9A227] text-[#0A0A0A] font-semibold hover:bg-[#E3BE49] cursor-pointer"
                    >
                      {copiedId === "tsx-code" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedId === "tsx-code" ? "Copied TSX" : "Copy Component"}
                    </button>
                  </div>
                </div>
                <pre className="p-4 text-xs font-mono text-emerald-200 overflow-x-auto leading-relaxed max-h-[360px]">
                  <code>{codeBundle.componentCode}</code>
                </pre>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="border border-white/12 bg-[#08090C] overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#10141D]">
                    <span className="text-xs font-mono text-white/75">Usage Example (page.tsx)</span>
                    <button
                      type="button"
                      onClick={() => handleCopy("usage-code", codeBundle.usageCode)}
                      className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono text-[#C9A227] hover:text-white cursor-pointer"
                    >
                      {copiedId === "usage-code" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedId === "usage-code" ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <pre className="p-4 text-xs font-mono text-amber-100/90 overflow-x-auto leading-relaxed">
                    <code>{codeBundle.usageCode}</code>
                  </pre>
                </div>

                <div className="border border-white/12 bg-[#08090C] overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#10141D]">
                    <span className="text-xs font-mono text-white/75">Reduced Motion & Tokens CSS</span>
                    <button
                      type="button"
                      onClick={() => handleCopy("css-code", codeBundle.cssCode)}
                      className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono text-[#C9A227] hover:text-white cursor-pointer"
                    >
                      {copiedId === "css-code" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedId === "css-code" ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <pre className="p-4 text-xs font-mono text-sky-200 overflow-x-auto leading-relaxed">
                    <code>{codeBundle.cssCode}</code>
                  </pre>
                </div>
              </div>
            </div>
          )}

          {activeTab === "install" && (
            <div className="space-y-5 max-w-3xl mx-auto py-2">
              <div className="p-5 border border-white/12 bg-[#0A0C10] space-y-4">
                <h4 className="font-serif text-lg font-medium text-[#FAF6F1]">
                  1. Install via AIO CLI (Unlocked Free Access)
                </h4>
                <div className="flex items-center justify-between p-3.5 bg-black/60 border border-white/10">
                  <code className="text-xs sm:text-sm font-mono text-[#C9A227]">$ {cliCmd}</code>
                  <button
                    type="button"
                    onClick={() => handleCopy("cli-cmd", cliCmd)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-[#C9A227] text-[#0A0A0A] font-semibold cursor-pointer"
                  >
                    {copiedId === "cli-cmd" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedId === "cli-cmd" ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="p-5 border border-white/12 bg-[#0A0C10] space-y-4">
                <h4 className="font-serif text-lg font-medium text-[#FAF6F1]">
                  2. Peer Packages ({deps.length})
                </h4>
                <div className="flex items-center justify-between p-3.5 bg-black/60 border border-white/10">
                  <code className="text-xs font-mono text-emerald-300">$ {installDepsCmd}</code>
                  <button
                    type="button"
                    onClick={() => handleCopy("deps-cmd", installDepsCmd)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-white/15 text-[#FAF6F1] hover:border-[#C9A227] cursor-pointer"
                  >
                    {copiedId === "deps-cmd" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedId === "deps-cmd" ? "Copied" : "Copy"}
                  </button>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  All 185 components in the AIO Showcase are free to preview, test interactively, download as TSX, and ship commercially in client deployments.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
