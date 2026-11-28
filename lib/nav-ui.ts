import { gsap } from "gsap";
import { MENUS, type MenuKey, type MenuItem } from "./nav-data";

const GLYPHS = "$#&*@!_-./|<>0123456789";
const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
const PANEL_CLOSED = "inset(0% 0% 100% 0%)";
const PANEL_OPEN = "inset(0% 0% 0% 0%)";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function splitTextHtml(label: string) {
  const chars = Array.from(label)
    .map(
      (ch) =>
        `<span class="inline-block transition-colors duration-200 ease-out motion-reduce:transition-none">${ch === " " ? " " : escapeHtml(ch)}</span>`
    )
    .join("");
  return `<span class="relative block"><span aria-hidden="true" class="invisible whitespace-pre">${escapeHtml(
    label
  )}</span><span aria-hidden="true" class="absolute inset-0 whitespace-pre">${chars}</span><span class="sr-only">${escapeHtml(
    label
  )}</span></span>`;
}

function itemLinkHtml(item: MenuItem) {
  return `<a class="group flex items-center font-medium gap-[calc(var(--cvw)*0.8)] text-nowrap transition-colors duration-300 motion-reduce:transition-none [--link-flash:var(--primary)] [--link-pre:var(--primary)] relative isolate px-[calc(var(--hx-vw,1vw)*0.8)] py-[calc(var(--hx-vw,1vw)*0.6)] text18 leading-[1.15] text-white/75 hover:text-foreground" href="${escapeHtml(
    item.href
  )}"><span aria-hidden="true" class="mask-center mask-contain mask-no-repeat block shrink-0 bg-current size-[calc(var(--hx-vw,1vw)*1.2)] text-white transition-colors duration-300 group-hover:text-primary motion-reduce:transition-none" style="mask-image:url(&quot;${escapeHtml(
    item.icon
  )}&quot;);-webkit-mask-image:url(&quot;${escapeHtml(
    item.icon
  )}&quot;)"></span>${splitTextHtml(
    item.label
  )}<span aria-hidden="true" class="absolute inset-0 -z-10 origin-top scale-y-0 bg-white/6 transition-transform duration-300 ease-out group-hover:scale-y-100 motion-reduce:transition-none"></span></a>`;
}

function buildPanel(key: MenuKey) {
  const wrap = document.createElement("div");
  wrap.className =
    "pointer-events-none absolute top-[85%] right-[calc(var(--hx-vw,1vw)*3)] left-[calc(var(--hx-vw,1vw)*3)] flex justify-center";
  wrap.dataset.hxNavPanelWrap = "true";

  const panel = document.createElement("div");
  panel.className =
    "pointer-events-auto w-max max-w-full border border-white/10 bg-background/60 backdrop-blur-lg will-change-[clip-path,transform]";
  panel.dataset.hxNavPanel = "true";

  const inner = document.createElement("div");
  inner.className = "flex min-h-[calc(var(--hx-vw,1vw)*19)] w-full";
  panel.appendChild(inner);

  MENUS[key].forEach((column, index) => {
    const col = document.createElement("div");
    col.className = "relative w-[calc(var(--hx-vw,1vw)*23)] shrink-0";

    if (index > 0) {
      const sep = document.createElement("span");
      sep.dataset.navSep = "true";
      sep.setAttribute("aria-hidden", "true");
      sep.className =
        "pointer-events-none absolute inset-y-0 left-0 w-px origin-top bg-white/12";
      col.appendChild(sep);
    }

    const head = document.createElement("p");
    head.dataset.navHead = "true";
    head.className =
      "border-b border-white/10 bg-white/2 px-[calc(var(--hx-vw,1vw)*1.5)] py-[calc(var(--hx-vw,1vw)*0.9)] text18 flex items-center gap-[calc(var(--hx-vw,1vw)*1)] text-white capitalize";
    head.innerHTML = `<span class="size-[calc(var(--hx-vw,1vw)*.6)] font-avenir bg-primary inline-block"></span>${escapeHtml(
      column.title
    )}`;
    col.appendChild(head);

    const items = document.createElement("div");
    items.className =
      "flex flex-col px-[calc(var(--hx-vw,1vw)*0.8)] py-[calc(var(--hx-vw,1vw)*0.9)]";
    column.items.forEach((item) => {
      const row = document.createElement("div");
      row.dataset.navItem = "true";
      row.innerHTML = itemLinkHtml(item);
      items.appendChild(row);
    });
    col.appendChild(items);
    inner.appendChild(col);
  });

  wrap.appendChild(panel);
  return { wrap, panel, inner };
}

