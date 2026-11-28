import type { Metadata } from "next";
import { AioInnerPage } from "@/components/AioInnerPage";

export const metadata: Metadata = {
  title: "Architecture & Docs | AIO — AI Integration & Operations",
  description:
    "Technical documentation for AIO website conversion systems, AI agent guardrails, CRM webhooks, and UI component CLI.",
};

export default function DocsIndexPage() {
  return (
    <AioInnerPage
      badge="Technical Architecture & Docs"
      title="Built cleanly in React,"
      accentWord="GSAP & grounded AI agents."
      subtitle="AIO ships clean TypeScript modules with zero black-box lock-in: ultra-fast Next.js storefronts wired into verifiable AI tool-calling workflows and CRM integrations."
      primaryCta="Book Free Demo"
      sections={[
        {
          eyebrow: "01 • Introduction",
          heading: "Full-Stack Conversion & Operations Architecture",
          body: "Learn how AIO unifies luxury front-end motion engineering with automated patient/guest/buyer triage across web chat, WhatsApp, and internal ticketing.",
          metric: "End-to-End Stack",
        },
        {
          eyebrow: "02 • Installation & Integration",
          heading: "Drop-In Web Widget & Standalone Next.js Builds",
          body: "Deploy AIO either as a complete bespoke brand website or embed our AI Agent & scheduling layer onto your existing stack in under 48 hours.",
          metric: "< 48h Staging",
        },
        {
          eyebrow: "03 • Component CLI & MCP",
          heading: "npx aio-ui add & Grounded Tool Calling",
          body: "Install modular UI motion primitives directly into your codebase and connect AI receptionists via structured webhooks to HubSpot, Zoho, LeadSquared, or custom PMS/HMS APIs.",
          metric: "Zero Vendor Lock-in",
        },
        {
          eyebrow: "04 • Dependencies & Licensing",
          heading: "GSAP, Lenis, Tailwind CSS & Client Ownership",
          body: "Built on industry-standard open runtime primitives with clear commercial IP ownership for custom client deliverables.",
          metric: "Client IP Owned",
        },
      ]}
      highlights={[
        "Sub-second first paint with GSAP ScrollTrigger + Lenis smooth scroll",
        "Strict JSON-schema validation & human escalation fallbacks on AI workflows",
        "Detailed setup playbooks delivered with every retainer onboarding",
      ]}
    />
  );
}
