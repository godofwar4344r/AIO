"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Code2, Copy, Heart, Play, Sparkles, Terminal, X } from "lucide-react";
import type { EffectItem } from "@/components/EffectDetailModal";
import { EffectCard } from "@/components/EffectCard";
import { resolveEffectCover, resolveEffectVideo } from "@/lib/effect-media";
import { generateEffectCodeBundle } from "@/lib/effect-code-templates";

interface EffectPreviewDrawerProps {
  effect: EffectItem | null;
  allEffects: EffectItem[];
  isWishlisted: (effect: EffectItem) => boolean;
  onToggleWishlist: (effect: EffectItem) => void;
  onClose: () => void;
  onSelectEffect: (effect: EffectItem) => void;
  onOpenPlayground: (effect: EffectItem, tab?: "preview" | "code" | "install") => void;
  onCopyInstall: (effect: EffectItem) => Promise<boolean>;
}

export function EffectPreviewDrawer({
  effect,
  allEffects,
  isWishlisted,
  onToggleWishlist,
  onClose,
  onSelectEffect,
  onOpenPlayground,
  onCopyInstall,
}: EffectPreviewDrawerProps) {
  const [copiedCli, setCopiedCli] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const slug = effect?.slug || effect?.name || "";
  const coverSrc = useMemo(
    () => (effect ? resolveEffectCover(effect.coverImage || slug, effect.category) : ""),
    [effect, slug]
  );
  const videoSrc = useMemo(
    () => (effect ? resolveEffectVideo(slug, effect.category) : null),
    [effect, slug]
  );

  useEffect(() => {
    setVideoFailed(false);
    setCopiedCli(false);
    setCopiedCode(false);
  }, [slug]);

  useEffect(() => {
    if (!effect) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [effect, onClose]);

  const related = useMemo(() => {
    if (!effect) return [];
    return allEffects
      .filter((e) => e.slug !== effect.slug && e.category === effect.category)
      .slice(0, 2);
  }, [effect, allEffects]);

  if (!effect) return null;

  const saved = isWishlisted(effect);
  const cliCmd = `npx aio-ui add ${slug}`;
  const tags = (effect.tags?.length ? effect.tags : effect.dependencies || []).slice(0, 6);

  const handleCopyCli = async () => {
    const ok = await onCopyInstall(effect);
    if (ok) {
      setCopiedCli(true);
      window.setTimeout(() => setCopiedCli(false), 1600);
    }
  };

  const handleCopySource = async () => {
    const bundle = generateEffectCodeBundle(effect, {
      accentColor: "#C9A227",
      speed: 1,
      intensity: 1,
    });
    try {
      await navigator.clipboard.writeText(bundle.componentCode);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1600);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-effect-title"
      className="fixed inset-0 z-[990] flex justify-end"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/55 backdrop-blur-md transition-opacity"
      />

      {/* Right Slide-Over Panel */}
      <div className="relative z-10 h-full w-full max-w-2xl overflow-y-auto border-l border-white/15 bg-[#0A0A0A] p-6 sm:p-10 text-[#FAF6F1] shadow-2xl">
        <div className="flex flex-col gap-7">
          {/* Header Row */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-widest text-[#C9A227]">
              {(effect.category || "effects").replace(/-/g, " ")}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer (Esc)"
              className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/20 bg-white/5 text-white transition-colors hover:border-[#C9A227] hover:bg-[#C9A227] hover:text-[#0A0A0A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* 16:8.6 Video + Poster Viewport */}
          <div className="relative aspect-[16/8.6] w-full overflow-hidden border border-white/15 bg-[#101521]">
            <img src={coverSrc} alt={effect.title} className="h-full w-full object-cover" />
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
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
          </div>

          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex h-6 items-center border border-white/15 bg-white/5 px-2.5 text-[11px] font-mono text-[#FAF6F1]/75"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Title + Free Unlocked Badge + Description + CTAs */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <h2 id="drawer-effect-title" className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF6F1]">
                {effect.title}
              </h2>
              <span className="inline-flex items-center gap-1 border border-[#C9A227]/50 bg-[#C9A227] px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[#0A0A0A]">
                <Sparkles className="h-3 w-3" />
                Free & Unlocked
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#FAF6F1]/75">{effect.description}</p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onToggleWishlist(effect)}
                aria-label={saved ? "Remove from saved" : "Save effect"}
                className={`inline-flex h-10 cursor-pointer items-center gap-1.5 border border-white/20 px-3.5 text-xs font-mono transition-colors hover:border-[#C9A227] ${
                  saved ? "text-[#C9A227] border-[#C9A227]/60" : "text-[#FAF6F1]"
                }`}
              >
                <Heart className={`h-4 w-4 ${saved ? "fill-[#C9A227]" : ""}`} />
                <span>{saved ? "Saved" : "Save"}</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenPlayground(effect, "preview")}
                className="inline-flex h-10 cursor-pointer items-center gap-2 bg-[#C9A227] px-5 text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-[#E3BE49]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Interactive Playground</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenPlayground(effect, "code")}
                className="inline-flex h-10 cursor-pointer items-center gap-2 border border-white/20 bg-white/5 px-4 text-xs font-mono text-[#FAF6F1] transition-colors hover:border-[#C9A227]"
              >
                <Code2 className="h-3.5 w-3.5 text-[#C9A227]" />
                <span>View TSX Source</span>
              </button>

              <Link
                href={`/effects/${effect.category}/${slug}`}
                className="inline-flex h-10 items-center gap-1.5 border border-white/15 px-3.5 text-xs font-mono text-[#FAF6F1]/75 transition-colors hover:border-white/40 hover:text-white"
              >
                <span>Open Page</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Unlocked Quick Install & Source Copy Bar (Replaces Original Paywall Box) */}
          <div className="flex flex-col gap-3 border border-white/12 bg-white/[0.03] p-4">
            <div className="flex items-center justify-between text-xs font-mono text-white/55">
              <span className="flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5 text-[#C9A227]" />
                Install or Copy Directly — Zero Lock / Zero Sign-In
              </span>
            </div>

            <div className="flex items-center gap-2 border border-white/10 bg-black/50 px-3.5 py-2.5">
              <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap text-xs font-mono text-[#FAF6F1]/85">
                <span className="text-[#C9A227]">$</span> {cliCmd}
              </code>
              <button
                type="button"
                onClick={handleCopyCli}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-mono text-[#FAF6F1] hover:border-[#C9A227] hover:text-[#C9A227]"
              >
                {copiedCli ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedCli ? "Copied" : "Copy CLI"}</span>
              </button>
              <button
                type="button"
                onClick={handleCopySource}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 bg-[#7A0B1B] border border-[#C9A227]/40 px-3 py-1.5 text-xs font-mono text-[#FAF6F1] hover:bg-[#961025]"
              >
                {copiedCode ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Code2 className="h-3.5 w-3.5 text-[#C9A227]" />}
                <span>{copiedCode ? "Copied TSX" : "Copy TSX"}</span>
              </button>
            </div>
          </div>

          {/* More in this category */}
          {related.length > 0 && (
            <div className="flex flex-col gap-4 border-t border-white/10 pt-6">
              <p className="text-sm font-medium text-[#FAF6F1]">More in this category</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((item) => (
                  <EffectCard
                    key={item.slug}
                    effect={item}
                    dark
                    compact
                    onOpenPreview={onSelectEffect}
                    onOpenPlayground={(eff) => onOpenPlayground(eff, "preview")}
                    onCopyInstall={onCopyInstall}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
