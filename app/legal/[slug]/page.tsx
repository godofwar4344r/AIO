import type { Metadata } from "next";
import { AioInnerPage } from "@/components/AioInnerPage";

const LEGAL_PAGES: Record<string, { title: string; accent: string; intro: string; clauses: Array<{ h: string; p: string }> }> = {
  "privacy-policy": {
    title: "Privacy Policy &",
    accent: "Data Handling.",
    intro: "How AIO collects, protects, and limits operational telemetry across client websites and AI workflow interactions.",
    clauses: [
      {
        h: "Minimal Telemetry & Inquiry Data",
        p: "Information submitted through demo booking forms or sandbox conversations is used strictly to schedule consultations and configure requested AI workflows.",
      },
      {
        h: "Client Isolation",
        p: "Knowledge bases, FAQs, and CRM webhooks configured for your organization remain strictly isolated and are never used to train external public foundation models.",
      },
    ],
  },
  "terms-of-service": {
    title: "Terms of",
    accent: "Service.",
    intro: "Commercial engagement guidelines governing AIO web engineering, AI automation retainers, and digital assets.",
    clauses: [
      {
        h: "Scope & Deliverables",
        p: "Custom project timelines, SLA targets, and retainer deliverables are defined in your signed Statement of Work prior to kickoff.",
      },
      {
        h: "Responsible AI Usage",
        p: "All client-facing AI receptionists enforce strict domain boundaries and transparent escalation paths to human staff for clinical or regulated decisions.",
      },
    ],
  },
  "cookie-policy": {
    title: "Cookie & Session",
    accent: "Notice.",
    intro: "AIO uses minimal local storage solely to remember preloader completion, sound preferences, and session continuity.",
    clauses: [
      {
        h: "Essential Functional Storage",
        p: "We store your loader preference (`aio-v1:loader-played`) and cookie consent acknowledgment locally in your browser without intrusive cross-site tracking.",
      },
      {
        h: "Your Control",
        p: "You can clear site storage at any time through browser settings with no loss of core page access.",
      },
    ],
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const label = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return { title: `${label} | AIO — AI Integration & Operations` };
}

export default async function LegalSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const label = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const doc = LEGAL_PAGES[slug] ?? {
    title: `${label} &`,
    accent: "Compliance.",
    intro: "Commercial standards, compliance principles, and client protections for AIO operations.",
    clauses: [
      {
        h: "Clear Commercial Documentation",
        p: "Full agreement terms for your engagement tier are shared during project onboarding. Contact hello@aio-operations.com with legal or compliance questions.",
      },
      {
        h: "Transparent Data Boundaries",
        p: "AIO systems adhere to least-privilege API scopes across CRM, calendar, and messaging integrations.",
      },
    ],
  };

  return (
    <AioInnerPage
      badge={`Legal • ${label}`}
      title={doc.title}
      accentWord={doc.accent}
      subtitle={doc.intro}
      primaryCta="Book Free Demo"
      sections={doc.clauses.map((c, idx) => ({
        eyebrow: `Section 0${idx + 1}`,
        heading: c.h,
        body: c.p,
      }))}
      highlights={[
        "No hidden third-party ad pixels or reselling of lead data",
        "Strict workspace segregation for enterprise knowledge bases",
        "Inquiries: hello@aio-operations.com",
      ]}
    />
  );
}
