import type { Metadata } from "next";
import { AioInnerPage } from "@/components/AioInnerPage";

const PLANS: Record<string, { name: string; price: string; billing: string; summary: string }> = {
  basic: {
    name: "Basic — Only Build",
    price: "₹15,000 one-time",
    billing: "Website build; free demo included",
    summary:
      "Custom website build with responsive implementation and handover. Hosting, ongoing maintenance, and advertising are separate services.",
  },
  managed: {
    name: "Managed Website + GPT Ads",
    price: "₹20,000 / month",
    billing: "Website hosting and management plus GPT Ads",
    summary:
      "We host and manage your website and manage GPT Ads. Any advertising spend is agreed and billed separately.",
  },
  growth: {
    name: "GPT Ads Management",
    price: "₹10,000 / month",
    billing: "GPT Ads management",
    summary:
      "Monthly GPT Ads management. Advertising spend is not included and will be agreed separately.",
  },
  enterprise: {
    name: "Managed Website",
    price: "₹15,000 / month",
    billing: "Website hosting and management",
    summary:
      "We host and manage your website, including ongoing maintenance.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ plan: string }> }): Promise<Metadata> {
  const { plan } = await params;
  const info = PLANS[plan] ?? PLANS.managed;
  return { title: `${info.name} | AIO — AI Integration & Operations` };
}

export default async function CheckoutPlanPage({ params }: { params: Promise<{ plan: string }> }) {
  const { plan } = await params;
  const info = PLANS[plan] ?? PLANS.managed;

  return (
    <AioInnerPage
      badge={`Project Initiation • ${info.name}`}
      title="Start your"
      accentWord={`${info.name}.`}
      subtitle={`${info.price} (${info.billing}) — ${info.summary}`}
      primaryCta="Start Project"
      sections={[
        {
          eyebrow: "Step 01 • Brand, Design & SEO Kickoff",
          heading: "Discovery Call & Architecture Blueprint",
          body: "We gather your brand guidelines, service offerings, and target keywords or AI agent intents, and deliver an interactive staging preview rapidly.",
          metric: "Fast Launch",
        },
        {
          eyebrow: "Step 02 • Deployment & Growth Execution",
          heading: "Managed Website & GPT Ads",
          body: "Choose website hosting and management for ₹15,000/month, GPT Ads management for ₹10,000/month, or both for ₹20,000/month. Advertising spend is separate.",
          metric: "End-to-End Ownership",
        },
      ]}
      highlights={[
        `${info.name}: ${info.price}`,
        "Free demo included before choosing a plan",
        "Contact hello@aio-operations.com for GST invoicing & project onboarding",
      ]}
    />
  );
}
