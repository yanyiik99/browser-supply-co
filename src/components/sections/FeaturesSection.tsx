"use client";

import FadeIn from "@/components/ui/FadeIn";
import SectionHeader from "@/components/ui/SectionHeader";
import Image from "next/image";
import seoImage from "@/assets/images/seo.png";
import cmsImage from "@/assets/images/cms.png";

const STEP_VIDEO = "/videos/step.mp4";
const MOBILE_VIDEO = "/videos/mobile.mp4";

/* ─── Bento card shell ─────────────────────── */
function BentoCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`relative overflow-hidden  border border-white/10 bg-[#0c0c0c] flex flex-col ${className}`}>{children}</div>;
}

/* ─── Caption block at the bottom of each card ─ */
function Caption({ title, description }: { title: string; description: string }) {
  return (
    <div className="relative p-5 pt-4">
      {/* Fade gradient bridging visual content → caption */}
      <div className="absolute -top-14 left-0 right-0 h-14 bg-linear-to-b from-transparent to-[#0c0c0c] pointer-events-none" />

      <p className="text-2xl font-semibold text-white leading-snug">
        {title}
        <span className="font-normal text-white/60"> {description}</span>
      </p>
    </div>
  );
}

/* ─── Visual mockups ─────────────────────────── */

/** Three browser frames side by side – "Responsive" */
function ResponsiveMockup() {
  return (
    <div className="flex-1 relative overflow-hidden bg-zinc-900">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
        <source src={MOBILE_VIDEO} type="video/mp4" />
      </video>
    </div>
  );
}

/** Dark photo placeholder – "Video tutorials" */
function VideoMockup() {
  return (
    <div className="flex-1 relative overflow-hidden bg-zinc-900">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover object-top repeat-0">
        <source src={STEP_VIDEO} type="video/mp4" />
      </video>
    </div>
  );
}

/** Site settings form – "SEO" */
function SeoMockup() {
  return (
    <div className="flex-1 relative overflow-hidden">
      <Image alt="SEO settings" src={seoImage} fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 50vw" />
    </div>
  );
}

/** CMS table – "Content management" */
function CmsMockup() {
  return (
    <div className="flex-1 relative overflow-hidden">
      <Image alt="CMS content manager" src={cmsImage} fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 50vw" />
    </div>
  );
}

/** Two dashboard windows – "Pro hosting" */
function HostingMockup() {
  return <div className="flex-1 relative overflow-hidden bg-zinc-900"></div>;
}

/* ─── Main section ───────────────────────────── */
export default function FeaturesSection() {
  return (
    <section className="bg-black py-28 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <FadeIn className="mb-12 max-w-2xl">
          <SectionHeader eyebrow="Why choose a template?" title="Everything you need to launch. All in one place, not a stack." />
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Row 1 — equal cols */}
          <FadeIn delay={0.1}>
            <BentoCard className="h-125">
              <ResponsiveMockup />
              <Caption title="Responsive straight out of the box." description="No coding or design required." />
            </BentoCard>
          </FadeIn>

          <FadeIn delay={0.1}>
            <BentoCard className="h-125">
              <VideoMockup />
              <Caption title="Step-by-step video tutorials included" description="by a real human." />
            </BentoCard>
          </FadeIn>

          {/* Rows 2-3 left — stacked */}
          <div className="flex flex-col ">
            <FadeIn delay={0.15}>
              <BentoCard className="h-62">
                <SeoMockup />
                <Caption title="Automatic SEO, sitemaps and full-control" description="all ready in your site." />
              </BentoCard>
            </FadeIn>

            <FadeIn delay={0.2}>
              <BentoCard className="h-62">
                <CmsMockup />
                <Caption title="Easily create and manage content" description="with a built-in CMS." />
              </BentoCard>
            </FadeIn>
          </div>

          {/* Rows 2-3 right — tall single card */}
          <FadeIn delay={0.15}>
            <BentoCard className="h-124">
              <HostingMockup />
              <Caption title="Pro hosting included" description="for fast and secure global sites." />
            </BentoCard>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
