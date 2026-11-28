"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Layers, Loader2, Play, RefreshCw, Sparkles } from "lucide-react";
import type { EffectItem } from "@/components/EffectDetailModal";
import { resolveEffectCover, resolveEffectVideo } from "@/lib/effect-media";

export interface InteractiveStageProps {
  effect: EffectItem;
  mode: "sandbox" | "video";
  speed: number;
  intensity: number;
  accentColor: string;
}

const PREVIEW_THUMBS = [
  "/images/effects/horizontal-feature-reveal.jpg",
  "/images/effects/fractal-glass.jpg",
  "/images/effects/aurora-ribbon.jpg",
  "/images/effects/chromatic-text.jpg",
  "/images/effects/orbit-flip-slider.jpg",
  "/images/effects/grid-tunnel.jpg",
];

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return `rgba(201, 162, 39, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/* ============================================================================
 * 1. Interactive Canvas Engine (Cursor / WebGL / Backgrounds / Image Trail)
 * ========================================================================== */
function InteractiveCanvasEngine({
  effect,
  speed,
  intensity,
  accentColor,
}: {
  effect: EffectItem;
  speed: number;
  intensity: number;
  accentColor: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const slug = (effect.slug || effect.name).toLowerCase();
  const cat = (effect.category || "webgl-effects").toLowerCase();
  const coverSrc = resolveEffectCover(slug, cat);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let t = 0;
    let pointer = { x: 0.5, y: 0.5, active: false, vx: 0, vy: 0, lastX: 0.5, lastY: 0.5 };

    type Particle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      life: number;
      maxLife: number;
      hue: number;
      char?: string;
      wing?: number;
      imgIdx?: number;
    };
    const particles: Particle[] = [];

    // Preload background poster image cleanly for optical/lens effects
    const bgImg = new Image();
    bgImg.src = coverSrc;
    const trailImgs = PREVIEW_THUMBS.map((src) => {
      const im = new Image();
      im.src = src;
      return im;
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 640;
      const h = canvas.clientHeight || 360;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Seed initial particles for ambient scenes
    const w0 = canvas.clientWidth || 640;
    const h0 = canvas.clientHeight || 360;
    for (let i = 0; i < 65; i++) {
      particles.push({
        x: Math.random() * w0,
        y: Math.random() * h0,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        size: 1.5 + Math.random() * 2.5,
        life: Math.random(),
        maxLife: 1,
        hue: Math.random() * 60,
        char: "AIO01*#+"[i % 8],
        wing: Math.random() * Math.PI * 2,
      });
    }

    let trailThrottle = 0;
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width || 1;
      const h = rect.height || 1;
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / w));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / h));
      pointer.vx = nx - pointer.x;
      pointer.vy = ny - pointer.y;
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;

      if (cat === "cursor-effects") {
        const now = performance.now();
        const isImgTrail = slug.includes("image-trail");
        const isButterfly = slug.includes("butterfly");
        const isChar = slug.includes("character") || slug.includes("pixel");
        if (isImgTrail && now - trailThrottle > 75) {
          trailThrottle = now;
          particles.push({
            x: nx * w,
            y: ny * h,
            vx: pointer.vx * 18,
            vy: pointer.vy * 18,
            size: 64 + intensity * 18,
            life: 1,
            maxLife: 1,
            hue: 0,
            imgIdx: Math.floor(Math.random() * trailImgs.length),
          });
        } else if (!isImgTrail) {
          const count = isButterfly ? 2 : Math.max(2, Math.round(3 * intensity));
          for (let i = 0; i < count; i++) {
            particles.push({
              x: nx * w + (Math.random() - 0.5) * 14,
              y: ny * h + (Math.random() - 0.5) * 14,
              vx: (Math.random() - 0.5) * 2.4 * speed + pointer.vx * 14,
              vy: (Math.random() - 0.5) * 2.4 * speed + pointer.vy * 14 - (isButterfly ? 1.1 : 0),
              size: isButterfly ? 7 + Math.random() * 6 : isChar ? 13 : 4 + Math.random() * 6 * intensity,
              life: 1,
              maxLife: 1,
              hue: Math.random() * 40,
              char: isChar ? slug.toUpperCase().replace(/-/g, "")[i % Math.max(1, slug.length)] || "*" : undefined,
              wing: Math.random() * Math.PI * 2,
            });
          }
        }
        if (particles.length > 140) particles.splice(0, particles.length - 140);
      }
    };

    const onLeave = () => {
      pointer.active = false;
    };

    const draw = () => {
      const w = canvas.clientWidth || 640;
      const h = canvas.clientHeight || 360;
      t += 0.02 * speed;

      const px = pointer.active ? pointer.x * w : w * (0.5 + Math.cos(t * 0.8) * 0.24);
      const py = pointer.active ? pointer.y * h : h * (0.5 + Math.sin(t * 1.1) * 0.22);

      // Base surface
      ctx.fillStyle = "#08090C";
      ctx.fillRect(0, 0, w, h);

      if (cat === "cursor-effects") {
        // Subtle background grid + glowing cover backdrop
        if (bgImg.complete && bgImg.naturalWidth > 0) {
          ctx.save();
          ctx.globalAlpha = 0.2;
          ctx.drawImage(bgImg, 0, 0, w, h);
          ctx.restore();
        }
        ctx.strokeStyle = "rgba(255,255,255,0.04)";
        ctx.lineWidth = 1;
        for (let gx = 0; gx < w; gx += 36) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, h);
          ctx.stroke();
        }
        for (let gy = 0; gy < h; gy += 36) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(w, gy);
          ctx.stroke();
        }

        // Liquid glass magnifier lens mode
        if (slug.includes("liquid") || slug.includes("ripple") || slug.includes("circular-reveal")) {
          const radius = 58 * Math.min(1.6, Math.max(0.7, intensity));
          if (bgImg.complete && bgImg.naturalWidth > 0) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(px, py, radius, 0, Math.PI * 2);
            ctx.clip();
            const zoom = 1.35;
            ctx.drawImage(
              bgImg,
              px - (px / w) * w * zoom,
              py - (py / h) * h * zoom,
              w * zoom,
              h * zoom
            );
            ctx.restore();
          }
          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.strokeStyle = accentColor;
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(px, py, radius + Math.sin(t * 4) * 6, 0, Math.PI * 2);
          ctx.strokeStyle = hexToRgba(accentColor, 0.35);
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Particles / Image Trail / Butterflies
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          if (p.imgIdx === undefined && slug.includes("image-trail")) continue;
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.018 * speed;
          if (p.life <= 0) {
            if (p.imgIdx !== undefined || particles.length > 50) {
              particles.splice(i, 1);
              continue;
            } else {
              p.x = Math.random() * w;
              p.y = Math.random() * h;
              p.life = 1;
            }
          }

          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          if (p.imgIdx !== undefined) {
            const im = trailImgs[p.imgIdx];
            if (im?.complete && im.naturalWidth > 0) {
              const cardW = p.size * 1.25;
              const cardH = p.size * 0.85;
              ctx.translate(p.x, p.y);
              ctx.rotate((p.vx + p.vy) * 0.01);
              ctx.drawImage(im, -cardW / 2, -cardH / 2, cardW, cardH);
              ctx.strokeStyle = accentColor;
              ctx.lineWidth = 1.2;
              ctx.strokeRect(-cardW / 2, -cardH / 2, cardW, cardH);
            }
          } else if (slug.includes("butterfly")) {
            const flap = Math.sin(t * 14 + (p.wing || 0));
            ctx.translate(p.x, p.y);
            ctx.rotate(Math.atan2(p.vy, p.vx) * 0.4);
            ctx.fillStyle = accentColor;
            ctx.beginPath();
            ctx.ellipse(-p.size * 0.4, 0, p.size * 0.65, p.size * Math.max(0.2, Math.abs(flap) * 0.45), -0.4, 0, Math.PI * 2);
            ctx.ellipse(p.size * 0.4, 0, p.size * 0.65, p.size * Math.max(0.2, Math.abs(flap) * 0.45), 0.4, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.char) {
            ctx.font = `600 ${Math.round(p.size)}px monospace`;
            ctx.fillStyle = accentColor;
            ctx.fillText(p.char, p.x, p.y);
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, Math.max(1.5, p.size * p.life), 0, Math.PI * 2);
            ctx.fillStyle = accentColor;
            ctx.fill();
          }
          ctx.restore();
        }
      } else if (slug.includes("tunnel") || slug.includes("grid-tunnel") || slug.includes("perspective")) {
        // Infinite perspective 3D Grid Tunnel
        const cx = w / 2 + (px - w / 2) * 0.25;
        const cy = h / 2 + (py - h / 2) * 0.25;
        ctx.strokeStyle = hexToRgba(accentColor, 0.55);
        for (let r = 0; r < 14; r++) {
          const prog = ((r / 14 + t * 0.22) % 1);
          const scale = Math.pow(prog, 2.2);
          const bw = Math.max(4, w * scale * 1.15);
          const bh = Math.max(4, h * scale * 1.15);
          ctx.globalAlpha = Math.min(1, prog * 1.3);
          ctx.lineWidth = 1 + scale * 1.6;
          ctx.strokeRect(cx - bw / 2, cy - bh / 2, bw, bh);
        }
        ctx.globalAlpha = 0.22;
        for (let a = 0; a < 8; a++) {
          const ang = (a / 8) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(ang) * w, cy + Math.sin(ang) * h);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      } else if (slug.includes("fractal") || slug.includes("glass")) {
        // Fractal vertical ribbed glass refraction slats reacting to pointer X
        const slats = 18;
        const slatW = w / slats;
        for (let i = 0; i < slats; i++) {
          const sx = i * slatW;
          const dist = Math.abs((sx + slatW / 2) - px) / w;
          const shift = Math.sin(t * 2 + i * 0.55) * 14 * intensity + (0.5 - dist) * 28 * intensity;
          if (bgImg.complete && bgImg.naturalWidth > 0) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(sx, 0, slatW - 1, h);
            ctx.clip();
            ctx.drawImage(bgImg, shift, 0, w, h);
            ctx.restore();
          }
          const grad = ctx.createLinearGradient(sx, 0, sx + slatW, 0);
          grad.addColorStop(0, "rgba(255,255,255,0.16)");
          grad.addColorStop(0.5, hexToRgba(accentColor, Math.max(0.03, (1 - dist) * 0.22)));
          grad.addColorStop(1, "rgba(0,0,0,0.45)");
          ctx.fillStyle = grad;
          ctx.fillRect(sx, 0, slatW, h);
        }
      } else if (slug.includes("ascii") || slug.includes("binary") || slug.includes("matrix")) {
        // Interactive ASCII / Matrix Rain field
        ctx.font = "12px monospace";
        const cols = Math.floor(w / 18);
        const rows = Math.floor(h / 18);
        const chars = " .:-=+*#%@";
        for (let c = 0; c < cols; c++) {
          for (let r = 0; r < rows; r++) {
            const x = c * 18 + 6;
            const y = r * 18 + 14;
            const d = Math.hypot(x - px, y - py);
            const wave = Math.sin(d * 0.03 - t * 3.5) * 0.5 + 0.5;
            const ch = chars[Math.min(chars.length - 1, Math.floor(wave * chars.length))];
            ctx.fillStyle = d < 95 ? accentColor : `rgba(250, 246, 241, ${0.18 + wave * 0.5})`;
            ctx.fillText(ch, x, y);
          }
        }
      } else if (slug.includes("spider") || slug.includes("moss") || slug.includes("grid") || slug.includes("donut") || slug.includes("milkyway") || slug.includes("globe")) {
        // Connected constellation / spherical particle orbital simulation
        const cx = w / 2;
        const cy = h / 2;
        const isOrbit = slug.includes("donut") || slug.includes("milkyway") || slug.includes("globe") || slug.includes("flower");
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (isOrbit) {
            const ang = t * 0.7 + i * 0.14;
            const radius = slug.includes("donut")
              ? 85 + Math.cos(i * 0.4 + t * 2) * 32 * intensity
              : (i % 5 + 1) * 28 * Math.min(1.5, intensity);
            p.x = cx + Math.cos(ang) * radius * 1.35 + (px - cx) * 0.18;
            p.y = cy + Math.sin(ang * (slug.includes("globe") ? 1 : 0.85)) * radius * 0.85 + (py - cy) * 0.18;
          } else {
            p.x += p.vx * speed;
            p.y += p.vy * speed;
            if (p.x < 0 || p.x > w) p.vx *= -1;
            if (p.y < 0 || p.y > h) p.vy *= -1;
          }
          const d = Math.hypot(p.x - px, p.y - py);
          if (d < 120 && !isOrbit) {
            p.x += ((p.x - px) / (d || 1)) * 1.2 * intensity;
            p.y += ((p.y - py) / (d || 1)) * 1.2 * intensity;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (d < 110 ? 1.5 : 1), 0, Math.PI * 2);
          ctx.fillStyle = d < 120 ? accentColor : "rgba(250,246,241,0.68)";
          ctx.fill();

          for (let j = i + 1; j < Math.min(particles.length, i + 12); j++) {
            const q = particles[j];
            const dist = Math.hypot(p.x - q.x, p.y - q.y);
            if (dist < 85) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = hexToRgba(accentColor, (1 - dist / 85) * 0.45);
              ctx.lineWidth = 0.9;
              ctx.stroke();
            }
          }
        }
      } else {
        // Ambient Aurora / Ribbon / Fluid Silk Shader Simulation
        for (let layer = 0; layer < 4; layer++) {
          ctx.beginPath();
          ctx.moveTo(0, h);
          for (let x = 0; x <= w; x += 10) {
            const pull = Math.exp(-Math.pow((x - px) / 140, 2)) * (py - h * 0.5) * 0.45 * intensity;
            const y =
              h * (0.36 + layer * 0.11) +
              Math.sin(x * 0.01 + t * (1.1 + layer * 0.25) + layer) * 32 * intensity +
              Math.cos(x * 0.02 - t) * 14 +
              pull;
            ctx.lineTo(x, y);
          }
          ctx.lineTo(w, h);
          ctx.closePath();
          const grad = ctx.createLinearGradient(0, h * 0.15, w, h);
          grad.addColorStop(0, hexToRgba(accentColor, 0.28 - layer * 0.04));
          grad.addColorStop(0.55, layer % 2 === 0 ? "rgba(122,11,27,0.22)" : "rgba(10,31,68,0.35)");
          grad.addColorStop(1, "rgba(8,9,12,0.85)");
          ctx.fillStyle = grad;
          ctx.fill();

          ctx.strokeStyle = hexToRgba(accentColor, 0.5 - layer * 0.1);
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      // Soft cursor aura hint
      const aura = ctx.createRadialGradient(px, py, 0, px, py, 110 * intensity);
      aura.addColorStop(0, hexToRgba(accentColor, 0.2));
      aura.addColorStop(1, "transparent");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, w, h);

      raf = requestAnimationFrame(draw);
    };

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, [slug, cat, coverSrc, speed, intensity, accentColor]);

  return (
    <div className="relative h-full w-full min-h-[340px]">
      <canvas ref={canvasRef} className="block h-full w-full cursor-crosshair" />
      <div className="pointer-events-none absolute bottom-3 left-3 border border-white/15 bg-black/70 px-3 py-1.5 text-[11px] font-mono text-[#FAF6F1]/80 backdrop-blur-md">
        Move cursor inside canvas to drive {effect.title}
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. Interactive DOM Stage (Buttons, Text, Scroll, Transitions, Carousels, UI)
 * ========================================================================== */
function InteractiveDomSandbox({
  effect,
  speed,
  intensity,
  accentColor,
}: {
  effect: EffectItem;
  speed: number;
  intensity: number;
  accentColor: string;
}) {
  const cat = (effect.category || "components").toLowerCase();
  const slug = (effect.slug || effect.name).toLowerCase();

  const [sampleText, setSampleText] = useState(effect.title.toUpperCase());
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [btnLoading, setBtnLoading] = useState<"idle" | "loading" | "done">("idle");
  const [btnCoords, setBtnCoords] = useState({ x: 50, y: 50, magX: 0, magY: 0, hovered: false });
  const [scrollVal, setScrollVal] = useState(0.45);
  const [sceneB, setSceneB] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [carouselIdx, setCarouselIdx] = useState(1);
  const [activeTab, setActiveTab] = useState(0);
  const [navOpen, setNavOpen] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [scrambleDisplay, setScrambleDisplay] = useState(effect.title.toUpperCase());

  useEffect(() => {
    setSampleText(effect.title.toUpperCase());
    setScrambleDisplay(effect.title.toUpperCase());
    setBtnLoading("idle");
    setSceneB(false);
    setTransitioning(false);
  }, [effect.slug, effect.title]);

  const runScramble = (source: string) => {
    const target = source || effect.title.toUpperCase();
    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%*";
    let step = 0;
    const total = Math.max(8, Math.round(14 / speed));
    const timer = window.setInterval(() => {
      step += 1;
      const pct = step / total;
      setScrambleDisplay(
        target
          .split("")
          .map((c, idx) => (c === " " || idx / target.length <= pct ? c : glyphs[(idx + step * 5) % glyphs.length]))
          .join("")
      );
      if (step >= total) window.clearInterval(timer);
    }, 32);
  };

  if (cat === "buttons") {
    const handleBtnClick = () => {
      setBtnLoading("loading");
      window.setTimeout(() => {
        setBtnLoading("done");
        window.setTimeout(() => setBtnLoading("idle"), 1500);
      }, 900);
    };
    return (
      <div className="flex h-full min-h-[340px] flex-col items-center justify-center gap-7 p-8">
        <div className="flex flex-wrap items-center justify-center gap-6">
          <button
            type="button"
            onClick={handleBtnClick}
            onPointerEnter={() => setBtnCoords((s) => ({ ...s, hovered: true }))}
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - r.left) / r.width) * 100;
              const y = ((e.clientY - r.top) / r.height) * 100;
              setBtnCoords({
                x,
                y,
                magX: ((e.clientX - r.left) / r.width - 0.5) * 16 * intensity,
                magY: ((e.clientY - r.top) / r.height - 0.5) * 10 * intensity,
                hovered: true,
              });
            }}
            onPointerLeave={() => setBtnCoords({ x: 50, y: 50, magX: 0, magY: 0, hovered: false })}
            style={{
              transform: `translate3d(${btnCoords.magX}px, ${btnCoords.magY}px, 0)`,
              transitionDuration: `${Math.round(280 / speed)}ms`,
            }}
            className="group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden border border-white/25 bg-[#0A1F44] px-8 py-4 text-base font-medium text-[#FAF6F1] transition-transform ease-out active:scale-95"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full transition-transform duration-500 ease-out"
              style={{
                left: `${btnCoords.x}%`,
                top: `${btnCoords.y}%`,
                width: "240%",
                paddingBottom: "240%",
                backgroundColor: accentColor,
                transform: btnCoords.hovered ? "translate(-50%, -50%) scale(1)" : "translate(-50%, -50%) scale(0)",
              }}
            />
            <span className="relative z-10 flex items-center gap-2.5 transition-colors duration-300 group-hover:text-[#0A0A0A]">
              {btnLoading === "loading" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : btnLoading === "done" ? (
                <Check className="h-4 w-4" />
              ) : (
                <span className="h-2.5 w-2.5 bg-current transition-transform duration-300 group-hover:rotate-90" />
              )}
              <span>{btnLoading === "loading" ? "Deploying..." : btnLoading === "done" ? "Confirmed" : effect.title}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </button>

          <button
            type="button"
            onClick={handleBtnClick}
            style={{ borderColor: accentColor }}
            className="group relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden border bg-transparent px-7 py-4 text-sm font-mono uppercase tracking-wider text-[#FAF6F1] transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
          >
            <span
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
            <span>Trigger {effect.title}</span>
          </button>
        </div>
        <p className="text-xs font-mono text-white/50">
          Hover from different edges for entry-aware dot fill • Click to trigger loading → success feedback
        </p>
      </div>
    );
  }

  if (cat === "text-animations") {
    return (
      <div className="flex h-full min-h-[340px] flex-col items-center justify-center gap-6 p-8">
        <div
          onMouseEnter={() => runScramble(sampleText)}
          className="flex cursor-pointer flex-wrap items-center justify-center gap-[0.04em] text-center font-serif text-3xl sm:text-5xl font-bold tracking-tight select-none"
        >
          {scrambleDisplay.split("").map((ch, idx) => {
            const dist = hoveredIdx === null ? 99 : Math.abs(hoveredIdx - idx);
            const lift = dist <= 2 ? (3 - dist) * 5 * intensity : 0;
            const chromatic = slug.includes("chromatic") || slug.includes("glitch");
            const pixelFill = slug.includes("pixel") || slug.includes("fill");
            return (
              <span
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  transform: `translateY(${-lift}px) rotateX(${dist === 0 ? 18 * intensity : 0}deg)`,
                  color: dist === 0 || (pixelFill && dist <= 2) ? accentColor : "#FAF6F1",
                  textShadow: chromatic
                    ? `${-2.5 * intensity}px 0 ${accentColor}, ${2.5 * intensity}px 0 #7A0B1B`
                    : "none",
                  transitionDuration: `${Math.round(220 / speed)}ms`,
                }}
                className="inline-block transition-all ease-out"
              >
                {ch === " " ? "\u00A0" : ch}
              </span>
            );
          })}
        </div>

        <div className="flex w-full max-w-md items-center gap-2">
          <input
            type="text"
            value={sampleText}
            onChange={(e) => {
              setSampleText(e.target.value);
              setScrambleDisplay(e.target.value);
            }}
            placeholder="Type text to test..."
            className="flex-1 border border-white/15 bg-black/50 px-3 py-2 text-xs font-mono text-[#FAF6F1] outline-none focus:border-[#C9A227]"
          />
          <button
            type="button"
            onClick={() => runScramble(sampleText)}
            className="inline-flex cursor-pointer items-center gap-1.5 bg-[#C9A227] px-4 py-2 text-xs font-semibold text-[#0A0A0A] hover:bg-[#E3BE49]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Replay</span>
          </button>
        </div>
      </div>
    );
  }

  if (cat === "scroll-effects") {
    return (
      <div
        onWheel={(e) => {
          e.preventDefault();
          setScrollVal((v) => Math.max(0, Math.min(1, v + e.deltaY * 0.0012 * speed)));
        }}
        className="flex h-full min-h-[340px] flex-col justify-between gap-4 p-6 select-none"
      >
        <div className="flex items-center justify-between text-xs font-mono text-white/60">
          <span>Scroll Progress Scrub ({Math.round(scrollVal * 100)}%)</span>
          <span style={{ color: accentColor }}>Wheel or Drag Slider Below</span>
        </div>

        <div className="relative flex flex-1 items-center justify-center overflow-hidden">
          {[0, 1, 2, 3].map((idx) => {
            const centerOffset = idx - scrollVal * 3;
            const translateX = centerOffset * 138;
            const rotateY = slug.includes("rotation") ? centerOffset * -18 * intensity : 0;
            const spreadY = slug.includes("stack") ? Math.abs(centerOffset) * 16 * intensity : Math.abs(centerOffset) * 8;
            const scale = Math.max(0.76, 1 - Math.abs(centerOffset) * 0.14);
            return (
              <div
                key={idx}
                style={{
                  transform: `perspective(900px) translate3d(${translateX}px, ${spreadY}px, 0) rotateY(${rotateY}deg) scale(${scale})`,
                  borderColor: Math.abs(centerOffset) < 0.5 ? accentColor : "rgba(255,255,255,0.14)",
                  zIndex: 10 - Math.round(Math.abs(centerOffset)),
                }}
                className="absolute w-52 overflow-hidden border bg-[#101521] shadow-2xl transition-transform duration-150"
              >
                <img
                  src={PREVIEW_THUMBS[idx % PREVIEW_THUMBS.length]}
                  alt={`Scroll card ${idx + 1}`}
                  className="h-28 w-full object-cover"
                />
                <div className="p-2.5">
                  <div className="text-[10px] font-mono text-[#C9A227]">CHAPTER 0{idx + 1}</div>
                  <div className="truncate text-xs font-medium text-[#FAF6F1]">{effect.title}</div>
                </div>
              </div>
            );
          })}
        </div>

        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={scrollVal}
          onChange={(e) => setScrollVal(parseFloat(e.target.value))}
          style={{ accentColor }}
          className="w-full cursor-pointer"
        />
      </div>
    );
  }

  if (cat === "page-transitions") {
    const triggerWipe = () => {
      if (transitioning) return;
      setTransitioning(true);
      window.setTimeout(() => setSceneB((prev) => !prev), Math.round(350 / speed));
      window.setTimeout(() => setTransitioning(false), Math.round(780 / speed));
    };
    return (
      <div className="relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden p-6">
        <div
          className={`flex flex-1 flex-col justify-between border p-6 transition-all duration-500 ${
            sceneB ? "border-[#0A1F44]/20 bg-[#FAF6F1] text-[#0A1F44]" : "border-white/15 bg-[#0A1F44]/40 text-[#FAF6F1]"
          }`}
        >
          <div className="flex items-center justify-between text-xs font-mono opacity-70">
            <span>{sceneB ? "ROUTE / ARCHITECTURE" : "ROUTE / OBSERVATORY"}</span>
            <span>{effect.title}</span>
          </div>
          <div>
            <h4 className="font-serif text-2xl sm:text-3xl font-semibold">
              {sceneB ? "Destination View Loaded" : "Origin Route Active"}
            </h4>
            <p className="mt-2 max-w-md text-xs sm:text-sm opacity-75">
              Click Trigger Transition below to execute the {effect.title} route wipe live.
            </p>
          </div>
          <button
            type="button"
            onClick={triggerWipe}
            style={{ backgroundColor: accentColor }}
            className="inline-flex w-fit cursor-pointer items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#0A0A0A] transition-transform active:scale-95"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Trigger Route Transition</span>
          </button>
        </div>

        {/* Geometric Wipe Curtain Overlay */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-20 grid grid-cols-5 transition-opacity duration-300 ${
            transitioning ? "opacity-100" : "opacity-0"
          }`}
        >
          {[0, 1, 2, 3, 4].map((col) => (
            <div
              key={col}
              style={{
                backgroundColor: col % 2 === 0 ? accentColor : "#7A0B1B",
                transform: transitioning ? "scaleY(1)" : "scaleY(0)",
                transformOrigin: col % 2 === 0 ? "top" : "bottom",
                transitionDelay: `${col * 45}ms`,
              }}
              className="h-full transition-transform duration-300 ease-in-out"
            />
          ))}
        </div>
      </div>
    );
  }

  if (cat === "carousels") {
    return (
      <div className="flex h-full min-h-[340px] flex-col justify-between gap-4 p-6">
        <div className="flex flex-1 items-center justify-center gap-3 overflow-hidden">
          {PREVIEW_THUMBS.slice(0, 5).map((src, idx) => {
            const active = idx === carouselIdx;
            const offset = idx - carouselIdx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setCarouselIdx(idx)}
                style={{
                  transform: `perspective(800px) rotateY(${offset * -14 * intensity}deg) scale(${active ? 1.05 : 0.85})`,
                  borderColor: active ? accentColor : "rgba(255,255,255,0.12)",
                }}
                className="relative h-48 w-40 shrink-0 cursor-pointer overflow-hidden border bg-[#101521] transition-all duration-300"
              >
                <img src={src} alt={`Slide ${idx + 1}`} className="h-full w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 p-2 text-left text-[11px] font-mono text-[#FAF6F1]">
                  0{idx + 1}
                </div>
              </button>
            );
          })}
        </div>
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setCarouselIdx((i) => (i + 4) % 5)}
            className="cursor-pointer border border-white/20 px-4 py-1.5 text-xs font-mono text-white hover:border-[#C9A227]"
          >
            Prev
          </button>
          <span className="text-xs font-mono text-white/50">Slide {carouselIdx + 1} / 5</span>
          <button
            type="button"
            onClick={() => setCarouselIdx((i) => (i + 1) % 5)}
            className="cursor-pointer border border-white/20 px-4 py-1.5 text-xs font-mono text-white hover:border-[#C9A227]"
          >
            Next
          </button>
        </div>
      </div>
    );
  }

  if (cat === "loaders") {
    return (
      <div className="flex h-full min-h-[340px] flex-col items-center justify-center gap-6 p-8">
        <div className="grid grid-cols-3 gap-2" style={{ animationDuration: `${(1.4 / speed).toFixed(2)}s` }}>
          {Array.from({ length: 9 }).map((_, idx) => (
            <span
              key={idx}
              style={{
                backgroundColor: accentColor,
                animation: `pulse ${(1.2 / speed).toFixed(2)}s ease-in-out ${(idx % 5) * 0.14}s infinite`,
              }}
              className="h-5 w-5"
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          {Array.from({ length: 7 }).map((_, idx) => (
            <span
              key={idx}
              style={{
                backgroundColor: idx % 2 === 0 ? accentColor : "#FAF6F1",
                height: `${18 + ((idx * 11) % 24) * intensity}px`,
                animation: `pulse ${(0.9 / speed).toFixed(2)}s ease-in-out ${idx * 0.1}s infinite`,
              }}
              className="w-1.5 transition-all"
            />
          ))}
        </div>
        <span className="text-xs font-mono uppercase tracking-widest text-white/60">
          {effect.title} • {speed.toFixed(1)}x Tempo
        </span>
      </div>
    );
  }

  // Default interactive Components / Navigation UI Sandbox
  return (
    <div className="flex h-full min-h-[340px] flex-col justify-between gap-5 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border border-white/15 bg-[#101521]/90 p-3">
        <span className="text-xs font-mono uppercase tracking-widest text-[#C9A227]">
          {effect.title}
        </span>
        <div className="flex gap-1.5">
          {["Overview", "Metrics", "Workflow"].map((tab, idx) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(idx)}
              style={activeTab === idx ? { backgroundColor: accentColor, color: "#0A0A0A" } : undefined}
              className={`cursor-pointer px-3 py-1 text-xs font-medium transition-colors ${
                activeTab === idx ? "" : "bg-white/5 text-white/70 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 items-center">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          style={{
            borderColor: flipped ? accentColor : "rgba(255,255,255,0.16)",
            transform: `perspective(800px) rotateY(${flipped ? 12 : 0}deg)`,
          }}
          className="cursor-pointer border bg-[#101521] p-5 text-left transition-all duration-500"
        >
          <div className="flex items-center justify-between text-xs font-mono text-[#C9A227]">
            <span>{flipped ? "ACTIVE STATE" : "INTERACTIVE CARD"}</span>
            <Layers className="h-4 w-4" />
          </div>
          <h4 className="mt-3 font-serif text-xl text-[#FAF6F1]">
            {activeTab === 0 ? effect.title : activeTab === 1 ? "99.4% Lighthouse Score" : "24/7 AI Webhook Active"}
          </h4>
          <p className="mt-1 text-xs text-white/60">Click card to toggle spring state transform.</p>
        </button>

        <div className="border border-white/15 bg-[#0A1F44]/35 p-5 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => setNavOpen((o) => !o)}
            className="flex cursor-pointer items-center justify-between text-xs font-mono text-[#FAF6F1]"
          >
            <span>{cat === "navigation" ? "Toggle Expandable Nav Menu" : "Toggle Component Drawer"}</span>
            <Sparkles className="h-4 w-4 text-[#C9A227]" />
          </button>
          {navOpen && (
            <div className="grid grid-cols-2 gap-2 pt-1 text-xs text-white/80">
              <div className="border border-white/10 bg-black/40 p-2">Instant Preview</div>
              <div className="border border-white/10 bg-black/40 p-2">Zero Paywall</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * Main Stage Switcher (Sandbox vs Original Motion Video)
 * ========================================================================== */
export function EffectInteractiveStage({
  effect,
  mode,
  speed,
  intensity,
  accentColor,
}: InteractiveStageProps) {
  const slug = effect.slug || effect.name;
  const coverSrc = resolveEffectCover(slug, effect.category);
  const videoSrc = useMemo(() => resolveEffectVideo(slug, effect.category), [slug, effect.category]);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    setVideoFailed(false);
  }, [slug, videoSrc]);

  if (mode === "video") {
    return (
      <div className="relative h-full w-full min-h-[360px] bg-[#08090C] overflow-hidden">
        <img
          src={coverSrc}
          alt={effect.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {videoSrc && !videoFailed && (
          <video
            key={videoSrc}
            src={videoSrc}
            poster={coverSrc}
            autoPlay
            loop
            muted
            playsInline
            onError={() => setVideoFailed(true)}
            className="relative z-10 h-full w-full object-cover"
          />
        )}
        <div className="pointer-events-none absolute top-3 left-3 z-20 border border-[#C9A227]/40 bg-black/75 px-3 py-1 text-[11px] font-mono text-[#C9A227] backdrop-blur-md">
          {videoSrc && !videoFailed ? "ORIGINAL MOTION PREVIEW" : "HIGH-RES COVER PREVIEW"}
        </div>
      </div>
    );
  }

  const cat = (effect.category || "").toLowerCase();
  const useCanvasEngine =
    cat === "cursor-effects" || cat === "webgl-effects" || cat === "backgrounds";

  return useCanvasEngine ? (
    <InteractiveCanvasEngine
      effect={effect}
      speed={speed}
      intensity={intensity}
      accentColor={accentColor}
    />
  ) : (
    <InteractiveDomSandbox
      effect={effect}
      speed={speed}
      intensity={intensity}
      accentColor={accentColor}
    />
  );
}
