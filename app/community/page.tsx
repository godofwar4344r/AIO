import type { Metadata } from "next";
import { AioInnerPage } from "@/components/AioInnerPage";

export const metadata: Metadata = {
  title: "Operator Network | AIO — AI Integration & Operations",
  description:
    "Connect with AIO engineering leads, inspect live automation patterns, and test industry AI receptionists.",
};

export default function CommunityPage() {
  return (
    <AioInnerPage
      badge="AIO Operator Network"
      title="Collaborate directly with"
      accentWord="our systems architects."
      subtitle="Explore live interactive components, benchmark vertical AI workflows, or schedule a working session with the team building AIO client deployments."
      primaryCta="Book Free Demo"
      sections={[
        {
          eyebrow: "Interactive Lab",
          heading: "185+ Production UI & Motion Primitives",
          body: "Browse our full component showcase — from magnetic cursors and split-wipe headlines to 3D WebGL surfaces and tactile accordion modules used across AIO web builds.",
          metric: "Open Showcase",
        },
        {
          eyebrow: "Live AI Bot Sandbox",
          heading: "Test Multi-Vertical Receptionist Prompts Live",
          body: "Click 'Test Live AI Bot' in the header anytime to simulate Hospitals, Luxury Hotels, Real Estate, and Education lead capture conversations.",
          metric: "4 Vertical Presets",
        },
        {
          eyebrow: "Partner Advisory",
          heading: "Direct Engineering Channels & Weekly Office Hours",
          body: "Active Growth and Enterprise clients receive dedicated Slack/WhatsApp engineering channels, rollout sprints, and monthly ROI telemetry reviews.",
          metric: "Dedicated Support",
        },
        {
          eyebrow: "Request Custom Audit",
          heading: "Free Funnel & Operations Diagnostic",
          body: "Share your current website and lead-handling flow and we will map where slow response times or UX friction are leaking bookings.",
          metric: "Complimentary Audit",
        },
      ]}
      highlights={[
        "Direct access to senior frontend & AI automation engineers",
        "Transparent scope, timeline, and source-code ownership",
        "Contact hello@aio-operations.com for partner inquiries",
      ]}
    />
  );
}
