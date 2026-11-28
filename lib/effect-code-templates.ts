import type { EffectItem } from "@/components/EffectDetailModal";

export interface GeneratedCodeBundle {
  componentCode: string;
  usageCode: string;
  cssCode: string;
}

export function generateEffectCodeBundle(
  effect: EffectItem,
  opts: { accentColor: string; speed: number; intensity: number }
): GeneratedCodeBundle {
  const slug = effect.slug || effect.name;
  const compName =
    effect.exportName ||
    slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join("");
  const cat = (effect.category || "components").toLowerCase();
  const deps = effect.dependencies?.length ? effect.dependencies.join(", ") : "react, tailwindcss";
  const accent = opts.accentColor;

  const usageCode = `"use client";

import { ${compName} } from "@/components/aio/${slug}";

export default function ShowcaseSection() {
  return (
    <section className="relative flex min-h-[420px] items-center justify-center bg-[#0A0A0A] p-8 text-[#FAF6F1]">
      <${compName}
        accentColor="${accent}"
        speed={${opts.speed.toFixed(1)}}
        intensity={${opts.intensity.toFixed(1)}}
      />
    </section>
  );
}`;

  const cssCode = `/* AIO Effects Tokens — Add to globals.css if not already present */
:root {
  --aio-effect-accent: ${accent};
  --aio-effect-speed: ${opts.speed.toFixed(2)};
}

@media (prefers-reduced-motion: reduce) {
  [data-aio-effect="${slug}"] * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}`;

  let bodyCode = "";

  if (cat === "buttons") {
    bodyCode = `"use client";

import React, { useRef, useState } from "react";

export interface ${compName}Props {
  label?: string;
  accentColor?: string;
  speed?: number;
  intensity?: number;
  onClick?: () => void;
}

export function ${compName}({
  label = "${effect.title}",
  accentColor = "${accent}",
  speed = ${opts.speed.toFixed(1)},
  intensity = ${opts.intensity.toFixed(1)},
  onClick,
}: ${compName}Props) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, magX: 0, magY: 0 });
  const [hovered, setHovered] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const magX = ((e.clientX - rect.left) / rect.width - 0.5) * 12 * intensity;
    const magY = ((e.clientY - rect.top) / rect.height - 0.5) * 8 * intensity;
    setCoords({ x, y, magX, magY });
  };

  return (
    <button
      ref={btnRef}
      data-aio-effect="${slug}"
      type="button"
      onClick={onClick}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        setHovered(false);
        setCoords({ x: 50, y: 50, magX: 0, magY: 0 });
      }}
      style={{
        transform: \`translate3d(\${coords.magX}px, \${coords.magY}px, 0)\`,
        transitionDuration: \`\${Math.round(320 / speed)}ms\`,
      }}
      className="group relative inline-flex items-center gap-3 overflow-hidden border border-white/20 bg-[#0A1F44] px-7 py-3.5 text-sm font-medium text-[#FAF6F1] transition-transform ease-out active:scale-95"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full transition-transform duration-500 ease-out"
        style={{
          left: \`\${coords.x}%\`,
          top: \`\${coords.y}%\`,
          width: "220%",
          paddingBottom: "220%",
          background: accentColor,
          transform: hovered
            ? "translate(-50%, -50%) scale(1)"
            : "translate(-50%, -50%) scale(0)",
        }}
      />
      <span className="relative z-10 flex items-center gap-2 transition-colors duration-300 group-hover:text-[#0A0A0A]">
        <span className="h-2 w-2 bg-current transition-transform duration-300 group-hover:rotate-45" />
        <span>{label}</span>
      </span>
    </button>
  );
}`;
  } else if (cat === "text-animations") {
    bodyCode = `"use client";

import React, { useState } from "react";

export interface ${compName}Props {
  text?: string;
  accentColor?: string;
  speed?: number;
  intensity?: number;
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%*";

export function ${compName}({
  text = "${effect.title.toUpperCase()}",
  accentColor = "${accent}",
  speed = ${opts.speed.toFixed(1)},
  intensity = ${opts.intensity.toFixed(1)},
}: ${compName}Props) {
  const [display, setDisplay] = useState(text);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const replayScramble = () => {
    let step = 0;
    const total = Math.max(8, Math.round(14 / speed));
    const timer = window.setInterval(() => {
      step += 1;
      const ratio = step / total;
      setDisplay(
        text
          .split("")
          .map((ch, idx) =>
            ch === " " || idx / text.length <= ratio
              ? ch
              : GLYPHS[(idx + step * 3) % GLYPHS.length]
          )
          .join("")
      );
      if (step >= total) window.clearInterval(timer);
    }, 35);
  };

  return (
    <div
      data-aio-effect="${slug}"
      onMouseEnter={replayScramble}
      className="relative inline-flex select-none flex-wrap items-center gap-[0.04em] cursor-pointer text-4xl sm:text-6xl font-serif font-semibold tracking-tight"
    >
      {display.split("").map((char, idx) => {
        const dist = activeIdx === null ? 99 : Math.abs(activeIdx - idx);
        const lift = dist <= 2 ? (3 - dist) * 4 * intensity : 0;
        return (
          <span
            key={idx}
            onMouseEnter={() => setActiveIdx(idx)}
            onMouseLeave={() => setActiveIdx(null)}
            style={{
              transform: \`translateY(\${-lift}px)\`,
              color: dist === 0 ? accentColor : "#FAF6F1",
              textShadow:
                dist <= 1
                  ? \`-2px 0 \${accentColor}, 2px 0 rgba(122,11,27,0.85)\`
                  : "none",
            }}
            className="inline-block transition-all duration-200"
          >
            {char === " " ? "\\u00A0" : char}
          </span>
        );
      })}
    </div>
  );
}`;
  } else if (cat === "cursor-effects") {
    bodyCode = `"use client";

import React, { useEffect, useRef } from "react";

export interface ${compName}Props {
  accentColor?: string;
  speed?: number;
  intensity?: number;
}

export function ${compName}({
  accentColor = "${accent}",
  speed = ${opts.speed.toFixed(1)},
  intensity = ${opts.intensity.toFixed(1)},
}: ${compName}Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles: Array<{ x: number; y: number; vx: number; vy: number; r: number; life: number }> = [];
    let raf = 0;

    const resize = () => {
      canvas.width = canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2);
      canvas.height = canvas.clientHeight * Math.min(window.devicePixelRatio || 1, 2);
    };
    resize();

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const scale = canvas.width / rect.width;
      const x = (e.clientX - rect.left) * scale;
      const y = (e.clientY - rect.top) * scale;
      for (let i = 0; i < Math.ceil(2 * intensity); i++) {
        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 3.5 * speed,
          vy: (Math.random() - 0.5) * 3.5 * speed - 0.8,
          r: 4 + Math.random() * 8 * intensity,
          life: 1,
        });
      }
    };

    const tick = () => {
      ctx.fillStyle = "rgba(10, 10, 10, 0.16)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.02 * speed;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
        ctx.fillStyle = accentColor;
        ctx.globalAlpha = p.life;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    canvas.addEventListener("pointermove", onMove);
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, [accentColor, speed, intensity]);

  return (
    <canvas
      ref={canvasRef}
      data-aio-effect="${slug}"
      className="h-full w-full min-h-[340px] cursor-crosshair bg-[#0A0A0A]"
    />
  );
}`;
  } else {
    bodyCode = `"use client";

import React, { useState } from "react";

export interface ${compName}Props {
  accentColor?: string;
  speed?: number;
  intensity?: number;
}

/**
 * ${effect.title} — ${effect.description}
 * Category: ${cat} | Dependencies: ${deps}
 */
export function ${compName}({
  accentColor = "${accent}",
  speed = ${opts.speed.toFixed(1)},
  intensity = ${opts.intensity.toFixed(1)},
}: ${compName}Props) {
  const [progress, setProgress] = useState(0.5);

  return (
    <div
      data-aio-effect="${slug}"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setProgress(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
      }}
      className="relative flex w-full max-w-2xl flex-col gap-5 overflow-hidden border border-white/15 bg-[#0A0A0A] p-8 text-[#FAF6F1]"
    >
      <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-white/60">
        <span>${effect.title}</span>
        <span style={{ color: accentColor }}>FREE & UNLOCKED</span>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[0, 1, 2].map((index) => {
          const offset = (progress - 0.5) * (index - 1) * 28 * intensity;
          return (
            <div
              key={index}
              style={{
                transform: \`translate3d(\${offset}px, \${Math.sin(progress * Math.PI + index) * -10 * intensity}px, 0)\`,
                borderColor: index === 1 ? accentColor : "rgba(255,255,255,0.12)",
                transition: \`transform \${Math.round(360 / speed)}ms cubic-bezier(0.22,1,0.36,1)\`,
              }}
              className="aspect-[4/3] border bg-[#101521] p-4 flex flex-col justify-between"
            >
              <span className="text-[10px] font-mono text-white/45">0{index + 1}</span>
              <span className="text-sm font-medium text-[#FAF6F1]">${effect.title}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}`;
  }

  return {
    componentCode: bodyCode,
    usageCode,
    cssCode,
  };
}
