import type { Metadata } from "next";
import { AioInnerPage } from "@/components/AioInnerPage";

export const metadata: Metadata = {
  title: "Journal & Insights | AIO — AI Integration & Operations",
  description:
    "Engineering notes on luxury conversion design, 60fps scroll choreography, and deterministic enterprise AI operations.",
};

export default function BlogPage() {
  return (
    <AioInnerPage
      badge="AIO Engineering Journal"
      title="Notes on precision UI,"
      accentWord="speed & autonomous operations."
      subtitle="Deep dives from our engineering and AI systems team on turning passive brochures into sub-second, revenue-generating operational platforms."
      primaryCta="Book Free Demo"
      sections={[
        {
          eyebrow: "Architecture • 6 Min Read",
          heading: "Why Luxury Conversion Design Demands 60 FPS Choreography",
          body: "Sluggish scripts erode buyer confidence in milliseconds. Here is how AIO structures GPU-composited GSAP timelines alongside deterministic DOM state so visual polish never taxes main-thread latency.",
          metric: "Performance Lab",
        },
        {
          eyebrow: "AI Operations • 8 Min Read",
          heading: "Eliminating Lead Decay With Sub-3-Second AI Triage",
          body: "Most high-ticket inquiries in Healthcare and Real Estate go cold within 15 minutes of form submission. Embedding grounded tool-calling agents closes the gap permanently.",
          metric: "RevOps Systems",
        },
        {
          eyebrow: "Hospitality • 5 Min Read",
          heading: "Designing Direct-Booking Experiences That Outconvert OTAs",
          body: "Combining sensory gallery motion with transparent suite comparisons and instant AI quote generation shifts bookings back to owned brand channels.",
          metric: "Hospitality UX",
        },
        {
          eyebrow: "Reliability • 7 Min Read",
          heading: "Guardrails & Escalation Handoffs for Production Customer Agents",
          body: "How AIO prevents hallucinations by grounding every agent response against verified pricing sheets, schedules, and CRM rules with instant human escalation.",
          metric: "Safety & Evals",
        },
      ]}
      highlights={[
        "Zero fluff — technical breakdowns from production client systems",
        "Practical patterns for React, Next.js, GSAP, and structured LLM tool use",
        "Downloadable architecture checklists during your discovery demo",
      ]}
    />
  );
}