/** The live site's per-character scramble reveal for navigation links. */
function bindScramble(link: HTMLElement) {
  if (link.dataset.hxScramble === "1") return;
  const label = link.querySelector<HTMLElement>(
    ':scope > span.relative.block > span[aria-hidden="true"].invisible'
  );
  const charsHost = link.querySelector<HTMLElement>(
    ':scope > span.relative.block > span[aria-hidden="true"].absolute.inset-0'
  );
  if (!label || !charsHost) return;
  link.dataset.hxScramble = "1";
  const text = label.textContent || "";
  const chars = Array.from(charsHost.children) as HTMLElement[];
  if (!chars.length) return;

  let raf = 0;
  let active = false;

  const reset = () => {
    chars.forEach((el, i) => {
      el.textContent = text[i] ?? "";
      el.style.color = "";
      el.style.opacity = "";
      el.style.width = "";
      el.style.textAlign = "";
      el.style.overflow = "";
    });
  };

  const run = () => {
    if (active) return;
    active = true;
    cancelAnimationFrame(raf);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const pre = (Math.max(1, Math.min(6, Math.ceil(chars.length / 2))) / chars.length) * 350;
    const state = new Array(chars.length).fill(0);
    chars.forEach((el, i) => {
      el.textContent = text[i] ?? "";
      el.style.color = "";
      el.style.opacity = "0";
    });
    chars.forEach((el) => {
      const width = el.offsetWidth;
      el.style.width = `${width}px`;
      el.style.textAlign = "center";
      el.style.overflow = "hidden";
    });

    const started = performance.now();
    let previous = started;
    const tick = (now: number) => {
      const elapsed = now - started;
      const factor = (now - previous) / 50;
      previous = now;
      let pending = false;
      chars.forEach((el, i) => {
        const threshold = 40 + ((i + 1) / chars.length) * 350;
        const target = text[i] ?? "";
        if (elapsed < threshold - pre) {
          pending = true;
          return;
        }
        if (elapsed < threshold) {
          pending = true;
          if (state[i] === 0) {
            state[i] = 1;
            el.style.opacity = "1";
            el.style.color = "var(--link-pre)";
            if (target !== " ") el.textContent = glyph();
            return;
          }
          if (target !== " " && Math.random() < factor) el.textContent = glyph();
          return;
        }
        if (state[i] !== 2) {
          state[i] = 2;
          el.style.opacity = "1";
          el.textContent = target;
        }
        if (elapsed - threshold < 90) {
          pending = true;
          el.style.color = "var(--link-flash)";
        } else {
          el.style.color = "";
        }
      });
      if (pending) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  };

  const stop = () => {
    active = false;
    cancelAnimationFrame(raf);
    reset();
  };

  const enter = () => run();
  link.addEventListener("pointerenter", enter);
  link.addEventListener("focus", enter);
  link.addEventListener("pointerleave", stop);
  link.addEventListener("blur", stop);
}

function fillMobileSection(container: HTMLElement, key: MenuKey) {
  if (container.dataset.hxFilled === "1") return;
  container.dataset.hxFilled = "1";
  MENUS[key].forEach((column) => {
    const group = document.createElement("div");
    group.className = " last:mb-0";
    const list = document.createElement("div");
    list.className = "mt-[0.9vw] max-md:mt-[1.5vw] flex flex-col";
    column.items.forEach((item) => {
      const link = document.createElement("a");
      link.className =
        "flex items-center gap-[1.4vw] max-md:gap-[3vw] py-[1.2vw] max-md:py-[2.6vw] text-[2vw] max-md:text-[4vw] text-white/75 active:text-primary";
      link.href = item.href;
      link.innerHTML = `<span aria-hidden="true" class="mask-center mask-contain mask-no-repeat block shrink-0 bg-current size-[2vw] max-md:size-[4.5vw] text-light-grey" style="mask-image:url(&quot;${escapeHtml(
        item.icon
      )}&quot;);-webkit-mask-image:url(&quot;${escapeHtml(
        item.icon
      )}&quot;)"></span>${escapeHtml(item.label)}`;
      list.appendChild(link);
    });
    group.appendChild(list);
    container.appendChild(group);
  });
}

/**
 * Desktop mega-menu, character scramble, mobile drawer and mobile submenus.
 * Mirrors the GSAP timelines used by the production site.
 */
export function initNavUi(root: HTMLElement, lenis: { stop: () => void; start: () => void }) {
  const cleanups: Array<() => void> = [];
  const nav = root.querySelector<HTMLElement>("nav[data-site-header]");
  const mobileHeader = root.querySelector<HTMLElement>("div[data-site-header]");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (nav) {
    const triggers: Record<MenuKey, HTMLElement | null> = {
      categories: nav.querySelector<HTMLElement>('a[href="/effects"]'),
      docs: nav.querySelector<HTMLElement>('a[href="/docs"]'),
    };
    const menuLinks = Array.from(nav.querySelectorAll<HTMLElement>("a"));
    menuLinks.forEach((link) => {
      bindScramble(link);
    });

    let activeKey: MenuKey | null = null;
    let wrap: HTMLElement | null = null;
    let timeline: gsap.core.Timeline | null = null;

    const plusOf = (key: MenuKey) => {
      const link = triggers[key];
      return link?.querySelector<HTMLElement>(".lucide-plus")?.parentElement ?? null;
    };

    const clearPanel = () => {
      wrap?.remove();
      wrap = null;
    };

    const closePanel = (instant = false) => {
      if (!wrap) return;
      const panel = wrap.querySelector<HTMLElement>("[data-hx-nav-panel]");
      const heads = wrap.querySelectorAll<HTMLElement>("[data-nav-head]");
      const items = wrap.querySelectorAll<HTMLElement>("[data-nav-item]");
      timeline?.kill();
      const closingWrap = wrap;
      activeKey = null;
      if (triggers.categories) plusOf("categories")?.classList.remove("rotate-180");
      if (triggers.docs) plusOf("docs")?.classList.remove("rotate-180");
      wrap = null;
      if (!panel) {
        closingWrap.remove();
        return;
      }
      if (instant || reduced) {
        gsap.to(panel, { opacity: 0, duration: 0.15, onComplete: () => closingWrap.remove() });
        return;
      }
      timeline = gsap
        .timeline({ onComplete: () => closingWrap.remove() })
        .to(
          items,
          {
            opacity: 0,
            y: 8,
            duration: 0.18,
            ease: "power2.in",
            stagger: { each: 0.012, from: "end" },
          },
          0
        )
        .to(heads, { opacity: 0, duration: 0.15, ease: "power2.in" }, 0)
        .to(panel, { clipPath: PANEL_CLOSED, y: -6, duration: 0.34, ease: "power3.inOut" }, 0.06);
    };

    const openPanel = (key: MenuKey) => {
      if (activeKey === key && wrap) return;
      const switching = !!wrap;
      let oldWidth = 0;
      if (switching) {
        const oldPanel = wrap?.querySelector<HTMLElement>("[data-hx-nav-panel]");
        if (oldPanel) oldWidth = oldPanel.getBoundingClientRect().width;
      }
      timeline?.kill();
      clearPanel();

      const built = buildPanel(key);
      wrap = built.wrap;
      nav.appendChild(wrap);
      const { panel, inner } = built;
      const heads = wrap.querySelectorAll<HTMLElement>("[data-nav-head]");
      const seps = wrap.querySelectorAll<HTMLElement>("[data-nav-sep]");
      const items = wrap.querySelectorAll<HTMLElement>("[data-nav-item]");
      Array.from(wrap.querySelectorAll<HTMLElement>("a")).forEach((link) => bindScramble(link));

      const newWidth = panel.getBoundingClientRect().width;
      activeKey = key;
      plusOf(key)?.classList.add("rotate-180");

      if (reduced) {
        gsap.set(panel, { clipPath: PANEL_OPEN, y: 0, opacity: 1 });
        gsap.set([...Array.from(heads), ...Array.from(items)], { opacity: 1, y: 0 });
        gsap.set(Array.from(seps), { scaleY: 1 });
        return;
      }

      if (switching && oldWidth > 0 && Math.abs(oldWidth - newWidth) > 1) {
        const scale = oldWidth / newWidth;
        const apply = () => {
          gsap.set(panel, { scaleX: scale });
          gsap.set(inner, { scaleX: 1 / scale });
        };
        apply();
        timeline = gsap
          .timeline()
          .to(
            { scale },
            {
              scale: 1,
              duration: 0.36,
              ease: "power3.out",
              onUpdate() {
                gsap.set(panel, { scaleX: this.targets()[0].scale });
                gsap.set(inner, { scaleX: 1 / this.targets()[0].scale });
              },
            },
            0
          )
          .fromTo(
            heads,
            { opacity: 0, y: -8 },
            { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.06, clearProps: "opacity,transform" },
            0.02
          )
          .fromTo(
            items,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.03, clearProps: "opacity,transform" },
            0.06
          )
          .fromTo(
            seps,
            { scaleY: 0 },
            { scaleY: 1, duration: 0.4, ease: "power3.out", stagger: 0.06 },
            0
          );
        gsap.set(panel, { clipPath: PANEL_OPEN, y: 0, opacity: 1 });
        return;
      }

      gsap.set(panel, { clipPath: PANEL_CLOSED, y: -10, opacity: 1 });
      timeline = gsap
        .timeline()
        .to(panel, { clipPath: PANEL_OPEN, y: 0, duration: 0.55, ease: "power3.inOut" }, 0)
        .fromTo(
          seps,
          { scaleY: 0 },
          { scaleY: 1, duration: 0.5, ease: "power3.out", stagger: 0.06 },
          0.12
        )
        .fromTo(
          heads,
          { opacity: 0, y: -8 },
          { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.06, clearProps: "opacity,transform" },
          0.16
        )
        .fromTo(
          items,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.03, clearProps: "opacity,transform" },
          0.22
        );
    };

    (Object.keys(triggers) as MenuKey[]).forEach((key) => {
      const trigger = triggers[key];
      if (!trigger) return;
      const enter = () => openPanel(key);
      trigger.addEventListener("pointerenter", enter);
      trigger.addEventListener("focus", enter);
      cleanups.push(() => {
        trigger.removeEventListener("pointerenter", enter);
        trigger.removeEventListener("focus", enter);
      });
    });

    menuLinks.forEach((link) => {
      if (link === triggers.categories || link === triggers.docs) return;
      const enter = () => closePanel();
      link.addEventListener("pointerenter", enter);
      cleanups.push(() => link.removeEventListener("pointerenter", enter));
    });

    const navLeave = () => closePanel();
    nav.addEventListener("pointerleave", navLeave);
    cleanups.push(() => nav.removeEventListener("pointerleave", navLeave));

    const outsideDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (wrap && target && !nav.contains(target)) closePanel();
    };
    document.addEventListener("pointerdown", outsideDown);
    cleanups.push(() => document.removeEventListener("pointerdown", outsideDown));

    cleanups.push(() => {
      timeline?.kill();
      wrap?.remove();
    });
  }

  // ---------------------------------------------------------------
  // Mobile navigation drawer
  // ---------------------------------------------------------------
  const openButton = root.querySelector<HTMLElement>("#navbar-mobile-open-menu");
  const mobileMenu = Array.from(root.querySelectorAll<HTMLElement>("div")).find((el) =>
    el.className.toString().includes("z-990")
  );
  if (openButton && mobileMenu) {
    const rows = Array.from(mobileMenu.querySelectorAll<HTMLElement>("[data-mobile-row]"));
    const barSpans = Array.from(openButton.querySelectorAll<HTMLElement>("span[aria-hidden='true']"));
    let open = false;
    let drawerTl: gsap.core.Timeline | null = null;
    let section: MenuKey | null = null;

    gsap.set(mobileMenu, { autoAlpha: 0, clipPath: PANEL_CLOSED });

    const sectionButton = (key: MenuKey) =>
      root.querySelector<HTMLElement>(
        key === "categories" ? "#navbar-mobile-section-categories" : "#navbar-mobile-section-docs"
      );
    const sectionPanel = (key: MenuKey) => {
      const button = sectionButton(key);
      const row = button?.closest<HTMLElement>("[data-mobile-row]");
      return row?.querySelector<HTMLElement>(":scope > div.h-0") ?? null;
    };

    const setSection = (key: MenuKey, nextOpen: boolean) => {
      const button = sectionButton(key);
      const panel = sectionPanel(key);
      if (!button || !panel) return;
      const inner = panel.firstElementChild as HTMLElement | null;
      if (nextOpen && inner) fillMobileSection(inner, key);
      button.setAttribute("aria-expanded", String(nextOpen));
      button.setAttribute(
        "aria-label",
        `${nextOpen ? "Collapse" : "Expand"} ${key === "categories" ? "Effects" : "Docs"}`
      );
      const plus = button.querySelector<HTMLElement>("div > span:nth-child(2)");
      if (plus) {
        plus.classList.toggle("rotate-180", nextOpen);
        plus.classList.toggle("rotate-90", !nextOpen);
      }
      panel.style.overflow = "hidden";
      if (nextOpen) {
        gsap.set(panel, { opacity: 1 });
        gsap.to(panel, {
          height: panel.scrollHeight,
          opacity: 1,
          duration: reduced ? 0 : 0.4,
          ease: "power3.out",
          onComplete: () => gsap.set(panel, { height: "auto" }),
        });
      } else {
        gsap.to(panel, {
          height: 0,
          opacity: 0,
          duration: reduced ? 0 : 0.3,
          ease: "power2.inOut",
        });
      }
    };

    const setDrawer = (next: boolean) => {
      if (open === next) return;
      open = next;
      drawerTl?.kill();
      openButton.setAttribute("aria-label", next ? "Close menu" : "Open menu");
      openButton.setAttribute("aria-expanded", String(next));
      barSpans.forEach((span, i) => {
        span.classList.toggle("rotate-45", next && i === 0);
        span.classList.toggle("-rotate-45", next && i === 1);
        span.classList.toggle("translate-y-[-0.6vw]", !next && i === 0);
        span.classList.toggle("translate-y-[0.6vw]", !next && i === 1);
        span.classList.toggle("max-md:-translate-y-[1.2vw]", !next && i === 0);
        span.classList.toggle("max-md:translate-y-[1.2vw]", !next && i === 1);
      });

      if (next) {
        document.body.style.overflow = "hidden";
        lenis.stop();
        gsap.set(mobileMenu, { autoAlpha: 1, visibility: "visible" });
        if (reduced) {
          gsap.set(mobileMenu, { clipPath: PANEL_OPEN, opacity: 1 });
          gsap.set(rows, { opacity: 1, y: 0 });
          return;
        }
        drawerTl = gsap
          .timeline()
          .fromTo(mobileMenu, { clipPath: PANEL_CLOSED }, { clipPath: PANEL_OPEN, duration: 0.5, ease: "power3.inOut" }, 0)
          .fromTo(
            rows,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.05, clearProps: "opacity,transform" },
            0.18
          );
      } else {
        document.body.style.overflow = "";
        lenis.start();
        if (reduced) {
          gsap.set(mobileMenu, { autoAlpha: 0 });
          return;
        }
        drawerTl = gsap
          .timeline({
            onComplete: () => {
              gsap.set(mobileMenu, { autoAlpha: 0 });
            },
          })
          .to(
            rows,
            {
              opacity: 0,
              y: 12,
              duration: 0.2,
              ease: "power2.in",
              stagger: { each: 0.02, from: "end" },
            },
            0
          )
          .to(mobileMenu, { clipPath: PANEL_CLOSED, duration: 0.38, ease: "power3.inOut" }, 0.06)
          .set(mobileMenu, { autoAlpha: 0 });
      }
    };

    const toggleButton = () => setDrawer(!open);
    openButton.addEventListener("click", toggleButton);
    cleanups.push(() => openButton.removeEventListener("click", toggleButton));

    (["categories", "docs"] as MenuKey[]).forEach((key) => {
      const button = sectionButton(key);
      if (!button) return;
      const toggle = () => {
        const next = section !== key;
        const previous = section;
        if (previous && previous !== key) setSection(previous, false);
        section = next ? key : null;
        setSection(key, next);
      };
      button.addEventListener("click", toggle);
      cleanups.push(() => button.removeEventListener("click", toggle));
    });

    const menuClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest?.("a");
      if (link) setDrawer(false);
    };
    mobileMenu.addEventListener("click", menuClick);
    cleanups.push(() => mobileMenu.removeEventListener("click", menuClick));

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) setDrawer(false);
    };
    document.addEventListener("keydown", onKey);
    cleanups.push(() => document.removeEventListener("keydown", onKey));

    const onResize = () => {
      if (window.innerWidth >= 1024 && open) setDrawer(false);
    };
    window.addEventListener("resize", onResize);
    cleanups.push(() => window.removeEventListener("resize", onResize));

    cleanups.push(() => {
      drawerTl?.kill();
      document.body.style.overflow = "";
    });
  }

  // Mobile header starts visible; the shared scroll handler hides both bars.
  if (mobileHeader) {
    gsap.set(mobileHeader, { y: 0, autoAlpha: 1 });
  }

  return () => cleanups.forEach((fn) => fn());
}

