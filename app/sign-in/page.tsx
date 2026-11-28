import type { Metadata } from "next";
import { AioInnerPage } from "@/components/AioInnerPage";

export const metadata: Metadata = {
  title: "Client Portal | AIO — AI Integration & Operations",
  description:
    "Access your AIO project dashboard, live AI agent transcripts, deployment previews, and workflow telemetry.",
};

export default function SignInPage() {
  return (
    <AioInnerPage
      badge="AIO Client Portal"
      title="Manage your live sites"
      accentWord="& 24/7 AI operations."
      subtitle="Partner organizations access staging previews, WhatsApp/Web bot resolution logs, lead conversion metrics, and priority sprint requests through your dedicated AIO workspace link."
      primaryCta="Request Portal Access"
      sections={[
        {
          eyebrow: "New Partners",
          heading: "Book a Demo or Activate Your Onboarding Workspace",
          body: "Not yet onboarded? Click 'Request Portal Access' or 'Book Free Demo' above to provision your organization's sandbox and receive your SSO invitation.",
          metric: "SSO & Team RBAC",
        },
        {
          eyebrow: "Existing Retainer Clients",
          heading: "Single Sign-On via Organization Domain",
          body: "Your workspace credentials and live bot telemetry portal link are issued during kickoff. Need a fresh magic sign-in link? Reach your pod lead or email hello@aio-operations.com.",
          metric: "99.9% Uptime SLA",
        },
      ]}
      highlights={[
        "Role-based access across Marketing, Front-Desk, and Operations leads",
        "Real-time conversation transcripts & CRM sync status",
        "Staging deployment previews before every production release",
      ]}
    />
  );
}
