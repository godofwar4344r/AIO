"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Github, Twitter, Menu, X, ArrowUpRight, Sparkles } from "lucide-react";
import { HyperiuxLogo } from "./icons/HyperiuxLogo";

export function Navbar({ onSearchClick }: { onSearchClick?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#111111]/85 backdrop-blur-md border-b border-white/[0.08] py-3.5 shadow-2xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Left: Logo & Brand */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
            >
              <HyperiuxLogo className="h-6 w-auto text-[#FF6B00] transition-transform duration-300 group-hover:scale-105" />
              <span className="text-xs font-mono tracking-widest uppercase bg-white/[0.06] text-white/70 px-2 py-0.5 rounded border border-white/[0.08]">
                VAULT
              </span>
            </Link>
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <Link
              href="#effects"
              className="px-3 py-1.5 text-sm font-medium text-white/70 hover:text-white transition-colors duration-200 hover:bg-white/[0.04] rounded-lg"
            >
              Effects
            </Link>
            <Link
              href="#pricing"
              className="px-3 py-1.5 text-sm font-medium text-white/70 hover:text-white transition-colors duration-200 hover:bg-white/[0.04] rounded-lg"
            >
              Pricing
            </Link>
            <Link
              href="#docs"
              className="px-3 py-1.5 text-sm font-medium text-white/70 hover:text-white transition-colors duration-200 hover:bg-white/[0.04] rounded-lg"
            >
              Docs
            </Link>
            <Link
              href="#templates"
              className="px-3 py-1.5 text-sm font-medium text-white/70 hover:text-white transition-colors duration-200 hover:bg-white/[0.04] rounded-lg"
            >
              Templates
            </Link>
            <Link
              href="#community"
              className="px-3 py-1.5 text-sm font-medium text-white/70 hover:text-white transition-colors duration-200 hover:bg-white/[0.04] rounded-lg"
            >
              Community
            </Link>
          </nav>

          {/* Right: Search, Socials, Sign In & Pro CTA */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Quick Search trigger */}
            <button
              onClick={onSearchClick}
              className="flex items-center gap-2 px-3 py-1.5 text-xs text-white/50 bg-[#161616] hover:bg-[#202020] border border-white/[0.08] hover:border-white/[0.16] rounded-lg transition-all group"
              title="Search effects (⌘K)"
            >
              <Search className="w-3.5 h-3.5 text-white/40 group-hover:text-primary transition-colors" />
              <span className="hidden lg:inline text-white/60">Search 70+ effects...</span>
              <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono bg-white/[0.06] text-white/40 rounded border border-white/[0.06]">
                ⌘K
              </kbd>
            </button>

            {/* Social Icons */}
            <div className="flex items-center gap-1.5 text-white/60">
              <a
                href="https://github.com/hyperiux"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-1.5 hover:text-white hover:bg-white/[0.06] rounded-md transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com/_hyperiux_"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X"
                className="p-1.5 hover:text-white hover:bg-white/[0.06] rounded-md transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>

            <div className="h-4 w-[1px] bg-white/[0.1] mx-1" />

            <Link
              href="#sign-in"
              className="text-xs font-medium text-white/70 hover:text-white transition-colors px-2 py-1"
            >
              Sign In
            </Link>

            {/* Get Pro Button */}
            <Link
              href="#pricing"
              className="relative inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#FF6B00] hover:bg-[#ff8533] rounded-lg transition-all duration-200 shadow-[0_0_15px_-3px_rgba(255,107,0,0.5)] hover:shadow-[0_0_20px_-2px_rgba(255,107,0,0.7)] hover:scale-[1.02]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Get Pro</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onSearchClick}
              className="p-2 text-white/70 hover:text-white bg-white/[0.05] rounded-lg"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white/80 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/[0.08] bg-[#111111]/95 backdrop-blur-xl px-4 py-5 animate-hx-pop">
          <div className="flex flex-col gap-3">
            <Link
              href="#effects"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between py-2 text-base font-medium text-white/80 hover:text-[#FF6B00] border-b border-white/[0.04]"
            >
              <span>Effects (70+ Free)</span>
              <ArrowUpRight className="w-4 h-4 opacity-50" />
            </Link>
            <Link
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between py-2 text-base font-medium text-white/80 hover:text-[#FF6B00] border-b border-white/[0.04]"
            >
              <span>Pricing</span>
              <ArrowUpRight className="w-4 h-4 opacity-50" />
            </Link>
            <Link
              href="#docs"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between py-2 text-base font-medium text-white/80 hover:text-[#FF6B00] border-b border-white/[0.04]"
            >
              <span>Documentation</span>
              <ArrowUpRight className="w-4 h-4 opacity-50" />
            </Link>
            <Link
              href="#templates"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between py-2 text-base font-medium text-white/80 hover:text-[#FF6B00] border-b border-white/[0.04]"
            >
              <span>Templates</span>
              <ArrowUpRight className="w-4 h-4 opacity-50" />
            </Link>

            <div className="pt-2 flex items-center justify-between">
              <div className="flex items-center gap-3 text-white/70">
                <a
                  href="https://github.com/hyperiux"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/[0.05] rounded-md"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://twitter.com/_hyperiux_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/[0.05] rounded-md"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
              <Link
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#FF6B00] rounded-lg shadow-lg"
              >
                <Sparkles className="w-4 h-4" />
                <span>Get Pro</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
