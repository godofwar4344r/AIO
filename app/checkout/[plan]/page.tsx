import type { Metadata } from "next";
import { AioInnerPage } from "@/components/AioInnerPage";

const PLANS: Record<string, { name: string; price: string; billing: string; summary: string }> = {
  basic: {
    name: "Basic — Only Build",
    price: "₹20,000 one-time",
    billing: "Website build; free demo included",
    summary:
      "Custom website build with responsive implementation and handover. Hosting, ongoing maintenance, and advertising are separate services.",
  },
  premium: {
    name: "Premium Website Build",
    price: "₹50,000 one-time",
    billing: "Premium website build; free demo included",
    summary:
      "Premium custom website build with responsive implementation and handover. Hosting, ongoing maintenance, and advertising are separate services.",
  },
  managed: {
    name: "Managed Website + GPT Ads",
    price: "₹20,000 / month",
    billing: "Website hosting and management plus GPT Ads",
    summary:
      "We host and manage your website and manage GPT Ads. Any advertising spend is agreed and billed separately.",
  },
  "managed-yearly": {
    name: "Managed Website + GPT Ads (Annual)",
    price: "₹1,80,000 / year",
    billing: "12 months of service; pay for 9",
    summary:
      "Website hosting and management plus GPT Ads management for a year. Save ₹60,000 compared with 12 monthly payments. Advertising spend is separate.",
  },
  growth: {
    name: "GPT Ads Management",
    price: "₹10,000 / month",
    billing: "GPT Ads management",
    summary:
      "Monthly GPT Ads management. Advertising spend is not included and will be agreed separately.",
  },
  "growth-yearly": {
    name: "GPT Ads Management (Annual)",
    price: "₹90,000 / year",
    billing: "12 months of service; pay for 9",
    summary:
      "GPT Ads management for a year. Save ₹30,000 compared with 12 monthly payments. Advertising spend is separate.",
  },
  enterprise: {
    name: "Managed Website",
    price: "₹15,000 / month",
    billing: "Website hosting and management",
    summary:
      "We host and manage your website, including ongoing maintenance.",
  },
  "enterprise-yearly": {
    name: "Managed Website (Annual)",
    price: "₹1,35,000 / year",
    billing: "12 months of service; pay for 9",
    summary:
      "Website hosting and management for a year. Save ₹45,000 compared with 12 monthly payments.",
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
          body: "Monthly: website hosting and management ₹15,000, GPT Ads ₹10,000, or both ₹20,000. Yearly: pay for 9 months and get 12 months of service. Advertising spend is separate.",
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
