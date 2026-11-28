import type { Metadata } from "next";
import { AioInnerPage } from "@/components/AioInnerPage";

export const metadata: Metadata = {
  title: "Pricing & Plans | AIO — AI Integration & Operations",
  description:
    "Book a free AIO demo. Choose a ₹20,000 Basic build, a ₹50,000 Premium build, or managed services with three months free on annual billing.",
};

export default function PricingPage() {
  return (
    <AioInnerPage
      badge="Investment & Plans"
      title="Start with a Free Demo."
      accentWord="Choose how far we take it."
      subtitle="Tell us about your business and share its Google Maps listing. We’ll prepare a free demo before you decide. Prices are in INR. For recurring plans, annual billing gives you 12 months of service for the price of 9."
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
          heading: "₹20,000 one-time website build",
          body: "A custom website build with a free demo included. Includes responsive implementation and handover. Hosting, ongoing maintenance, and advertising are separate services.",
          metric: "Build only · demo included",
        },
        {
          eyebrow: "Plan 01 • Premium Website Build",
          heading: "₹50,000 one-time website build",
          body: "A premium custom website with the free demo included, responsive implementation, and handover. Hosting and ongoing management are available separately.",
          metric: "Premium build · demo included",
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
        {
          eyebrow: "Annual • Managed Website",
          heading: "₹1,35,000 / year",
          body: "Pay for 9 months and get 12 months of website hosting and management. That saves ₹45,000 compared with paying ₹15,000 monthly.",
          metric: "3 months free · save ₹45,000",
        },
        {
          eyebrow: "Annual • GPT Ads",
          heading: "₹90,000 / year",
          body: "Pay for 9 months and get 12 months of GPT Ads management. That saves ₹30,000 compared with paying ₹10,000 monthly. Ad spend is separate.",
          metric: "3 months free · save ₹30,000",
        },
        {
          eyebrow: "Annual • Managed Website + GPT Ads",
          heading: "₹1,80,000 / year",
          body: "Pay for 9 months and get 12 months of website hosting, management, and GPT Ads management. That saves ₹60,000 compared with paying ₹20,000 monthly. Ad spend is separate.",
          metric: "3 months free · save ₹60,000",
        },
      ]}
      highlights={[
        "Free demo: Share your business name and Google Maps listing when booking",
        "Basic website build: ₹20,000 one time; demo included",
        "Premium website build: ₹50,000 one time; demo included",
        "GPT Ads: ₹10,000 per month",
        "Managed website with hosting: ₹15,000 per month",
        "Managed website + GPT Ads: ₹20,000 per month; ad spend, if any, is separate",
        "Annual plans: pay for 9 months and get 12 months of service (25% off recurring plan fees)",
        "Book a free walkthrough before choosing a plan",
      ]}
    />
  );
}
