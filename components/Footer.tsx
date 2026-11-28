"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Github, Twitter, Linkedin, Instagram, Mail, Check, Sparkles } from "lucide-react";
import { HyperiuxLogo } from "./icons/HyperiuxLogo";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail("");
    }
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#0d0d0d] text-white overflow-hidden">
      {/* Background glow behind CTA */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#FF6B00]/[0.08] blur-[120px] pointer-events-none rounded-full" />

      {/* Hero CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 relative z-10">
        <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-b from-[#161616] to-[#121212] p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden shadow-2xl">
          {/* Subtle grid pattern inside card */}
          <div className="absolute inset-0 bg-dot-grid opacity-40 pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/20">
              <Sparkles className="w-3.5 h-3.5" /> Start Building Today
            </span>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.1]">
              Build the Interaction Layer <br className="hidden sm:block" />
              Your Website is Missing.
            </h2>

            <p className="text-base sm:text-lg text-white/60">
              <span className="text-white font-medium">70+ effects free, forever.</span> No credit card required. Real, inspectable code you own.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link
                href="#effects"
                className="px-6 py-3.5 rounded-xl bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-all duration-200 shadow-lg hover:shadow-white/10 hover:scale-[1.02]"
              >
                Browse All Effects
              </Link>
              <Link
                href="#pricing"
                className="px-6 py-3.5 rounded-xl bg-[#FF6B00] text-white font-semibold text-sm hover:bg-[#ff8533] transition-all duration-200 shadow-[0_0_20px_-3px_rgba(255,107,0,0.5)] hover:shadow-[0_0_25px_-2px_rgba(255,107,0,0.8)] hover:scale-[1.02]"
              >
                Upgrade to Pro
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/[0.06] relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Col 1: Platform */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-white/40 mb-4">Platform</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="#effects" className="text-white/70 hover:text-white transition-colors">
                  Vault
                </Link>
              </li>
              <li>
                <Link href="#docs" className="text-white/70 hover:text-white transition-colors">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-white/70 hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="#blog" className="text-white/70 hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#community" className="text-white/70 hover:text-white transition-colors">
                  Community
                </Link>
              </li>
              <li>
                <a href="https://npmjs.com" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors inline-flex items-center gap-1">
                  NPM <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <span className="text-white/40 text-xs font-mono">MCP (Coming Soon)</span>
              </li>
            </ul>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-white/40 mb-4">Categories</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="#effects" className="text-white/70 hover:text-white transition-colors">
                  All Effects
                </Link>
              </li>
              <li>
                <Link href="#effects?cat=webgl" className="text-white/70 hover:text-white transition-colors">
                  WebGL
                </Link>
              </li>
              <li>
                <Link href="#effects?cat=text" className="text-white/70 hover:text-white transition-colors">
                  Text Reveals
                </Link>
              </li>
              <li>
                <Link href="#effects?cat=scroll" className="text-white/70 hover:text-white transition-colors">
                  Scroll Systems
                </Link>
              </li>
              <li>
                <Link href="#effects?cat=cursor" className="text-white/70 hover:text-white transition-colors">
                  Cursor Effects
                </Link>
              </li>
              <li>
                <Link href="#effects?cat=transitions" className="text-white/70 hover:text-white transition-colors">
                  Page Transitions
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Documents */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-white/40 mb-4">Documents</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="#docs" className="text-white/70 hover:text-white transition-colors">
                  Introduction
                </Link>
              </li>
              <li>
                <Link href="#docs" className="text-white/70 hover:text-white transition-colors">
                  Installation
                </Link>
              </li>
              <li>
                <Link href="#docs" className="text-white/70 hover:text-white transition-colors">
                  CLI (`npx hyperiux`)
                </Link>
              </li>
              <li>
                <Link href="#docs" className="text-white/70 hover:text-white transition-colors">
                  Dependencies
                </Link>
              </li>
              <li>
                <Link href="#docs" className="text-white/70 hover:text-white transition-colors">
                  License
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-white/40 mb-4">Legal</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="#legal" className="text-white/70 hover:text-white transition-colors">
                  License Agreement
                </Link>
              </li>
              <li>
                <Link href="#legal" className="text-white/70 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#legal" className="text-white/70 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#legal" className="text-white/70 hover:text-white transition-colors">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Socials & Contact */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-white/40 mb-4">Connect</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="https://twitter.com/_hyperiux_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  <Twitter className="w-3.5 h-3.5 text-[#FF6B00]" /> Twitter / X
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/hyperiux"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  <Github className="w-3.5 h-3.5" /> GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  <Linkedin className="w-3.5 h-3.5 text-blue-400" /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  <Instagram className="w-3.5 h-3.5 text-pink-400" /> Instagram
                </a>
              </li>
              <li className="pt-2">
                <a
                  href="mailto:hello@hyperiux.com"
                  className="text-xs text-white/50 hover:text-[#FF6B00] transition-colors inline-flex items-center gap-1"
                >
                  <Mail className="w-3 h-3" /> hello@hyperiux.com
                </a>
              </li>
            </ul>
          </div>

          {/* Col 6: Newsletter */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-1">
            <h3 className="text-xs font-mono uppercase tracking-wider text-white/40 mb-4">Newsletter</h3>
            <p className="text-xs text-white/60 mb-3 leading-relaxed">
              New effects, in your inbox. Every new drop, plus behind-the-scenes builds.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="developer@company.com"
                required
                className="w-full px-3 py-2 text-xs bg-white/[0.05] border border-white/[0.1] rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-[#FF6B00] transition-colors"
              />
              <button
                type="submit"
                className="w-full py-2 text-xs font-semibold bg-white text-black hover:bg-neutral-200 rounded-lg transition-colors flex items-center justify-center gap-1.5"
              >
                {subscribed ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" /> Subscribed!
                  </>
                ) : (
                  "Subscribe"
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Credits & AI Links */}
        <div className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div className="flex items-center gap-3">
            <HyperiuxLogo className="h-4 w-auto text-white/70" />
            <span>© 2026 Hyperiux. All Rights Reserved.</span>
          </div>

          <div className="flex items-center gap-4 text-white/40">
            <Link href="#ai-catalogue" className="hover:text-white/80 transition-colors">
              AI Component Catalogue
            </Link>
            <span>•</span>
            <Link href="#llm-info" className="hover:text-white/80 transition-colors">
              Hey AI, Learn About Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
