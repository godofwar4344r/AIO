export const AIO_BRAND = {
  name: "AIO — AI Integration & Operations",
  shortName: "AIO",
  tagline: "AI Integration & Operations",
  domain: "aio-operations.com",
  email: "hello@aio-operations.com",
  colors: {
    black: "#0A0A0A",
    navy: "#0A1F44",
    crimson: "#7A0B1B",
    gold: "#C9A227",
    goldBright: "#E3BE49",
    ivory: "#FAF6F1",
    ink: "#1F2937",
  },
  verticals: [
    "Hospitals & Healthcare",
    "Hotels & Hospitality",
    "Real Estate Developers",
    "Educational Institutions",
  ],
  logos: {
    darkLockup: "/brand/aio-lockup-dark.png",
    lightLockup: "/brand/aio-lockup-light.png",
    darkMonogram: "/brand/aio-monogram-dark.png",
    lightMonogram: "/brand/aio-monogram-light.png",
    dpRing: "/brand/aio-dp-ring.png",
    dpDark: "/brand/aio-dp-dark.png",
    dpNavy: "/brand/aio-dp-navy.png",
  },
} as const;

export function triggerDemoModal(planOrContext?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("aio:open-demo", { detail: { context: planOrContext || "Book Free Demo" } })
  );
}

export function triggerBotDrawer(sector?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("aio:open-bot", { detail: { sector: sector || "Hospitals" } })
  );
}

export function triggerEasterEgg() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("aio:open-easter-egg"));
}
