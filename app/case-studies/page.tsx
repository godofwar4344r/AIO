import type { Metadata } from "next";
import { AioInnerPage } from "@/components/AioInnerPage";

export const metadata: Metadata = {
  title: "Case Studies | AIO — AI Integration & Operations",
  description:
    "Explore how Hospitals, Luxury Hotels, Real Estate Developers, and Educational Institutions deploy AIO conversion web systems and 24/7 AI agents.",
};

export default function CaseStudiesPage() {
  return (
    <AioInnerPage
      badge="Proven Vertical Blueprints"
      title="Engineered for high-stakes"
      accentWord="patient, guest & buyer funnels."
      subtitle="AIO replaces disconnected brochure sites and missed inquiry desks with luxury conversion architecture backed by domain-trained 24/7 AI receptionists and automated CRM routing."
      primaryCta="Book Free Demo"
      sections={[
        {
          eyebrow: "01 • Hospitals & Multi-Specialty Clinics",
          heading: "Autonomous Patient Triage & Appointment Capture",
          body: "Replaces multi-page clinic directories with sub-second doctor finder experiences and HIPAA-conscious WhatsApp/web triage bots that book OPD slots and answer insurance FAQs round the clock.",
          metric: "24/7 Instant Triage",
        },
        {
          eyebrow: "02 • Luxury Hotels & Hospitality Groups",
          heading: "Direct Booking Engine & Concierge AI",
          body: "Reduces OTA commission dependency with tactile suite showcase galleries and a multilingual AI concierge handling room quotes, banquet inquiries, and late-check-in scheduling automatically.",
          metric: "Direct Booking Lift",
        },
        {
          eyebrow: "03 • Tier-1 Real Estate Developers",
          heading: "Site-Visit Qualification & Tower Walkthroughs",
          body: "Pairs scroll-choreographed masterplan reveals with an AI sales specialist that pre-qualifies budget, BHK configuration, and preferred possession timelines before pushing leads into Salesforce or HubSpot.",
          metric: "Zero Dropped Inquiries",
        },
        {
          eyebrow: "04 • Universities & Educational Institutions",
          heading: "Admissions Counselor Bot & Campus Tour Funnel",
          body: "Guides prospective students and parents through scholarship eligibility, fee schedules, and program curricula while automating counseling slot reminders and document collection.",
          metric: "Automated Counseling",
        },
      ]}
      highlights={[
        "Custom Next.js + GSAP storefront tuned for Core Web Vitals",
        "Domain-trained AI agent embedded on Web, WhatsApp, and CRM",
        "Zero-handoff calendar & lead routing across sales/front-desk teams",
        "Live conversion & bot resolution telemetry dashboards",
      ]}
    />
  );
}
