"use client";

import React from 'react';

export function ExactExploreEffects() {
  return (
<section className="section-x relative overflow-x-clip py-[15%] text-center max-md:py-[12%]" id="explore-the-effects">
 <div className="site-container flex flex-col gap-[calc(var(--cvw)*3)] max-md:gap-[calc(var(--cvw)*10)]">
  <div className="flex flex-col gap-[calc(var(--cvw)*4.2)] max-md:gap-[calc(var(--cvw)*10)]">
   <h2 className="type-h1 mx-auto w-[calc(var(--cvw)*60)] max-md:w-full">
    Explore the Moments Your Website is
    <span className="gradient-text-animate">
     Missing.
    </span>
   </h2>
   <div aria-label="Effect categories" className="fadeup relative inline-flex max-w-full gap-0.5 self-center bg-glass p-1 backdrop-blur-lg [scrollbar-width:none] max-md:overflow-x-auto [&amp;::-webkit-scrollbar]:hidden" data-fadeup-delay="0.1" data-sound-hover="off" role="tablist">
    <span aria-hidden="true" className="absolute inset-y-1 left-0 border border-white bg-white transition-[transform,width] duration-[600ms] motion-reduce:transition-none" style={{ "transitionTimingFunction": "cubic-bezier(.16,1,.3,1)" } as any}>
    </span>
    <span aria-hidden="true" className="pointer-events-none absolute top-0 left-0 z-2 flex h-full w-max gap-0.5 p-1 transition-[clip-path] duration-600 motion-reduce:transition-none" style={{ "transitionTimingFunction": "cubic-bezier(.16,1,.3,1)" } as any}>
     <span className="flex h-[calc(var(--cvw)*2.6)] max-lg:h-[calc(var(--cvw)*5.5)] max-md:h-[calc(var(--cvw)*9)] shrink-0 items-center px-[calc(var(--cvw)*1.2)] max-lg:px-[calc(var(--cvw)*2.5)] max-md:px-[calc(var(--cvw)*3.5)] type-label text-background">
      Scroll
     </span>
     <span className="flex h-[calc(var(--cvw)*2.6)] max-lg:h-[calc(var(--cvw)*5.5)] max-md:h-[calc(var(--cvw)*9)] shrink-0 items-center px-[calc(var(--cvw)*1.2)] max-lg:px-[calc(var(--cvw)*2.5)] max-md:px-[calc(var(--cvw)*3.5)] type-label text-background">
      Cursor
     </span>
     <span className="flex h-[calc(var(--cvw)*2.6)] max-lg:h-[calc(var(--cvw)*5.5)] max-md:h-[calc(var(--cvw)*9)] shrink-0 items-center px-[calc(var(--cvw)*1.2)] max-lg:px-[calc(var(--cvw)*2.5)] max-md:px-[calc(var(--cvw)*3.5)] type-label text-background">
      Text
     </span>
     <span className="flex h-[calc(var(--cvw)*2.6)] max-lg:h-[calc(var(--cvw)*5.5)] max-md:h-[calc(var(--cvw)*9)] shrink-0 items-center px-[calc(var(--cvw)*1.2)] max-lg:px-[calc(var(--cvw)*2.5)] max-md:px-[calc(var(--cvw)*3.5)] type-label text-background">
      Transitions
     </span>
     <span className="flex h-[calc(var(--cvw)*2.6)] max-lg:h-[calc(var(--cvw)*5.5)] max-md:h-[calc(var(--cvw)*9)] shrink-0 items-center px-[calc(var(--cvw)*1.2)] max-lg:px-[calc(var(--cvw)*2.5)] max-md:px-[calc(var(--cvw)*3.5)] type-label text-background">
      WebGL
     </span>
    </span>
    <button aria-controls="explore-the-effects-panel" aria-selected="true" className="relative z-1 h-[calc(var(--cvw)*2.6)] max-lg:h-[calc(var(--cvw)*5.5)] max-md:h-[calc(var(--cvw)*9)] shrink-0 px-[calc(var(--cvw)*1.2)] max-lg:px-[calc(var(--cvw)*2.5)] max-md:px-[calc(var(--cvw)*3.5)] type-label text-white/50 transition-colors duration-300 hover:text-white/80" id="explore-the-effects-choose-scroll" role="tab" type="button">
     Scroll
    </button>
    <button aria-controls="explore-the-effects-panel" aria-selected="false" className="relative z-1 h-[calc(var(--cvw)*2.6)] max-lg:h-[calc(var(--cvw)*5.5)] max-md:h-[calc(var(--cvw)*9)] shrink-0 px-[calc(var(--cvw)*1.2)] max-lg:px-[calc(var(--cvw)*2.5)] max-md:px-[calc(var(--cvw)*3.5)] type-label text-white/50 transition-colors duration-300 hover:text-white/80" id="explore-the-effects-choose-cursor" role="tab" type="button">
     Cursor
    </button>
    <button aria-controls="explore-the-effects-panel" aria-selected="false" className="relative z-1 h-[calc(var(--cvw)*2.6)] max-lg:h-[calc(var(--cvw)*5.5)] max-md:h-[calc(var(--cvw)*9)] shrink-0 px-[calc(var(--cvw)*1.2)] max-lg:px-[calc(var(--cvw)*2.5)] max-md:px-[calc(var(--cvw)*3.5)] type-label text-white/50 transition-colors duration-300 hover:text-white/80" id="explore-the-effects-choose-text" role="tab" type="button">
     Text
    </button>
    <button aria-controls="explore-the-effects-panel" aria-selected="false" className="relative z-1 h-[calc(var(--cvw)*2.6)] max-lg:h-[calc(var(--cvw)*5.5)] max-md:h-[calc(var(--cvw)*9)] shrink-0 px-[calc(var(--cvw)*1.2)] max-lg:px-[calc(var(--cvw)*2.5)] max-md:px-[calc(var(--cvw)*3.5)] type-label text-white/50 transition-colors duration-300 hover:text-white/80" id="explore-the-effects-choose-transitions" role="tab" type="button">
     Transitions
    </button>
    <button aria-controls="explore-the-effects-panel" aria-selected="false" className="relative z-1 h-[calc(var(--cvw)*2.6)] max-lg:h-[calc(var(--cvw)*5.5)] max-md:h-[calc(var(--cvw)*9)] shrink-0 px-[calc(var(--cvw)*1.2)] max-lg:px-[calc(var(--cvw)*2.5)] max-md:px-[calc(var(--cvw)*3.5)] type-label text-white/50 transition-colors duration-300 hover:text-white/80" id="explore-the-effects-choose-webgl" role="tab" type="button">
     WebGL
    </button>
   </div>
  </div>
  <div className="fadeup mx-auto grid grid-cols-2 gap-4 text-left max-md:grid-cols-1 max-md:gap-6" data-fadeup-delay="0.2" id="explore-the-effects-panel" role="tabpanel">
   <article className="relative grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-6 border border-white/20 bg-black/30 backdrop-blur-lg p-4 text-white max-md:grid-cols-1 max-md:gap-4" style={{ "opacity": "0" } as any}>
    <div className="relative aspect-16/10 overflow-hidden bg-white/5">
     <img alt="poster" className="object-cover" data-nimg="fill" decoding="async" loading="lazy" sizes="(max-width: 767px) 90vw, 30vw" src="/_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fhorizontal-feature-reveal.jpg&amp;w=3840&amp;q=75" srcSet="/_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fhorizontal-feature-reveal.jpg&amp;w=256&amp;q=75 256w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fhorizontal-feature-reveal.jpg&amp;w=280&amp;q=75 280w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fhorizontal-feature-reveal.jpg&amp;w=320&amp;q=75 320w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fhorizontal-feature-reveal.jpg&amp;w=384&amp;q=75 384w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fhorizontal-feature-reveal.jpg&amp;w=560&amp;q=75 560w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fhorizontal-feature-reveal.jpg&amp;w=640&amp;q=75 640w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fhorizontal-feature-reveal.jpg&amp;w=640&amp;q=75 640w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fhorizontal-feature-reveal.jpg&amp;w=750&amp;q=75 750w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fhorizontal-feature-reveal.jpg&amp;w=828&amp;q=75 828w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fhorizontal-feature-reveal.jpg&amp;w=1080&amp;q=75 1080w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fhorizontal-feature-reveal.jpg&amp;w=1200&amp;q=75 1200w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fhorizontal-feature-reveal.jpg&amp;w=1920&amp;q=75 1920w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fhorizontal-feature-reveal.jpg&amp;w=2048&amp;q=75 2048w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fhorizontal-feature-reveal.jpg&amp;w=3840&amp;q=75 3840w" style={{ "position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent" } as any}/>
     <video className="relative size-full object-cover" loop={true} muted={true} playsInline={true} preload="none" src="https://pub-8abee449136941f5b0a1cd2c014534e9.r2.dev/VaultVideos/scroll-effects/horizontal-feature-reveal.mp4">
     </video>
    </div>
    <div className="flex flex-col justify-between gap-4 py-1">
     <div className="flex flex-col gap-[calc(var(--cvw)*1.6)]">
      <h3 className="type-h3">
       Horizontal Feature Reveal
      </h3>
      <p className="type-body text-white/60">
       Vertical scroll turned into a panoramic gallery track.
      </p>
     </div>
     <a className="relative text-white group w-fit inline-block pb-1 type-small text-white hover:text-primary transition-colors duration-300" href="/effects/scroll-effects/horizontal-feature-reveal" id="explore-the-effects-explore-effects-scroll-effects-horizontal-feature-reveal" target="_self">
      <span className="flex items-center gap-[calc(var(--cvw)*0.5)] max-lg:gap-2 w-fit cursor-pointer">
       <span className="relative">
        <span className="relative overflow-hidden inline-flex h-[1.4em]">
         <span className="inline-block transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
          Explore
         </span>
         <span className="inline-block absolute left-0 top-0 translate-y-full transition-transform duration-300 ease-in-out group-hover:translate-y-0">
          Explore
         </span>
        </span>
        <span className="absolute left-0 top-full h-px w-full bg-current mt-0">
        </span>
       </span>
      </span>
     </a>
    </div>
   </article>
   <article className="relative grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-6 border border-white/20 bg-black/30 backdrop-blur-lg p-4 text-white max-md:grid-cols-1 max-md:gap-4" style={{ "opacity": "0" } as any}>
    <div className="relative aspect-16/10 overflow-hidden bg-white/5">
     <img alt="poster" className="object-cover" data-nimg="fill" decoding="async" loading="lazy" sizes="(max-width: 767px) 90vw, 30vw" src="/_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Frotation-slider.jpg&amp;w=3840&amp;q=75" srcSet="/_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Frotation-slider.jpg&amp;w=256&amp;q=75 256w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Frotation-slider.jpg&amp;w=280&amp;q=75 280w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Frotation-slider.jpg&amp;w=320&amp;q=75 320w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Frotation-slider.jpg&amp;w=384&amp;q=75 384w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Frotation-slider.jpg&amp;w=560&amp;q=75 560w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Frotation-slider.jpg&amp;w=640&amp;q=75 640w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Frotation-slider.jpg&amp;w=640&amp;q=75 640w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Frotation-slider.jpg&amp;w=750&amp;q=75 750w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Frotation-slider.jpg&amp;w=828&amp;q=75 828w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Frotation-slider.jpg&amp;w=1080&amp;q=75 1080w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Frotation-slider.jpg&amp;w=1200&amp;q=75 1200w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Frotation-slider.jpg&amp;w=1920&amp;q=75 1920w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Frotation-slider.jpg&amp;w=2048&amp;q=75 2048w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Frotation-slider.jpg&amp;w=3840&amp;q=75 3840w" style={{ "position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent" } as any}/>
     <video className="relative size-full object-cover" loop={true} muted={true} playsInline={true} preload="none" src="https://pub-8abee449136941f5b0a1cd2c014534e9.r2.dev/VaultVideos/scroll-effects/rotation-slider.mp4">
     </video>
    </div>
    <div className="flex flex-col justify-between gap-4 py-1">
     <div className="flex flex-col gap-[calc(var(--cvw)*1.6)]">
      <h3 className="type-h3">
       Rotation Slider
      </h3>
      <p className="type-body text-white/60">
       A pinned slider with 3D card rotation and caption reveals.
      </p>
     </div>
     <a className="relative text-white group w-fit inline-block pb-1 type-small text-white hover:text-primary transition-colors duration-300" href="/effects/scroll-effects/rotation-slider" id="explore-the-effects-explore-effects-scroll-effects-rotation-slider" target="_self">
      <span className="flex items-center gap-[calc(var(--cvw)*0.5)] max-lg:gap-2 w-fit cursor-pointer">
       <span className="relative">
        <span className="relative overflow-hidden inline-flex h-[1.4em]">
         <span className="inline-block transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
          Explore
         </span>
         <span className="inline-block absolute left-0 top-0 translate-y-full transition-transform duration-300 ease-in-out group-hover:translate-y-0">
          Explore
         </span>
        </span>
        <span className="absolute left-0 top-full h-px w-full bg-current mt-0">
        </span>
       </span>
      </span>
     </a>
    </div>
   </article>
   <article className="relative grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-6 border border-white/20 bg-black/30 backdrop-blur-lg p-4 text-white max-md:grid-cols-1 max-md:gap-4" style={{ "opacity": "0" } as any}>
    <div className="relative aspect-16/10 overflow-hidden bg-white/5">
     <img alt="poster" className="object-cover" data-nimg="fill" decoding="async" loading="lazy" sizes="(max-width: 767px) 90vw, 30vw" src="/_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fparallax-slider.jpg&amp;w=3840&amp;q=75" srcSet="/_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fparallax-slider.jpg&amp;w=256&amp;q=75 256w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fparallax-slider.jpg&amp;w=280&amp;q=75 280w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fparallax-slider.jpg&amp;w=320&amp;q=75 320w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fparallax-slider.jpg&amp;w=384&amp;q=75 384w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fparallax-slider.jpg&amp;w=560&amp;q=75 560w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fparallax-slider.jpg&amp;w=640&amp;q=75 640w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fparallax-slider.jpg&amp;w=640&amp;q=75 640w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fparallax-slider.jpg&amp;w=750&amp;q=75 750w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fparallax-slider.jpg&amp;w=828&amp;q=75 828w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fparallax-slider.jpg&amp;w=1080&amp;q=75 1080w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fparallax-slider.jpg&amp;w=1200&amp;q=75 1200w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fparallax-slider.jpg&amp;w=1920&amp;q=75 1920w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fparallax-slider.jpg&amp;w=2048&amp;q=75 2048w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fparallax-slider.jpg&amp;w=3840&amp;q=75 3840w" style={{ "position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent" } as any}/>
     <video className="relative size-full object-cover" loop={true} muted={true} playsInline={true} preload="none" src="https://pub-8abee449136941f5b0a1cd2c014534e9.r2.dev/VaultVideos/scroll-effects/parallax-slider.mp4">
     </video>
    </div>
    <div className="flex flex-col justify-between gap-4 py-1">
     <div className="flex flex-col gap-[calc(var(--cvw)*1.6)]">
      <h3 className="type-h3">
       Parallax Slider
      </h3>
      <p className="type-body text-white/60">
       A pinned gallery with clip-path reveals and image parallax.
      </p>
     </div>
     <a className="relative text-white group w-fit inline-block pb-1 type-small text-white hover:text-primary transition-colors duration-300" href="/effects/scroll-effects/parallax-slider" id="explore-the-effects-explore-effects-scroll-effects-parallax-slider" target="_self">
      <span className="flex items-center gap-[calc(var(--cvw)*0.5)] max-lg:gap-2 w-fit cursor-pointer">
       <span className="relative">
        <span className="relative overflow-hidden inline-flex h-[1.4em]">
         <span className="inline-block transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
          Explore
         </span>
         <span className="inline-block absolute left-0 top-0 translate-y-full transition-transform duration-300 ease-in-out group-hover:translate-y-0">
          Explore
         </span>
        </span>
        <span className="absolute left-0 top-full h-px w-full bg-current mt-0">
        </span>
       </span>
      </span>
     </a>
    </div>
   </article>
   <article className="relative grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-6 border border-white/20 bg-black/30 backdrop-blur-lg p-4 text-white max-md:grid-cols-1 max-md:gap-4" style={{ "opacity": "0" } as any}>
    <div className="relative aspect-16/10 overflow-hidden bg-white/5">
     <img alt="poster" className="object-cover" data-nimg="fill" decoding="async" loading="lazy" sizes="(max-width: 767px) 90vw, 30vw" src="/_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fribbon-drift.jpg&amp;w=3840&amp;q=75" srcSet="/_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fribbon-drift.jpg&amp;w=256&amp;q=75 256w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fribbon-drift.jpg&amp;w=280&amp;q=75 280w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fribbon-drift.jpg&amp;w=320&amp;q=75 320w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fribbon-drift.jpg&amp;w=384&amp;q=75 384w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fribbon-drift.jpg&amp;w=560&amp;q=75 560w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fribbon-drift.jpg&amp;w=640&amp;q=75 640w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fribbon-drift.jpg&amp;w=640&amp;q=75 640w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fribbon-drift.jpg&amp;w=750&amp;q=75 750w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fribbon-drift.jpg&amp;w=828&amp;q=75 828w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fribbon-drift.jpg&amp;w=1080&amp;q=75 1080w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fribbon-drift.jpg&amp;w=1200&amp;q=75 1200w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fribbon-drift.jpg&amp;w=1920&amp;q=75 1920w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fribbon-drift.jpg&amp;w=2048&amp;q=75 2048w, /_next/image?url=https%3A%2F%2Fpub-8abee449136941f5b0a1cd2c014534e9.r2.dev%2Fvault-listing-images%2Fribbon-drift.jpg&amp;w=3840&amp;q=75 3840w" style={{ "position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent" } as any}/>
     <video className="relative size-full object-cover" loop={true} muted={true} playsInline={true} preload="none" src="https://pub-8abee449136941f5b0a1cd2c014534e9.r2.dev/VaultVideos/scroll-effects/ribbon-drift.mp4">
     </video>
    </div>
    <div className="flex flex-col justify-between gap-4 py-1">
     <div className="flex flex-col gap-[calc(var(--cvw)*1.6)]">
      <h3 className="type-h3">
       Ribbon Drift
      </h3>
      <p className="type-body text-white/60">
       Image strips that drift at alternating speeds as you scroll.
      </p>
     </div>
     <a className="relative text-white group w-fit inline-block pb-1 type-small text-white hover:text-primary transition-colors duration-300" href="/effects/scroll-effects/ribbon-drift" id="explore-the-effects-explore-effects-scroll-effects-ribbon-drift" target="_self">
      <span className="flex items-center gap-[calc(var(--cvw)*0.5)] max-lg:gap-2 w-fit cursor-pointer">
       <span className="relative">
        <span className="relative overflow-hidden inline-flex h-[1.4em]">
         <span className="inline-block transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
          Explore
         </span>
         <span className="inline-block absolute left-0 top-0 translate-y-full transition-transform duration-300 ease-in-out group-hover:translate-y-0">
          Explore
         </span>
        </span>
        <span className="absolute left-0 top-full h-px w-full bg-current mt-0">
        </span>
       </span>
      </span>
     </a>
    </div>
   </article>
  </div>
 </div>
</section>

  );
}
