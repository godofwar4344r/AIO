import type { Metadata } from "next";
import { AioInnerPage } from "@/components/AioInnerPage";

export const metadata: Metadata = {
  title: "Pricing & Plans | AIO — AI Integration & Operations",
  description:
    "Book a free AIO demo, then choose a ₹15,000 website build, monthly website management, or a complete managed website and GPT Ads plan.",
};

export default function PricingPage() {
  return (
    <AioInnerPage
      badge="Investment & Plans"
      title="Start with a Free Demo."
      accentWord="Choose how far we take it."
      subtitle="Tell us about your business and share its Google Maps listing. We’ll prepare a free demo before you decide. Prices below are in INR; monthly plans are recurring."
      primaryCta="Book Free Demo"
      sections={[
        {
          eyebrow: "Plan 00 • Free Demo",
          heading: "₹0 — Demo before you commit",
          body: "Book a no-cost walkthrough and tell us what your business needs. Share your business name and Google Maps listing so we can make the demo relevant.",
          metric: "No payment required",
        },
        {
          eyebrow: "Plan 01 • Basic (Only Build)",
          heading: "₹15,000 one-time website build",
          body: "A custom website build with a free demo included. Includes responsive implementation and handover. Hosting, ongoing maintenance, and advertising are separate services.",
          metric: "Build only · demo included",
        },
        {
          eyebrow: "Plan 02 • Premium Website Management",
          heading: "₹15,000 / month for website management",
          body: "We host and manage your website, including ongoing maintenance. Add GPT Ads management and the combined website + ads plan is ₹20,000 per month.",
          metric: "Hosting + managed website",
        },
        {
          eyebrow: "GPT Ads",
          heading: "₹10,000 / month for GPT Ads",
          body: "GPT Ads can be purchased separately for ₹10,000 per month. Choose website management plus ads together for ₹20,000 per month. Ad spend, if applicable, should be agreed separately before launch.",
          metric: "Ads only or combined plan",
        },
      ]}
      highlights={[
        "Free demo: Share your business name and Google Maps listing when booking",
        "Basic website build: ₹15,000 one time; demo included",
        "GPT Ads: ₹10,000 per month",
        "Managed website with hosting: ₹15,000 per month",
        "Managed website + GPT Ads: ₹20,000 per month; ad spend, if any, is separate",
        "Book a free walkthrough before choosing a plan",
      ]}
    />
  );
}
