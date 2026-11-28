"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Heart, Play, Sparkles } from "lucide-react";
import type { EffectItem } from "@/components/EffectDetailModal";
import { resolveEffectCover, resolveEffectVideo } from "@/lib/effect-media";

export interface EffectCardProps {
  effect: EffectItem;
  dark?: boolean;
  compact?: boolean;
  isWishlisted?: boolean;
  onToggleWishlist?: (effect: EffectItem) => void;
  onOpenPreview: (effect: EffectItem) => void;
  onOpenPlayground: (effect: EffectItem) => void;
  onCopyInstall: (effect: EffectItem) => Promise<boolean>;
  idPrefix?: string;
  className?: string;
}

export function EffectCard({
  effect,
  dark = false,
  compact = false,
  isWishlisted = false,
  onToggleWishlist,
  onOpenPreview,
  onOpenPlayground,
  onCopyInstall,
  idPrefix = "effect-card",
  className = "",
}: EffectCardProps) {
  const slug = effect.slug || effect.name;
  const coverSrc = useMemo(
    () => resolveEffectCover(effect.coverImage || slug, effect.category),
    [effect.coverImage, slug, effect.category]
  );
  const videoSrc = useMemo(
    () => resolveEffectVideo(slug, effect.category),
    [slug, effect.category]
  );

  const cardRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [copied, setCopied] = useState(false);

  const shouldLoadVideo = Boolean(videoSrc && !videoError && hovered);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !videoSrc || videoError) return;
    if (shouldLoadVideo) {
      if (v.getAttribute("src") !== videoSrc) {
        v.src = videoSrc;
        v.load();
      }
      v.play().catch(() => {});
    } else if (v.getAttribute("src")) {
      v.pause();
      v.removeAttribute("src");
      v.load();
      setVideoPlaying(false);
    }
  }, [shouldLoadVideo, videoSrc, videoError]);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const ok = await onCopyInstall(effect);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  const detailHref = `/effects/${effect.category}/${slug}`;
  const categoryLabel = (effect.category || "effects").replace(/-/g, " ");
  const tags = (effect.tags?.length ? effect.tags : effect.dependencies || []).slice(0, 3);

  return (
    <article
      ref={cardRef}
      id={`${idPrefix}-${slug}`}
      tabIndex={0}
      role="button"
      aria-label={`Preview ${effect.title}`}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHovered(false);
      }}
      onClick={(e) => {
        const target = e.target as HTMLElement;
        if (target.closest("a, button")) return;
        onOpenPreview(effect);
      }}
      onKeyDown={(e) => {
        if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onOpenPreview(effect);
        }
      }}
      className={`group/card relative flex flex-col gap-3 outline-none transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 ${
        dark
          ? "bg-[#101521]/95 border border-white/12 p-3 sm:p-3.5 text-[#FAF6F1] hover:border-[#C9A227]/60 hover:shadow-[0_18px_40px_rgba(0,0,0,0.5)]"
          : "bg-white border border-black/10 p-3.5 sm:p-4 text-[#0A1F44] hover:border-[#C9A227]/70 hover:shadow-[0_18px_40px_rgba(10,31,68,0.12)]"
      } ${className}`}
    >
      {/* 16:8.6 Video + Cover Viewport */}
      <div
        data-card-preview="true"
        className="relative aspect-[16/8.6] w-full cursor-pointer overflow-hidden bg-[#0A0A0A]"
      >
        <img
          src={coverSrc}
          alt={effect.title}
          loading={compact ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover/card:scale-[1.03] ${
            videoPlaying ? "opacity-0" : "opacity-100"
          }`}
        />

        {shouldLoadVideo && (
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="none"
            onPlaying={() => setVideoPlaying(true)}
            onEmptied={() => setVideoPlaying(false)}
            onError={() => {
              setVideoError(true);
              setVideoPlaying(false);
            }}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              videoPlaying ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
        />

        {/* Top-Right Free & Unlocked Badge (No Paywall) */}
        <div className="pointer-events-none absolute top-2.5 right-2.5 flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 bg-[#0A0A0A]/80 border border-[#C9A227]/55 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-[#C9A227] backdrop-blur-md">
            <Sparkles className="h-2.5 w-2.5" />
            Free
          </span>
        </div>

        {/* Bottom-Left Dependency Chips */}
        {!compact && tags.length > 0 && (
          <div className="pointer-events-none absolute bottom-2.5 left-2.5 flex max-w-[48%] flex-wrap gap-1 max-md:hidden">
            {tags.map((tag) => (
              <span
                key={tag}
                className="block max-w-full truncate whitespace-nowrap bg-[#0A0A0A]/80 px-1.5 py-0.5 text-[10px] font-mono text-[#FAF6F1]/85 backdrop-blur-md border border-white/15"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Bottom-Right Slide-Up Action Bar (Matching Original Card Actions — All Unlocked) */}
        {!compact && (
          <div className="absolute inset-x-2.5 bottom-2.5 flex justify-end gap-1.5 translate-y-[calc(100%+0.75rem)] transition-transform duration-300 ease-out group-hover/card:translate-y-0 group-focus-within/card:translate-y-0 max-lg:translate-y-0">
            {onToggleWishlist && (
              <button
                type="button"
                aria-label={isWishlisted ? `Remove ${effect.title} from saved` : `Save ${effect.title}`}
                aria-pressed={isWishlisted}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onToggleWishlist(effect);
                }}
                title={isWishlisted ? "Saved" : "Save"}
                className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-white/15 bg-[#0A0A0A]/90 text-[#FAF6F1] backdrop-blur-md transition-colors hover:border-[#C9A227] ${
                  isWishlisted ? "text-[#C9A227]" : ""
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${isWishlisted ? "fill-[#C9A227] text-[#C9A227]" : ""}`} />
              </button>
            )}

            <button
              type="button"
              aria-label={`Copy install command for ${effect.title}`}
              onClick={handleCopy}
              title={copied ? "Copied CLI" : "Copy Install Command"}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-white/15 bg-[#0A0A0A]/90 text-[#FAF6F1] backdrop-blur-md transition-colors hover:border-[#C9A227] hover:text-[#C9A227]"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              aria-label={`Open interactive playground for ${effect.title}`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onOpenPlayground(effect);
              }}
              title="Interactive Playground & Source"
              className="inline-flex h-8 cursor-pointer items-center gap-1 border border-white/15 bg-[#0A0A0A]/90 px-2.5 text-[11px] font-mono text-[#FAF6F1] backdrop-blur-md transition-colors hover:border-[#C9A227] hover:text-[#C9A227]"
            >
              <Play className="h-3 w-3 fill-current" />
              <span>Use Free</span>
            </button>

            <Link
              href={detailHref}
              prefetch={false}
              aria-label={`Open full page for ${effect.title}`}
              onClick={(e) => e.stopPropagation()}
              title="Open Effect Page"
              className="inline-flex h-8 w-8 items-center justify-center bg-[#C9A227] text-[#0A0A0A] transition-colors hover:bg-[#E3BE49]"
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>

      {/* Title & Category Meta Row */}
      <div className="flex items-center justify-between gap-3">
        <h4 className={`min-w-0 truncate font-medium tracking-tight ${compact ? "text-sm" : "text-base"}`}>
          {effect.title}
        </h4>
        <p
          className={`shrink-0 text-xs capitalize font-mono ${
            dark ? "text-[#FAF6F1]/55" : "text-[#0A1F44]/60"
          }`}
        >
          {categoryLabel}
        </p>
      </div>
    </article>
  );
}
