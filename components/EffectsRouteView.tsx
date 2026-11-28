"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Bot } from "lucide-react";
import { EffectsCatalog } from "@/components/EffectsCatalog";
import effectsData from "@/data/effects.json";
import { EffectItem } from "@/components/EffectDetailModal";
import { AioOverlays } from "@/components/AioOverlays";
import { AIO_BRAND, triggerBotDrawer, triggerDemoModal } from "@/lib/aio-brand";

interface EffectsRouteViewProps {
  initialCategory?: string;
  preSelectedSlug?: string | null;
  heading?: string;
  subheading?: string;
}

export function EffectsRouteView({
  initialCategory = "all",
  preSelectedSlug = null,
  heading,
  subheading,
}: EffectsRouteViewProps) {
  const formattedEffects: EffectItem[] = (effectsData as any[]).map((e) => ({
    name: e.name,
    slug: e.slug || e.name,
    title: e.title || e.name.replace(/-/g, " "),
    category: e.category || (e.categories && e.categories[0]) || "scroll-effects",
    categories: e.categories || [e.category || "scroll-effects"],
    tier: "free",
    dependencies: e.dependencies || [],
    tags: e.tags || [],
    description:
      e.description || `${e.name.replace(/-/g, " ")} interactive module built cleanly for AIO client platforms`,
    version: e.version || "1.0.0",
    exportName: e.exportName,
    coverImage: e.coverImage,
    videoUrl: e.videoUrl,
    isFeatured: Boolean(e.isFeatured),
    addedAt: e.addedAt,
    orderRank: e.orderRank,
    installCommand: e.installCommand || `npx aio-ui add ${e.slug || e.name}`,
  }));

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#FAF6F1]">
      <header className="relative z-50 border-b border-[#C9A227]/25 bg-[#0A0A0A] px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <Link href="/" className="shrink-0 flex items-center" aria-label="AIO Home">
            <img
              src={AIO_BRAND.logos.darkLockup}
              alt="AIO — AI Integration & Operations"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </Link>
          <Link
            href="/"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#FAF6F1]/70 hover:text-[#C9A227] transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/effects"
            className="hidden md:inline-flex items-center text-xs font-mono uppercase tracking-wider text-[#C9A227] hover:text-[#FAF6F1] transition-colors"
          >
            All 185 Free Effects
          </Link>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => triggerBotDrawer("Hospitals")}
            className="hidden sm:inline-flex items-center gap-1.5 border border-[#C9A227]/45 bg-[#0A1F44] px-3.5 py-2 text-xs font-semibold text-[#FAF6F1] hover:border-[#C9A227] cursor-pointer transition-colors"
          >
            <Bot className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>Test Live AI Bot</span>
          </button>
          <button
            type="button"
            onClick={() => triggerDemoModal("Book Free Demo")}
            className="inline-flex items-center gap-1.5 border border-[#C9A227]/50 bg-[#7A0B1B] px-4 py-2 text-xs font-semibold text-[#FAF6F1] hover:bg-[#961025] cursor-pointer transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>Book Free Demo</span>
          </button>
        </div>
      </header>

      <main className="w-full">
        <EffectsCatalog
          initialEffects={formattedEffects}
          initialCategory={initialCategory}
          preSelectedSlug={preSelectedSlug}
          heading={heading}
          subheading={subheading}
        />
      </main>
      <AioOverlays />
    </div>
  );
}
