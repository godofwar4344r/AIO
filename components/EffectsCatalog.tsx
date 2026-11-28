"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Columns2, Columns3, Search, Sparkles, X } from "lucide-react";
import { EffectDetailModal, type EffectItem } from "@/components/EffectDetailModal";
import { EffectCard } from "@/components/EffectCard";
import { EffectPreviewDrawer } from "@/components/EffectPreviewDrawer";
import {
  EFFECT_CATEGORIES,
  TRENDING_EFFECT_SLUGS,
  canonicalSlug,
} from "@/lib/effect-media";
import { triggerDemoModal } from "@/lib/aio-brand";

interface EffectsCatalogProps {
  initialEffects: EffectItem[];
  preSelectedSlug?: string | null;
  initialCategory?: string;
  heading?: string;
  subheading?: string;
}

type SortOption = "trend" | "recent" | "az" | "za";

const SORT_LABELS: Record<SortOption, string> = {
  trend: "Trending",
  recent: "Newest",
  az: "A to Z",
  za: "Z to A",
};

const CATALOG_FAQS = [
  {
    q: "Are all 185 effects really free to preview and use?",
    a: "Yes. Every previously Pro and Core module across scroll, WebGL, cursor physics, page transitions, carousels, navigation, and UI components is 100% unlocked — preview motion videos, launch the live interactive playground, copy TSX source code, or install via CLI with zero restrictions.",
  },
  {
    q: "How does live video preview work across cards?",
    a: "Hover over or scroll any card into view to auto-play its high-definition motion loop directly over its poster thumbnail, or click any card to inspect it inside the slide-over preview drawer and full interactive sandbox.",
  },
  {
    q: "What if I want AIO to integrate these into my website with AI agents & automation?",
    a: "You can install individual modules directly into your React/Next.js codebase for free, or click Send Request / Book Free Demo to have our engineering team build and deploy your flagship site end-to-end.",
  },
];

