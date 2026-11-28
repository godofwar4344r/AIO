import type { Metadata } from "next";
import { AioInnerPage } from "@/components/AioInnerPage";

export const metadata: Metadata = {
  title: "Vertical Templates | AIO — AI Integration & Operations",
  description:
    "Industry-calibrated website architectures and AI receptionist workflows ready to customize for Hospitals, Hotels, Real Estate, and Education.",
};

export default function TemplatesPage() {
  return (
    <AioInnerPage
      badge="Vertical Starter Systems"
      title="Battle-tested conversion flows"
      accentWord="tailored to your sector."
      subtitle="Every AIO deployment begins with an industry-calibrated conversion kit — combining high-trust visual hierarchy, interactive motion components, and pre-trained AI intents."
      primaryCta="Let's Get Started"
      sections={[
        {
          eyebrow: "Medical & Clinical Kit",
          heading: "Patient Triage & Specialty Doctor Finder",
          body: "Fast department filtering, consultant credentials, insurance panel checker, and emergency callback AI widget designed around clarity and patient trust.",
          metric: "Hospital Ready",
        },
        {
          eyebrow: "Hospitality & Resorts Kit",
          heading: "Suite Showcase & Direct Booking Concierge",
          body: "Full-bleed visual storytelling paired with direct room availability queries, wedding/MICE venue calculators, and multilingual guest messaging.",
          metric: "Hospitality Ready",
        },
        {
          eyebrow: "Real Estate & Township Kit",
          heading: "Tower Inventory & AI Site-Visit Scheduler",
          body: "Interactive floor-plan reveals, RERA compliance badge bar, EMI estimator, and automated WhatsApp brochure delivery upon qualification.",
          metric: "Real Estate Ready",
        },
        {
          eyebrow: "Higher Ed & K-12 Kit",
          heading: "Admissions Funnel & Scholarship Assistant",
          body: "Streamlined program discovery, campus gallery carousels, and an AI counselor that answers fee, placement, and hostel questions instantly.",
          metric: "Education Ready",
        },
      ]}
      highlights={[
        "Built on Next.js App Router, Tailwind CSS, GSAP, and Lenis",
        "Includes responsive mobile drawer, keyboard navigation, and accessible dialogs",
        "Pre-wired with webhook endpoints for CRM and calendar automation",
      ]}
    />
  );
}
