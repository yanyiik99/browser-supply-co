"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeader from "@/components/ui/SectionHeader";
import { Card } from "../ui/card";
import ButtonAction from "../ui/ButtonAction";

interface PricingTier {
  label: string;
  title: string;
  price: string;
  priceNote?: string;
  originalPrice?: string;
  description: string;
  features: string[];
  extras?: string[];
  cta: { label: string; href: string };
  highlight?: boolean;
  badge?: string;
}

const tiers: PricingTier[] = [
  {
    label: "One-time payment",
    title: "Single template",
    price: "$129",
    description: "Pick a template best suited for you, customize it, and launch.",
    features: ["Instant access to chosen template", "Lifetime template updates", "3 months Framer Pro", "Step-by-step video tutorials", "Use on unlimited sites"],
    extras: ["Framer template", "Add Figma designs (+$39)", "Add Done-for-you (+$370)"],
    cta: { label: "Browse templates", href: "/templates" },
    highlight: true,
  },
  {
    label: "One-time payment",
    title: "Bundle",
    price: "$399",
    originalPrice: "$1,881",
    description: "Every template, unlimited sites. Build however you want.",
    badge: "Best value",
    features: ["All current templates", "Early access to all future templates", "Lifetime template updates", "Use on unlimited sites", "3 months Framer Pro", "Step-by-step video tutorials", "Priority support"],
    cta: { label: "Get the bundle", href: "/bundle" },
  },
  {
    label: "One-time payment",
    title: "Custom project",
    price: "$2,495",
    description: "Designed from scratch for your brand, built in Framer.",
    features: ["Custom design, no template", "CMS, SEO and launch included", "Two revision rounds"],
    extras: ["Landing page", "Multi-page site"],
    cta: {
      label: "Book a discovery call",
      href: "https://cal.com/ramish-design/landing-page",
    },
  },
];

export default function PricingSection() {
  return (
    <section className="bg-black py-28 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="mb-14 text-start ">
          <SectionHeader eyebrow="Do you sell anything else?" title="Providing all website-solutions for your needs." align="left" titleClassName="text-[clamp(1.75rem,3.5vw,2.75rem)] max-w-2xl" />
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 ">
          {tiers.map((tier, i) => (
            <FadeIn key={tier.title} delay={i * 0.1}>
              <div className={`relative flex flex-col  border p-7 h-full border-white/20 bg-white/5 `}>
                {/* {tier.badge && <span className="absolute -top-3 left-6 text-[10px] font-bold px-3 py-1 bg-white text-black rounded-full uppercase tracking-wider">{tier.badge}</span>} */}

                <p className="text-xs text-white/50 uppercase tracking-widest font-medium mb-3">{tier.label}</p>

                <div className="mb-1">
                  <div className="flex justify-between">
                    <p className="font-display text-2xl font-bold text-white">{tier.title}</p>
                    <div className="flex items-center gap-2">
                      <p className="font-display text-2xl font-bold text-white">{tier.price}</p>
                      {tier.originalPrice && <p className="text-sm text-white/30 line-through mb-1">{tier.originalPrice}</p>}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-white/50 w-3/6 leading-relaxed mt-3 mb-6 min-h-12">{tier.description}</p>

                {tier.extras && (
                  <Card className="mb-6">
                    {tier.extras.map((extra) => (
                      // make the text center vertically aligned with the card height
                      <div key={extra} className="text-lg text-white/40 py-3 p-4 border-b border-white/10 last:border-b-0 ">
                        {extra}
                      </div>
                    ))}
                  </Card>
                )}

                <div className="space-y-2.5 flex-1">
                  <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-3">Included:</p>
                  {tier.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5">
                      <Check className="size-3.5 text-white/50 mt-0.5 shrink-0" />
                      <p className="text-sm text-white/70 leading-snug">{feature}</p>
                    </div>
                  ))}
                </div>

                <ButtonAction href={tier.cta.href} variant={tier.highlight ? "primary" : "secondary"} className="mt-8">
                  {tier.cta.label}
                </ButtonAction>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
