"use client";

import React, { useState, useEffect } from "react";
import { X, Sparkles, AlertTriangle, CheckCircle, Flame, RefreshCw, Cpu, Zap } from "lucide-react";
import confetti from "canvas-confetti";

interface SpotTheJankModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SpotTheJankModal({ isOpen, onClose }: SpotTheJankModalProps) {
  const [mode, setMode] = useState<"jank" | "smooth">("jank");
  const [fixed, setFixed] = useState(false);
  const [liveFps, setLiveFps] = useState(14.8);
  const [droppedFrames, setDroppedFrames] = useState(42);

  // Fluctuating FPS simulation
  useEffect(() => {
    if (!isOpen) return;

    const interval = setInterval(() => {
      if (mode === "jank") {
        setLiveFps(parseFloat((12 + Math.random() * 5.5).toFixed(1)));
        setDroppedFrames((prev) => prev + Math.floor(Math.random() * 3));
      } else {
        setLiveFps(parseFloat((59.4 + Math.random() * 0.6).toFixed(1)));
      }
    }, 400);

    return () => clearInterval(interval);
  }, [isOpen, mode]);

  useEffect(() => {
    if (fixed) {
      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#C9A227", "#FAF6F1", "#7A0B1B", "#0A1F44"],
        });
      } catch (e) {
        // confetti fallback
      }
    }
  }, [fixed]);

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const handleFixJank = () => {
    setMode("smooth");
    setFixed(true);
    setDroppedFrames(0);
  };

  const handleReset = () => {
    setMode("jank");
    setFixed(false);
    setDroppedFrames(42);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="AIO Performance Telemetry"
      className="fixed inset-0 z-[99999] flex items-center justify-center p-4 backdrop-blur-md animate-hx-fade overflow-y-auto"
      style={{ zIndex: 99999, backgroundColor: "rgba(10, 10, 10, 0.88)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-2xl border border-[#C9A227]/40 p-6 sm:p-8 shadow-2xl overflow-hidden my-auto text-[#FAF6F1]"
        style={{ backgroundColor: "#0E1320" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#C9A227]/[0.14] blur-[90px] pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#C9A227]/20">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-[#7A0B1B]/30 text-[#C9A227] border border-[#C9A227]/40">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#FAF6F1] tracking-tight">
                AIO Easter Egg: Execution Telemetry
              </h3>
              <p className="text-xs font-mono text-[#C9A227]">60 FPS Runtime & Zero-Latency Pipeline</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/[0.08] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="py-6 space-y-6">
          <p className="text-xs sm:text-sm text-[#FAF6F1]/75 leading-relaxed">
            Generic sites lose conversions when slow layout reflows hit (<code className="text-[#C9A227] font-mono">top</code>,{" "}
            <code className="text-[#C9A227] font-mono">left</code>,{" "}
            <code className="text-[#C9A227] font-mono">width</code>).
            <br />
            Every AIO web experience &amp; AI agent widget runs strictly on GPU composite layers inside the
            16.6ms budget.
          </p>

          {/* Mode Switcher */}
          <div className="flex items-center justify-center gap-2 p-1 rounded-xl bg-black/60 border border-white/[0.08]">
            <button
              onClick={() => {
                setMode("jank");
                setFixed(false);
              }}
              className={`flex-1 py-2 text-xs font-mono font-medium rounded-lg transition-all ${
                mode === "jank"
                  ? "bg-red-500/20 text-red-400 border border-red-500/30 font-semibold"
                  : "text-white/50 hover:text-white"
              }`}
            >
              15 FPS (DOM Layout Thrashing)
            </button>
            <button
              onClick={() => {
                setMode("smooth");
                setFixed(true);
              }}
              className={`flex-1 py-2 text-xs font-mono font-medium rounded-lg transition-all ${
                mode === "smooth"
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-semibold"
                  : "text-white/50 hover:text-white"
              }`}
            >
              {mode === "jank" ? "15 FPS (Legacy Site Bottleneck)" : "60 FPS (AIO Precision Composite)"}
            </button>
          </div>

          {/* Interactive Frame Rate Stage */}
          <div
            className={`relative rounded-xl border p-5 overflow-hidden flex flex-col justify-between transition-colors duration-500 ${
              mode === "jank"
                ? "border-[#7A0B1B]/60 bg-[#7A0B1B]/[0.18]"
                : "border-[#C9A227]/45 bg-[#0A1F44]/[0.55]"
            }`}
          >
            <div className="text-[11px] font-mono flex items-center justify-between mb-4">
              <span className="text-white/50 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-white/40" />
                <span>
                  {mode === "jank" ? "CPU SYNCHRONOUS REFLOW (SLOW)" : "AIO GPU COMPOSITE (CLEAN)"}
                </span>
              </span>
              <span
                className={`text-sm font-bold font-mono ${
                  mode === "jank" ? "text-red-400" : "text-[#C9A227]"
                }`}
              >
                {liveFps} FPS
              </span>
            </div>

            {/* Visual stuttering block simulation */}
            <div className="relative w-full h-12 bg-black/60 rounded-xl overflow-hidden flex items-center px-2 border border-white/[0.06]">
              <div
                className={`h-8 rounded-lg shadow-lg flex items-center justify-center font-mono text-[10px] font-bold text-black transition-all ${
                  mode === "jank"
                    ? "bg-gradient-to-r from-red-500 to-amber-500 animate-[pulse_1.2s_steps(4)_infinite]"
                    : "bg-gradient-to-r from-[#C9A227] to-[#e3be49] animate-[pulse_1.2s_cubic-bezier(0.16,1,0.3,1)_infinite]"
                }`}
                style={{
                  width: mode === "jank" ? "80px" : "110px",
                  transform: mode === "jank" ? "translateX(4px)" : "translateX(16px)",
                }}
              >
                {mode === "jank" ? "JANK" : "60FPS"}
              </div>

              {/* Jitter line if jank mode */}
              {mode === "jank" && (
                <div className="absolute inset-0 border-2 border-red-500/40 pointer-events-none animate-ping" />
              )}
            </div>

            {/* Performance metrics breakdown */}
            <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono">
              <span className="flex items-center gap-1.5">
                {mode === "jank" ? (
                  <>
                    <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                    <span className="text-red-400">{droppedFrames} dropped frames</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">0 dropped frames (Fluid)</span>
                  </>
                )}
              </span>
              <span className="text-white/40">16.6ms frame budget</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-[#C9A227]/80 font-mono">AIO Precision Benchmark #01</span>

            <div className="flex items-center gap-2">
              {mode === "smooth" && (
                <button
                  onClick={handleReset}
                  className="px-3 py-2 text-xs font-mono text-white/50 hover:text-white flex items-center gap-1 transition-colors"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Re-test Jank</span>
                </button>
              )}

              {mode === "jank" ? (
                <button
                  onClick={handleFixJank}
                  className="px-5 py-2.5 text-xs font-semibold bg-[#7A0B1B] hover:bg-[#961025] text-[#FAF6F1] border border-[#C9A227]/50 rounded-xl transition-all flex items-center gap-2 shadow-[0_0_20px_-3px_rgba(201,162,39,0.45)] hover:scale-[1.02] cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#C9A227]" />
                  <span>Activate AIO Precision</span>
                </button>
              ) : (
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 text-xs font-semibold bg-[#C9A227] text-[#0A0A0A] hover:bg-[#e3be49] rounded-xl transition-all cursor-pointer"
                >
                  Done
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}