"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Copy,
  Check,
  Terminal,
  Sparkles,
  Zap,
  Layers,
  Code2,
  Cpu,
  ChevronRight,
  Maximize2,
  RefreshCw,
} from "lucide-react";
import { VaultAtom } from "./icons/VaultAtom";
import { HyperiuxButton } from "./HyperiuxButton";

interface HeroProps {
  onOpenJankModal?: () => void;
  onSelectEffect?: (slug: string) => void;
}

const FEATURED_CLI_EFFECTS = [
  "scroll-distortion",
  "horizontal-feature-reveal",
  "liquid-glass-cursor",
  "split-text-stagger",
  "ribbon-drift",
];

const TRUSTED_TOOLS = [
  { name: "React", icon: "⚛️" },
  { name: "Next.js", icon: "▲" },
  { name: "Framer Motion", icon: "✦" },
  { name: "GSAP", icon: "⚡" },
  { name: "Three.js", icon: "▲" },
  { name: "Tailwind CSS", icon: "≋" },
  { name: "TypeScript", icon: "TS" },
  { name: "Lenis", icon: "〜" },
];

export function Hero({ onOpenJankModal, onSelectEffect }: HeroProps) {
  const [selectedCli, setSelectedCli] = useState(FEATURED_CLI_EFFECTS[0]);
  const [copied, setCopied] = useState(false);
  const [previewMode, setPreviewMode] = useState<"wave" | "particles" | "matrix">("wave");
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [fps, setFps] = useState(60);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const cliCommand = `npx hyperiux add ${selectedCli}`;

  const handleCopy = (cmdToCopy?: string) => {
    navigator.clipboard.writeText(cmdToCopy || cliCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  // Canvas particle / wave simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 440);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particle nodes for particle mode
    const particlesCount = 45;
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      baseRadius: number;
    }> = [];

    for (let i = 0; i < particlesCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2,
        radius: Math.random() * 2 + 1.5,
        baseRadius: Math.random() * 2 + 1.5,
      });
    }

    let time = 0;
    let lastTime = performance.now();
    let frameCount = 0;

    const render = (now: number) => {
      // FPS measurement
      frameCount++;
      if (now - lastTime >= 1000) {
        setFps(Math.min(60, Math.round((frameCount * 1000) / (now - lastTime))));
        frameCount = 0;
        lastTime = now;
      }

      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      const targetX = mousePos.x * width;
      const targetY = mousePos.y * height;

      if (previewMode === "wave") {
        // Fluid sine wave mesh grid
        const cols = 28;
        const rows = 16;
        const spacingX = width / cols;
        const spacingY = height / rows;

        ctx.strokeStyle = "rgba(255, 107, 0, 0.25)";
        ctx.lineWidth = 1;

        for (let r = 0; r < rows; r++) {
          ctx.beginPath();
          for (let c = 0; c <= cols; c++) {
            const x = c * spacingX;
            const distToMouse = Math.hypot(x - targetX, r * spacingY - targetY);
            const mouseFactor = Math.max(0, 1 - distToMouse / 220);

            const wave =
              Math.sin(c * 0.35 + time * 2) * 12 +
              Math.cos(r * 0.4 + time * 1.5) * 8 +
              mouseFactor * 28 * Math.sin(time * 4);

            const y = r * spacingY + wave;

            if (c === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.stroke();
        }

        // Intersecting vertical glow lines
        ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
        for (let c = 0; c < cols; c += 2) {
          ctx.beginPath();
          for (let r = 0; r <= rows; r++) {
            const x = c * spacingX;
            const distToMouse = Math.hypot(x - targetX, r * spacingY - targetY);
            const mouseFactor = Math.max(0, 1 - distToMouse / 200);

            const wave =
              Math.sin(c * 0.35 + time * 2) * 12 +
              Math.cos(r * 0.4 + time * 1.5) * 8 +
              mouseFactor * 28 * Math.sin(time * 4);

            const y = r * spacingY + wave;
            if (r === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }

        // Subtle interactive orb at mouse
        const grad = ctx.createRadialGradient(targetX, targetY, 0, targetX, targetY, 140);
        grad.addColorStop(0, "rgba(255, 107, 0, 0.35)");
        grad.addColorStop(0.5, "rgba(255, 95, 0, 0.08)");
        grad.addColorStop(1, "rgba(255, 95, 0, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(targetX, targetY, 140, 0, Math.PI * 2);
        ctx.fill();
      } else if (previewMode === "particles") {
        // Constellation / Particle Network
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          // React to mouse proximity
          const dx = p.x - targetX;
          const dy = p.y - targetY;
          const dist = Math.hypot(dx, dy);
          if (dist < 120) {
            p.radius = p.baseRadius * 2.2;
            p.x += (dx / dist) * 1.5;
            p.y += (dy / dist) * 1.5;
          } else {
            p.radius = p.baseRadius;
          }

          // Draw particle
          ctx.fillStyle = dist < 120 ? "#FF6B00" : "rgba(255, 255, 255, 0.7)";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();

          // Draw links
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const pDist = Math.hypot(p.x - p2.x, p.y - p2.y);
            if (pDist < 95) {
              ctx.strokeStyle = `rgba(255, 107, 0, ${0.35 * (1 - pDist / 95)})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
      } else if (previewMode === "matrix") {
        // Cyber Grid & Concentric Pulses
        const cx = width / 2;
        const cy = height / 2;
        const rings = 8;

        for (let r = 1; r <= rings; r++) {
          const radius = (r * 28 + (time * 30) % 28);
          ctx.strokeStyle = `rgba(255, 107, 0, ${Math.max(0, 0.4 - radius / 300)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(targetX * 0.3 + cx * 0.7, targetY * 0.3 + cy * 0.7, radius, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Radar line
        const angle = time * 2;
        const lineLen = 220;
        ctx.strokeStyle = "rgba(255, 146, 83, 0.7)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(angle) * lineLen, cy + Math.sin(angle) * lineLen);
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [previewMode, mousePos]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePos({ x, y });
  };

  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      {/* Background radial orange glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[520px] bg-[#FF6B00]/[0.11] blur-[170px] rounded-full pointer-events-none" />

      {/* Grid pattern background */}
      <div className="absolute inset-0 bg-dot-grid opacity-35 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          {/* Announcement / Easter Egg Trigger Pill */}
          <div className="inline-flex items-center gap-2 p-1 pl-3 pr-3 rounded-full bg-white/[0.04] border border-white/[0.08] hover:border-[#FF6B00]/40 transition-all duration-300 shadow-sm backdrop-blur">
            <span className="flex h-2 w-2 rounded-full bg-[#FF6B00] animate-pulse" />
            <span className="text-xs font-mono text-white/70">
              Easter Egg:{" "}
              <button
                type="button"
                onClick={onOpenJankModal}
                className="underline underline-offset-2 decoration-[#FF6B00] text-white hover:text-[#FF6B00] transition-colors egg-glint cursor-pointer"
              >
                Spot the Jank?
              </button>
            </span>
            <span className="text-xs bg-[#FF6B00]/20 text-[#FF6B00] px-2 py-0.5 rounded-full font-mono uppercase text-[10px] font-semibold">
              60fps
            </span>
          </div>

          {/* Main H1 Headline with Easter Egg Dot */}
          <h1 className="type-display text-white tracking-tight font-semibold">
            The Interaction Layer <br />
            <span>Your Website Is </span>
            <span className="gradient-text-animate">Missing</span>
            <button
              type="button"
              id="easter-egg-open"
              onClick={onOpenJankModal}
              className="egg-glint text-[#FF6B00] hover:scale-150 inline-block transition-transform duration-200 cursor-pointer text-5xl sm:text-6xl lg:text-7xl align-baseline leading-none ml-0.5"
              title="Click the dot to open the Easter Egg!"
            >
              .
            </button>
          </h1>

          {/* Subtitle */}
          <p className="type-body-lg text-white/70 max-w-2xl mx-auto font-normal leading-relaxed">
            Source-first scroll systems, cursor effects, text reveals, page transitions, loaders,
            backgrounds, and WebGL scenes for React and Next.js. Installed as real files in your
            project, not a dependency you rent.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
            <HyperiuxButton
              href="#effects"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto font-semibold"
            >
              Browse 70+ Free Effects
            </HyperiuxButton>

            <HyperiuxButton
              href="#pricing"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto font-semibold"
            >
              Explore Pro
            </HyperiuxButton>
          </div>

          {/* CLI Install Strip with effect switcher */}
          <div className="pt-2 flex flex-col items-center gap-2">
            <div className="flex items-center gap-1.5 flex-wrap justify-center">
              <span className="text-[11px] font-mono text-white/40 uppercase tracking-wider mr-1">
                Quick install:
              </span>
              {FEATURED_CLI_EFFECTS.map((slug) => (
                <button
                  key={slug}
                  onClick={() => setSelectedCli(slug)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors ${
                    selectedCli === slug
                      ? "bg-[#FF6B00]/20 text-[#FF6B00] border border-[#FF6B00]/40 font-semibold"
                      : "bg-white/[0.04] text-white/50 hover:text-white border border-white/[0.06]"
                  }`}
                >
                  {slug}
                </button>
              ))}
            </div>

            {/* Fast CLI Copy Pill */}
            <button
              onClick={() => handleCopy()}
              className="group inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-[#151515] border border-white/[0.1] hover:border-[#FF6B00]/50 transition-all duration-200 text-xs font-mono text-white/90 shadow-lg hover:shadow-[#FF6B00]/10"
              title="Click to copy install command"
            >
              <Terminal className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span className="text-white/80">{cliCommand}</span>
              <div className="p-1 rounded bg-white/[0.06] group-hover:bg-[#FF6B00]/20 transition-colors">
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-white/50 group-hover:text-white" />
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Hero Interactive Showcase Stage */}
        <div className="mt-12 max-w-5xl mx-auto">
          <div className="relative rounded-2xl border border-white/[0.12] bg-[#141414] shadow-2xl overflow-hidden group">
            {/* Window title bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08] bg-[#181818]/90 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                <span className="ml-2 text-xs font-mono text-white/50 hidden sm:inline">
                  hyperiux-vault-preview.tsx
                </span>
              </div>

              {/* Mode toggles */}
              <div className="flex items-center gap-1 p-0.5 rounded-lg bg-black/40 border border-white/[0.08]">
                <button
                  onClick={() => setPreviewMode("wave")}
                  className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors ${
                    previewMode === "wave"
                      ? "bg-[#FF6B00] text-black font-semibold"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  Fluid Wave
                </button>
                <button
                  onClick={() => setPreviewMode("particles")}
                  className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors ${
                    previewMode === "particles"
                      ? "bg-[#FF6B00] text-black font-semibold"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  Particles
                </button>
                <button
                  onClick={() => setPreviewMode("matrix")}
                  className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors ${
                    previewMode === "matrix"
                      ? "bg-[#FF6B00] text-black font-semibold"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  Radar Grid
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="hidden sm:inline">{fps} FPS • GPU COMPOSITED</span>
              </div>
            </div>

            {/* Showcase Visual Area */}
            <div
              onMouseMove={handleMouseMove}
              className="relative h-[340px] sm:h-[460px] flex items-center justify-center p-6 bg-gradient-to-b from-[#141414] via-[#111111] to-[#0a0a0a] overflow-hidden select-none cursor-crosshair"
            >
              {/* Background Poster WebP Image */}
              <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-screen">
                <Image
                  src="/assets/hero-videos/posters/homepage-hero.webp"
                  alt="Hyperiux Vault Hero Background"
                  fill
                  className="object-cover object-center"
                  priority
                />
              </div>

              {/* Interactive Canvas */}
              <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

              {/* Foreground interactive card / atom */}
              <div className="relative flex flex-col items-center justify-center space-y-4 text-center z-10 pointer-events-none">
                <div className="relative p-6 sm:p-8 rounded-3xl bg-black/60 border border-white/[0.12] backdrop-blur-xl shadow-[0_0_50px_-10px_rgba(255,107,0,0.3)] transition-transform duration-500">
                  <VaultAtom className="h-16 w-16 sm:h-20 sm:w-20 text-[#FF6B00] animate-pulse-glow" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                    Fluid Mesh & Scroll Velocity Engine
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60 font-mono">
                    React 18 • Framer Motion • WebGL Shader • GPU Composited
                  </p>
                </div>
              </div>

              {/* Bottom decorative stats */}
              <div className="absolute bottom-5 left-5 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/70 border border-white/[0.08] backdrop-blur text-xs font-mono text-white/80">
                <Zap className="w-3.5 h-3.5 text-[#FF6B00]" />
                <span>Zero runtime overhead</span>
              </div>

              <div className="absolute bottom-5 right-5 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/70 border border-white/[0.08] backdrop-blur text-xs font-mono text-white/80">
                <Code2 className="w-3.5 h-3.5 text-[#FF6B00]" />
                <span>185 Real Components</span>
              </div>
            </div>
          </div>
        </div>

        {/* Marquee Ticker: Built on the tools your team already trusts */}
        <div className="mt-16 pt-8 border-t border-white/[0.06]">
          <p className="text-center text-xs font-mono uppercase tracking-widest text-white/40 mb-6">
            Built on the tools your team already trusts
          </p>

          <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
            <div className="flex items-center gap-8 py-2 animate-[scroll_25s_linear_infinite] whitespace-nowrap">
              {[...TRUSTED_TOOLS, ...TRUSTED_TOOLS].map((tool, idx) => (
                <div
                  key={`${tool.name}-${idx}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.15] transition-colors"
                >
                  <span className="text-sm">{tool.icon}</span>
                  <span className="text-xs font-medium text-white/70">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}