/** The cookie notice that fades in on the first scroll. */
export function initCookieNotice() {
  const key = "aio_cookie_notice_acknowledged";
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(key);
  } catch {
    stored = null;
  }
  if (stored === "1") return () => {};

  const host = document.createElement("div");
  host.innerHTML = `<div role="dialog" aria-label="Cookie notice" aria-hidden="true" class="pointer-events-none invisible translate-y-[1.5vw] opacity-0 max-md:translate-y-[5vw] transition-[opacity,translate,visibility] duration-1000 ease-out motion-reduce:transition-none fixed bottom-[1.5vw] left-1/2 z-9000 flex w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-[1.5vw] border border-white/10 bg-background p-[0.5vw] font-avenir shadow-float max-lg:bottom-[3vw] max-lg:gap-[4vw] max-lg:py-[2vw] max-lg:pr-[2vw] max-lg:pl-[2.4vw] max-md:bottom-[4vw] max-md:w-[calc(100vw-8vw)] max-md:gap-[5vw] max-md:py-[4vw] max-md:pr-[4vw] max-md:pl-[5vw]"><p class="text-[1vw] leading-snug text-white/75 max-lg:text-[1.9vw] max-md:text-[3.6vw]">This website uses cookies. <a class="text-white underline underline-offset-2 transition-colors hover:text-primary" href="/legal/privacy-policy">Learn More</a></p><button id="cookie-consent-nudge-ok" type="button" class="shrink-0 cursor-pointer bg-black px-[0.8vw] py-[0.4vw] text-[0.9vw] text-white/75 border border-white/25 duration-300 transition-colors hover:bg-primary max-lg:px-[2.6vw] max-lg:py-[1.2vw] max-lg:text-[1.7vw] max-md:px-[5vw] max-md:py-[2.4vw] max-md:text-[3.4vw]">OK</button></div>`;
  const notice = host.firstElementChild as HTMLElement;
  document.body.appendChild(notice);
  let shown = false;

  const show = () => {
    if (shown) return;
    shown = true;
    notice.setAttribute("aria-hidden", "false");
    notice.classList.remove("pointer-events-none", "invisible", "translate-y-[1.5vw]", "opacity-0", "max-md:translate-y-[5vw]");
    notice.classList.add("visible", "translate-y-0", "opacity-100");
  };
  const onScroll = () => {
    if (window.scrollY < 40) return;
    if (document.documentElement.hasAttribute("data-hx-loader")) return;
    show();
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("scroll", onScroll, { passive: true });

  const button = notice.querySelector<HTMLElement>("#cookie-consent-nudge-ok");
  const dismiss = () => {
    try {
      localStorage.setItem(key, "1");
    } catch {}
    notice.classList.remove("visible", "translate-y-0", "opacity-100");
    notice.classList.add("pointer-events-none", "invisible", "opacity-0");
    window.setTimeout(() => notice.remove(), 1100);
  };
  button?.addEventListener("click", dismiss);

  return () => {
    window.removeEventListener("scroll", onScroll);
    document.removeEventListener("scroll", onScroll);
    button?.removeEventListener("click", dismiss);
    notice.remove();
  };
}
