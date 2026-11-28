import type { Metadata } from "next";
import { AioInnerPage } from "@/components/AioInnerPage";

const DOC_TOPICS: Record<
  string,
  { badge: string; title: string; accent: string; subtitle: string; summary: string; detail: string }
> = {
  installation: {
    badge: "Docs • Installation",
    title: "Fast integration with",
    accent: "Next.js & existing sites.",
    subtitle:
      "Deploy AIO as a full flagship redesign or attach our lightweight AI Operations layer without disrupting active campaigns.",
    summary: "Environment & Dependencies",
    detail:
      "Requires React 18+, Next.js App Router, Tailwind CSS, GSAP 3, and Lenis. Our engineering team handles repository setup, staging previews, and DNS cutover.",
  },
  cli: {
    badge: "Docs • AIO UI CLI",
    title: "Source-owned components via",
    accent: "npx aio-ui add.",
    subtitle:
      "Every interactive component is copied directly into your repository as clean, editable TypeScript with zero obfuscated NPM runtime dependencies.",
    summary: "Modular Registry Access",
    detail:
      "Run `npx aio-ui add <component-slug>` to scaffold animation components, Tailwind tokens, and TypeScript props straight into `components/aio/`.",
  },
  mcp: {
    badge: "Docs • Agent & Webhook Protocol",
    title: "Structured tool-calling for",
    accent: "calendars & CRMs.",
    subtitle:
      "Connect your AI receptionist directly to verified availability slots, inventory tables, and CRM pipelines with deterministic schema guarantees.",
    summary: "Real-Time Tool Bridge",
    detail:
      "Supports bidirectional webhooks for Google Calendar, Calendly, Zoho CRM, HubSpot, LeadSquared, and hospital/hotel booking endpoints.",
  },
  dependencies: {
    badge: "Docs • Stack & Dependencies",
    title: "Engineered on proven",
    accent: "60 FPS primitives.",
    subtitle:
      "Zero bloat libraries. Only hardware-accelerated compositing, Lenis smooth wheel physics, and cleanly isolated WebGL shaders.",
    summary: "Runtime Footprint",
    detail:
      "Core runtime combines Next.js 16, GSAP + ScrollTrigger, Lenis, Lucide icons, and optional Canvas/WebGL layers tuned to respect prefers-reduced-motion.",
  },
  license: {
    badge: "Docs • Commercial Licensing",
    title: "Clear commercial terms &",
    accent: "source ownership.",
    subtitle:
      "Organizations deploying AIO receive full commercial rights to custom websites, copy, and workflow configurations built under active engagements.",
    summary: "Enterprise Rights",
    detail:
      "Client-specific builds, brand UI systems, and prompt workflows belong to the commissioning business upon milestone completion.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = DOC_TOPICS[slug];
  return {
    title: `${topic ? topic.badge : "Documentation"} | AIO — AI Integration & Operations`,
  };
}

export default async function DocSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cleanTitle = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  const topic = DOC_TOPICS[slug] ?? {
    badge: `Docs • ${cleanTitle}`,
    title: "Technical specification:",
    accent: cleanTitle,
    subtitle: "Implementation reference and best practices for deploying AIO web systems and AI workflows.",
    summary: "Production Reference",
    detail: `Detailed architecture notes for ${cleanTitle} are included in your client onboarding pack and walkthrough demo.`,
  };

  return (
    <AioInnerPage
      badge={topic.badge}
      title={topic.title}
      accentWord={topic.accent}
      subtitle={topic.subtitle}
      primaryCta="Book Free Demo"
      sections={[
        {
          eyebrow: "Overview",
          heading: topic.summary,
          body: topic.detail,
          metric: "Production Spec",
        },
        {
          eyebrow: "Implementation Support",
          heading: "Guided Rollout With AIO Engineers",
          body: "Instead of leaving your team to configure complex automation alone, every retainer includes hands-on architecture wiring, QA, and performance tuning.",
          metric: "Done-With-You / For-You",
        },
      ]}
      highlights={[
        "Zero black-box vendor lock-in — clean TypeScript & documented webhooks",
        "Tested across desktop & mobile Safari, Chrome, and Edge",
        "Request live walkthrough via Book Free Demo",
      ]}
    />
  );
}
