"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface HyperiuxButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
}

export function HyperiuxButton({
  href,
  variant = "primary",
  size = "md",
  children,
  className,
  ...props
}: HyperiuxButtonProps) {
  const baseStyles =
    "group relative inline-flex items-center justify-between overflow-hidden rounded-xl font-medium transition-all duration-300 ease-out focus:outline-none select-none";

  const sizeStyles = {
    sm: "h-9 px-3.5 text-xs gap-2",
    md: "h-11 px-5 text-sm gap-2.5",
    lg: "h-12 px-6 text-base gap-3",
  };

  const variantStyles = {
    primary:
      "bg-[#FF6B00] text-black font-semibold hover:bg-[#ff8533] shadow-[0_0_20px_-3px_rgba(255,107,0,0.5)] hover:shadow-[0_0_25px_-2px_rgba(255,107,0,0.8)]",
    secondary:
      "bg-[#161616] text-white border border-white/[0.14] hover:border-white/[0.3] hover:bg-[#202020]",
    ghost: "bg-transparent text-white/80 hover:text-white hover:bg-white/[0.06]",
  };

  const content = (
    <>
      {/* Left Indicator Square: rotates and translates away on hover */}
      <span
        aria-hidden="true"
        className={cn(
          "w-1.5 h-1.5 rounded-sm transition-all duration-300 ease-out shrink-0",
          variant === "primary" ? "bg-black" : "bg-[#FF6B00]",
          "group-hover:-translate-x-2 group-hover:-rotate-90 group-hover:opacity-0"
        )}
      />

      {/* Label with micro-shift */}
      <span className="relative z-10 transition-transform duration-300 ease-out group-hover:-translate-x-1">
        {children}
      </span>

      {/* Right sliding arrow icon */}
      <span
        aria-hidden="true"
        className="w-3.5 h-3.5 shrink-0 opacity-0 translate-x-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-x-0"
      >
        <svg
          viewBox="0 0 14 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <path
            d="M0 6.125H10.6488L5.7575 1.23375L7 0L14 7L7 14L5.76625 12.7663L10.6488 7.875H0V6.125Z"
            fill="currentColor"
          />
        </svg>
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {content}
    </button>
  );
}
