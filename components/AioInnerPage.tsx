"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Bot, Calendar, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { AioOverlays } from "./AioOverlays";
import { AIO_BRAND, triggerBotDrawer, triggerDemoModal } from "@/lib/aio-brand";

export interface AioPageSection {
  eyebrow: string;
  heading: string;
  body: string;
  metric?: string;
}

interface AioInnerPageProps {
  badge: string;
  title: string;
  accentWord?: string;
  subtitle: string;
  sections: AioPageSection[];
  highlights?: string[];
  primaryCta?: string;
}

export function AioInnerPage({
  badge,
  title,
  accentWord,
  subtitle,
  sections,
  highlights = [],
  primaryCta = "Book Free Demo",
}: AioInnerPageProps) {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#FAF6F1]">
      <header className="sticky top-0 z-50 border-b border-[#C9A227]/20 bg-[#0A0A0A]/90 backdrop-blur-md px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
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
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#FAF6F1]/70 hover:text-[#C9A227] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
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
            onClick={() => triggerDemoModal(primaryCta)}
            className="inline-flex items-center gap-1.5 border border-[#C9A227]/50 bg-[#7A0B1B] px-4 py-2 text-xs font-semibold text-[#FAF6F1] hover:bg-[#961025] cursor-pointer transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>{primaryCta}</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-8 py-14 sm:py-20 space-y-16">
        <section className="space-y-5 max-w-3xl">
          <span className="inline-flex items-center gap-2 border border-[#C9A227]/40 bg-[#0A1F44]/60 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C9A227]">
            {badge}
          </span>
          <h1
            className="text-4xl sm:text-6xl font-semibold tracking-tight text-[#FAF6F1] leading-[1.08]"
            style={{ fontFamily: 'var(--font-aio-serif), "Playfair Display", serif' }}
          >
            {title}{" "}
            {accentWord && <span className="gradient-text-animate">{accentWord}</span>}
          </h1>
          <p className="text-base sm:text-lg text-[#FAF6F1]/75 leading-relaxed">{subtitle}</p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => triggerDemoModal(primaryCta)}
              className="inline-flex items-center gap-2 bg-[#7A0B1B] border border-[#C9A227]/50 px-6 py-3 text-sm font-medium text-[#FAF6F1] hover:bg-[#961025] cursor-pointer transition-colors"
            >
              <span>{primaryCta}</span>
              <ArrowRight className="w-4 h-4 text-[#C9A227]" />
            </button>
            <Link
              href="/effects"
              className="inline-flex items-center gap-2 bg-[#0A1F44] border border-[#C9A227]/40 px-6 py-3 text-sm font-medium text-[#FAF6F1] hover:border-[#C9A227] transition-colors"
            >
              <span>Explore Live Systems</span>
            </Link>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#FAF6F1] p-6 sm:p-10 text-[#1F2937] border border-[#C9A227]/35">
          {sections.map((s, idx) => (
            <article
              key={idx}
              className="border border-[#0A1F44]/15 bg-white p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#7A0B1B] font-semibold">
                  {s.eyebrow}
                </p>
                <h2
                  className="text-2xl font-semibold text-[#0A1F44]"
                  style={{ fontFamily: 'var(--font-aio-serif), "Playfair Display", serif' }}
                >
                  {s.heading}
                </h2>
                <p className="text-sm text-[#1F2937]/80 leading-relaxed">{s.body}</p>
              </div>
              {s.metric && (
                <div className="pt-3 border-t border-[#C9A227]/30 flex items-center justify-between text-xs font-mono text-[#0A1F44]">
                  <span>Verified Benchmark</span>
                  <span className="font-semibold text-[#7A0B1B]">{s.metric}</span>
                </div>
              )}
            </article>
          ))}
        </section>

        {highlights.length > 0 && (
          <section className="border border-[#C9A227]/25 bg-[#0E1320] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <ul className="space-y-2.5">
              {highlights.map((h, i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm text-[#FAF6F1]/85">
                  <CheckCircle2 className="w-4 h-4 text-[#C9A227] shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => triggerDemoModal("Let's Get Started")}
              className="shrink-0 inline-flex items-center gap-2 bg-[#C9A227] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0A0A0A] hover:bg-[#e3be49] cursor-pointer transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Let&apos;s Get Started</span>
            </button>
          </section>
        )}
      </main>

      <AioOverlays />
    </div>
  );
}
