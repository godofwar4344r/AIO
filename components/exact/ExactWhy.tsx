import React from 'react';

export function ExactWhy() {
  return (
<section aria-label="Why Vault" className="section-x relative isolate py-[7%] text-ink" data-sound-flow="off" id="why">
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-1 bg-light">
 </div>
 <div className="site-container flex flex-col gap-[calc(var(--cvw)*7)] max-md:gap-12">
  <div className="grid grid-cols-[minmax(0,.8fr)_minmax(0,1.6fr)] gap-[calc(var(--cvw)*2)] max-md:grid-cols-1 max-md:gap-4">
   <p className="type-body-lg max-w-[calc(var(--cvw)*15)] max-lg:max-w-[36ch]">
    Production-grade motion, without the production complexity.
   </p>
   <h2 className="type-h1">
    Built for Teams Where the Frontend
    <span className="gradient-text-animate gradient-text-single">
     is the Brand.
    </span>
   </h2>
  </div>
  <div className="grid grid-cols-[minmax(0,.8fr)_minmax(0,1.6fr)] gap-[calc(var(--cvw)*2)] max-md:grid-cols-1">
   <nav aria-label="Why Vault sections" className="sticky top-[40svh] grid gap-[calc(var(--cvw)*1.2)] self-start max-md:hidden">
    <button aria-current="true" className="w-fit justify-self-start text-left type-h2 font-aeonik transition-colors duration-600 ease-[cubic-bezier(.16,1,.3,1)] text-ink" id="why-vault-go-to-moments" type="button">
     <span>
      180+ effects
     </span>
    </button>
    <button className="w-fit justify-self-start text-left type-h2 font-aeonik transition-colors duration-600 ease-[cubic-bezier(.16,1,.3,1)] text-black/20 hover:text-black/40" id="why-vault-go-to-code" type="button">
     <span>
      Code you own
     </span>
    </button>
    <button className="w-fit justify-self-start text-left type-h2 font-aeonik transition-colors duration-600 ease-[cubic-bezier(.16,1,.3,1)] text-black/20 hover:text-black/40" id="why-vault-go-to-tune" type="button">
     <span>
      Tune everything
     </span>
    </button>
   </nav>
   <div className="grid grid-cols-[minmax(0,1fr)] gap-[calc(var(--cvw)*12)] max-lg:gap-10 max-md:gap-12">
    <article className="flex flex-col gap-[calc(var(--cvw)*1.8)] max-md:gap-[calc(var(--cvw)*12)]" data-wv-panel="0">
     <div className="fadeup">
      <div className="group/moments relative aspect-[16/11] overflow-hidden bg-dark-card text-white max-md:aspect-[4/5]" data-sound-hover="off">
       <div className="absolute inset-0">
        <p className="flex h-full items-center justify-center type-label text-white/40">
         Scroll Distortion
        </p>
       </div>
       <div aria-label="Effect type" className="absolute top-6 left-1/2 z-10 flex -translate-x-1/2 gap-0.5 bg-glass p-0.5 backdrop-blur-lg" role="tablist">
        <span aria-hidden="true" className="absolute inset-y-0.5 left-0 bg-foreground transition-[transform,width] duration-[600ms] ease-[cubic-bezier(.16,1,.3,1)]">
        </span>
        <button aria-selected="true" className="relative z-1 h-8 px-3.5 type-small transition-colors duration-[600ms] ease-[cubic-bezier(.16,1,.3,1)] text-ink" id="moments-card-leaving-scroll" role="tab" type="button">
         Scroll
        </button>
        <button aria-selected="false" className="relative z-1 h-8 px-3.5 type-small transition-colors duration-[600ms] ease-[cubic-bezier(.16,1,.3,1)] text-foreground" id="moments-card-leaving-cursor" role="tab" type="button">
         Cursor
        </button>
        <button aria-selected="false" className="relative z-1 h-8 px-3.5 type-small transition-colors duration-[600ms] ease-[cubic-bezier(.16,1,.3,1)] text-foreground" id="moments-card-leaving-text" role="tab" type="button">
         Text
        </button>
       </div>
       <a className="absolute bottom-4 left-4 z-10 type-label text-foreground after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-700 after:ease-[cubic-bezier(.16,1,.3,1)] hover:after:origin-left hover:after:scale-x-100 focus-visible:after:origin-left focus-visible:after:scale-x-100" href="/effects/scroll-effects/scroll-distortion">
        Scroll Distortion
       </a>
      </div>
     </div>
     <div className="flex flex-col gap-[calc(var(--cvw)*1)] max-md:gap-[calc(var(--cvw)*3)]">
      <h3 className="type-h3">
       Every moment, already built.
      </h3>
      <p className="fadeup type-body max-w-[52ch] text-black/60" data-fadeup-delay="0.15">
       Scroll systems, cursor presence, text reveals, transitions, loaders and WebGL scenes. Preview exactly how each one behaves before it touches your project.
      </p>
     </div>
    </article>
    <article className="flex flex-col gap-[calc(var(--cvw)*1.8)] max-md:gap-[calc(var(--cvw)*12)]" data-wv-panel="1">
     <div className="fadeup">
      <div className="relative isolate overflow-hidden bg-dark-card p-3.5 text-foreground aspect-[16/11] [&amp;&gt;section]:h-full [&amp;&gt;section&gt;div]:h-full [&amp;&gt;section&gt;div&gt;div]:h-full [&amp;_.fadeup]:min-h-0! [&amp;_.fadeup]:flex-1 [&amp;_.fadeup]:overflow-hidden max-md:aspect-auto max-md:min-h-[230vw] max-md:[&amp;&gt;section]:h-auto max-md:[&amp;&gt;section&gt;div]:h-auto max-md:[&amp;&gt;section&gt;div&gt;div]:h-auto max-md:[&amp;_.fadeup]:min-h-auto! max-md:[&amp;_.fadeup]:flex-initial max-md:[&amp;_.fadeup]:overflow-visible [&amp;_[data-panel-body]]:[overflow-wrap:anywhere] [&amp;_[data-panel-body]_*]:min-w-0">
       <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-1">
        <canvas className="absolute inset-0 block size-full">
        </canvas>
        <canvas className="absolute inset-0 block size-full opacity-60 mix-blend-screen blur-[14px] saturate-[1.2]">
        </canvas>
       </div>
       <section className="relative w-full overflow-hidden text-foreground max-md:px-0 max-md:pt-0 max-md:pb-8">
        <div className="mx-auto w-full max-w-450">
         <div className="grid grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] gap-[calc(var(--cvw)*1.4)] max-md:grid-cols-1 max-md:gap-5">
          <div className="flex flex-col gap-[calc(var(--cvw)*1.4)] max-md:contents">
           <div className="overflow-hidden bg-black/40 ring-1 ring-inset ring-foreground/8 backdrop-blur-lg fadeup min-h-[calc(var(--cvw)*25)] max-md:min-h-[40vh]">
            <div className="flex h-[30px] items-center border-b border-white/6 px-3">
             <p className="font-mono text-[11px] text-light-grey">
              amazing_project
             </p>
            </div>
            <div className="px-[14px] py-3" data-panel-body="true">
             <div className="font-mono text-[12px] leading-[1.9] text-border">
              <div className="flex items-center gap-2">
               <span className="text-primary" data-terminal-key="dollar1">
                $
               </span>
               <span className="text-border" data-terminal-key="init">
               </span>
              </div>
              <div className="flex items-center gap-2">
               <svg aria-hidden="true" className="size-3.5 shrink-0 text-success opacity-0" data-tick-key="created" fill="none" viewBox="0 0 18 18">
                <path d="M3.5 9.4L7.2 13L14.8 4.8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" />
               </svg>
               <span className="text-success" data-terminal-key="created">
               </span>
              </div>
              <div className="flex items-center gap-2">
               <span className="text-primary" data-terminal-key="dollar2">
                $
               </span>
               <span className="text-border" data-terminal-key="add">
               </span>
              </div>
              <div className="flex items-center gap-2">
               <span className="text-white/0">
                •
               </span>
               <span className="text-light-grey" data-terminal-key="resolving">
               </span>
              </div>
              <div className="flex items-center gap-2">
               <svg aria-hidden="true" className="size-3.5 shrink-0 text-success opacity-0" data-tick-key="added" fill="none" viewBox="0 0 18 18">
                <path d="M3.5 9.4L7.2 13L14.8 4.8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" />
               </svg>
               <span className="text-success" data-terminal-key="added">
               </span>
              </div>
              <div className="flex items-center gap-2">
               <span className="text-white/0">
                •
               </span>
               <span className="text-light-grey" data-terminal-key="reduced">
               </span>
              </div>
              <div className="flex items-center gap-2">
               <svg aria-hidden="true" className="size-3.5 shrink-0 text-success opacity-0" data-tick-key="done" fill="none" viewBox="0 0 18 18">
                <path d="M3.5 9.4L7.2 13L14.8 4.8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" />
               </svg>
               <span className="text-success" data-terminal-key="done">
               </span>
               <span className="inline-block h-[1.15em] w-[0.45em] bg-primary opacity-0" data-terminal-key="doneCursor">
               </span>
              </div>
             </div>
            </div>
           </div>
           <div className="overflow-hidden bg-black/40 ring-1 ring-inset ring-foreground/8 backdrop-blur-lg fadeup min-h-[calc(var(--cvw)*20)] max-md:min-h-[25vh] max-md:order-last">
            <div className="flex h-[30px] items-center border-b border-white/6 px-3">
             <p className="font-mono text-[11px] text-light-grey">
              app/page.jsx
             </p>
            </div>
            <div className="px-[14px] py-3" data-panel-body="true">
             <div className="font-mono text-[12px] leading-[1.9] text-border">
              <div data-code-key="line1">
              </div>
              <div data-code-key="line2">
              </div>
              <div data-code-key="line3">
              </div>
              <div data-code-key="line4">
              </div>
              <div data-code-key="line5">
              </div>
             </div>
            </div>
           </div>
          </div>
          <div className="flex flex-col gap-[calc(var(--cvw)*1.15)] max-md:gap-5">
           <div className="overflow-hidden bg-black/40 ring-1 ring-inset ring-foreground/8 backdrop-blur-lg fadeup h-full max-md:min-h-[25vh]">
            <div className="flex h-[30px] items-center border-b border-white/6 px-3">
             <p className="font-mono text-[11px] text-light-grey">
              amazing_project / Components
             </p>
            </div>
            <div className="px-[14px] py-3" data-panel-body="true">
             <div className="space-y-[calc(var(--cvw)*0.9)] max-md:space-y-3">
              <div className="flex items-center gap-3 text-border" style={{ "paddingLeft": "0vw" } as any}>
               <svg className="size-3.5 shrink-0 text-[#3b82f6]" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                <path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H10l2 2h7.5A1.5 1.5 0 0 1 21 9.5v8A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z" />
               </svg>
               <span className="font-mono text-[12px] leading-[1.9]">
                app
               </span>
              </div>
              <div>
               <div className="relative ml-[calc(var(--cvw)*0.4)] border-l border-white/10 pl-[calc(var(--cvw)*1.2)] max-md:ml-1.5 max-md:pl-3">
                <div className="flex items-center gap-3 text-border">
                 <svg className="size-3.5 shrink-0 text-[#c084fc]" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                  <path d="M7 3.75h6l4 4v12.5H7A1.25 1.25 0 0 1 5.75 19V5A1.25 1.25 0 0 1 7 3.75z" />
                  <path d="M13 3.75V8h4.25" />
                 </svg>
                 <span className="font-mono text-[12px] leading-[1.9]">
                  page.jsx
                 </span>
                </div>
               </div>
              </div>
              <div className="flex items-center gap-3 text-border" style={{ "paddingLeft": "0vw" } as any}>
               <svg className="size-3.5 shrink-0 text-[#3b82f6]" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                <path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H10l2 2h7.5A1.5 1.5 0 0 1 21 9.5v8A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z" />
               </svg>
               <span className="font-mono text-[12px] leading-[1.9]">
                components
               </span>
              </div>
              <div>
               <div className="relative ml-[calc(var(--cvw)*0.4)] border-l border-white/10 pl-[calc(var(--cvw)*1.1)] max-md:ml-1.5 max-md:pl-4">
                <div data-file-key="effectsFolder">
                 <div className="flex items-center gap-3 text-border" style={{ "paddingLeft": "0vw" } as any}>
                  <svg className="size-3.5 shrink-0 text-[#3b82f6]" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                   <path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H10l2 2h7.5A1.5 1.5 0 0 1 21 9.5v8A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z" />
                  </svg>
                  <span className="font-mono text-[12px] leading-[1.9]">
                   effects
                  </span>
                 </div>
                </div>
                <div className="pt-[calc(var(--cvw)*0.5)] max-md:pt-1.5">
                 <div className="relative ml-[calc(var(--cvw)*0.4)] border-l border-white/10 pl-[calc(var(--cvw)*1.1)] max-md:ml-1.5 max-md:pl-4">
                  <div data-file-key="splitCanvasFolder">
                   <div className="flex items-center gap-3 text-border" style={{ "paddingLeft": "0vw" } as any}>
                    <svg className="size-3.5 shrink-0 text-[#3b82f6]" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                     <path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H10l2 2h7.5A1.5 1.5 0 0 1 21 9.5v8A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z" />
                    </svg>
                    <span className="font-mono text-[12px] leading-[1.9]">
                     split-canvas
                    </span>
                   </div>
                  </div>
                  <div className="space-y-[calc(var(--cvw)*0.4)] pt-[calc(var(--cvw)*0.5)] max-md:space-y-1.5 max-md:pl-3 max-md:pt-1.5">
                   <div className="flex items-center justify-between px-[calc(var(--cvw)*0.6)] py-[calc(var(--cvw)*0.4)] opacity-0 max-md:px-2 max-md:py-1.5 bg-success/10" data-file-key="indexRow" style={{ "paddingLeft": "calc(var(--cvw) * 0.55)" } as any}>
                    <div className="flex min-w-0 items-center gap-3">
                     <svg className="size-3.5 shrink-0 text-[#c084fc]" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                      <path d="M7 3.75h6l4 4v12.5H7A1.25 1.25 0 0 1 5.75 19V5A1.25 1.25 0 0 1 7 3.75z" />
                      <path d="M13 3.75V8h4.25" />
                     </svg>
                     <span className="truncate font-mono text-[12px] leading-[1.9] text-border">
                      index.jsx
                     </span>
                    </div>
                    <span className="px-3 py-1 font-mono text-[12px] text-success opacity-0" data-file-key="addedBadge1">
                     + Added
                    </span>
                   </div>
                   <div className="flex items-center justify-between px-[calc(var(--cvw)*0.6)] py-[calc(var(--cvw)*0.4)] opacity-0 max-md:px-2 max-md:py-1.5 bg-success/10" data-file-key="splitCanvasCompRow" style={{ "paddingLeft": "calc(var(--cvw) * 0.55)" } as any}>
                    <div className="flex min-w-0 items-center gap-3">
                     <svg className="size-3.5 shrink-0 text-[#c084fc]" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                      <path d="M7 3.75h6l4 4v12.5H7A1.25 1.25 0 0 1 5.75 19V5A1.25 1.25 0 0 1 7 3.75z" />
                      <path d="M13 3.75V8h4.25" />
                     </svg>
                     <span className="truncate font-mono text-[12px] leading-[1.9] text-border">
                      SplitCanvasComp.jsx
                     </span>
                    </div>
                    <span className="px-3 py-1 max-md:text-nowrap font-mono text-[12px] text-success opacity-0" data-file-key="addedBadge2">
                     + Added
                    </span>
                   </div>
                   <div className="flex items-center justify-between px-[calc(var(--cvw)*0.6)] py-[calc(var(--cvw)*0.4)] opacity-0 max-md:px-2 max-md:py-1.5 bg-success/10" data-file-key="contentRow" style={{ "paddingLeft": "calc(var(--cvw) * 0.55)" } as any}>
                    <div className="flex min-w-0 items-center gap-3">
                     <svg className="size-3.5 shrink-0 text-[#c084fc]" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                      <path d="M7 3.75h6l4 4v12.5H7A1.25 1.25 0 0 1 5.75 19V5A1.25 1.25 0 0 1 7 3.75z" />
                      <path d="M13 3.75V8h4.25" />
                     </svg>
                     <span className="truncate font-mono text-[12px] leading-[1.9] text-border">
                      content.js
                     </span>
                    </div>
                    <span className="px-3 py-1 font-mono text-[12px] text-success opacity-0" data-file-key="addedBadge3">
                     + Added
                    </span>
                   </div>
                  </div>
                 </div>
                </div>
               </div>
              </div>
              <div className="pt-[calc(var(--cvw)*1)] max-md:pt-3">
               <p className="font-mono text-[12px] leading-[1.9] text-light-grey">
                ui
               </p>
              </div>
             </div>
            </div>
           </div>
          </div>
         </div>
        </div>
       </section>
      </div>
     </div>
     <div className="flex flex-col gap-[calc(var(--cvw)*1)] max-md:gap-[calc(var(--cvw)*3)]">
      <h3 className="type-h3">
       One command. Real files.
      </h3>
      <p className="fadeup type-body max-w-[52ch] text-black/60" data-fadeup-delay="0.15">
       The Hyperiux CLI adds only the effect you asked for and only the files it needs. No runtime dependency on us, no lock-in. Inspect it, change it, keep it.
      </p>
     </div>
    </article>
    <article className="flex flex-col gap-[calc(var(--cvw)*1.8)] max-md:gap-[calc(var(--cvw)*12)]" data-wv-panel="2">
     <div className="fadeup">
      <div className="relative grid aspect-[16/11] grid-cols-[1.1fr_.9fr] overflow-hidden bg-black/5 text-ink max-md:aspect-[4/5] max-md:grid-cols-1 max-md:grid-rows-[auto_1fr]">
       <div className="grid place-items-center border-r border-black/10 p-6 max-md:border-r-0 max-md:border-b max-md:px-[7vw] max-md:py-[8vw]">
        <p className="type-h2 text-center">
         <span className="inline-block overflow-hidden px-[.08em] pt-[.14em] pb-[.24em] align-top -mx-[.08em] -mt-[.14em] -mb-[.24em]">
          <span className="inline-block will-change-transform">
           Tune
          </span>
         </span>
         <span className="inline-block overflow-hidden px-[.08em] pt-[.14em] pb-[.24em] align-top -mx-[.08em] -mt-[.14em] -mb-[.24em]">
          <span className="inline-block will-change-transform">
           it
          </span>
         </span>
         <span className="inline-block overflow-hidden px-[.08em] pt-[.14em] pb-[.24em] align-top -mx-[.08em] -mt-[.14em] -mb-[.24em]">
          <span className="inline-block will-change-transform">
           until
          </span>
         </span>
         <span className="inline-block overflow-hidden px-[.08em] pt-[.14em] pb-[.24em] align-top -mx-[.08em] -mt-[.14em] -mb-[.24em]">
          <span className="inline-block will-change-transform">
           it
          </span>
         </span>
         <span className="inline-block overflow-hidden px-[.08em] pt-[.14em] pb-[.24em] align-top -mx-[.08em] -mt-[.14em] -mb-[.24em]">
          <span className="inline-block will-change-transform">
           feels
          </span>
         </span>
         <span className="inline-block overflow-hidden px-[.08em] pt-[.14em] pb-[.24em] align-top -mx-[.08em] -mt-[.14em] -mb-[.24em]">
          <span className="inline-block will-change-transform">
           right.
          </span>
         </span>
        </p>
       </div>
       <div className="grid content-center gap-5 p-6">
        <label className="grid grid-cols-[1fr_auto] text-black/60 type-label">
         Duration
         
         <output className="text-ink">
          1.40
          
          s
         </output>
         <input aria-label="Duration" className="col-span-full mt-1.5 h-[calc(var(--cvw)*1.4)] w-full cursor-pointer appearance-none bg-transparent max-md:h-[calc(var(--cvw)*6)] [&amp;::-webkit-slider-runnable-track]:h-[calc(var(--cvw)*0.2)] [&amp;::-webkit-slider-runnable-track]:bg-[linear-gradient(90deg,var(--primary)_var(--fill),var(--black-20)_var(--fill))] max-md:[&amp;::-webkit-slider-runnable-track]:h-[calc(var(--cvw)*0.5)] [&amp;::-webkit-slider-thumb]:-mt-[calc(var(--cvw)*0.5)] [&amp;::-webkit-slider-thumb]:h-[calc(var(--cvw)*1.2)] [&amp;::-webkit-slider-thumb]:w-[calc(var(--cvw)*0.5)] [&amp;::-webkit-slider-thumb]:appearance-none [&amp;::-webkit-slider-thumb]:rounded-none [&amp;::-webkit-slider-thumb]:border-0 [&amp;::-webkit-slider-thumb]:bg-primary max-md:[&amp;::-webkit-slider-thumb]:-mt-[calc(var(--cvw)*2.3)] max-md:[&amp;::-webkit-slider-thumb]:h-[calc(var(--cvw)*5)] max-md:[&amp;::-webkit-slider-thumb]:w-[calc(var(--cvw)*2)] [&amp;::-moz-range-track]:h-[calc(var(--cvw)*0.2)] [&amp;::-moz-range-track]:bg-black/20 max-md:[&amp;::-moz-range-track]:h-[calc(var(--cvw)*0.5)] [&amp;::-moz-range-progress]:h-[calc(var(--cvw)*0.2)] [&amp;::-moz-range-progress]:bg-primary max-md:[&amp;::-moz-range-progress]:h-[calc(var(--cvw)*0.5)] [&amp;::-moz-range-thumb]:h-[calc(var(--cvw)*1.2)] [&amp;::-moz-range-thumb]:w-[calc(var(--cvw)*0.5)] [&amp;::-moz-range-thumb]:rounded-none [&amp;::-moz-range-thumb]:border-0 [&amp;::-moz-range-thumb]:bg-primary max-md:[&amp;::-moz-range-thumb]:h-[calc(var(--cvw)*5)] max-md:[&amp;::-moz-range-thumb]:w-[calc(var(--cvw)*2)]" data-cursor-color="ink" data-sound-click="off" data-sound-hover="off" max="3" min="0.4" step="0.05" type="range" value="1.4"/>
        </label>
        <label className="grid grid-cols-[1fr_auto] text-black/60 type-label">
         Stagger
         
         <output className="text-ink">
          0.060
          
          s
         </output>
         <input aria-label="Stagger" className="col-span-full mt-1.5 h-[calc(var(--cvw)*1.4)] w-full cursor-pointer appearance-none bg-transparent max-md:h-[calc(var(--cvw)*6)] [&amp;::-webkit-slider-runnable-track]:h-[calc(var(--cvw)*0.2)] [&amp;::-webkit-slider-runnable-track]:bg-[linear-gradient(90deg,var(--primary)_var(--fill),var(--black-20)_var(--fill))] max-md:[&amp;::-webkit-slider-runnable-track]:h-[calc(var(--cvw)*0.5)] [&amp;::-webkit-slider-thumb]:-mt-[calc(var(--cvw)*0.5)] [&amp;::-webkit-slider-thumb]:h-[calc(var(--cvw)*1.2)] [&amp;::-webkit-slider-thumb]:w-[calc(var(--cvw)*0.5)] [&amp;::-webkit-slider-thumb]:appearance-none [&amp;::-webkit-slider-thumb]:rounded-none [&amp;::-webkit-slider-thumb]:border-0 [&amp;::-webkit-slider-thumb]:bg-primary max-md:[&amp;::-webkit-slider-thumb]:-mt-[calc(var(--cvw)*2.3)] max-md:[&amp;::-webkit-slider-thumb]:h-[calc(var(--cvw)*5)] max-md:[&amp;::-webkit-slider-thumb]:w-[calc(var(--cvw)*2)] [&amp;::-moz-range-track]:h-[calc(var(--cvw)*0.2)] [&amp;::-moz-range-track]:bg-black/20 max-md:[&amp;::-moz-range-track]:h-[calc(var(--cvw)*0.5)] [&amp;::-moz-range-progress]:h-[calc(var(--cvw)*0.2)] [&amp;::-moz-range-progress]:bg-primary max-md:[&amp;::-moz-range-progress]:h-[calc(var(--cvw)*0.5)] [&amp;::-moz-range-thumb]:h-[calc(var(--cvw)*1.2)] [&amp;::-moz-range-thumb]:w-[calc(var(--cvw)*0.5)] [&amp;::-moz-range-thumb]:rounded-none [&amp;::-moz-range-thumb]:border-0 [&amp;::-moz-range-thumb]:bg-primary max-md:[&amp;::-moz-range-thumb]:h-[calc(var(--cvw)*5)] max-md:[&amp;::-moz-range-thumb]:w-[calc(var(--cvw)*2)]" data-cursor-color="ink" data-sound-click="off" data-sound-hover="off" max="0.2" min="0" step="0.005" type="range" value="0.06"/>
        </label>
        <div className="font-medium!">
         <span className="text-black/60 type-label">
          Easing
         </span>
         <div className="relative mt-2.5 flex w-fit max-w-full gap-0.5 bg-glass p-0.5 backdrop-blur-lg">
          <span aria-hidden="true" className="absolute inset-y-0.5 left-0 bg-foreground transition-[transform,width] duration-[600ms] ease-[cubic-bezier(.16,1,.3,1)]">
          </span>
          <button aria-pressed="true" className="relative z-1 h-8 px-3.5 type-small transition-colors duration-100 ease-out text-ink" data-sound-hover="off" id="tune-card-ease-expo-out" type="button">
           Expo
          </button>
          <button aria-pressed="false" className="relative z-1 h-8 px-3.5 type-small transition-colors duration-100 ease-out text-foreground" data-sound-hover="off" id="tune-card-ease-power3-inout" type="button">
           Smooth
          </button>
          <button aria-pressed="false" className="relative z-1 h-8 px-3.5 type-small transition-colors duration-100 ease-out text-foreground" data-sound-hover="off" id="tune-card-ease-back-out-1-6" type="button">
           Back
          </button>
          <button aria-pressed="false" className="relative z-1 h-8 px-3.5 type-small transition-colors duration-100 ease-out text-foreground" data-sound-hover="off" id="tune-card-ease-elastic-out-1-5" type="button">
           Elastic
          </button>
         </div>
        </div>
       </div>
      </div>
     </div>
     <div className="flex flex-col gap-[calc(var(--cvw)*1)] max-md:gap-[calc(var(--cvw)*3)]">
      <h3 className="type-h3">
       Your brand, your timing.
      </h3>
      <p className="fadeup type-body max-w-[52ch] text-black/60" data-fadeup-delay="0.15">
       Copy, layout, timing, easing, breakpoints, hover states, mobile fallbacks and reduced-motion behaviour are all yours to tune. Try it: drag the sliders.
      </p>
     </div>
    </article>
   </div>
  </div>
 </div>
</section>

  );
}
