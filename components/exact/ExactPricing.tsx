"use client";

import React from 'react';

export function ExactPricing() {
  return (
<section className="relative bg-light px-[calc(var(--cvw)*4.5)] space-y-[3vw] py-[7%] max-md:py-[12%] font-avenir text-[#1D1D1D] max-md:px-[calc(var(--cvw)*7)]" data-sound-flow="off" data-sound-hover="off" id="pricing">
 <div className="mx-auto flex w-full max-w-[1536px] flex-wrap items-end justify-between gap-[calc(var(--cvw)*2)] max-md:gap-[calc(var(--cvw)*10)]">
  <h2 className="type-h1 leading-[1.2]! w-[40%] max-md:w-[80%] max-lg:w-[60%] max-md:w-full">
   Two Plans.
   <span className="gradient-text-animate">
    Every Moment Covered.
   </span>
  </h2>
  <div aria-label="Billing period" className="fadeup relative isolate inline-flex border border-[#1D1D1D]/15 bg-[#ececec] p-1 max-md:flex max-md:w-full" role="radiogroup">
   <i aria-hidden="true" className="absolute top-0 left-0 z-0 bg-[#1D1D1D] transition-[transform,width] duration-800 motion-reduce:transition-none" style={{ "transitionTimingFunction": "cubic-bezier(.16,1,.3,1)" } as any}>
   </i>
   <button aria-checked="true" className="relative z-1 inline-flex h-10 items-center gap-2.5 px-[1vw] type-sm whitespace-nowrap max-md:h-[12vw] max-md:grow max-md:justify-center max-md:gap-[2vw] max-md:px-[2vw] max-md:text-[3.6vw] font-medium transition-colors duration-700 text-white" id="pricing-plans-home-choose-q" role="radio" type="button">
    Quarterly
   </button>
   <button aria-checked="false" className="relative z-1 inline-flex h-10 items-center gap-2.5 px-[1vw] type-sm whitespace-nowrap max-md:h-[12vw] max-md:grow max-md:justify-center max-md:gap-[2vw] max-md:px-[2vw] max-md:text-[3.6vw] font-medium transition-colors duration-700 text-[#6B6B6B]" id="pricing-plans-home-choose-y" role="radio" type="button">
    Yearly
    <span className="px-[7px] py-[3px] max-md:px-[2vw] max-md:py-[1vw] transition-colors duration-700 text-primary">
     Save 27%
    </span>
   </button>
  </div>
 </div>
 <div className="mx-auto grid w-full max-w-[1536px] px-10 max-lg:px-0 grid-cols-2 gap-[calc(var(--cvw)*1)] pt-[calc(var(--cvw)*3)] max-md:grid-cols-1 max-md:gap-[calc(var(--cvw)*4)] max-md:pt-[calc(var(--cvw)*8)]">
  <article className="fadeup relative flex flex-col gap-[18px] p-[calc(var(--cvw)*3)] max-md:p-[calc(var(--cvw)*6)] border border-[#999999]/30 bg-white text-[#1D1D1D]" data-fadeup-delay="0">
   <div className="relative grid gap-2">
    <h3 className="type-h2 uppercase">
     Pro
    </h3>
    <span className="type-body-lg text-[#6B6B6B]">
     For developers shipping polished interfaces
    </span>
   </div>
   <div className="relative mt-2 flex items-baseline leading-none">
    <span aria-hidden="true" className="skeleton-shimmer inline-block bg-current/10 align-middle h-[calc(var(--cvw)*6.4)] w-[calc(var(--cvw)*12)] max-md:h-[calc(var(--cvw)*16)] max-md:w-[calc(var(--cvw)*30)]">
    </span>
    <span className="ml-2 text-[calc(var(--cvw)*1.1)] max-md:text-[calc(var(--cvw)*4.1)] text-[#6B6B6B]">
     /mo
    </span>
   </div>
   <div className="relative grid gap-1 border-b pb-[calc(var(--cvw)*1.4)] type-body border-[#1D1D1D]/12">
    <span aria-hidden="true" className="skeleton-shimmer inline-block bg-current/10 align-middle h-[1em] w-3/4">
    </span>
   </div>
   <ul className="relative mt-[calc(var(--cvw)*0.4)] grid flex-1 content-start gap-[calc(var(--cvw)*1.2)] max-md:gap-[calc(var(--cvw)*4)] type-body">
    <li className="grid grid-cols-[22px_minmax(0,1fr)] items-start gap-2.5">
     <i className="mt-px grid size-5 place-items-center text-foreground bg-primary">
      <svg aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" viewBox="0 0 24 24">
       <path d="M5 12.5l4.2 4L19 7" />
      </svg>
     </i>
     <div aria-live="polite" className="relative overflow-hidden [&amp;_b]:font-medium">
      <span className="relative block">
       Every component in the vault
      </span>
     </div>
    </li>
    <li className="grid grid-cols-[22px_minmax(0,1fr)] items-start gap-2.5">
     <i className="mt-px grid size-5 place-items-center text-foreground bg-primary">
      <svg aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" viewBox="0 0 24 24">
       <path d="M5 12.5l4.2 4L19 7" />
      </svg>
     </i>
     <div aria-live="polite" className="relative overflow-hidden [&amp;_b]:font-medium">
      <span className="relative block">
       <b>
        5
       </b>
       installs a day · copies, CLI &amp; MCP
      </span>
     </div>
    </li>
    <li className="grid grid-cols-[22px_minmax(0,1fr)] items-start gap-2.5">
     <i className="mt-px grid size-5 place-items-center text-foreground bg-primary">
      <svg aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" viewBox="0 0 24 24">
       <path d="M5 12.5l4.2 4L19 7" />
      </svg>
     </i>
     <div aria-live="polite" className="relative overflow-hidden [&amp;_b]:font-medium">
      <span className="relative block">
       Template credits on yearly billing only
      </span>
     </div>
    </li>
    <li className="grid grid-cols-[22px_minmax(0,1fr)] items-start gap-2.5">
     <i className="mt-px grid size-5 place-items-center text-foreground bg-primary">
      <svg aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" viewBox="0 0 24 24">
       <path d="M5 12.5l4.2 4L19 7" />
      </svg>
     </i>
     <div aria-live="polite" className="relative overflow-hidden [&amp;_b]:font-medium">
      <span className="relative block">
       Hyperiux CLI install + auth
      </span>
     </div>
    </li>
    <li className="grid grid-cols-[22px_minmax(0,1fr)] items-start gap-2.5">
     <i className="mt-px grid size-5 place-items-center text-foreground bg-primary">
      <svg aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" viewBox="0 0 24 24">
       <path d="M5 12.5l4.2 4L19 7" />
      </svg>
     </i>
     <div aria-live="polite" className="relative overflow-hidden [&amp;_b]:font-medium">
      <span className="relative block">
       Code you own · commercial use
      </span>
     </div>
    </li>
   </ul>
   <div className="relative mt-2.5 flex flex-col items-start gap-1">
    <a aria-disabled="false" className="group relative flex cursor-pointer font-avenir font-medium shrink-0 items-center overflow-hidden text-nowrap max-md:justify-between max-md:gap-(--btn-gap) max-md:px-[calc(var(--hx-vw,1vw)*10)] px-(--btn-pad) py-2 text-[calc(var(--hx-vw,1vw)*1.15)] max-lg:text-[clamp(13px,calc(var(--hx-vw,1vw)*1.6),15px)] tracking-wide transition-colors duration-300 max-md:py-3 max-md:text-[clamp(16px,calc(var(--hx-vw,1vw)*4.62),18px)] motion-reduce:transition-none [--btn-pad:calc(var(--hx-vw,1vw)*1.2)] [--btn-gap:calc(var(--hx-vw,1vw)*.5)] [--btn-square:0.5rem] [--btn-arrow:calc(var(--hx-vw,1vw)*1)] max-md:[--btn-pad:24px] max-md:[--btn-gap:14px] max-md:[--btn-square:6px] max-md:[--btn-arrow:14px] [--btn-slot:calc(var(--btn-square)+var(--btn-gap))] [--btn-room:max(0px,var(--btn-arrow)+var(--btn-gap)-var(--btn-slot))] [--btn-inset:calc((var(--btn-pad)*1.8+var(--btn-slot)+var(--btn-room)-var(--btn-arrow)-var(--btn-gap))*.5)] [--btn-shift:calc(var(--btn-pad)+var(--btn-slot)-var(--btn-inset))] border border-current/20 bg-dark-card text-foreground [--btn-flash:var(--primary)] [--btn-pre:#6f6f6f] [--btn-square-scale:.85] w-fit justify-center border-[#1D1D1D]/40! bg-transparent! text-[#1D1D1D]!" data-sound-kind="secondary" href="/checkout/pro.quarterly" id="pricing-plans-home-button-pro">
     <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-(--btn-pad) flex items-center max-md:static!">
      <span className="block size-(--btn-square) scale-[var(--btn-square-scale,1)] transition-transform duration-300 md:motion-safe:group-hover:-rotate-90 md:motion-safe:group-hover:translate-x-[calc((100%+var(--btn-pad))*-1.2)] bg-current">
      </span>
     </span>
     <span className="relative z-10 pl-(--btn-slot) pr-(--btn-room) max-md:pl-0! max-md:pr-0! transition-transform duration-300 md:motion-safe:group-hover:-translate-x-(--btn-shift)">
      <span className="relative block">
       <span aria-hidden="true" className="invisible whitespace-pre">
        Start Pro
       </span>
       <span aria-hidden="true" className="absolute inset-0 whitespace-pre will-change-transform">
        <span className="inline-block transition-colors duration-300 ease-out motion-reduce:transition-none">
         S
        </span>
        <span className="inline-block transition-colors duration-300 ease-out motion-reduce:transition-none">
         t
        </span>
        <span className="inline-block transition-colors duration-300 ease-out motion-reduce:transition-none">
         a
        </span>
        <span className="inline-block transition-colors duration-300 ease-out motion-reduce:transition-none">
         r
        </span>
        <span className="inline-block transition-colors duration-300 ease-out motion-reduce:transition-none">
         t
        </span>
        <span className="inline-block transition-colors duration-300 ease-out motion-reduce:transition-none">
        </span>
        <span className="inline-block transition-colors duration-300 ease-out motion-reduce:transition-none">
         P
        </span>
        <span className="inline-block transition-colors duration-300 ease-out motion-reduce:transition-none">
         r
        </span>
        <span className="inline-block transition-colors duration-300 ease-out motion-reduce:transition-none">
         o
        </span>
       </span>
       <span className="sr-only">
        Start Pro
       </span>
      </span>
     </span>
     <svg aria-hidden="true" className="pointer-events-none absolute top-1/2 right-(--btn-inset) -translate-y-1/2 size-(--btn-arrow) translate-x-[calc(var(--btn-inset)+100%)] opacity-0 transition-all duration-300 group-hover:opacity-100 motion-safe:group-hover:translate-x-0 motion-reduce:translate-x-0 motion-reduce:transition-none max-md:static! max-md:shrink-0 max-md:translate-x-0! max-md:translate-y-0! max-md:opacity-100!" fill="currentColor" viewBox="0 0 14 14">
      <path d="M0 6.125H10.6488L5.7575 1.23375L7 0L14 7L7 14L5.76625 12.7663L10.6488 7.875H0V6.125Z" />
     </svg>
    </a>
   </div>
   <p aria-hidden="true" className="relative -mt-1 min-h-[1.5em] text-left type-small text-[#8a8a8a]">
   </p>
  </article>
  <article className="fadeup relative flex flex-col gap-[18px] p-[calc(var(--cvw)*3)] max-md:p-[calc(var(--cvw)*6)] bg-[#141414] text-white" data-fadeup-delay="0.12">
   <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-1">
    <canvas className="absolute inset-0 block size-full">
    </canvas>
    <canvas className="absolute inset-0 block size-full opacity-60 mix-blend-screen blur-[14px] saturate-[1.2]">
    </canvas>
   </div>
   <span className="text-shimmer absolute top-[22px] right-[22px] z-1 type-label max-sm:static max-sm:self-start">
    Most Complete
   </span>
   <div className="relative grid gap-2">
    <h3 className="type-h2 uppercase">
     Pro
     <span className="gradient-text-animate">
      +
     </span>
    </h3>
    <span className="type-body-lg text-[#a9a9a9]">
     For builders who ship whole sites
    </span>
   </div>
   <div className="relative mt-2 flex items-baseline leading-none">
    <span aria-hidden="true" className="skeleton-shimmer inline-block bg-current/10 align-middle h-[calc(var(--cvw)*6.4)] w-[calc(var(--cvw)*12)] max-md:h-[calc(var(--cvw)*16)] max-md:w-[calc(var(--cvw)*30)]">
    </span>
    <span className="ml-2 text-[calc(var(--cvw)*1.1)] max-md:text-[calc(var(--cvw)*4.1)] text-[#a9a9a9]">
     /mo
    </span>
   </div>
   <div className="relative grid gap-1 border-b pb-[calc(var(--cvw)*1.4)] type-body border-[#F4F4F4]/12">
    <span aria-hidden="true" className="skeleton-shimmer inline-block bg-current/10 align-middle h-[1em] w-3/4">
    </span>
   </div>
   <ul className="relative mt-[calc(var(--cvw)*0.4)] grid flex-1 content-start gap-[calc(var(--cvw)*1.2)] max-md:gap-[calc(var(--cvw)*4)] type-body">
    <li className="grid grid-cols-[22px_minmax(0,1fr)] items-start gap-2.5">
     <i className="mt-px grid size-5 place-items-center text-foreground bg-primary">
      <svg aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" viewBox="0 0 24 24">
       <path d="M5 12.5l4.2 4L19 7" />
      </svg>
     </i>
     <div aria-live="polite" className="relative overflow-hidden [&amp;_b]:font-medium">
      <span className="relative block">
       <b>
        Everything
       </b>
       : every component &amp; the full template catalogue
      </span>
     </div>
    </li>
    <li className="grid grid-cols-[22px_minmax(0,1fr)] items-start gap-2.5">
     <i className="mt-px grid size-5 place-items-center text-foreground bg-primary">
      <svg aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" viewBox="0 0 24 24">
       <path d="M5 12.5l4.2 4L19 7" />
      </svg>
     </i>
     <div aria-live="polite" className="relative overflow-hidden [&amp;_b]:font-medium">
      <span className="relative block">
       <b>
        10
       </b>
       installs a day · copies, CLI &amp; MCP
      </span>
     </div>
    </li>
    <li className="grid grid-cols-[22px_minmax(0,1fr)] items-start gap-2.5">
     <i className="mt-px grid size-5 place-items-center text-foreground bg-primary">
      <svg aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" viewBox="0 0 24 24">
       <path d="M5 12.5l4.2 4L19 7" />
      </svg>
     </i>
     <div aria-live="polite" className="relative overflow-hidden [&amp;_b]:font-medium">
      <span className="relative block">
       <b>
        1
       </b>
       template credit every quarter · full catalogue
      </span>
     </div>
    </li>
    <li className="grid grid-cols-[22px_minmax(0,1fr)] items-start gap-2.5">
     <i className="mt-px grid size-5 place-items-center text-foreground bg-primary">
      <svg aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" viewBox="0 0 24 24">
       <path d="M5 12.5l4.2 4L19 7" />
      </svg>
     </i>
     <div aria-live="polite" className="relative overflow-hidden [&amp;_b]:font-medium">
      <span className="relative block">
       Occasional freebies, on the house
      </span>
     </div>
    </li>
    <li className="grid grid-cols-[22px_minmax(0,1fr)] items-start gap-2.5">
     <i className="mt-px grid size-5 place-items-center text-foreground bg-primary">
      <svg aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" viewBox="0 0 24 24">
       <path d="M5 12.5l4.2 4L19 7" />
      </svg>
     </i>
     <div aria-live="polite" className="relative overflow-hidden [&amp;_b]:font-medium">
      <span className="relative block">
       Priority access to new drops
      </span>
     </div>
    </li>
    <li className="grid grid-cols-[22px_minmax(0,1fr)] items-start gap-2.5">
     <i className="mt-px grid size-5 place-items-center text-foreground bg-primary">
      <svg aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" viewBox="0 0 24 24">
       <path d="M5 12.5l4.2 4L19 7" />
      </svg>
     </i>
     <div aria-live="polite" className="relative overflow-hidden [&amp;_b]:font-medium">
      <span className="relative block">
       Code you own · commercial use
      </span>
     </div>
    </li>
   </ul>
   <div className="relative mt-2.5 flex flex-col items-start gap-1">
    <a aria-disabled="false" className="group relative flex cursor-pointer font-avenir font-medium shrink-0 items-center overflow-hidden text-nowrap max-md:justify-between max-md:gap-(--btn-gap) max-md:px-[calc(var(--hx-vw,1vw)*10)] px-(--btn-pad) py-2 text-[calc(var(--hx-vw,1vw)*1.15)] max-lg:text-[clamp(13px,calc(var(--hx-vw,1vw)*1.6),15px)] tracking-wide transition-colors duration-300 max-md:py-3 max-md:text-[clamp(16px,calc(var(--hx-vw,1vw)*4.62),18px)] motion-reduce:transition-none [--btn-pad:calc(var(--hx-vw,1vw)*1.2)] [--btn-gap:calc(var(--hx-vw,1vw)*.5)] [--btn-square:0.5rem] [--btn-arrow:calc(var(--hx-vw,1vw)*1)] max-md:[--btn-pad:24px] max-md:[--btn-gap:14px] max-md:[--btn-square:6px] max-md:[--btn-arrow:14px] [--btn-slot:calc(var(--btn-square)+var(--btn-gap))] [--btn-room:max(0px,var(--btn-arrow)+var(--btn-gap)-var(--btn-slot))] [--btn-inset:calc((var(--btn-pad)*1.8+var(--btn-slot)+var(--btn-room)-var(--btn-arrow)-var(--btn-gap))*.5)] [--btn-shift:calc(var(--btn-pad)+var(--btn-slot)-var(--btn-inset))] bg-primary text-black [--btn-flash:#ffffff] [--btn-pre:#ffffff] w-fit justify-center" data-sound-kind="primary" href="/checkout/pro_plus.quarterly" id="pricing-plans-home-button-plus">
     <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-(--btn-pad) flex items-center max-md:static!">
      <span className="block size-(--btn-square) scale-[var(--btn-square-scale,1)] transition-transform duration-300 md:motion-safe:group-hover:-rotate-90 md:motion-safe:group-hover:translate-x-[calc((100%+var(--btn-pad))*-1.2)] bg-current">
      </span>
     </span>
     <span className="relative z-10 pl-(--btn-slot) pr-(--btn-room) max-md:pl-0! max-md:pr-0! transition-transform duration-300 md:motion-safe:group-hover:-translate-x-(--btn-shift)">
      <span className="relative block">
       <span aria-hidden="true" className="invisible whitespace-pre">
        Get Pro+
       </span>
       <span aria-hidden="true" className="absolute inset-0 whitespace-pre will-change-transform">
        <span className="inline-block transition-colors duration-300 ease-out motion-reduce:transition-none">
         G
        </span>
        <span className="inline-block transition-colors duration-300 ease-out motion-reduce:transition-none">
         e
        </span>
        <span className="inline-block transition-colors duration-300 ease-out motion-reduce:transition-none">
         t
        </span>
        <span className="inline-block transition-colors duration-300 ease-out motion-reduce:transition-none">
        </span>
        <span className="inline-block transition-colors duration-300 ease-out motion-reduce:transition-none">
         P
        </span>
        <span className="inline-block transition-colors duration-300 ease-out motion-reduce:transition-none">
         r
        </span>
        <span className="inline-block transition-colors duration-300 ease-out motion-reduce:transition-none">
         o
        </span>
        <span className="inline-block transition-colors duration-300 ease-out motion-reduce:transition-none">
         +
        </span>
       </span>
       <span className="sr-only">
        Get Pro+
       </span>
      </span>
     </span>
     <svg aria-hidden="true" className="pointer-events-none absolute top-1/2 right-(--btn-inset) -translate-y-1/2 size-(--btn-arrow) translate-x-[calc(var(--btn-inset)+100%)] opacity-0 transition-all duration-300 group-hover:opacity-100 motion-safe:group-hover:translate-x-0 motion-reduce:translate-x-0 motion-reduce:transition-none max-md:static! max-md:shrink-0 max-md:translate-x-0! max-md:translate-y-0! max-md:opacity-100!" fill="currentColor" viewBox="0 0 14 14">
      <path d="M0 6.125H10.6488L5.7575 1.23375L7 0L14 7L7 14L5.76625 12.7663L10.6488 7.875H0V6.125Z" />
     </svg>
    </a>
   </div>
   <p aria-hidden="false" className="relative -mt-1 min-h-[1.5em] text-left type-small text-[#8a8a8a]">
    Your credits are worth more than the plan.
   </p>
  </article>
 </div>
 <ul className="mx-auto mt-[calc(var(--cvw)*2)] flex w-full max-w-[1536px] flex-wrap max-lg:flex-col justify-center max-lg:justify-start max-lg:gap-[2.5vw] max-lg:mt-[4vw] max-md:gap-4 max-md:mt-[5vh] gap-x-[calc(var(--cvw)*2)] gap-y-[calc(var(--cvw)*0.8)] type-label text-[#6B6B6B]">
  <li className="flex items-center gap-2">
   <i className="mt-px grid size-5 place-items-center text-foreground bg-primary">
    <svg aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" viewBox="0 0 24 24">
     <path d="M5 12.5l4.2 4L19 7" />
    </svg>
   </i>
   Cancel anytime
  </li>
  <li className="flex items-center gap-2">
   <i className="mt-px grid size-5 place-items-center text-foreground bg-primary">
    <svg aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" viewBox="0 0 24 24">
     <path d="M5 12.5l4.2 4L19 7" />
    </svg>
   </i>
   Installed code stays in its projects if you cancel
  </li>
  <li className="flex items-center gap-2">
   <i className="mt-px grid size-5 place-items-center text-foreground bg-primary">
    <svg aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" viewBox="0 0 24 24">
     <path d="M5 12.5l4.2 4L19 7" />
    </svg>
   </i>
   INR pricing for India, plus GST
  </li>
  <li className="flex items-center gap-2">
   <i className="mt-px grid size-5 place-items-center text-foreground bg-primary">
    <svg aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" viewBox="0 0 24 24">
     <path d="M5 12.5l4.2 4L19 7" />
    </svg>
   </i>
   Secure self-serve checkout
  </li>
 </ul>
</section>

  );
}