export function EffectsCatalog({
  initialEffects,
  preSelectedSlug = null,
  initialCategory = "all",
  heading,
  subheading,
}: EffectsCatalogProps) {
  const normalizedInitialCat = useMemo(() => {
    const c = (initialCategory || "all").toLowerCase();
    if (c === "featured" || c === "free" || c === "pro") return "all";
    return c;
  }, [initialCategory]);

  const [selectedCategory, setSelectedCategory] = useState<string>(normalizedInitialCat);
  const [featuredOnly, setFeaturedOnly] = useState<boolean>(initialCategory === "featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("trend");
  const [cols, setCols] = useState<2 | 3>(3);
  const [visibleLimit, setVisibleLimit] = useState<number>(30);

  const [drawerEffect, setDrawerEffect] = useState<EffectItem | null>(null);
  const [modalEffect, setModalEffect] = useState<EffectItem | null>(null);
  const [modalTab, setModalTab] = useState<"preview" | "code" | "install">("preview");
  const [wishlisted, setWishlisted] = useState<Set<string>>(new Set());
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const trendingTrackRef = useRef<HTMLDivElement>(null);

  // Restore saved bookmarks cleanly from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("aio-saved-effects");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setWishlisted(new Set(parsed));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Pre-open modal when arriving via /effects/[category]/[slug]
  useEffect(() => {
    if (!preSelectedSlug) return;
    const resolved = canonicalSlug(preSelectedSlug);
    const match =
      initialEffects.find((e) => (e.slug || e.name) === resolved) ||
      initialEffects.find((e) => (e.slug || e.name) === preSelectedSlug);
    if (match) {
      setModalEffect(match);
      setModalTab("preview");
    }
  }, [preSelectedSlug, initialEffects]);

  useEffect(() => {
    setSelectedCategory(normalizedInitialCat);
    setFeaturedOnly(initialCategory === "featured");
    setVisibleLimit(30);
  }, [normalizedInitialCat, initialCategory]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((cur) => (cur === msg ? null : cur));
    }, 2200);
  }, []);

  const toggleWishlist = useCallback(
    (eff: EffectItem) => {
      const slug = eff.slug || eff.name;
      setWishlisted((prev) => {
        const next = new Set(prev);
        const added = !next.has(slug);
        if (added) next.add(slug);
        else next.delete(slug);
        try {
          window.localStorage.setItem("aio-saved-effects", JSON.stringify(Array.from(next)));
        } catch {
          // ignore
        }
        showToast(added ? `Saved "${eff.title}"` : `Removed "${eff.title}"`);
        return next;
      });
    },
    [showToast]
  );

  const handleCopyInstall = useCallback(
    async (eff: EffectItem): Promise<boolean> => {
      const slug = eff.slug || eff.name;
      const cmd = eff.installCommand || `npx aio-ui add ${slug}`;
      try {
        await navigator.clipboard.writeText(cmd);
        showToast(`Copied: ${cmd}`);
        return true;
      } catch {
        return false;
      }
    },
    [showToast]
  );

  // Trending effects matching original carousel
  const trendingEffects = useMemo(() => {
    const bySlug = new Map(initialEffects.map((e) => [e.slug || e.name, e]));
    const scoped =
      selectedCategory === "all"
        ? TRENDING_EFFECT_SLUGS.map((s) => bySlug.get(s)).filter(Boolean) as EffectItem[]
        : initialEffects.filter((e) => e.category === selectedCategory).slice(0, 10);
    return scoped.length > 0 ? scoped : initialEffects.slice(0, 10);
  }, [initialEffects, selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: initialEffects.length };
    for (const e of initialEffects) {
      counts[e.category] = (counts[e.category] || 0) + 1;
    }
    return counts;
  }, [initialEffects]);

  const filteredEffects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base = initialEffects.filter((eff) => {
      if (selectedCategory !== "all" && eff.category !== selectedCategory) return false;
      if (featuredOnly && !eff.isFeatured) return false;
      if (!q) return true;
      const hay = [
        eff.title,
        eff.name,
        eff.slug,
        eff.category,
        eff.description,
        ...(eff.tags || []),
        ...(eff.dependencies || []),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (sortBy === "az") return [...base].sort((a, b) => a.title.localeCompare(b.title));
    if (sortBy === "za") return [...base].sort((a, b) => b.title.localeCompare(a.title));
    if (sortBy === "recent") {
      return [...base].sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0) || a.title.localeCompare(b.title));
    }
    return base;
  }, [initialEffects, selectedCategory, featuredOnly, searchQuery, sortBy]);

  const displayedEffects = useMemo(() => {
    if (searchQuery.trim() || selectedCategory !== "all") return filteredEffects;
    return filteredEffects.slice(0, visibleLimit);
  }, [filteredEffects, searchQuery, selectedCategory, visibleLimit]);

  const activeCategoryMeta = useMemo(
    () => EFFECT_CATEGORIES.find((c) => c.id === selectedCategory) || EFFECT_CATEGORIES[0],
    [selectedCategory]
  );

  const scrollTrending = (dir: -1 | 1) => {
    const el = trendingTrackRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const openModalWith = (eff: EffectItem, tab: "preview" | "code" | "install" = "preview") => {
    setDrawerEffect(null);
    setModalTab(tab);
    setModalEffect(eff);
  };

  return (
    <div className="relative text-[#FAF6F1]">
      {/* =====================================================================
       * 1. #effects-hero (Obsidian Dark Hero — Exact Original Structure)
       * =================================================================== */}
      <section
        id="effects-hero"
        className="mx-auto w-full section-x flex flex-col gap-6 pt-14 pb-16 sm:pt-20 sm:pb-20"
      >
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#FAF6F1]/55">
          <Link href="/" className="hover:text-[#C9A227] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/effects" className="hover:text-[#C9A227] transition-colors">
            effects
          </Link>
          {selectedCategory !== "all" && (
            <>
              <span>/</span>
              <span className="text-[#C9A227] capitalize">{selectedCategory.replace(/-/g, " ")}</span>
            </>
          )}
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 border border-[#C9A227]/40 bg-[#C9A227]/10 px-3 py-1 text-[11px] font-mono uppercase tracking-widest text-[#C9A227]">
              <Sparkles className="h-3.5 w-3.5" />
              All {initialEffects.length} Effects Unlocked • 100% Free to Preview & Use
            </div>
            <h1 className="type-display text-4xl sm:text-6xl lg:text-[4.25rem] leading-[1.03] tracking-tight text-[#FAF6F1]">
              {heading ? (
                heading
              ) : selectedCategory === "all" ? (
                <>
                  Browse the <span className="gradient-text-animate">Vault.</span>
                </>
              ) : (
                <>
                  {activeCategoryMeta.label.split(" ").slice(0, -1).join(" ")}{" "}
                  <span className="gradient-text-animate">
                    {activeCategoryMeta.label.split(" ").slice(-1)[0]}
                  </span>
                </>
              )}
            </h1>
          </div>

          <div className="lg:w-[34rem] space-y-4">
            <p className="text-sm sm:text-base text-[#FAF6F1]/75 leading-relaxed">
              {subheading ||
                activeCategoryMeta.description}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#FAF6F1]/60">
              <span className="inline-flex items-center gap-1.5 text-emerald-400">
                <Check className="h-3.5 w-3.5" /> Live Hover Videos
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1.5 text-emerald-400">
                <Check className="h-3.5 w-3.5" /> Interactive Playground
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1.5 text-emerald-400">
                <Check className="h-3.5 w-3.5" /> Full TSX Code Free
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * 2. #trending ("Trending this Week" Horizontal Carousel — Dark Section)
       * =================================================================== */}
      {trendingEffects.length > 0 && (
        <section
          id="trending"
          aria-labelledby="trending-heading"
          className="mx-auto w-full section-x flex flex-col gap-6 pb-20 pt-2"
        >
          <div className="flex items-end justify-between gap-4">
            <h2
              id="trending-heading"
              className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#FAF6F1]"
            >
              Trending this Week
            </h2>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                id="effects-listing-trending-previous"
                aria-label="Previous trending effects"
                onClick={() => scrollTrending(-1)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/25 text-white transition-colors hover:border-[#C9A227] hover:bg-[#C9A227] hover:text-[#0A0A0A]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                id="effects-listing-trending-next"
                aria-label="Next trending effects"
                onClick={() => scrollTrending(1)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/25 text-white transition-colors hover:border-[#C9A227] hover:bg-[#C9A227] hover:text-[#0A0A0A]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={trendingTrackRef}
            className="flex gap-4 overflow-x-auto pb-2 scroll-smooth snap-x snap-mandatory [scrollbar-width:thin]"
          >
            {trendingEffects.map((eff) => (
              <EffectCard
                key={`trend-${eff.slug || eff.name}`}
                idPrefix="effects-trending-card"
                effect={eff}
                dark
                compact
                isWishlisted={wishlisted.has(eff.slug || eff.name)}
                onToggleWishlist={toggleWishlist}
                onOpenPreview={setDrawerEffect}
                onOpenPlayground={(item) => openModalWith(item, "preview")}
                onCopyInstall={handleCopyInstall}
                className="w-[82%] sm:w-[46%] lg:w-[calc((100%-2rem)/3)] shrink-0 snap-start"
              />
            ))}
          </div>
        </section>
      )}

      {/* =====================================================================
       * 3. #v4-grid (Warm Ivory Light Catalog Section — Exact Original Layout)
       * =================================================================== */}
      <div id="v4-grid" className="relative bg-[#FAF6F1] text-[#0A1F44]">
        {/* Sticky Top Controls Bar */}
        <div className="sticky top-0 z-30 border-b border-black/10 bg-[#FAF6F1]">
          <div className="mx-auto w-full section-x py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="font-serif text-xl sm:text-2xl font-semibold text-[#0A1F44] tabular-nums">
                {filteredEffects.length} {filteredEffects.length === 1 ? "Effect" : "Effects"}
              </span>
              <span className="text-sm text-[#0A1F44]/60">
                • {featuredOnly ? "Featured" : activeCategoryMeta.label} • All Free & Unlocked
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Search Box */}
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#0A1F44]/45" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search effects, tags..."
                  className="h-9 w-52 sm:w-64 border border-black/15 bg-white pl-9 pr-8 text-xs font-mono text-[#0A1F44] placeholder-[#0A1F44]/45 outline-none focus:border-[#C9A227]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#0A1F44]/45 hover:text-[#0A1F44] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Featured Toggle */}
              <button
                type="button"
                id="effects-listing-featured"
                aria-pressed={featuredOnly}
                onClick={() => setFeaturedOnly((f) => !f)}
                className={`h-9 cursor-pointer px-3.5 text-xs font-mono border transition-colors ${
                  featuredOnly
                    ? "bg-[#C9A227] border-[#C9A227] text-[#0A0A0A] font-semibold"
                    : "bg-white border-black/15 text-[#0A1F44]/75 hover:border-[#C9A227]"
                }`}
              >
                Featured
              </button>

              {/* Sort Select */}
              <select
                aria-label="Sort effects"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-9 cursor-pointer border border-black/15 bg-white px-3 text-xs font-mono text-[#0A1F44] outline-none focus:border-[#C9A227]"
              >
                {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
                  <option key={key} value={key}>
                    Sort: {SORT_LABELS[key]}
                  </option>
                ))}
              </select>

              {/* 2-Col / 3-Col Grid Switcher */}
              <div
                role="group"
                aria-label="Columns"
                className="hidden lg:flex items-center border border-black/15 bg-white p-0.5"
              >
                <button
                  type="button"
                  aria-label="2 cards per row"
                  aria-pressed={cols === 2}
                  onClick={() => setCols(2)}
                  className={`flex h-7.5 w-8 cursor-pointer items-center justify-center transition-colors ${
                    cols === 2 ? "bg-[#0A1F44] text-[#FAF6F1]" : "text-[#0A1F44]/60 hover:text-[#0A1F44]"
                  }`}
                >
                  <Columns2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="3 cards per row"
                  aria-pressed={cols === 3}
                  onClick={() => setCols(3)}
                  className={`flex h-7.5 w-8 cursor-pointer items-center justify-center transition-colors ${
                    cols === 3 ? "bg-[#0A1F44] text-[#FAF6F1]" : "text-[#0A1F44]/60 hover:text-[#0A1F44]"
                  }`}
                >
                  <Columns3 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Filter Pills + Grid Container */}
        <div className="mx-auto w-full section-x pt-8 pb-20 space-y-8">
          {/* Category Filter Bar */}
          <div className="flex flex-wrap items-center gap-2">
            {EFFECT_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              const count = categoryCounts[cat.id] || 0;
              return (
                <button
                  key={cat.id}
                  id={`effects-listing-category-${cat.id}`}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setVisibleLimit(30);
                  }}
                  className={`inline-flex h-9 cursor-pointer items-center gap-2 px-3.5 text-xs font-mono transition-colors border ${
                    active
                      ? "bg-[#C9A227] border-[#C9A227] text-[#0A0A0A] font-semibold"
                      : "bg-white border-black/12 text-[#0A1F44]/75 hover:border-[#C9A227] hover:text-[#0A1F44]"
                  }`}
                >
                  <span>{cat.shortLabel}</span>
                  <span className={`tabular-nums ${active ? "text-[#0A0A0A]/80" : "text-[#0A1F44]/45"}`}>
                    {count}
                  </span>
                </button>
              );
            })}

            {(selectedCategory !== "all" || featuredOnly || searchQuery.trim()) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setFeaturedOnly(false);
                  setSearchQuery("");
                }}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 px-3 text-xs font-mono text-[#7A0B1B] underline underline-offset-4 hover:text-[#0A1F44]"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Cards Grid */}
          {displayedEffects.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-20 border border-dashed border-black/15 bg-white/60 text-center">
              <h3 className="font-serif text-2xl text-[#0A1F44]">Nothing matches that, yet.</h3>
              <p className="text-sm text-[#0A1F44]/65 max-w-md">
                Try clearing your search or category filter to view all {initialEffects.length} unlocked modules.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setFeaturedOnly(false);
                  setSearchQuery("");
                }}
                className="mt-2 cursor-pointer border border-[#0A1F44] bg-[#0A1F44] px-5 py-2.5 text-xs font-mono text-[#FAF6F1]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div
              className={`grid grid-cols-1 gap-6 ${
                cols === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {displayedEffects.map((eff) => (
                <EffectCard
                  key={eff.slug || eff.name}
                  effect={eff}
                  isWishlisted={wishlisted.has(eff.slug || eff.name)}
                  onToggleWishlist={toggleWishlist}
                  onOpenPreview={setDrawerEffect}
                  onOpenPlayground={(item) => openModalWith(item, "preview")}
                  onCopyInstall={handleCopyInstall}
                />
              ))}
            </div>
          )}

          {/* Pagination Progress Bar & Show More */}
          {displayedEffects.length < filteredEffects.length && (
            <div className="flex flex-col items-center gap-4 pt-6">
              <p className="text-xs font-mono text-[#0A1F44]/65">
                Showing {displayedEffects.length} of {filteredEffects.length} unlocked effects
              </p>
              <div className="h-1 w-56 overflow-hidden bg-black/10">
                <div
                  className="h-full bg-[#C9A227] transition-all duration-500"
                  style={{ width: `${Math.round((displayedEffects.length / filteredEffects.length) * 100)}%` }}
                />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  id="effects-listing-show-more-effects"
                  onClick={() => setVisibleLimit((v) => v + 30)}
                  className="cursor-pointer border border-black/15 bg-white px-6 py-2.5 text-xs font-mono uppercase tracking-wider text-[#0A1F44] transition-colors hover:border-[#C9A227] hover:bg-[#C9A227] hover:text-[#0A0A0A]"
                >
                  Show More Effects (+30)
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleLimit(filteredEffects.length)}
                  className="cursor-pointer border border-[#0A1F44]/20 bg-[#0A1F44] px-5 py-2.5 text-xs font-mono uppercase tracking-wider text-[#FAF6F1] hover:bg-[#133168]"
                >
                  Show All ({filteredEffects.length})
                </button>
              </div>
            </div>
          )}

          {/* Unlocked All-Access AIO Banner (Replaces Original Paywall Banner) */}
          <section className="mt-12 bg-[#0A0A0A] border border-[#C9A227]/40 p-8 sm:p-12 text-[#FAF6F1] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-block text-[11px] font-mono uppercase tracking-widest text-[#C9A227]">
                100% Unlocked Interactive Library
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF6F1]">
                Every Effect Free. <span className="gradient-text-animate">Zero Paywall.</span>
              </h2>
              <p className="text-sm text-[#FAF6F1]/75 leading-relaxed">
                Preview every animation, test interactive sandboxes, copy production TSX components, or book our AIO engineering team to deploy a complete conversion system for your business.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => triggerDemoModal("Book Free Demo")}
                className="cursor-pointer bg-[#7A0B1B] border border-[#C9A227]/50 px-6 py-3 text-xs font-mono uppercase tracking-wider text-[#FAF6F1] hover:bg-[#961025] transition-colors"
              >
                Book Free Demo
              </button>
              <Link
                href="/#pricing"
                className="border border-[#C9A227] px-6 py-3 text-xs font-mono uppercase tracking-wider text-[#C9A227] hover:bg-[#C9A227] hover:text-[#0A0A0A] transition-colors"
              >
                See AIO Plans
              </Link>
            </div>
          </section>

          {/* Original-Style FAQ Section */}
          <section className="pt-8 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0A1F44]">
              Questions, <span className="gradient-text-animate">Answered.</span>
            </h2>
            <div className="divide-y divide-black/10 border-t border-b border-black/10">
              {CATALOG_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    >
                      <span className="text-base sm:text-lg font-medium text-[#0A1F44]">{item.q}</span>
                      <span className="text-xl font-mono text-[#7A0B1B]">{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 max-w-3xl text-sm text-[#0A1F44]/75 leading-relaxed">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Original-Style Right Slide-Over Preview Drawer */}
      <EffectPreviewDrawer
        effect={drawerEffect}
        allEffects={initialEffects}
        isWishlisted={(e) => wishlisted.has(e.slug || e.name)}
        onToggleWishlist={toggleWishlist}
        onClose={() => setDrawerEffect(null)}
        onSelectEffect={setDrawerEffect}
        onOpenPlayground={(eff, tab = "preview") => openModalWith(eff, tab)}
        onCopyInstall={handleCopyInstall}
      />

      {/* Full Interactive Playground & TSX Source Modal */}
      <EffectDetailModal
        effect={modalEffect}
        initialTab={modalTab}
        onClose={() => setModalEffect(null)}
      />

      {/* Subtle Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-[1100] border border-[#C9A227]/60 bg-[#0A0A0A] px-4 py-2.5 text-xs font-mono text-[#FAF6F1] shadow-2xl"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
