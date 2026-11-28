"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { bindUiSounds, getSound } from "@/lib/sound";
import { initNavUi, initCookieNotice } from "@/lib/nav-ui";
import { AioOverlays } from "@/components/AioOverlays";
import { AIO_BRAND, triggerBotDrawer, triggerDemoModal, triggerEasterEgg } from "@/lib/aio-brand";
import { resolveEffectCover } from "@/lib/effect-media";

gsap.registerPlugin(ScrollTrigger);

type Props = { siteHtml: string; loaderHtml: string };

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const dpr = () => Math.min(typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1, 2);

const canvasSurfCache = new WeakMap<HTMLCanvasElement, { w: number; h: number; dpr: number; ro: ResizeObserver }>();

function fitCanvas(canvas: HTMLCanvasElement) {
  let cached = canvasSurfCache.get(canvas);
  if (!cached) {
    const ro = new ResizeObserver(() => {
      const entry = canvasSurfCache.get(canvas);
      if (entry) {
        entry.w = 0; // force re-measure on next fitCanvas
      }
    });
    ro.observe(canvas);
    cached = { w: 0, h: 0, dpr: 0, ro };
    canvasSurfCache.set(canvas, cached);
  }

  const w = canvas.clientWidth || canvas.offsetWidth;
  const h = canvas.clientHeight || canvas.offsetHeight;
  if (w < 10 || h < 10) return null;

  const currentDpr = dpr();
  if (cached.w !== w || cached.h !== h || cached.dpr !== currentDpr) {
    cached.w = w;
    cached.h = h;
    cached.dpr = currentDpr;
    const width = Math.max(1, Math.round(w * currentDpr));
    const height = Math.max(1, Math.round(h * currentDpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.setTransform(currentDpr, 0, 0, currentDpr, 0, 0);
    return { ctx, w, h };
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  return { ctx, w, h };
}

function observeElementVisibility(el: HTMLElement, onChange: (visible: boolean) => void) {
  if (typeof IntersectionObserver === "undefined") {
    onChange(true);
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        onChange(entry.isIntersecting);
      }
    },
    { threshold: 0.01 }
  );
  io.observe(el);
  return () => io.disconnect();
}

/**
 * Ambient Specular Sheen and Reactive Light Glints for Hero
 * Overlays the native toroidal metallic video asset (/assets/hero-videos/homepage-hero.mp4)
 * Features:
 * - Ultra-lightweight, 60fps render loop with zero layout thrashing
 * - Pauses rendering when scrolled out of viewport
 * - Focused cursor specular sheen highlight and chromatic glints
 * - Preserves deep inky blacks and crisp video clarity
 */
function startHeroRainbowCanvas(canvas: HTMLCanvasElement) {
  let raf = 0;
  let isVisible = true;
  let mouseX = 0.65;
  let mouseY = 0.35;
  let targetX = 0.65;
  let targetY = 0.35;

  let cachedRect = { left: 0, top: 0, width: 0, height: 0 };
  const updateRect = () => {
    const r = canvas.getBoundingClientRect();
    cachedRect = { left: r.left, top: r.top, width: r.width, height: r.height };
  };
  updateRect();
  window.addEventListener("resize", updateRect, { passive: true });

  const onPointerMove = (e: MouseEvent) => {
    if (cachedRect.width > 0 && cachedRect.height > 0) {
      targetX = clamp((e.clientX - cachedRect.left) / cachedRect.width, 0, 1);
      targetY = clamp((e.clientY - cachedRect.top) / cachedRect.height, 0, 1);
    }
  };
  window.addEventListener("mousemove", onPointerMove, { passive: true });

  const startTime = performance.now();

  // Subtle specular glints reacting to cursor (zero foggy background overlay)
  const glints = Array.from({ length: 12 }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00015,
    vy: (Math.random() - 0.5) * 0.00015,
    size: 1 + Math.random() * 1.5,
    alpha: 0.15 + Math.random() * 0.3,
    phase: Math.random() * Math.PI * 2,
  }));

  const draw = () => {
    if (!isVisible) {
      raf = 0;
      return;
    }

    const surf = fitCanvas(canvas);
    if (surf) {
      const { ctx, w, h } = surf;
      ctx.clearRect(0, 0, w, h);

      // Smooth mouse interpolation
      mouseX += (targetX - mouseX) * 0.08;
      mouseY += (targetY - mouseY) * 0.08;

      const t = (performance.now() - startTime) / 1000;
      const cx = w * mouseX;
      const cy = h * mouseY;

      // Crisp specular glints (no foggy radial overlay so blacks stay inky)
      glints.forEach((g) => {
        g.x = (g.x + g.vx + 1) % 1;
        g.y = (g.y + g.vy + 1) % 1;

        const px = g.x * w;
        const py = g.y * h;
        const dist = Math.hypot(px - cx, py - cy);
        const flare = Math.max(0, 1 - dist / 180);
        const alpha = (g.alpha + flare * 0.4) * (0.6 + 0.4 * Math.sin(t * 2.5 + g.phase));

        ctx.beginPath();
        ctx.arc(px, py, g.size * (1 + flare * 0.4), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 235, 210, ${alpha})`;
        ctx.fill();
      });
    }

    raf = requestAnimationFrame(draw);
  };

  const unobserve = observeElementVisibility(canvas, (visible) => {
    isVisible = visible;
    if (visible && !raf) {
      raf = requestAnimationFrame(draw);
    } else if (!visible && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  });

  raf = requestAnimationFrame(draw);

  return () => {
    if (raf) cancelAnimationFrame(raf);
    window.removeEventListener("mousemove", onPointerMove);
    window.removeEventListener("resize", updateRect);
    unobserve();
  };
}

/**
 * Scroll-scrubbed text illumination for #break-heading.
 * The h2 is transparent; a canvas overlay draws each character, lighting up
 * progressively as the section travels through the viewport, with an orange
 * frontier glow and a small progress rail on the right edge (mirrors live).
 */
function startBreakHeadingScrub(root: HTMLElement) {
  const section = root.querySelector<HTMLElement>("#break-heading");
  if (!section) return () => {};
  const h2 = section.querySelector<HTMLElement>("h2");
  const canvas = section.querySelector<HTMLCanvasElement>("canvas");
  if (!h2 || !canvas) return () => {};

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Progress rail pinned to the right edge while the section is in view.
  const rail = document.createElement("div");
  rail.setAttribute("aria-hidden", "true");
  rail.style.cssText =
    "position:fixed;right:6px;top:0;width:4px;height:56px;border-radius:2px;background:linear-gradient(180deg,#C9A227,#7A0B1B);box-shadow:0 0 14px rgba(201,162,39,.55);opacity:0;transition:opacity .25s ease;z-index:60;pointer-events:none;";
  document.body.appendChild(rail);

  const text = h2.textContent || "";
  let lines: string[][] = [];
  let lineCount = 0;
  let fontSize = 16;
  let fontFamily = "sans-serif";
  let fontWeight = "400";
  let letterSpacing = "0px";
  let lineHeightPx = 24;
  let lastP = -1;
  let lastW = 0;
  let lastH = 0;

  const style = getComputedStyle(h2);
  fontSize = parseFloat(style.fontSize) || 16;
  fontFamily = style.fontFamily;
  fontWeight = style.fontWeight;
  letterSpacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
  lineHeightPx = parseFloat(style.lineHeight) || fontSize * 1.35;

  const refreshMetrics = () => {
    const s = getComputedStyle(h2);
    fontSize = parseFloat(s.fontSize) || 16;
    fontFamily = s.fontFamily;
    fontWeight = s.fontWeight;
    letterSpacing = s.letterSpacing === "normal" ? "0px" : s.letterSpacing;
    lineHeightPx = parseFloat(s.lineHeight) || fontSize * 1.35;
  };

  const layout = (w: number) => {
    refreshMetrics();
    // Wrap inside a clean safe margin so serif glyph overhangs never clip
    const safeWrapWidth = Math.max(120, w * 0.94);
    const meas = canvas.getContext("2d");
    if (!meas) return;
    meas.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
    try {
      (meas as unknown as { letterSpacing: string }).letterSpacing = letterSpacing;
    } catch {}
    const words = text.split(/\s+/).filter(Boolean);
    lines = [];
    let current: string[] = [];
    for (const word of words) {
      const candidate = [...current, word].join(" ");
      if (meas.measureText(candidate).width > safeWrapWidth && current.length) {
        lines.push(current);
        current = [word];
      } else {
        current = [...current, word];
      }
    }
    if (current.length) lines.push(current);
    lineCount = lines.length;
  };

  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const draw = (p: number) => {
    const surf = fitCanvas(canvas);
    if (!surf) return;
    const { ctx, w, h } = surf;
    ctx.clearRect(0, 0, w, h);
    ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
    try {
      (ctx as unknown as { letterSpacing: string }).letterSpacing = letterSpacing;
    } catch {}
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const totalChars = lines.reduce((n, l) => n + l.join(" ").length, 0);
    const revealed = reduced ? totalChars + 4 : p * totalChars * 1.18;

    let charIdx = 0;
    let frontierX = 0;
    let frontierY = h / 2;

    lines.forEach((lineWords, li) => {
      const line = lineWords.join(" ");
      const lineW = ctx.measureText(line).width;
      let x = w / 2 - lineW / 2;
      const y = (li + 0.5) * lineHeightPx + (h - lineCount * lineHeightPx) / 2;

      for (const ch of line) {
        const chW = ctx.measureText(ch).width;
        const dist = revealed - charIdx;
        if (dist >= 2) {
          ctx.fillStyle = "rgba(250,246,241,0.96)";
        } else if (dist >= 0) {
          const t = dist / 2; // 0..1 inside the frontier band (Metallic Gold -> Warm Ivory)
          ctx.fillStyle = `rgba(${Math.round(201 + 49 * t)},${Math.round(162 + 84 * t)},${Math.round(39 + 202 * t)},${0.6 + 0.36 * t})`;
          frontierX = x + chW / 2;
          frontierY = y;
        } else {
          ctx.fillStyle = "rgba(250,246,241,0.10)";
        }
        ctx.fillText(ch, x + chW / 2, y);
        x += chW;
        charIdx += 1;
      }
    });

    // Soft glow at the reveal frontier.
    if (!reduced && p > 0.01 && p < 0.99) {
      const g = ctx.createRadialGradient(frontierX, frontierY, 0, frontierX, frontierY, 120);
      g.addColorStop(0, "rgba(201,162,39,0.22)");
      g.addColorStop(1, "rgba(201,162,39,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
  };

  const container = canvas.parentElement || h2.parentElement || section;
  if (typeof document !== "undefined" && document.fonts?.ready) {
    document.fonts.ready.then(() => {
      lastW = 0;
    });
  }

  const raf = window.requestAnimationFrame;
  let rafId = 0;
  const tick = () => {
    const rect = section.getBoundingClientRect();
    const boxRect = container.getBoundingClientRect();
    const vh = window.innerHeight;
    const inView = rect.top < vh && rect.bottom > 0;
    const w = Math.round(boxRect.width);
    const hNeeded = Math.max(h2.offsetHeight, Math.ceil(Math.max(1, lineCount) * lineHeightPx + fontSize * 0.4));
    if (w !== lastW || hNeeded !== lastH) {
      lastW = w;
      layout(lastW);
      lastH = Math.max(h2.offsetHeight, Math.ceil(Math.max(1, lineCount) * lineHeightPx + fontSize * 0.4));
      canvas.style.width = "100%";
      canvas.style.height = `${lastH}px`;
      lastP = -1;
    }
    if (inView) {
      const p = Math.max(0, Math.min(1, (vh * 0.85 - rect.top) / (rect.height + vh * 0.45)));
      if (Math.abs(p - lastP) > 0.002 || lastP < 0) {
        draw(ease(p));
        lastP = p;
      }
      rail.style.opacity = p > 0.02 && p < 0.98 ? "1" : "0";
      rail.style.top = `${18 + p * 55}vh`;
    } else {
      rail.style.opacity = "0";
    }
    rafId = raf(tick);
  };
  rafId = raf(tick);

  return () => {
    window.cancelAnimationFrame(rafId);
    rail.remove();
  };
}

/**
 * Sticky horizontal scroll-jack for #uikit-section (GSAP ScrollTrigger).
 * Decompiled from original page-78d.pretty.js:2260.
 * In desktop: .use-case cards start at y: 37vw, elevate to 0vw with stagger 0.2,
 * while .use-case-container translates to -38%.
 */
function startUikitScrollJack(root: HTMLElement) {
  const section = root.querySelector<HTMLElement>("#uikit-section");
  if (!section) return () => {};
  const container = section.querySelector<HTMLElement>(".use-case-container");
  if (!container) return () => {};
  const cards = Array.from(section.querySelectorAll<HTMLElement>(".use-case"));
  if (!cards.length) return () => {};

  // Clear baked-in frozen inline transforms from static capture
  cards.forEach((c) => {
    c.style.removeProperty("transform");
    c.style.removeProperty("translate");
  });
  container.style.removeProperty("transform");

  const mm = gsap.matchMedia();
  mm.add("(min-width: 1024px)", () => {
    gsap.set(cards, { y: "37vw" });
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "30% 90%",
        end: "102% bottom",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    tl.to(cards, {
      y: "0vw",
      stagger: 0.2,
      duration: 0.4,
      ease: "none",
    }).to(
      container,
      {
        translateX: "-38%",
        duration: 1.2,
        delay: -1,
        ease: "power1.inOut",
      }
    );
  });

  mm.add("(max-width: 1023px)", () => {
    gsap.set(cards, { y: 40, opacity: 0 });
    gsap.to(cards, {
      scrollTrigger: {
        trigger: container,
        start: "top 90%",
        once: true,
      },
      opacity: 1,
      y: 0,
      stagger: 0.15,
      duration: 0.9,
      ease: "power3.out",
    });
  });

  return () => {
    mm.revert();
  };
}

export default function VaultClient({ siteHtml, loaderHtml }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = hostRef.current;
    const loaderHost = loaderRef.current;
    if (!root || !loaderHost) return;

    const html = document.documentElement;
    const cleanups: Array<() => void> = [];
    const sound = getSound();
    cleanups.push(bindUiSounds(sound));

    // --------------------------------------------------------------
    // Sound & Preloader Setup
    // --------------------------------------------------------------
    const loader =
      loaderHost.querySelector<HTMLElement>("[data-hx-loader-root]") ||
      loaderHost.querySelector<HTMLElement>("#loader-v3");
    if (loader) {
      // Shimmering iridescent ambient glow and particle aura behind counter
      const loaderBg = loader.querySelector<HTMLElement>(".bg-background");
      if (loaderBg) {
        gsap.to(loaderBg, { autoAlpha: 0, duration: 0.9, ease: "power2.out", delay: 0.1 });
      }

      let sRaf = 0;
      let loaderAura = loader.querySelector<HTMLElement>(".loader-ambient-aura");
      if (!loaderAura) {
        loaderAura = document.createElement("div");
        loaderAura.className = "loader-ambient-aura pointer-events-none absolute inset-0 -z-1 flex items-center justify-center";
        loaderAura.innerHTML = `
          <div style="position: absolute; width: 640px; height: 640px; border-radius: 50%; background: radial-gradient(circle, rgba(201,162,39,0.26) 0%, rgba(122,11,27,0.20) 40%, rgba(10,31,68,0.12) 64%, rgba(0,0,0,0) 76%); filter: blur(42px);"></div>
          <canvas class="loader-sparkles pointer-events-none absolute inset-0 block size-full"></canvas>
        `;
        loader.insertBefore(loaderAura, loader.firstChild);

        const sparkCanvas = loaderAura.querySelector<HTMLCanvasElement>("canvas.loader-sparkles");
        if (sparkCanvas) {
          const sparkColors = ["#C9A227", "#E3BE49", "#7A0B1B", "#FAF6F1"];
          const sparks = Array.from({ length: 30 }, () => ({
            x: 0.5 + (Math.random() - 0.5) * 0.4,
            y: 0.5 + (Math.random() - 0.5) * 0.3,
            vx: (Math.random() - 0.5) * 0.0007,
            vy: -0.0005 - Math.random() * 0.0009,
            sz: 1.2 + Math.random() * 2.2,
            alpha: 0.3 + Math.random() * 0.65,
            color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
          }));
          const drawSparks = () => {
            const surf = fitCanvas(sparkCanvas);
            if (surf) {
              const { ctx, w, h } = surf;
              ctx.clearRect(0, 0, w, h);
              sparks.forEach((s) => {
                s.x = (s.x + s.vx + 1) % 1;
                s.y = (s.y + s.vy + 1) % 1;
                ctx.beginPath();
                ctx.arc(s.x * w, s.y * h, s.sz, 0, Math.PI * 2);
                ctx.fillStyle = s.color;
                ctx.globalAlpha = s.alpha;
                ctx.fill();
              });
              ctx.globalAlpha = 1;
            }
            sRaf = requestAnimationFrame(drawSparks);
          };
          sRaf = requestAnimationFrame(drawSparks);
          cleanups.push(() => {
            if (sRaf) cancelAnimationFrame(sRaf);
          });
        }
      }

      // Exact live-site counter roll to 100
      const digits = Array.from(loader.querySelectorAll<HTMLElement>(".count-digit"));
      const eM = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
      const eT = (d: string) => (d === "0" ? 10 : Number(d));
      gsap.to(digits, {
        yPercent: (i, el: HTMLElement) => -(100 / eM.length) * eT(el.dataset.digit || "0"),
        duration: 1.6,
        ease: "power2.inOut",
        stagger: 0.12,
      });

      const actions = loader.querySelector<HTMLElement>("#loader-enter-the-vault")?.parentElement;
      if (actions) {
        const timer = window.setTimeout(() => {
          actions.classList.remove("invisible", "opacity-0");
          gsap.fromTo(actions, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" });
        }, 1300);
        cleanups.push(() => window.clearTimeout(timer));
      }

      let dismissed = false;
      const finishLoader = (withSound: boolean) => {
        if (dismissed) return;
        dismissed = true;
        if (sRaf) {
          cancelAnimationFrame(sRaf);
          sRaf = 0;
        }
        if (withSound) {
          const ok = sound.set(true);
          if (ok) sound.ready();
        } else {
          sound.set(false);
        }
        try {
          sessionStorage.setItem("aio-v1:loader-played", "1");
        } catch {}
        html.removeAttribute("data-hx-loader");
        html.removeAttribute("data-hx-hero-intro");
        loader.style.transition = "opacity 0.5s ease-out, transform 0.5s ease-out";
        loader.style.opacity = "0";
        loader.style.transform = "scale(1.03)";
        window.setTimeout(() => {
          loader.style.display = "none";
          loader.style.pointerEvents = "none";
        }, 500);
      };

      const enter = loader.querySelector<HTMLElement>("#loader-enter-the-vault");
      const enterQuiet = loader.querySelector<HTMLElement>("#loader-enter-without-sound");

      const onEnter = (e: MouseEvent) => {
        e.preventDefault();
        finishLoader(true);
      };
      const onEnterQuiet = (e: MouseEvent) => {
        e.preventDefault();
        finishLoader(false);
      };

      enter?.addEventListener("click", onEnter);
      enterQuiet?.addEventListener("click", onEnterQuiet);
      cleanups.push(() => {
        enter?.removeEventListener("click", onEnter);
        enterQuiet?.removeEventListener("click", onEnterQuiet);
      });

      const autoTimer = window.setTimeout(() => {
        finishLoader(false);
      }, 2400);
      cleanups.push(() => window.clearTimeout(autoTimer));
    } else {
      html.removeAttribute("data-hx-loader");
      html.removeAttribute("data-hx-hero-intro");
    }

    // --------------------------------------------------------------
    // Smooth scrolling via Lenis & GSAP ScrollTrigger Synchronization
    // --------------------------------------------------------------
    const lenis = new Lenis({
      lerp: 0.08,
      wheelMultiplier: 0.9,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const lenisTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(lenisTicker);
    gsap.ticker.lagSmoothing(0);
    cleanups.push(() => {
      gsap.ticker.remove(lenisTicker);
    });

    // Bind Nav Mega-Menu, Character Scramble, Mobile Drawer & Cookie Notice
    cleanups.push(initNavUi(root, lenis));
    cleanups.push(initCookieNotice());

    // Brand Contrast Rule: switch between Light & Dark lockup cleanly over light vs dark sections
    const lightSections = ["#why", "#pricing", "#faq"]
      .map((sel) => root.querySelector<HTMLElement>(sel))
      .filter(Boolean) as HTMLElement[];
    const navHeaderEl = root.querySelector<HTMLElement>("nav[data-site-header]");
    const mobHeaderEl = root.querySelector<HTMLElement>("div[data-site-header]");
    const headerLogos = Array.from(root.querySelectorAll<HTMLImageElement>("img[data-aio-logo]"));
    let lastContrast: "dark" | "light" = "dark";

    const updateHeaderContrast = () => {
      const probeY = 38;
      const isOverLight = lightSections.some((sec) => {
        const r = sec.getBoundingClientRect();
        return r.top <= probeY && r.bottom >= probeY;
      });
      const next: "dark" | "light" = isOverLight ? "light" : "dark";
      if (next === lastContrast) return;
      lastContrast = next;
      navHeaderEl?.setAttribute("data-aio-contrast", next);
      mobHeaderEl?.setAttribute("data-aio-contrast", next);
      const targetSrc = next === "light" ? AIO_BRAND.logos.lightLockup : AIO_BRAND.logos.darkLockup;
      headerLogos.forEach((img) => {
        if (!img.src.endsWith(targetSrc)) img.src = targetSrc;
      });
    };
    lenis.on("scroll", updateHeaderContrast);
    window.addEventListener("scroll", updateHeaderContrast, { passive: true });
    updateHeaderContrast();
    cleanups.push(() => {
      lenis.off("scroll", updateHeaderContrast);
      window.removeEventListener("scroll", updateHeaderContrast);
    });

    // Global AIO Interactive CTA, Easter Egg, and FAQ Accordion Delegation
    const onRootActionClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const eggBtn = target.closest<HTMLElement>("#easter-egg-open");
      if (eggBtn) {
        e.preventDefault();
        sound.tap();
        triggerEasterEgg();
        return;
      }

      const actionEl = target.closest<HTMLElement>("[data-aio-action]");
      if (actionEl) {
        const act = actionEl.dataset.aioAction;
        if (act === "open-demo") {
          e.preventDefault();
          sound.ready();
          triggerDemoModal(actionEl.dataset.aioPlan || "Book Free Demo");
          return;
        }
        if (act === "open-bot") {
          e.preventDefault();
          sound.tap();
          triggerBotDrawer("Hospitals");
          return;
        }
      }
    };
    root.addEventListener("click", onRootActionClick);
    cleanups.push(() => root.removeEventListener("click", onRootActionClick));

    const faqSection = root.querySelector<HTMLElement>("#faq");
    if (faqSection) {
      const toggleFaqRow = (row: HTMLElement) => {
        const panelId = row.getAttribute("aria-controls");
        const panel = panelId ? faqSection.querySelector<HTMLElement>(`#${panelId}`) : row.querySelector<HTMLElement>("[role='region']");
        if (!panel) return;
        const inner = panel.firstElementChild as HTMLElement | null;
        const currentlyOpen = row.getAttribute("aria-expanded") === "true";
        const nextOpen = !currentlyOpen;
        row.setAttribute("aria-expanded", String(nextOpen));
        panel.setAttribute("data-faq-open", String(nextOpen));
        sound.tap();

        const iconWrap = row.querySelector<HTMLElement>("span[aria-hidden='true']");
        if (iconWrap) {
          iconWrap.classList.toggle("rotate-180", nextOpen);
          iconWrap.classList.toggle("text-primary", nextOpen);
          const vBar = iconWrap.querySelector<HTMLElement>("span:nth-child(2)");
          if (vBar) vBar.classList.toggle("rotate-90", nextOpen);
        }

        gsap.killTweensOf(panel);
        if (nextOpen) {
          panel.style.overflow = "hidden";
          gsap.fromTo(
            panel,
            { height: panel.offsetHeight || 0 },
            {
              height: "auto",
              duration: 0.42,
              ease: "power3.out",
              onComplete: () => {
                panel.style.overflow = "visible";
              },
            }
          );
          if (inner) gsap.to(inner, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });
        } else {
          panel.style.overflow = "hidden";
          gsap.to(panel, { height: 0, duration: 0.34, ease: "power2.inOut" });
          if (inner) gsap.to(inner, { opacity: 0, duration: 0.2 });
        }
      };

      const faqRows = Array.from(faqSection.querySelectorAll<HTMLElement>(".faq-v3-row[aria-controls]"));
      const onFaqClick = (row: HTMLElement) => (e: Event) => {
        if ((e.target as HTMLElement)?.closest("a")) return;
        toggleFaqRow(row);
      };
      const onFaqKey = (row: HTMLElement) => (e: KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleFaqRow(row);
        }
      };
      faqRows.forEach((row) => {
        const cHandler = onFaqClick(row);
        const kHandler = onFaqKey(row);
        row.addEventListener("click", cHandler);
        row.addEventListener("keydown", kHandler);
        cleanups.push(() => {
          row.removeEventListener("click", cHandler);
          row.removeEventListener("keydown", kHandler);
        });
      });

      const viewMoreBtn = faqSection.querySelector<HTMLElement>("#view-more");
      if (viewMoreBtn) {
        let extrasShown = false;
        const onViewMore = (e: Event) => {
          e.preventDefault();
          extrasShown = !extrasShown;
          sound.ready();
          const extraRows = Array.from(faqSection.querySelectorAll<HTMLElement>("[data-faq-extra='true']"));
          extraRows.forEach((er, idx) => {
            if (extrasShown) {
              er.style.display = "block";
              gsap.fromTo(er, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, delay: idx * 0.05 });
            } else {
              er.style.display = "none";
            }
          });
          viewMoreBtn.querySelectorAll("span").forEach((sp) => {
            if (sp.textContent?.trim() === "View More Questions" || sp.textContent?.trim() === "Show Fewer Questions") {
              sp.textContent = extrasShown ? "Show Fewer Questions" : "View More Questions";
            }
          });
        };
        viewMoreBtn.addEventListener("click", onViewMore);
        cleanups.push(() => viewMoreBtn.removeEventListener("click", onViewMore));
      }
    }

    // --------------------------------------------------------------
    // Sticky Navbar Scroll-Direction Behavior & Sound Wave Toggle
    // --------------------------------------------------------------
    const siteHeaders = Array.from(root.querySelectorAll<HTMLElement>("[data-site-header='true']"));
    let lastScrollY = window.scrollY || 0;
    let isHeaderHidden = false;

    const setHeaderVisible = (visible: boolean) => {
      if (visible === !isHeaderHidden) return;
      isHeaderHidden = !visible;
      siteHeaders.forEach((hdr) => {
        if (visible) {
          hdr.style.setProperty("transform", "translateY(0%)", "important");
          hdr.style.setProperty("opacity", "1", "important");
          hdr.style.setProperty("pointer-events", "auto", "important");
        } else {
          hdr.style.setProperty("transform", "translateY(-120%)", "important");
          hdr.style.setProperty("opacity", "0", "important");
          hdr.style.setProperty("pointer-events", "none", "important");
        }
      });
    };

    const handleNavScroll = (currentY: number, velocity?: number) => {
      if (currentY < 50) {
        setHeaderVisible(true);
        lastScrollY = currentY;
        return;
      }

      if (velocity !== undefined && Math.abs(velocity) > 0.05) {
        if (velocity > 0.08) {
          // scrolling down
          setHeaderVisible(false);
        } else if (velocity < -0.08) {
          // scrolling up
          setHeaderVisible(true);
        }
      } else {
        const diff = currentY - lastScrollY;
        if (diff > 3) {
          setHeaderVisible(false);
        } else if (diff < -3) {
          setHeaderVisible(true);
        }
      }
      lastScrollY = currentY;
    };

    const onLenisNav = (e: { scroll: number; velocity: number }) => {
      handleNavScroll(e.scroll, e.velocity);
    };
    lenis.on("scroll", onLenisNav);

    const onWindowNavScroll = () => {
      handleNavScroll(window.scrollY);
    };
    window.addEventListener("scroll", onWindowNavScroll, { passive: true });

    // Anchor links immediately hide navbar so it never covers section title
    const anchorLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>("a[href^='#']"));
    const onAnchorClick = () => setHeaderVisible(false);
    anchorLinks.forEach((a) => a.addEventListener("click", onAnchorClick));

    cleanups.push(() => {
      lenis.off("scroll", onLenisNav);
      window.removeEventListener("scroll", onWindowNavScroll);
      anchorLinks.forEach((a) => a.removeEventListener("click", onAnchorClick));
    });

    // Sound toggle canvas in navbar (flowing sine wave)
    const soundToggle = root.querySelector<HTMLElement>("#sound-toggle-header");
    if (soundToggle) {
      soundToggle.style.backgroundColor = "rgba(0, 0, 0, 0.4)";
      soundToggle.style.backdropFilter = "blur(12px)";
      soundToggle.style.border = "1px solid rgba(255, 255, 255, 0.15)";
      const canvas = soundToggle.querySelector<HTMLCanvasElement>("canvas");
      if (canvas) {
        let soundRaf = 0;
        let phase = 0;
        let morph = 0;
        const drawWave = () => {
          const surf = fitCanvas(canvas);
          if (surf) {
            const { ctx, w, h } = surf;
            ctx.clearRect(0, 0, w, h);
            const isOn = sound.on;
            const targetMorph = isOn ? 1 : 0;
            morph += (targetMorph - morph) * 0.12;
            if (isOn) phase += 0.08;

            ctx.beginPath();
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 1.75;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";

            const pad = w * 0.22;
            const span = w - 2 * pad;
            const midY = h / 2;
            const steps = 30;

            for (let i = 0; i <= steps; i++) {
              const u = i / steps;
              const x = pad + u * span;
              const envelope = Math.sin(u * Math.PI);
              const y = midY + Math.sin(u * Math.PI * 2.8 + phase) * envelope * morph * (h * 0.28);
              if (i === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.stroke();

            if (!isOn && morph < 0.005) {
              soundRaf = 0;
              return;
            }
          }
          soundRaf = requestAnimationFrame(drawWave);
        };
        soundRaf = requestAnimationFrame(drawWave);

        const onToggleClick = (e: MouseEvent) => {
          e.preventDefault();
          e.stopPropagation();
          const next = !sound.on;
          sound.set(next);
          soundToggle.setAttribute("aria-pressed", String(next));
          soundToggle.setAttribute("title", next ? "Sound on" : "Sound off");
          if (!soundRaf) soundRaf = requestAnimationFrame(drawWave);
        };
        soundToggle.addEventListener("click", onToggleClick);
        cleanups.push(() => {
          if (soundRaf) cancelAnimationFrame(soundRaf);
          soundToggle.removeEventListener("click", onToggleClick);
        });
      }
    }

    // --------------------------------------------------------------
    // 1. Hero Toroidal Video & Interactive Specular Canvas
    // --------------------------------------------------------------
    const hero = root.querySelector<HTMLElement>("#hero-v3");
    if (hero) {
      hero.style.position = "relative";
      const stickyBox = hero.querySelector<HTMLElement>(".sticky") || hero;

      let video = stickyBox.querySelector<HTMLVideoElement>("video");
      if (!video) {
        video = document.createElement("video");
        video.src = "/assets/hero-videos/homepage-hero.mp4";
        video.poster = "/assets/hero-videos/posters/homepage-hero.webp";
        video.autoplay = true;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "auto";
        video.className = "pointer-events-none absolute inset-0 h-full w-full object-cover object-center aio-graded-video";
        stickyBox.insertBefore(video, stickyBox.firstChild);
      }
      // Pristine, crisp DirectComposition hardware decoding (no muddy filters)
      video.style.filter = "";
      video.style.transform = "none";
      video.play().catch(() => {});

      let canvas = stickyBox.querySelector<HTMLCanvasElement>(".hx-hero-rainbow-canvas");
      if (!canvas) {
        canvas = document.createElement("canvas");
        canvas.className = "hx-hero-rainbow-canvas pointer-events-none absolute inset-0 z-0 h-full w-full";
        canvas.style.position = "absolute";
        canvas.style.top = "0";
        canvas.style.left = "0";
        canvas.style.width = "100%";
        canvas.style.height = "100%";
        canvas.style.opacity = "1";
        stickyBox.appendChild(canvas);
      }
      cleanups.push(startHeroRainbowCanvas(canvas));

      // Hero Interactive Cursor Target Ring (o) with spring lerp & magnetic attraction
      let heroRing = stickyBox.querySelector<HTMLElement>(".hero-cursor-ring");
      if (!heroRing) {
        heroRing = document.createElement("div");
        heroRing.className =
          "hero-cursor-ring pointer-events-none absolute z-20 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/70 transition-[opacity,transform,border-color,box-shadow] duration-200 opacity-100 shadow-[0_0_16px_rgba(255,255,255,0.45)]";
        heroRing.style.left = "62%";
        heroRing.style.top = "34%";
        stickyBox.appendChild(heroRing);
      }

      const ctaBtns = [
        hero.querySelector<HTMLElement>("#hero-read-docs"),
        hero.querySelector<HTMLElement>("#hero-browse-all-effects"),
      ].filter(Boolean) as HTMLElement[];

      let hRingCurX = 0;
      let hRingCurY = 0;
      let hRingTgtX = 0;
      let hRingTgtY = 0;
      let hRingRaf = 0;
      let isHeroActive = false;
      let isHeroVisible = true;

      const tickHeroRing = () => {
        if (!isHeroVisible) {
          hRingRaf = 0;
          return;
        }
        if (heroRing && isHeroActive) {
          hRingCurX += (hRingTgtX - hRingCurX) * 0.18;
          hRingCurY += (hRingTgtY - hRingCurY) * 0.18;
          heroRing.style.opacity = "1";
          heroRing.style.left = `${hRingCurX}px`;
          heroRing.style.top = `${hRingCurY}px`;
        }
        hRingRaf = requestAnimationFrame(tickHeroRing);
      };

      let stickyRect = { left: 0, top: 0, width: 0, height: 0 };
      const updateStickyRect = () => {
        const r = stickyBox.getBoundingClientRect();
        stickyRect = { left: r.left, top: r.top, width: r.width, height: r.height };
      };
      updateStickyRect();
      let cachedCtaBoxes: Array<{ btn: HTMLElement; cx: number; cy: number }> = [];
      const updateCtaBoxes = () => {
        cachedCtaBoxes = ctaBtns.map((btn) => {
          const br = btn.getBoundingClientRect();
          return {
            btn,
            cx: br.left + br.width / 2 - stickyRect.left,
            cy: br.top + br.height / 2 - stickyRect.top,
          };
        });
      };

      const onStickyEnter = () => {
        updateStickyRect();
        updateCtaBoxes();
      };
      stickyBox.addEventListener("mouseenter", onStickyEnter);
      window.addEventListener("resize", () => {
        updateStickyRect();
        updateCtaBoxes();
      }, { passive: true });

      const onHeroPointer = (e: MouseEvent) => {
        if (stickyRect.width === 0) {
          updateStickyRect();
          updateCtaBoxes();
        }
        isHeroActive = true;
        if (!hRingRaf && isHeroVisible) {
          hRingRaf = requestAnimationFrame(tickHeroRing);
        }
        let mx = e.clientX - stickyRect.left;
        let my = e.clientY - stickyRect.top;

        // 3D Parallax tilt on video & canvas
        const normX = mx / stickyRect.width - 0.5;
        const normY = my / stickyRect.height - 0.5;
        const tiltX = -normY * 6;
        const tiltY = normX * 8;
        if (video) {
          video.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.02)`;
          video.style.transition = "transform 0.12s ease-out";
        }
        if (canvas) {
          canvas.style.transform = `perspective(1000px) rotateX(${tiltX * 0.7}deg) rotateY(${tiltY * 0.7}deg) scale(1.02)`;
          canvas.style.transition = "transform 0.12s ease-out";
        }

        // Magnetic attraction to CTA buttons using cached bounds (zero layout thrashing)
        let snappedBtn: HTMLElement | null = null;
        for (const target of cachedCtaBoxes) {
          const dist = Math.hypot(mx - target.cx, my - target.cy);
          if (dist < 85) {
            snappedBtn = target.btn;
            const pullFactor = 1 - dist / 85;
            mx = target.cx + (mx - target.cx) * (1 - pullFactor * 0.75);
            my = target.cy + (my - target.cy) * (1 - pullFactor * 0.75);

            const pullX = (mx - target.cx) * 0.22;
            const pullY = (my - target.cy) * 0.22;
            target.btn.style.transform = `translate(${pullX}px, ${pullY}px) scale(1.03)`;
            target.btn.style.transition = "transform 0.1s ease-out";
            break;
          }
        }

        ctaBtns.forEach((btn) => {
          if (btn !== snappedBtn) {
            btn.style.transform = "";
            btn.style.transition = "transform 0.3s ease-out";
          }
        });

        if (snappedBtn && heroRing) {
          heroRing.style.transform = "translate(-50%, -50%) scale(1.35)";
          heroRing.style.borderColor = "#C9A227";
          heroRing.style.boxShadow = "0 0 20px rgba(201,162,39,0.65)";
        } else if (heroRing) {
          heroRing.style.transform = "translate(-50%, -50%) scale(1)";
          heroRing.style.borderColor = "rgba(255,255,255,0.7)";
          heroRing.style.boxShadow = "0 0 16px rgba(255,255,255,0.45)";
        }

        hRingTgtX = mx;
        hRingTgtY = my;
      };

      const unobserveHero = observeElementVisibility(hero, (vis) => {
        isHeroVisible = vis;
        if (vis && !hRingRaf && isHeroActive) {
          hRingRaf = requestAnimationFrame(tickHeroRing);
        } else if (!vis && hRingRaf) {
          cancelAnimationFrame(hRingRaf);
          hRingRaf = 0;
        }
      });
      cleanups.push(unobserveHero);

      const onHeroLeave = () => {
        isHeroActive = false;
        if (heroRing) heroRing.style.opacity = "0";
        ctaBtns.forEach((btn) => {
          btn.style.transform = "";
        });
        if (video) video.style.transform = "";
        if (canvas) canvas.style.transform = "";
      };

      stickyBox.addEventListener("mousemove", onHeroPointer, { passive: true });
      stickyBox.addEventListener("mouseleave", onHeroLeave, { passive: true });
      cleanups.push(() => {
        cancelAnimationFrame(hRingRaf);
        stickyBox.removeEventListener("mousemove", onHeroPointer);
        stickyBox.removeEventListener("mouseleave", onHeroLeave);
      });

      // Split words and reveal hero text and actions
      const heroH1 = hero.querySelector<HTMLElement>("h1[data-hero-intro]");
      const heroP = hero.querySelector<HTMLElement>("p[data-hero-intro]");
      const heroActions = hero.querySelector<HTMLElement>("div[data-hero-intro]");

      if (heroH1) {
        heroH1.style.visibility = "visible";
        heroH1.style.opacity = "1";
      }
      if (heroP) {
        heroP.style.visibility = "visible";
        heroP.style.opacity = "1";
      }
      if (heroActions) {
        heroActions.style.visibility = "visible";
        heroActions.style.opacity = "1";
      }

      const heroTl = gsap.timeline({ delay: 0.15 });
      if (heroH1) {
        heroTl.fromTo(
          heroH1,
          { opacity: 0, y: 35 },
          { opacity: 1, y: 0, duration: 0.95, ease: "power3.out" }
        );
      }
      if (heroP) {
        heroTl.fromTo(
          heroP,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.85, ease: "power3.out" },
          "-=0.7"
        );
      }
      if (heroActions) {
        heroTl.fromTo(
          heroActions,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.75, ease: "power3.out" },
          "-=0.6"
        );
      }

      // Hero Scroll-Driven Scale Scrub
      gsap.to(stickyBox, {
        scale: 0.94,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Logo Marquee Ticker for "Built on the tools your team already trusts"
      const builtOnSection = hero.querySelector<HTMLElement>("section[aria-label='Built on']");
      const marqueeTrack = builtOnSection?.querySelector<HTMLElement>(".flex.w-max.will-change-transform");
      if (marqueeTrack) {
        let marqueeX = 0;
        const tickMarquee = () => {
          marqueeX -= 0.35;
          const firstChild = marqueeTrack.firstElementChild as HTMLElement | null;
          const halfWidth = firstChild ? firstChild.offsetWidth : marqueeTrack.offsetWidth / 2;
          if (halfWidth > 0 && marqueeX <= -halfWidth) {
            marqueeX += halfWidth;
          }
          marqueeTrack.style.transform = `translate3d(${marqueeX}px, 0px, 0px)`;
        };
        gsap.ticker.add(tickMarquee);
        cleanups.push(() => gsap.ticker.remove(tickMarquee));
      }
    }

    // --------------------------------------------------------------
    // #why Left Sidebar Navigation Sync & Scrollspy
    // --------------------------------------------------------------
    const whyButtons = [
      root.querySelector<HTMLElement>("#why-vault-go-to-moments"),
      root.querySelector<HTMLElement>("#why-vault-go-to-code"),
      root.querySelector<HTMLElement>("#why-vault-go-to-tune"),
    ];
    const whyPanels = [0, 1, 2].map((i) => root.querySelector<HTMLElement>(`[data-wv-panel='${i}']`));

    let activeWhyIndex = -1;

    const setWhyActive = (idx: number) => {
      if (activeWhyIndex === idx) return;
      activeWhyIndex = idx;
      whyButtons.forEach((btn, i) => {
        if (!btn) return;
        const isActive = i === idx;
        if (isActive) {
          btn.setAttribute("aria-current", "true");
          btn.classList.add("text-ink");
          btn.classList.remove("text-black/20", "hover:text-black/40");
        } else {
          btn.removeAttribute("aria-current");
          btn.classList.remove("text-ink");
          btn.classList.add("text-black/20", "hover:text-black/40");
        }
      });
    };

    setWhyActive(0);

    whyButtons.forEach((btn, i) => {
      if (!btn) return;
      const onClick = (e: MouseEvent) => {
        e.preventDefault();
        setWhyActive(i);
        const panel = whyPanels[i];
        if (panel) {
          const rect = panel.getBoundingClientRect();
          const targetY = window.scrollY + rect.top - (window.innerHeight - rect.height) / 2;
          if (lenis) {
            lenis.scrollTo(targetY, { duration: 1.2 });
          } else {
            panel.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }
      };
      btn.addEventListener("click", onClick);
      cleanups.push(() => btn.removeEventListener("click", onClick));
    });

    const updateWhyScrollspy = () => {
      const p0 = whyPanels[0];
      const p2 = whyPanels[2];
      if (!p0 || !p2) return;

      const triggerY = window.innerHeight * 0.45;
      const r0 = p0.getBoundingClientRect();
      const r2 = p2.getBoundingClientRect();

      // If user has not reached panel 0 yet
      if (r0.top > triggerY) {
        setWhyActive(0);
        return;
      }

      // If user has scrolled past panel 2 into lower sections
      if (r2.bottom < triggerY) {
        setWhyActive(2);
        return;
      }

      // Inside why panels range: activate the panel intersecting triggerY
      for (let i = 0; i < whyPanels.length; i++) {
        const panel = whyPanels[i];
        if (!panel) continue;
        const rect = panel.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom >= triggerY) {
          setWhyActive(i);
          break;
        }
      }
    };

    lenis.on("scroll", updateWhyScrollspy);
    window.addEventListener("scroll", updateWhyScrollspy, { passive: true });
    cleanups.push(() => {
      lenis.off("scroll", updateWhyScrollspy);
      window.removeEventListener("scroll", updateWhyScrollspy);
    });

    // --------------------------------------------------------------
    // 2. Interactive "Built for Teams" Tabs: Scroll / Cursor / Text
    // --------------------------------------------------------------
    const panel0 = root.querySelector<HTMLElement>("[data-wv-panel='0']");
    if (panel0) {
      const scrollBtn = panel0.querySelector<HTMLElement>("#moments-card-leaving-scroll");
      const cursorBtn = panel0.querySelector<HTMLElement>("#moments-card-leaving-cursor");
      const textBtn = panel0.querySelector<HTMLElement>("#moments-card-leaving-text");
      const tablist = panel0.querySelector<HTMLElement>("div[role='tablist']");
      const pill = tablist?.querySelector<HTMLElement>("span[aria-hidden='true']");
      const previewLink = panel0.querySelector<HTMLAnchorElement>("a.type-label.text-foreground");
      const previewBox = panel0.querySelector<HTMLElement>(".group\\/moments > .absolute.inset-0");

      let activeTabCleanup: (() => void) | null = null;

      const tabsData = [
        {
          key: "scroll" as const,
          el: scrollBtn,
          effect: "Scroll Distortion",
          href: "/effects/scroll-effects/scroll-distortion",
        },
        {
          key: "cursor" as const,
          el: cursorBtn,
          effect: "Butterfly Trail Cursor",
          href: "/effects/cursor-effects/butterfly-trail-cursor",
        },
        {
          key: "text" as const,
          el: textBtn,
          effect: "Rectangular Text Reveal",
          href: "/effects/text-animations/rectangular-text-reveal",
        },
      ];

      const updateMomentsTab = (activeKey: "scroll" | "cursor" | "text") => {
        // Cleanup previous tab's animation loop & listeners
        if (activeTabCleanup) {
          activeTabCleanup();
          activeTabCleanup = null;
        }

        const activeItem = tabsData.find((t) => t.key === activeKey);
        if (!activeItem) return;

        // 1. Update Buttons state & Indicator Pill
        tabsData.forEach((t) => {
          if (!t.el) return;
          const isActive = t.key === activeKey;
          t.el.setAttribute("aria-selected", String(isActive));
          t.el.classList.toggle("text-ink", isActive);
          t.el.classList.toggle("text-foreground", !isActive);

          if (isActive && pill && tablist) {
            const left = t.el.offsetLeft;
            const width = t.el.offsetWidth;
            pill.style.transform = `translateX(${left}px)`;
            pill.style.width = `${width}px`;
          }
        });

        // 2. Update Link at bottom of card
        if (previewLink) {
          previewLink.href = activeItem.href;
          previewLink.textContent = activeItem.effect;
          previewLink.style.zIndex = "30";
        }

        // 3. Render High-Polish Preview Card Demo
        if (previewBox) {
          previewBox.innerHTML = "";

          if (activeKey === "scroll") {
            const container = document.createElement("div");
            container.className = "relative h-full w-full overflow-hidden bg-black select-none cursor-pointer";
            container.style.transformStyle = "preserve-3d";

            // Image slides: SHADOW, FLOWER, RUN
            const slides = [
              { text: "SHADOW", src: "/images/h-02.jpg" },
              { text: "FLOWER", src: "/images/h-03.jpg" },
              { text: "RUN", src: "/images/h-05.jpg" },
            ];
            let currentSlide = 0;

            container.innerHTML = `
              <div class="slides-container absolute inset-0 h-full w-full overflow-hidden">
                <img class="slide-img absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out" src="${slides[0].src}" alt="Scroll Distortion" />
                <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30"></div>
                <canvas class="distortion-canvas pointer-events-none absolute inset-0 h-full w-full"></canvas>
              </div>
              <div class="pointer-events-none absolute z-10 flex items-center justify-center overflow-hidden" style="bottom: 28px; left: 0; right: 0;">
                <h2 class="slide-headline" style="font-size: 110px; line-height: 1; font-weight: 800; font-family: 'Avenir', sans-serif; text-transform: uppercase; letter-spacing: -0.04em; color: #ffffff; user-select: none; text-shadow: 0 12px 40px rgba(0,0,0,0.9); margin: 0; padding: 0;">
                  ${slides[0].text}
                </h2>
              </div>
            `;
            previewBox.appendChild(container);

            const img = container.querySelector<HTMLImageElement>(".slide-img");
            const headline = container.querySelector<HTMLElement>(".slide-headline");
            const dCanvas = container.querySelector<HTMLCanvasElement>("canvas.distortion-canvas");

            // 3D Perspective Card Tilt on Mouse Move
            const onCardMove = (e: MouseEvent) => {
              const r = container.getBoundingClientRect();
              const px = (e.clientX - r.left) / r.width - 0.5;
              const py = (e.clientY - r.top) / r.height - 0.5;
              const rotX = -py * 14;
              const rotY = px * 16;
              container.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.015, 1.015, 1.015)`;
              container.style.transition = "transform 0.08s ease-out";
              rippleIntensity = Math.min(1, rippleIntensity + 0.15);
            };
            const onCardLeave = () => {
              container.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
              container.style.transition = "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)";
            };
            container.addEventListener("mousemove", onCardMove, { passive: true });
            container.addEventListener("mouseleave", onCardLeave);

            // WebGL / Canvas wave ripple on scroll / hover
            let dRaf = 0;
            let ripplePhase = 0;
            let rippleIntensity = 0;
            let isScrollTabVisible = true;

            const kickDistortion = () => {
              if (!dRaf && isScrollTabVisible) {
                dRaf = requestAnimationFrame(drawDistortion);
              }
            };

            const drawDistortion = () => {
              if (!isScrollTabVisible) {
                dRaf = 0;
                return;
              }
              if (dCanvas) {
                const surf = fitCanvas(dCanvas);
                if (surf) {
                  const { ctx, w, h } = surf;
                  ctx.clearRect(0, 0, w, h);
                  if (rippleIntensity > 0.005) {
                    ripplePhase += 0.08;
                    rippleIntensity *= 0.96;

                    // Chromatic dispersion shimmer lines across the crystals
                    ctx.save();
                    ctx.globalAlpha = rippleIntensity * 0.45;
                    ctx.strokeStyle = "rgba(201, 162, 39, 0.88)";
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    for (let y = 0; y < h; y += 40) {
                      ctx.moveTo(0, y + Math.sin(y * 0.05 + ripplePhase) * 15 * rippleIntensity);
                      ctx.lineTo(w, y + Math.cos(y * 0.05 + ripplePhase) * 15 * rippleIntensity);
                    }
                    ctx.stroke();
                    ctx.restore();
                  } else {
                    rippleIntensity = 0;
                    dRaf = 0;
                    return;
                  }
                }
              }
              dRaf = requestAnimationFrame(drawDistortion);
            };

            const unobserveScrollTab = observeElementVisibility(container, (vis) => {
              isScrollTabVisible = vis;
              if (vis && rippleIntensity > 0.005 && !dRaf) {
                dRaf = requestAnimationFrame(drawDistortion);
              } else if (!vis && dRaf) {
                cancelAnimationFrame(dRaf);
                dRaf = 0;
              }
            });

            const nextSlide = () => {
              currentSlide = (currentSlide + 1) % slides.length;
              rippleIntensity = 1;
              kickDistortion();
              sound.tap();
              if (headline) {
                gsap.to(headline, {
                  y: -30,
                  opacity: 0,
                  scale: 0.92,
                  duration: 0.22,
                  ease: "power2.in",
                  onComplete: () => {
                    headline.textContent = slides[currentSlide].text;
                    gsap.fromTo(
                      headline,
                      { y: 35, opacity: 0, scale: 1.08 },
                      { y: 0, opacity: 1, scale: 1, duration: 0.42, ease: "power3.out" }
                    );
                  },
                });
              }
              if (img) {
                img.style.opacity = "0.3";
                img.style.transform = "scale(1.08)";
                setTimeout(() => {
                  img.src = slides[currentSlide].src;
                  img.style.opacity = "1";
                  img.style.transform = "scale(1)";
                }, 140);
              }
            };

            const onWheel = (e: WheelEvent) => {
              rippleIntensity = Math.min(1, rippleIntensity + 0.35);
              kickDistortion();
              if (Math.abs(e.deltaY) > 40) {
                nextSlide();
              }
            };

            container.addEventListener("click", nextSlide);
            container.addEventListener("wheel", onWheel, { passive: true });

            // Auto cycle slides every 4.5 seconds
            const autoSlideInterval = window.setInterval(nextSlide, 4500);

            activeTabCleanup = () => {
              cancelAnimationFrame(dRaf);
              unobserveScrollTab();
              window.clearInterval(autoSlideInterval);
              container.removeEventListener("mousemove", onCardMove);
              container.removeEventListener("mouseleave", onCardLeave);
              container.removeEventListener("click", nextSlide);
              container.removeEventListener("wheel", onWheel);
            };
          } else if (activeKey === "cursor") {
            const cursorCanvas = document.createElement("canvas");
            cursorCanvas.className = "absolute inset-0 h-full w-full pointer-events-none";
            previewBox.appendChild(cursorCanvas);

            const hint = document.createElement("p");
            hint.setAttribute("aria-hidden", "true");
            hint.className =
              "pointer-events-none absolute inset-x-0 top-1/2 z-1 -translate-y-1/2 text-center type-label text-white/40 transition-[opacity,filter] duration-700 ease-[cubic-bezier(.16,1,.3,1)] opacity-100 blur-0";
            hint.innerHTML = `
              <span class="max-md:hidden">HOVER TO REVEAL.</span>
              <span class="md:hidden">CLICK TO REVEAL.</span>
            `;
            previewBox.appendChild(hint);

            // Follower ring: minimalist white ring matching live site (size-7, border-white/60)
            const ring = document.createElement("div");
            ring.className =
              "pointer-events-none absolute z-20 size-7 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60 transition-opacity duration-300 opacity-0";
            previewBox.appendChild(ring);

            let ringCurX = 0;
            let ringCurY = 0;
            let ringTgtX = 0;
            let ringTgtY = 0;
            let ringMounted = false;

            // 3D Origami Butterfly Swarm
            type Butterfly = {
              x: number;
              y: number;
              vx: number;
              vy: number;
              size: number;
              alpha: number;
              color: string;
              wingAngle: number;
              flapSpeed: number;
              rotZ: number;
              life: number;
              maxLife: number;
            };
            type Shockwave = { x: number; y: number; r: number; maxR: number; alpha: number };
            const shockwaves: Shockwave[] = [];
            const butterflies: Butterfly[] = [];
            let trailRaf = 0;
            let hintTimer = 0;
            let isTabVisible = true;
            const colors = ["#C9A227", "#E3BE49", "#7A0B1B", "#A3162B", "#0A1F44"];

            let boxRect = { left: 0, top: 0, width: 0, height: 0 };
            const updateBoxRect = () => {
              const r = previewBox.getBoundingClientRect();
              boxRect = { left: r.left, top: r.top, width: r.width, height: r.height };
            };
            updateBoxRect();

            const kickTrail = () => {
              if (!trailRaf && isTabVisible) {
                trailRaf = requestAnimationFrame(renderButterflies);
              }
            };

            const onMouseMove = (e: MouseEvent) => {
              if (boxRect.width === 0) updateBoxRect();
              hint.classList.remove("opacity-100", "blur-0");
              hint.classList.add("opacity-0", "blur-[2px]");
              window.clearTimeout(hintTimer);
              hintTimer = window.setTimeout(() => {
                hint.classList.remove("opacity-0", "blur-[2px]");
                hint.classList.add("opacity-100", "blur-0");
              }, 1200);

              const mx = e.clientX - boxRect.left;
              const my = e.clientY - boxRect.top;

              ringTgtX = mx;
              ringTgtY = my;
              if (!ringMounted) {
                ringCurX = mx;
                ringCurY = my;
                ringMounted = true;
              }
              ring.style.opacity = "1";

              // Spawn 3D origami butterflies in trail
              if (butterflies.length < 40 && Math.random() > 0.45) {
                const angle = Math.random() * Math.PI * 2;
                const speed = 1.0 + Math.random() * 2.2;
                butterflies.push({
                  x: mx + (Math.random() - 0.5) * 14,
                  y: my + (Math.random() - 0.5) * 14,
                  vx: Math.cos(angle) * speed,
                  vy: Math.sin(angle) * speed - 1.0,
                  size: 22 + Math.random() * 14,
                  alpha: 1,
                  color: colors[Math.floor(Math.random() * colors.length)],
                  wingAngle: Math.random() * Math.PI,
                  flapSpeed: 0.38 + Math.random() * 0.28,
                  rotZ: (Math.random() - 0.5) * 0.6,
                  life: 0,
                  maxLife: 70 + Math.random() * 40,
                });
              }
              kickTrail();
            };

            const onMouseLeave = () => {
              ringMounted = false;
              ring.style.opacity = "0";
              hint.classList.remove("opacity-0", "blur-[2px]");
              hint.classList.add("opacity-100", "blur-0");
            };

            const onCardClick = (e: MouseEvent) => {
              if (boxRect.width === 0) updateBoxRect();
              const cx = e.clientX - boxRect.left;
              const cy = e.clientY - boxRect.top;
              sound.release();
              shockwaves.push({ x: cx, y: cy, r: 8, maxR: 260, alpha: 1 });

              // Radial blast pushing all active butterflies outward
              butterflies.forEach((b) => {
                const bx = b.x - cx;
                const by = b.y - cy;
                const dist = Math.hypot(bx, by) || 1;
                const force = 8 + Math.random() * 7;
                b.vx = (bx / dist) * force;
                b.vy = (by / dist) * force;
              });

              // Burst 14 fresh butterflies fluttering outward from click point
              for (let i = 0; i < 14; i++) {
                const angle = Math.random() * Math.PI * 2;
                const speed = 2.0 + Math.random() * 4.0;
                butterflies.push({
                  x: cx + (Math.random() - 0.5) * 16,
                  y: cy + (Math.random() - 0.5) * 16,
                  vx: Math.cos(angle) * speed,
                  vy: Math.sin(angle) * speed - 1.2,
                  size: 20 + Math.random() * 16,
                  alpha: 1,
                  color: colors[Math.floor(Math.random() * colors.length)],
                  wingAngle: Math.random() * Math.PI * 2,
                  flapSpeed: 0.36 + Math.random() * 0.3,
                  rotZ: (Math.random() - 0.5) * 0.8,
                  life: 0,
                  maxLife: 80 + Math.random() * 40,
                });
              }
              kickTrail();
            };

            previewBox.addEventListener("mouseenter", updateBoxRect);
            previewBox.addEventListener("mousemove", onMouseMove, { passive: true });
            previewBox.addEventListener("mouseleave", onMouseLeave);
            previewBox.addEventListener("click", onCardClick);

            const unobserveCursorTab = observeElementVisibility(previewBox, (vis) => {
              isTabVisible = vis;
              if (vis && (butterflies.length > 0 || shockwaves.length > 0 || ringMounted) && !trailRaf) {
                trailRaf = requestAnimationFrame(renderButterflies);
              } else if (!vis && trailRaf) {
                cancelAnimationFrame(trailRaf);
                trailRaf = 0;
              }
            });

            const renderButterflies = () => {
              if (!isTabVisible) {
                trailRaf = 0;
                return;
              }

              // Idle halt: when no butterflies, no shockwaves, and ring settled/hidden
              if (butterflies.length === 0 && shockwaves.length === 0 && (!ringMounted || Math.hypot(ringTgtX - ringCurX, ringTgtY - ringCurY) < 0.2)) {
                if (cursorCanvas) {
                  const surf = fitCanvas(cursorCanvas);
                  if (surf) surf.ctx.clearRect(0, 0, surf.w, surf.h);
                }
                trailRaf = 0;
                return;
              }

              const surf = fitCanvas(cursorCanvas);
              if (surf) {
                const { ctx, w, h } = surf;
                ctx.clearRect(0, 0, w, h);

                // Lerp cursor follower ring
                if (ringMounted) {
                  ringCurX += (ringTgtX - ringCurX) * 0.22;
                  ringCurY += (ringTgtY - ringCurY) * 0.22;
                  ring.style.left = `${ringCurX}px`;
                  ring.style.top = `${ringCurY}px`;
                }

                // Render shockwave ripple rings
                for (let sIdx = shockwaves.length - 1; sIdx >= 0; sIdx--) {
                  const sw = shockwaves[sIdx];
                  sw.r += 7;
                  sw.alpha *= 0.94;
                  if (sw.alpha <= 0.02 || sw.r >= sw.maxR) {
                    shockwaves.splice(sIdx, 1);
                    continue;
                  }
                  ctx.save();
                  ctx.beginPath();
                  ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
                  ctx.strokeStyle = `rgba(201, 162, 39, ${sw.alpha * 0.85})`;
                  ctx.lineWidth = 2.5;
                  ctx.stroke();
                  ctx.restore();
                }

                // Steer and draw butterflies
                for (let idx = butterflies.length - 1; idx >= 0; idx--) {
                  const b = butterflies[idx];
                  b.life++;

                  // Gentle boids steering toward cursor
                  if (ringMounted) {
                    const dx = ringCurX - b.x;
                    const dy = ringCurY - b.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist > 30) {
                      b.vx += (dx / dist) * 0.18;
                      b.vy += (dy / dist) * 0.18;
                    }
                  }

                  const spd = Math.hypot(b.vx, b.vy);
                  if (spd > 4) {
                    b.vx = (b.vx / spd) * 4;
                    b.vy = (b.vy / spd) * 4;
                  }

                  b.x += b.vx;
                  b.y += b.vy;
                  b.wingAngle += b.flapSpeed;
                  b.vx *= 0.985;
                  b.vy *= 0.985;

                  const progress = b.life / b.maxLife;
                  b.alpha = Math.max(0, 1 - progress);

                  if (b.life >= b.maxLife || b.alpha <= 0) {
                    butterflies.splice(idx, 1);
                    continue;
                  }

                  ctx.save();
                  ctx.translate(b.x, b.y);
                  ctx.rotate(b.rotZ);
                  ctx.globalAlpha = b.alpha;

                  // 3D Origami Faceted Butterfly Geometry
                  const flap = Math.cos(b.wingAngle);
                  const wingW = b.size * 0.95 * Math.abs(flap);
                  const wingH = b.size * 0.82;

                  ctx.fillStyle = b.color;

                  // Top Left Wing - Outer facet
                  ctx.beginPath();
                  ctx.moveTo(0, 0);
                  ctx.lineTo(-wingW, -wingH * 0.85);
                  ctx.lineTo(-wingW * 0.85, -wingH * 0.2);
                  ctx.lineTo(-wingW * 0.3, wingH * 0.1);
                  ctx.closePath();
                  ctx.fill();

                  // Top Left Wing - Inner fold (Deep Crimson / Navy)
                  ctx.fillStyle = "rgba(10, 31, 68, 0.94)";
                  ctx.beginPath();
                  ctx.moveTo(0, 0);
                  ctx.lineTo(-wingW * 0.85, -wingH * 0.2);
                  ctx.lineTo(-wingW * 0.45, -wingH * 0.05);
                  ctx.closePath();
                  ctx.fill();

                  // Bottom Left Wing
                  ctx.beginPath();
                  ctx.moveTo(0, 0);
                  ctx.lineTo(-wingW * 0.65, wingH * 0.35);
                  ctx.lineTo(-wingW * 0.4, wingH * 0.8);
                  ctx.lineTo(-wingW * 0.1, wingH * 0.4);
                  ctx.closePath();
                  ctx.fillStyle = "rgba(122, 11, 27, 0.94)";
                  ctx.fill();

                  // Top Right Wing - Outer facet
                  ctx.fillStyle = b.color;
                  ctx.beginPath();
                  ctx.moveTo(0, 0);
                  ctx.lineTo(wingW, -wingH * 0.85);
                  ctx.lineTo(wingW * 0.85, -wingH * 0.2);
                  ctx.lineTo(wingW * 0.3, wingH * 0.1);
                  ctx.closePath();
                  ctx.fill();

                  // Top Right Wing - Inner fold
                  ctx.fillStyle = "rgba(10, 31, 68, 0.94)";
                  ctx.beginPath();
                  ctx.moveTo(0, 0);
                  ctx.lineTo(wingW * 0.85, -wingH * 0.2);
                  ctx.lineTo(wingW * 0.45, -wingH * 0.05);
                  ctx.closePath();
                  ctx.fill();

                  // Bottom Right Wing
                  ctx.beginPath();
                  ctx.moveTo(0, 0);
                  ctx.lineTo(wingW * 0.65, wingH * 0.35);
                  ctx.lineTo(wingW * 0.4, wingH * 0.8);
                  ctx.lineTo(wingW * 0.1, wingH * 0.4);
                  ctx.closePath();
                  ctx.fillStyle = "rgba(122, 11, 27, 0.94)";
                  ctx.fill();

                  // Body (white needle)
                  ctx.fillStyle = "#ffffff";
                  ctx.beginPath();
                  ctx.ellipse(0, 0, 1.8, b.size * 0.34, 0, 0, Math.PI * 2);
                  ctx.fill();

                  ctx.restore();
                }
              }
              trailRaf = requestAnimationFrame(renderButterflies);
            };

            activeTabCleanup = () => {
              cancelAnimationFrame(trailRaf);
              window.clearTimeout(hintTimer);
              unobserveCursorTab();
              previewBox.removeEventListener("mouseenter", updateBoxRect);
              previewBox.removeEventListener("mousemove", onMouseMove);
              previewBox.removeEventListener("mouseleave", onMouseLeave);
              previewBox.removeEventListener("click", onCardClick);
            };
          } else if (activeKey === "text") {
            const textContainer = document.createElement("div");
            textContainer.className = "absolute inset-0";
            textContainer.innerHTML = `
              <div class="relative flex h-full items-center overflow-hidden bg-background px-[8%] select-none">
                <div class="pointer-events-none absolute inset-0" aria-hidden="true">
                  <canvas class="text-bg-dots absolute inset-0 block size-full"></canvas>
                  <canvas class="text-bg-bloom absolute inset-0 block size-full opacity-60 mix-blend-screen blur-[14px] saturate-[1.2]"></canvas>
                </div>
                <button id="text-demo-click-to-replay" type="button" class="relative z-1 cursor-pointer text-left" title="Click to replay">
                  <div class="font-avenir hx-moments-text-headline font-normal leading-[1.02] text-white uppercase" style="font-size: calc(var(--cvw, min(1vw, 15.36px)) * 3.2); line-height: 1.02;" aria-label="Signal appears when the noise decides to leave.">
                    <div style="position: relative; display: block; overflow: hidden; width: fit-content; max-width: 100%;">
                      <div class="tb-line-1" aria-hidden="true" style="position: relative; display: block; text-align: left; width: fit-content; max-width: 100%; z-index: 1; opacity: 0; will-change: opacity;">Signal appears when the </div>
                      <div class="reveal-base-1" data-reveal-base="true" style="position: absolute; left: -0.08em; right: -0.08em; top: -0.08em; bottom: -0.08em; background: rgb(201, 162, 39); transform-origin: 0% 50%; transform: scaleX(0); z-index: 2; pointer-events: none; will-change: transform;"></div>
                      <div class="reveal-overlay-1" data-reveal-overlay="true" style="position: absolute; left: -0.08em; right: -0.08em; top: -0.08em; bottom: -0.08em; background: rgb(250, 246, 241); transform-origin: 0% 50%; transform: scaleX(0); z-index: 3; pointer-events: none; will-change: transform;"></div>
                    </div>
                    <div style="position: relative; display: block; overflow: hidden; width: fit-content; max-width: 100%;">
                      <div class="tb-line-2" aria-hidden="true" style="position: relative; display: block; text-align: left; width: fit-content; max-width: 100%; z-index: 1; opacity: 0; will-change: opacity;">noise decides to leave.</div>
                      <div class="reveal-base-2" data-reveal-base="true" style="position: absolute; left: -0.08em; right: -0.08em; top: -0.08em; bottom: -0.08em; background: rgb(201, 162, 39); transform-origin: 0% 50%; transform: scaleX(0); z-index: 2; pointer-events: none; will-change: transform;"></div>
                      <div class="reveal-overlay-2" data-reveal-overlay="true" style="position: absolute; left: -0.08em; right: -0.08em; top: -0.08em; bottom: -0.08em; background: rgb(250, 246, 241); transform-origin: 0% 50%; transform: scaleX(0); z-index: 3; pointer-events: none; will-change: transform;"></div>
                    </div>
                  </div>
                </button>
              </div>
            `;
            previewBox.appendChild(textContainer);

            // Render interactive background dot grid & bloom
            const bgDotsCanvas = textContainer.querySelector<HTMLCanvasElement>(".text-bg-dots");
            const bgBloomCanvas = textContainer.querySelector<HTMLCanvasElement>(".text-bg-bloom");
            let textMouseX = 0.5;
            let textMouseY = 0.5;
            let textHovered = false;

            const drawTextBackground = () => {
              if (bgDotsCanvas) {
                const surf = fitCanvas(bgDotsCanvas);
                if (surf) {
                  const { ctx, w, h } = surf;
                  ctx.clearRect(0, 0, w, h);
                  const step = 26;
                  const mx = w * textMouseX;
                  const my = h * textMouseY;
                  ctx.fillStyle = "rgba(255, 255, 255, 0.085)";
                  for (let x = 0; x < w; x += step) {
                    for (let y = 0; y < h; y += step) {
                      const d = Math.hypot(x - mx, y - my);
                      const push = textHovered && d < 120 ? (1 - d / 120) * 4 : 0;
                      const rad = push > 0 ? 1.2 : 0.8;
                      ctx.beginPath();
                      ctx.arc(x + push, y + push, rad, 0, Math.PI * 2);
                      ctx.fill();
                    }
                  }
                }
              }
              if (bgBloomCanvas) {
                const surf = fitCanvas(bgBloomCanvas);
                if (surf) {
                  const { ctx, w, h } = surf;
                  ctx.clearRect(0, 0, w, h);
                  const cx = textHovered ? w * textMouseX : w * 0.5;
                  const cy = textHovered ? h * textMouseY : h * 0.5;
                  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.55);
                  grad.addColorStop(0, "rgba(201, 162, 39, 0.24)");
                  grad.addColorStop(0.45, "rgba(122, 11, 27, 0.12)");
                  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
                  ctx.fillStyle = grad;
                  ctx.fillRect(0, 0, w, h);
                }
              }
            };
            drawTextBackground();

            const onTextMove = (e: MouseEvent) => {
              const r = textContainer.getBoundingClientRect();
              if (r.width > 0 && r.height > 0) {
                textHovered = true;
                textMouseX = (e.clientX - r.left) / r.width;
                textMouseY = (e.clientY - r.top) / r.height;
                drawTextBackground();
              }
            };
            const onTextLeave = () => {
              textHovered = false;
              textMouseX = 0.5;
              textMouseY = 0.5;
              drawTextBackground();
            };
            textContainer.addEventListener("mousemove", onTextMove, { passive: true });
            textContainer.addEventListener("mouseleave", onTextLeave);

            const lines = [
              {
                text: textContainer.querySelector<HTMLElement>(".tb-line-1"),
                base: textContainer.querySelector<HTMLElement>(".reveal-base-1"),
                overlay: textContainer.querySelector<HTMLElement>(".reveal-overlay-1"),
              },
              {
                text: textContainer.querySelector<HTMLElement>(".tb-line-2"),
                base: textContainer.querySelector<HTMLElement>(".reveal-base-2"),
                overlay: textContainer.querySelector<HTMLElement>(".reveal-overlay-2"),
              },
            ];

            const replayText = () => {
              sound.tap();
              lines.forEach((l) => {
                if (l.text) gsap.killTweensOf(l.text);
                if (l.base) gsap.killTweensOf(l.base);
                if (l.overlay) gsap.killTweensOf(l.overlay);

                if (l.text) gsap.set(l.text, { opacity: 0 });
                if (l.base) gsap.set(l.base, { scaleX: 0, transformOrigin: "0% 50%" });
                if (l.overlay) gsap.set(l.overlay, { scaleX: 0, transformOrigin: "0% 50%" });
              });

              // Exact live-site sequence from page-78d module 67933:
              // stagger: 0.2, overlayEnter: 0.24, coverDuration: 0.34, overlayExit: 0.28, revealDuration: 0.42
              const tl = gsap.timeline();
              lines.forEach((l, idx) => {
                const i = idx * 0.2;
                // 1. Overlay white block enters at i + 0.1
                if (l.overlay) {
                  tl.to(l.overlay, {
                    scaleX: 1,
                    duration: 0.24,
                    ease: "power3.inOut",
                    transformOrigin: "0% 50%",
                  }, i + 0.1);
                }
                // 2. Base orange block enters at i
                if (l.base) {
                  tl.to(l.base, {
                    scaleX: 1,
                    duration: 0.34,
                    ease: "power3.inOut",
                    transformOrigin: "0% 50%",
                  }, i);
                }
                // 3. Text reveals underneath at i + 0.34
                if (l.text) {
                  tl.set(l.text, { opacity: 1 }, i + 0.34);
                }
                // 4. Overlay white block sweeps out to right at i + 0.34 + 0.1 + 0.15 = i + 0.59
                if (l.overlay) {
                  tl.to(l.overlay, {
                    scaleX: 0,
                    duration: 0.28,
                    ease: "power3.inOut",
                    transformOrigin: "100% 50%",
                  }, i + 0.34 + 0.1 + 0.15);
                }
                // 5. Base orange block sweeps out to right at i + 0.34 + 0.1 + 0.20 = i + 0.64
                if (l.base) {
                  tl.to(l.base, {
                    scaleX: 0,
                    duration: 0.42,
                    ease: "power3.inOut",
                    transformOrigin: "100% 50%",
                  }, i + 0.34 + 0.1 + 0.20);
                }
              });
            };

            const replayBtn = textContainer.querySelector<HTMLElement>("#text-demo-click-to-replay");
            replayBtn?.addEventListener("click", (e) => {
              e.stopPropagation();
              replayText();
            });
            textContainer.addEventListener("click", replayText);
            replayText();

            activeTabCleanup = () => {
              textContainer.removeEventListener("click", replayText);
              replayBtn?.removeEventListener("click", replayText);
              textContainer.removeEventListener("mousemove", onTextMove);
              textContainer.removeEventListener("mouseleave", onTextLeave);
              lines.forEach((l) => {
                if (l.text) gsap.killTweensOf(l.text);
                if (l.base) gsap.killTweensOf(l.base);
                if (l.overlay) gsap.killTweensOf(l.overlay);
              });
            };
          }
        }
      };

      const onScrollClick = (e: MouseEvent) => {
        e.preventDefault();
        updateMomentsTab("scroll");
      };
      const onCursorClick = (e: MouseEvent) => {
        e.preventDefault();
        updateMomentsTab("cursor");
      };
      const onTextClick = (e: MouseEvent) => {
        e.preventDefault();
        updateMomentsTab("text");
      };

      scrollBtn?.addEventListener("click", onScrollClick);
      cursorBtn?.addEventListener("click", onCursorClick);
      textBtn?.addEventListener("click", onTextClick);

      cleanups.push(() => {
        scrollBtn?.removeEventListener("click", onScrollClick);
        cursorBtn?.removeEventListener("click", onCursorClick);
        textBtn?.removeEventListener("click", onTextClick);
        activeTabCleanup?.();
      });

      // Initial tab trigger
      updateMomentsTab("scroll");
    }

    // --------------------------------------------------------------
    // 2.5 Panel 1 Interactive Terminal & Webhook Stagger Animation
    // --------------------------------------------------------------
    const panel1 = root.querySelector<HTMLElement>("[data-wv-panel='1']");
    if (panel1) {
      const termKeys = Array.from(panel1.querySelectorAll<HTMLElement>("[data-terminal-key], [data-code-key]"));
      const fileRows = Array.from(
        panel1.querySelectorAll<HTMLElement>("[data-file-key='indexRow'], [data-file-key='splitCanvasCompRow'], [data-file-key='contentRow']")
      );
      if (termKeys.length > 0) {
        const st1 = ScrollTrigger.create({
          trigger: panel1,
          start: "top 75%",
          once: true,
          onEnter: () => {
            gsap.fromTo(termKeys, { opacity: 0.25, x: -6 }, { opacity: 1, x: 0, duration: 0.38, stagger: 0.06, ease: "power2.out" });
            gsap.fromTo(fileRows, { opacity: 0.3, x: 8 }, { opacity: 1, x: 0, duration: 0.4, stagger: 0.1, delay: 0.2, ease: "power2.out" });
          },
        });
        cleanups.push(() => st1.kill());
      }
    }

    // --------------------------------------------------------------
    // 3. Interactive Motion Tuner ("Tune until it feels right")
    // --------------------------------------------------------------
    const panel2 = root.querySelector<HTMLElement>("[data-wv-panel='2']");
    if (panel2) {
      const durationInput = panel2.querySelector<HTMLInputElement>("input[aria-label='Duration']");
      const staggerInput = panel2.querySelector<HTMLInputElement>("input[aria-label='Stagger']");
      const durationOutput = durationInput?.parentElement?.querySelector<HTMLElement>("output");
      const staggerOutput = staggerInput?.parentElement?.querySelector<HTMLElement>("output");
      const textWords = Array.from(
        panel2.querySelectorAll<HTMLElement>("p.type-h2 span.inline-block.will-change-transform")
      );
      const headlineContainer = panel2.querySelector<HTMLElement>("p.type-h2");

      const easeBtns = [
        { id: "tune-card-ease-expo-out", ease: "expo.out", label: "Expo" },
        { id: "tune-card-ease-power3-inout", ease: "power3.inOut", label: "Smooth" },
        { id: "tune-card-ease-back-out-1-6", ease: "back.out(1.6)", label: "Back" },
        { id: "tune-card-ease-elastic-out-1-5", ease: "elastic.out(1, 0.5)", label: "Elastic" },
      ];

      const easeGroup =
        panel2.querySelector<HTMLElement>("div[role='radiogroup']") ||
        panel2.querySelector<HTMLElement>("#tune-card-ease-expo-out")?.parentElement;
      const easePill = easeGroup?.querySelector<HTMLElement>("span[aria-hidden='true']");

      let currentEase = "expo.out";

      // Updates slider UI fill and numeric label without interrupting running tween
      const updateSliderUI = () => {
        const dur = durationInput ? parseFloat(durationInput.value) || 1.4 : 1.4;
        const stag = staggerInput ? parseFloat(staggerInput.value) || 0.06 : 0.06;

        if (durationInput && durationOutput) {
          durationOutput.textContent = `${dur.toFixed(2)}s`;
          const min = parseFloat(durationInput.min) || 0.4;
          const max = parseFloat(durationInput.max) || 3.0;
          const pct = ((dur - min) / (max - min)) * 100;
          durationInput.style.setProperty("--fill", `${pct}%`);
        }

        if (staggerInput && staggerOutput) {
          staggerOutput.textContent = `${stag.toFixed(3)}s`;
          const min = parseFloat(staggerInput.min) || 0;
          const max = parseFloat(staggerInput.max) || 0.2;
          const pct = ((stag - min) / (max - min)) * 100;
          staggerInput.style.setProperty("--fill", `${pct}%`);
        }
      };

      const playTuneAnimation = () => {
        updateSliderUI();
        const dur = durationInput ? parseFloat(durationInput.value) || 1.4 : 1.4;
        const stag = staggerInput ? parseFloat(staggerInput.value) || 0.06 : 0.06;

        if (textWords.length > 0) {
          gsap.killTweensOf(textWords);
          gsap.fromTo(
            textWords,
            { yPercent: 115, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: dur,
              stagger: stag,
              ease: currentEase,
              overwrite: true,
            }
          );
        }
      };

      // On input: update slider output & fill smoothly; trigger animation on change (release)
      let debounceTimer = 0;
      const onSliderInput = () => {
        updateSliderUI();
        window.clearTimeout(debounceTimer);
        debounceTimer = window.setTimeout(playTuneAnimation, 120);
      };
      const onSliderChange = () => {
        window.clearTimeout(debounceTimer);
        playTuneAnimation();
      };

      durationInput?.addEventListener("input", onSliderInput);
      durationInput?.addEventListener("change", onSliderChange);
      staggerInput?.addEventListener("input", onSliderInput);
      staggerInput?.addEventListener("change", onSliderChange);

      cleanups.push(() => {
        window.clearTimeout(debounceTimer);
        durationInput?.removeEventListener("input", onSliderInput);
        durationInput?.removeEventListener("change", onSliderChange);
        staggerInput?.removeEventListener("input", onSliderInput);
        staggerInput?.removeEventListener("change", onSliderChange);
      });

      easeBtns.forEach((b) => {
        const el = panel2.querySelector<HTMLElement>(`#${b.id}`);
        if (!el) return;

        const onEaseClick = (e: MouseEvent) => {
          e.preventDefault();
          currentEase = b.ease;

          // Update active button state
          easeBtns.forEach((other) => {
            const oEl = panel2.querySelector<HTMLElement>(`#${other.id}`);
            const isMatch = other.id === b.id;
            oEl?.setAttribute("aria-pressed", String(isMatch));
            oEl?.classList.toggle("text-ink", isMatch);
            oEl?.classList.toggle("text-foreground", !isMatch);
          });

          // Slide indicator pill
          if (easePill && el) {
            easePill.style.transform = `translateX(${el.offsetLeft}px)`;
            easePill.style.width = `${el.offsetWidth}px`;
          }

          playTuneAnimation();
        };

        el.addEventListener("click", onEaseClick);
        cleanups.push(() => el.removeEventListener("click", onEaseClick));
      });

      // Click on headline to replay
      const onHeadlineClick = () => playTuneAnimation();
      headlineContainer?.addEventListener("click", onHeadlineClick);
      if (headlineContainer) headlineContainer.style.cursor = "pointer";
      cleanups.push(() => headlineContainer?.removeEventListener("click", onHeadlineClick));

      // Initial playback
      updateSliderUI();
      const initTimer = window.setTimeout(playTuneAnimation, 500);
      cleanups.push(() => window.clearTimeout(initTimer));
    }

    // --------------------------------------------------------------
    // 4. "The Risks" vs "What Vault Fixes" Full Visibility (#problem-fixes)
    // --------------------------------------------------------------
    const problemFixes = root.querySelector<HTMLElement>("#problem-fixes");
    if (problemFixes) {
      const tensionCards = Array.from(problemFixes.querySelectorAll<HTMLElement>(".tension-card"));

      tensionCards.forEach((card) => {
        card.style.opacity = "1";
        card.style.transform = "none";
        card.style.transition = "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)";
        card.style.cursor = "pointer";

        // Left: Risk label & cross icon
        const riskPara = card.querySelector<HTMLElement>("p.capitalize");
        if (riskPara) {
          riskPara.style.opacity = "1";
          riskPara.style.transform = "none";
          riskPara.style.color = "#D93848";
          riskPara.style.fontWeight = "600";
        }
        const crossSvg = card.querySelector<SVGSVGElement>("svg[stroke='#D93848'], svg[stroke='#FF0B0B'], svg[stroke='#FF4444']");
        if (crossSvg) {
          crossSvg.style.opacity = "1";
          const lines = crossSvg.querySelectorAll("line");
          lines.forEach((l) => {
            l.style.strokeDashoffset = "0";
          });
        }

        // Middle: AIO operational fix sentence
        const middlePara = card.querySelector<HTMLElement>("p.type-body.min-w-0");
        if (middlePara) {
          middlePara.style.opacity = "1";
          middlePara.style.color = "#FAF6F1";
        }
        const allSpans = Array.from(card.querySelectorAll<HTMLElement>("p.type-body span"));
        allSpans.forEach((sp) => {
          sp.style.opacity = "1";
          sp.style.color = "#FAF6F1";
        });

        // Right: What AIO Automates badge & check icon
        const fixPara = card.querySelector<HTMLElement>("p.whitespace-nowrap.capitalize");
        if (fixPara) {
          fixPara.style.opacity = "1";
          fixPara.style.transform = "none";
          fixPara.style.color = "#E3BE49";
          fixPara.style.fontWeight = "600";
        }
        const checkSvg = card.querySelector<SVGSVGElement>("svg[stroke='#C9A227'], svg[stroke='#00E05A']");
        if (checkSvg) {
          checkSvg.style.opacity = "1";
          const polyline = checkSvg.querySelector("polyline");
          if (polyline) polyline.style.strokeDashoffset = "0";
        }

        // Hover micro-interaction highlighting Metallic Gold luxury contrast
        const onCardEnter = () => {
          card.style.backgroundColor = "rgba(201, 162, 39, 0.08)";
          card.style.borderColor = "rgba(201, 162, 39, 0.45)";
          card.style.transform = "translateY(-2px)";
        };
        const onCardLeave = () => {
          card.style.backgroundColor = "";
          card.style.borderColor = "";
          card.style.transform = "translateY(0px)";
        };
        card.addEventListener("mouseenter", onCardEnter);
        card.addEventListener("mouseleave", onCardLeave);
        cleanups.push(() => {
          card.removeEventListener("mouseenter", onCardEnter);
          card.removeEventListener("mouseleave", onCardLeave);
        });
      });
    }

    // --------------------------------------------------------------
    // 4.5. Explore the Moments Your Website is Missing (#explore-the-effects)
    // --------------------------------------------------------------
    const exploreSection = root.querySelector<HTMLElement>("#explore-the-effects");
    if (exploreSection) {
      const tablist = exploreSection.querySelector<HTMLElement>("div[role='tablist']");
      const indicator = tablist?.querySelector<HTMLElement>("span[aria-hidden='true']");
      const clipSpan = tablist?.querySelector<HTMLElement>("span[style*='clip-path']");
      const panel = exploreSection.querySelector<HTMLElement>("#explore-the-effects-panel");

      const categoriesData = [
        {
          name: "Scroll",
          effects: [
            { slug: "horizontal-feature-reveal", cat: "scroll-effects", title: "Horizontal Feature Reveal", text: "Vertical scroll turned into a panoramic gallery track." },
            { slug: "rotation-slider", cat: "scroll-effects", title: "Rotation Slider", text: "A pinned slider with 3D card rotation and caption reveals." },
            { slug: "parallax-slider", cat: "scroll-effects", title: "Parallax Slider", text: "A pinned gallery with clip-path reveals and image parallax." },
            { slug: "ribbon-drift", cat: "scroll-effects", title: "Ribbon Drift", text: "Image strips that drift at alternating speeds as you scroll." },
          ],
        },
        {
          name: "Cursor",
          effects: [
            { slug: "character-trail", cat: "cursor-effects", title: "Character Trail", text: "A snake of character tiles that follows the pointer." },
            { slug: "butterfly-trail-cursor", cat: "cursor-effects", title: "Butterfly Trail Cursor", text: "A 3D butterfly swarm that spawns around the pointer." },
            { slug: "phantom-image-trail", cat: "cursor-effects", title: "Phantom Image Trail", text: "Stacked visuals that spawn and fade as you move." },
            { slug: "liquid-glass-cursor", cat: "cursor-effects", title: "Liquid Glass Cursor", text: "A magnifying lens with chromatic refraction." },
          ],
        },
        {
          name: "Text",
          effects: [
            { slug: "rolling-text", cat: "text-animations", title: "Rolling Text", text: "Each character spins up a reel of itself before landing." },
            { slug: "scramble-text", cat: "text-animations", title: "Scramble Text", text: "Type that resolves out of noise, character by character." },
            { slug: "chromatic-text", cat: "text-animations", title: "Chromatic Text", text: "Three scroll-reactive colour layers with real depth." },
            { slug: "pixel-text-fill", cat: "text-animations", title: "Pixel Text Fill", text: "A scroll-scrubbed fill with an ordered-dither edge." },
          ],
        },
        {
          name: "Transitions",
          effects: [
            { slug: "depth-shift-transition", cat: "page-transitions", title: "Depth Shift Transition", text: "Pages that fall back in space as the next arrives." },
            { slug: "chess-grid-transition", cat: "page-transitions", title: "Chess Grid Transition", text: "A tiled wipe that turns route changes into a moment." },
            { slug: "block-transition", cat: "page-transitions", title: "Block Transition", text: "Split blocks with row-based stagger between routes." },
            { slug: "svg-brush-transition", cat: "page-transitions", title: "SVG Brush Transition", text: "A brush stroke that paints across the viewport." },
          ],
        },
        {
          name: "WebGL",
          effects: [
            { slug: "grid-tunnel", cat: "webgl-effects", title: "Grid Tunnel", text: "An infinite 3D image tunnel driven by scroll." },
            { slug: "fractal-glass", cat: "webgl-effects", title: "Fractal Glass", text: "Glass-strip refraction with pointer-reactive parallax." },
            { slug: "milkyway", cat: "webgl-effects", title: "Milky Way", text: "A GPU particle galaxy with spiral arms and nebula smoke." },
            { slug: "webgl-slider", cat: "carousels", title: "WebGL Slider", text: "An image slider with fold distortion and snap." },
          ],
        },
      ];

      let currentCatIdx = 0;
      const tabButtons = Array.from(tablist?.querySelectorAll<HTMLElement>("button[role='tab']") || []);

      const updateExploreTab = (idx: number) => {
        const dir = idx > currentCatIdx ? 1 : -1;
        currentCatIdx = idx;

        tabButtons.forEach((btn, i) => {
          const isActive = i === idx;
          btn.setAttribute("aria-selected", String(isActive));
          btn.classList.toggle("text-white", isActive);
          btn.classList.toggle("text-white/50", !isActive);

          if (isActive && indicator && tablist) {
            indicator.style.transform = `translateX(${btn.offsetLeft}px)`;
            indicator.style.width = `${btn.offsetWidth}px`;
            if (clipSpan) {
              const rightInset = tablist.offsetWidth - btn.offsetLeft - btn.offsetWidth;
              clipSpan.style.clipPath = `inset(0px ${rightInset}px 0px ${btn.offsetLeft}px)`;
            }
          }
        });

        if (panel) {
          const cat = categoriesData[idx];
          panel.innerHTML = cat.effects
            .map(
              (eff) => `
            <article class="relative grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-6 border border-[#C9A227]/20 hover:border-[#C9A227]/55 bg-[#0A1F44]/15 backdrop-blur-lg p-4 text-[#FAF6F1] max-md:grid-cols-1 max-md:gap-4 opacity-0 transition-colors">
              <div class="relative aspect-16/10 overflow-hidden bg-white/5">
                <img src="${resolveEffectCover(eff.slug, eff.cat)}" alt="${eff.title}" class="object-cover size-full transition-transform duration-500 hover:scale-105" />
              </div>
              <div class="flex flex-col justify-between gap-4 py-1">
                <div class="flex flex-col gap-2">
                  <h3 class="text-xl font-bold font-avenir tracking-tight text-[#FAF6F1]">${eff.title}</h3>
                  <p class="text-sm text-[#FAF6F1]/70 leading-relaxed">${eff.text}</p>
                </div>
                <a href="/effects/${eff.cat}/${eff.slug}" class="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#C9A227] hover:text-[#FAF6F1] transition-colors underline underline-offset-4">
                  Explore Module
                </a>
              </div>
            </article>
          `
            )
            .join("");

          const cards = Array.from(panel.querySelectorAll<HTMLElement>("article"));
          gsap.fromTo(
            cards,
            { opacity: 0, x: 60 * dir },
            { opacity: 1, x: 0, duration: 0.75, stagger: 0.06, ease: "power3.out" }
          );
        }
      };

      tabButtons.forEach((btn, i) => {
        const onClick = (e: MouseEvent) => {
          e.preventDefault();
          updateExploreTab(i);
        };
        btn.addEventListener("click", onClick);
        cleanups.push(() => btn.removeEventListener("click", onClick));
      });

      // Initialize with default Scroll category
      updateExploreTab(0);
    }

    // --------------------------------------------------------------
    // 5. Pricing Toggle ("Monthly" / "Yearly")
    // --------------------------------------------------------------
    const pricingSection = root.querySelector<HTMLElement>("#pricing");
    if (pricingSection) {
      const qBtn = pricingSection.querySelector<HTMLButtonElement>("#pricing-plans-home-choose-q");
      const yBtn = pricingSection.querySelector<HTMLButtonElement>("#pricing-plans-home-choose-y");
      const radioGroup = pricingSection.querySelector<HTMLElement>("div[role='radiogroup']");
      const pill = radioGroup?.querySelector<HTMLElement>("i[aria-hidden='true']");

      const cards = Array.from(pricingSection.querySelectorAll<HTMLElement>("article"));
      const proCard =
        pricingSection.querySelector<HTMLElement>("[data-aio-tier='basic']") || cards[1] || cards[0];
      const plusCard =
        pricingSection.querySelector<HTMLElement>("[data-aio-tier='enterprise']") || cards[cards.length - 1];

      let currentCycle: "q" | "y" = "q";

      const updatePill = (targetBtn: HTMLElement) => {
        if (!pill || !radioGroup) return;
        pill.style.width = `${targetBtn.offsetWidth}px`;
        pill.style.height = `${targetBtn.offsetHeight}px`;
        pill.style.top = `${targetBtn.offsetTop}px`;
        pill.style.transform = `translateX(${targetBtn.offsetLeft}px)`;
      };

      const setDigits = (card: HTMLElement, digits: number[]) => {
        const drums = Array.from(
          card.querySelectorAll<HTMLElement>("span.flex.flex-col.will-change-transform")
        );
        digits.forEach((d, idx) => {
          const drum = drums[idx];
          if (drum) {
            drum.style.transition = "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
            drum.style.transform = `translate(0px, -${10 + d}em)`;
            drum.style.translate = "none";
          }
        });
      };

      const setCycle = (cycle: "q" | "y", playSound = true) => {
        currentCycle = cycle;
        const isYearly = cycle === "y";

        if (playSound) {
          sound.ready();
        }

        // Toggle button active states
        if (qBtn) {
          qBtn.setAttribute("aria-checked", String(!isYearly));
          qBtn.classList.toggle("text-white", !isYearly);
          qBtn.classList.toggle("text-[#6B6B6B]", isYearly);
          qBtn.textContent = "Monthly";
        }
        if (yBtn) {
          yBtn.setAttribute("aria-checked", String(isYearly));
          yBtn.classList.toggle("text-white", isYearly);
          yBtn.classList.toggle("text-[#6B6B6B]", !isYearly);
          yBtn.innerHTML = 'Yearly<span class="px-[7px] py-[3px] max-md:px-[2vw] max-md:py-[1vw] transition-colors duration-700 text-primary">3 months free</span>';
          const span = yBtn.querySelector<HTMLElement>("span.rounded-full, span:last-child");
          if (span) {
            if (isYearly) {
              span.classList.remove("text-primary");
              span.classList.add("bg-primary", "text-black");
            } else {
              span.classList.remove("bg-primary", "text-black");
              span.classList.add("text-primary");
            }
          }
        }

        // Update indicator pill
        const activeBtn = isYearly ? yBtn : qBtn;
        if (activeBtn) updatePill(activeBtn);

        // Update Basic website build card (₹15,000 one-time)
        if (proCard) {
          const srOnly = proCard.querySelector<HTMLElement>(".sr-only");
          if (srOnly) srOnly.textContent = "15,000";
          setDigits(proCard, [1, 5]);
          const title = proCard.querySelector<HTMLElement>("h3");
          const description = proCard.querySelector<HTMLElement>(".type-body-lg");
          const billed = proCard.querySelector<HTMLElement>("[data-aio-billed='basic']");
          const notice = proCard.querySelector<HTMLElement>("[data-aio-notice='basic']");
          const action = proCard.querySelector<HTMLElement>("#pricing-plans-home-button-pro");
          if (title) title.textContent = "Basic Website Build";
          if (description) description.textContent = "Free demo included · responsive website build and handover";
          if (billed) billed.textContent = "₹15,000 one-time build · free demo included";
          if (notice) notice.textContent = "Hosting, management, and GPT Ads are separate services";
          action?.setAttribute("data-aio-plan", "Basic Website Build (₹15,000 — free demo included)");
        }

        // Update managed website + GPT Ads card; annual billing gives three months free.
        if (plusCard) {
          const srOnly = plusCard.querySelector<HTMLElement>(".sr-only");
          if (srOnly) srOnly.textContent = isYearly ? "180,000" : "20,000";
          setDigits(plusCard, isYearly ? [1, 8] : [2, 0]);
          const title = plusCard.querySelector<HTMLElement>("h3");
          const description = plusCard.querySelector<HTMLElement>(".type-body-lg");
          if (title) title.textContent = "Managed Website + GPT Ads";
          if (description) {
            description.textContent = isYearly
              ? "12 months of website management + GPT Ads · ad spend separate"
              : "Website management + GPT Ads · ad spend separate";
          }

          const suffixEl = plusCard.querySelector<HTMLElement>("[data-aio-suffix='managed']");
          const thousandsEl = plusCard.querySelector<HTMLElement>(".aio-price-digits > span:last-child");
          if (thousandsEl) thousandsEl.textContent = isYearly ? "0k" : ",000";
          if (suffixEl) {
            suffixEl.textContent = isYearly ? "/year" : "/month";
          }

          const billed = plusCard.querySelector<HTMLElement>("[data-aio-billed='managed']");
          const notice = plusCard.querySelector<HTMLElement>("[data-aio-notice='managed']");
          if (billed) {
            billed.textContent = isYearly
              ? "₹1,80,000/year · pay for 9 months, get 12 · save ₹60,000"
              : "₹20,000/month · website management + GPT Ads";
          }
          if (notice) {
            notice.textContent = "Website hosting + management and GPT Ads; ad spend billed separately";
          }
          const action = plusCard.querySelector<HTMLElement>("#pricing-plans-home-button-plus");
          action?.setAttribute("data-aio-plan", isYearly
            ? "Managed Website + GPT Ads (₹1,80,000/year — 3 months free)"
            : "Managed Website + GPT Ads (₹20,000/month)");
        }
      };

      const onQClick = (e: MouseEvent) => {
        e.preventDefault();
        if (currentCycle !== "q") setCycle("q");
      };
      const onYClick = (e: MouseEvent) => {
        e.preventDefault();
        if (currentCycle !== "y") setCycle("y");
      };

      qBtn?.addEventListener("click", onQClick);
      yBtn?.addEventListener("click", onYClick);
      setCycle("q", false);

      cleanups.push(() => {
        qBtn?.removeEventListener("click", onQClick);
        yBtn?.removeEventListener("click", onYClick);
      });

      // Initial pill positioning & ResizeObserver
      if (qBtn) updatePill(qBtn);
      const ro = new ResizeObserver(() => {
        const active = currentCycle === "y" ? yBtn : qBtn;
        if (active) updatePill(active);
      });
      if (radioGroup) ro.observe(radioGroup);
      cleanups.push(() => ro.disconnect());
    }

    // --------------------------------------------------------------
    // 6. Interactive Magnetic CTA Buttons & Micro-interactions (Footer / CTA)
    // --------------------------------------------------------------
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (finePointer) {
      const ctaTargets = Array.from(
        root.querySelectorAll<HTMLElement>(
          "#footer-upgrade-to-pro, #footer-browse-all-effects, #footer [data-sound-kind], #footer-subscribe"
        )
      );

      ctaTargets.forEach((btn) => {
        let btnRect = { left: 0, top: 0, width: 0, height: 0, cx: 0, cy: 0 };
        const updateRect = () => {
          const r = btn.getBoundingClientRect();
          btnRect = { left: r.left, top: r.top, width: r.width, height: r.height, cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
        };
        const onEnter = () => {
          updateRect();
        };
        const onMove = (e: MouseEvent) => {
          const pullX = (e.clientX - btnRect.cx) * 0.22;
          const pullY = (e.clientY - btnRect.cy) * 0.22;
          btn.style.transform = `translate(${pullX}px, ${pullY}px) scale(1.025)`;
          btn.style.transition = "transform 0.06s ease-out";
        };
        const onLeave = () => {
          btn.style.transform = "";
          btn.style.transition = "transform 0.3s ease-out";
        };
        btn.addEventListener("mouseenter", onEnter);
        btn.addEventListener("mousemove", onMove, { passive: true });
        btn.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          btn.removeEventListener("mouseenter", onEnter);
          btn.removeEventListener("mousemove", onMove);
          btn.removeEventListener("mouseleave", onLeave);
        });
      });

      // --------------------------------------------------------------
      // Footer CTA: Golden Toroidal Ribbon Rails & Nebula Ambient Glow
      // --------------------------------------------------------------
      const footer = root.querySelector<HTMLElement>("#footer");
      if (footer) {
        footer.style.position = "relative";
        footer.style.overflow = "hidden";

        // 1. Mount Toroidal Metallic Rails Video in Footer
        let fVideo = footer.querySelector<HTMLVideoElement>("video");
        if (!fVideo) {
          fVideo = document.createElement("video");
          fVideo.src = "/assets/hero-videos/homepage-hero.mp4";
          fVideo.poster = "/assets/hero-videos/posters/homepage-hero.webp";
          fVideo.autoplay = true;
          fVideo.muted = true;
          fVideo.loop = true;
          fVideo.playsInline = true;
          fVideo.preload = "auto";
          fVideo.className =
            "pointer-events-none absolute top-[-10vh] right-0 z-0 h-[125%] w-[85%] object-cover object-right opacity-80 mix-blend-screen aio-graded-video";
          footer.insertBefore(fVideo, footer.firstChild);
        }
        fVideo.play().catch(() => {});

        // 2. Metallic Gold + Deep Crimson Volumetric Nebula Glow Layer
        let fGlow = footer.querySelector<HTMLElement>(".footer-golden-nebula");
        if (!fGlow) {
          fGlow = document.createElement("div");
          fGlow.className = "footer-golden-nebula pointer-events-none absolute inset-0 z-0";
          fGlow.style.background =
            "radial-gradient(circle at 75% 42%, rgba(201, 162, 39, 0.30) 0%, rgba(122, 11, 27, 0.20) 45%, rgba(0, 0, 0, 0) 75%)";
          footer.insertBefore(fGlow, footer.firstChild);
        }

        // 3. Footer Interactive Cursor Ring (o)
        let footerRing = footer.querySelector<HTMLElement>(".footer-cursor-ring");
        if (!footerRing) {
          footerRing = document.createElement("div");
          footerRing.className =
            "footer-cursor-ring pointer-events-none absolute z-10 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C9A227]/70 transition-opacity duration-300 opacity-0 shadow-[0_0_12px_rgba(201,162,39,0.45)]";
          footer.appendChild(footerRing);
        }

        const footerCanvas = footer.querySelector<HTMLCanvasElement>("canvas");
        if (footerCanvas) {
          let footerRaf = 0;
          let fMouseX = 0.7;
          let fMouseY = 0.4;
          let targetFMouseX = 0.7;
          let targetFMouseY = 0.4;
          let isFooterVisible = true;

          const onFooterMove = (e: MouseEvent) => {
            const r = footer.getBoundingClientRect();
            if (r.width > 0 && r.height > 0) {
              targetFMouseX = clamp((e.clientX - r.left) / r.width, 0, 1);
              targetFMouseY = clamp((e.clientY - r.top) / r.height, 0, 1);
              if (footerRing) {
                footerRing.style.opacity = "1";
                footerRing.style.left = `${e.clientX - r.left}px`;
                footerRing.style.top = `${e.clientY - r.top}px`;
              }

              // 3D Mouse Parallax on Toroidal Video & Nebula Glow
              const normX = targetFMouseX - 0.5;
              const normY = targetFMouseY - 0.5;
              if (fVideo) {
                fVideo.style.transform = `perspective(1000px) translate3d(${normX * 28}px, ${normY * 18}px, 0) scale(1.04) rotateY(${normX * 6}deg) rotateX(${-normY * 5}deg)`;
                fVideo.style.transition = "transform 0.12s ease-out";
              }
              if (fGlow) {
                fGlow.style.transform = `translate3d(${normX * 40}px, ${normY * 26}px, 0)`;
                fGlow.style.transition = "transform 0.18s ease-out";
              }
            }
          };

          const onFooterLeave = () => {
            if (footerRing) footerRing.style.opacity = "0";
            if (fVideo) {
              fVideo.style.transform = "";
              fVideo.style.transition = "transform 0.5s ease-out";
            }
            if (fGlow) {
              fGlow.style.transform = "";
              fGlow.style.transition = "transform 0.5s ease-out";
            }
          };

          footer.addEventListener("mousemove", onFooterMove, { passive: true });
          footer.addEventListener("mouseleave", onFooterLeave, { passive: true });

          // Interactive Newsletter Micro-interaction with Audio
          const subBtn = footer.querySelector<HTMLElement>("#footer-subscribe");
          const subInput = footer.querySelector<HTMLInputElement>("input[type='email']");
          const subForm = footer.querySelector<HTMLFormElement>("form");

          const onSubscribe = (e: Event) => {
            e.preventDefault();
            if (!subBtn) return;
            sound.tap();
            sound.sparkle();
            subBtn.textContent = "✓ Subscribed";
            subBtn.style.color = "#C9A227";
            subBtn.style.textShadow = "0 0 14px rgba(201,162,39,0.85)";

            // Confetti sparkle burst around subscribe button
            const rect = subBtn.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            for (let i = 0; i < 10; i++) {
              const spark = document.createElement("div");
              spark.className =
                "pointer-events-none fixed z-[9999] rounded-full bg-primary -translate-x-1/2 -translate-y-1/2 shadow-[0_0_12px_#C9A227]";
              spark.style.left = `${cx}px`;
              spark.style.top = `${cy}px`;
              spark.style.width = "4px";
              spark.style.height = "4px";
              document.body.appendChild(spark);
              const ang = (Math.PI * 2 * i) / 10;
              const dist = 30 + Math.random() * 35;
              gsap.to(spark, {
                x: Math.cos(ang) * dist,
                y: Math.sin(ang) * dist,
                opacity: 0,
                scale: 0.2,
                duration: 0.65,
                ease: "power2.out",
                onComplete: () => spark.remove(),
              });
            }

            window.setTimeout(() => {
              subBtn.textContent = "Subscribe";
              subBtn.style.color = "";
              subBtn.style.textShadow = "";
              if (subInput) subInput.value = "";
            }, 3200);
          };

          subForm?.addEventListener("submit", onSubscribe);
          subBtn?.addEventListener("click", onSubscribe);

          const unobserveFooter = observeElementVisibility(footer, (vis) => {
            isFooterVisible = vis;
            if (vis && !footerRaf) {
              footerRaf = requestAnimationFrame(renderFooter);
            } else if (!vis && footerRaf) {
              cancelAnimationFrame(footerRaf);
              footerRaf = 0;
            }
          });

          const renderFooter = () => {
            if (!isFooterVisible) {
              footerRaf = 0;
              return;
            }

            const surf = fitCanvas(footerCanvas);
            if (surf) {
              const { ctx, w, h } = surf;
              ctx.clearRect(0, 0, w, h);

              fMouseX += (targetFMouseX - fMouseX) * 0.08;
              fMouseY += (targetFMouseY - fMouseY) * 0.08;
              const cx = w * fMouseX;
              const cy = h * fMouseY;

              // Specular sheen highlight directly at cursor (Metallic Gold -> Crimson)
              const sheen = ctx.createRadialGradient(cx, cy, 0, cx, cy, 200);
              sheen.addColorStop(0, "rgba(201, 162, 39, 0.24)");
              sheen.addColorStop(0.45, "rgba(122, 11, 27, 0.09)");
              sheen.addColorStop(1, "rgba(0, 0, 0, 0)");
              ctx.fillStyle = sheen;
              ctx.fillRect(0, 0, w, h);
            }
            footerRaf = requestAnimationFrame(renderFooter);
          };
          footerRaf = requestAnimationFrame(renderFooter);

          cleanups.push(() => {
            cancelAnimationFrame(footerRaf);
            unobserveFooter();
            footer.removeEventListener("mousemove", onFooterMove);
            footer.removeEventListener("mouseleave", onFooterLeave);
          });
        }
      }
    }

    // --------------------------------------------------------------
    // N. Scroll-scrubbed text illumination (#break-heading)
    // --------------------------------------------------------------
    cleanups.push(startBreakHeadingScrub(root));

    // --------------------------------------------------------------
    // N+1. Sticky horizontal scroll-jack (#uikit-section)
    // --------------------------------------------------------------
    cleanups.push(startUikitScrollJack(root));

    return () => {
      cleanups.forEach((fn) => fn());
      lenis.destroy();
      ScrollTrigger.getAll().forEach((st) => st.kill());
      sound.destroy();
    };
  }, [siteHtml, loaderHtml]);

  return (
    <>
      <div ref={hostRef} dangerouslySetInnerHTML={{ __html: siteHtml }} />
      <div ref={loaderRef} dangerouslySetInnerHTML={{ __html: loaderHtml }} />
      <AioOverlays />
    </>
  );
}
