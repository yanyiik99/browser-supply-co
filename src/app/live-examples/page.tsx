"use client";

import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FadeIn from "@/components/ui/FadeIn";
import FramerBadge from "@/components/ui/FramerBadge";
import { ExternalLink } from "lucide-react";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import SocialProofSection from "@/components/sections/SocialProofSection";

interface LiveExample {
  id: string;
  name: string;
  creator: string;
  category: string;
  description: string;
  url: string;
  gradient: string;
  textColor: string;
}

const liveExamples: LiveExample[] = [
  {
    id: "example-1",
    name: "Online Coaching",
    creator: "Matt Johnson",
    category: "Health & Fitness",
    description: "Personal trainer helping clients achieve fitness goals with online coaching.",
    url: "https://example.com",
    gradient: "from-orange-800 via-red-900 to-stone-900",
    textColor: "text-white",
  },
  {
    id: "example-2",
    name: "Digital Agency",
    creator: "Sarah Chen",
    category: "Design Studio",
    description: "Creative agency showcasing portfolio and services to global clients.",
    url: "https://example.com",
    gradient: "from-blue-900 via-purple-900 to-indigo-950",
    textColor: "text-white",
  },
  {
    id: "example-3",
    name: "E-commerce Store",
    creator: "Alex Rodriguez",
    category: "Retail",
    description: "Online store selling handmade products with beautiful product displays.",
    url: "https://example.com",
    gradient: "from-teal-800 via-cyan-900 to-blue-950",
    textColor: "text-white",
  },
  {
    id: "example-4",
    name: "SaaS Product",
    creator: "Emma Wilson",
    category: "Software",
    description: "B2B software platform with pricing, features, and customer testimonials.",
    url: "https://example.com",
    gradient: "from-slate-900 via-purple-950 to-black",
    textColor: "text-white",
  },
  {
    id: "example-5",
    name: "Consulting Firm",
    creator: "James Park",
    category: "Business",
    description: "Professional consulting services with case studies and client testimonials.",
    url: "https://example.com",
    gradient: "from-amber-900 via-yellow-900 to-stone-900",
    textColor: "text-white",
  },
  {
    id: "example-6",
    name: "Content Creator",
    creator: "Lisa Thompson",
    category: "Media",
    description: "Personal brand website with blog, videos, and audience engagement tools.",
    url: "https://example.com",
    gradient: "from-pink-900 via-rose-950 to-red-950",
    textColor: "text-white",
  },
];

export default function LiveExamplesPage() {
  return (
    <>
      <Navbar />
      <main className="bg-black min-h-screen">
        {/* Hero Section */}
        <section className="py-28 px-5 md:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Badge */}
            <FadeIn className="mb-6">
              <FramerBadge label="Live Example" variant="framer" animate={false} />
            </FadeIn>

            {/* Heading */}
            <FadeIn delay={0.1} className="mb-6">
              <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1.1] tracking-tight text-white max-w-3xl">Real websites built from a template.</h1>
            </FadeIn>

            {/* Examples Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {liveExamples.map((example, i) => (
                <FadeIn key={example.id} delay={i * 0.05}>
                  <a href={example.url} target="_blank" rel="noopener noreferrer" className="group block h-full">
                    {/* Card */}
                    <div className="relative overflow-hidden rounded-2xl mb-4 h-72 flex flex-col justify-between bg-[#0a0a0a] border border-white/10 hover:border-white/20 transition-colors duration-300">
                      {/* Background gradient mockup */}
                      <div className={`absolute inset-0 bg-linear-to-br ${example.gradient}`} style={{ opacity: 0.85 }} />

                      {/* Content overlay */}
                      <div className="relative z-10 p-6 flex flex-col justify-between h-full">
                        {/* Top - external link icon */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <div className="size-2 rounded-full bg-white/40" />
                            <div className="h-0.5 w-8 rounded-sm bg-white/20" />
                          </div>
                          <ExternalLink className="size-4 text-white/40 group-hover:text-white/70 transition-colors" />
                        </div>

                        {/* Bottom - example info */}
                        <div>
                          <p className="text-[10px] font-medium uppercase tracking-wider mb-2 text-white/50">{example.category}</p>
                          <p className={`text-base font-semibold leading-tight ${example.textColor} mb-2`}>{example.name}</p>
                          <p className="text-xs text-white/60 line-clamp-2">{example.description}</p>
                        </div>
                      </div>

                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                    </div>

                    {/* Example Info */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-base font-semibold text-white">{example.name}</h3>
                      </div>
                      <p className="text-sm text-white/60">
                        Built by <span className="text-white/80 font-medium">{example.creator}</span>
                      </p>
                    </div>
                  </a>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      </main>
      <HowItWorksSection />
      <TestimonialsSection />
      <SocialProofSection />
      <Footer />
    </>
  );
}
