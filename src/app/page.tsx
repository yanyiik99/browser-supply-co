import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import TemplatesSection from "@/components/sections/TemplatesSection";
import FeaturedTestimonialSection from "@/components/sections/FeaturedTestimonialSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import SocialProofSection from "@/components/sections/SocialProofSection";
import PricingSection from "@/components/sections/PricingSection";
import QuizSection from "@/components/sections/QuizSection";
import CreatorSection from "@/components/sections/CreatorSection";

export default function Home() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedTestimonialSection />
        <TemplatesSection />
        <FeaturesSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <SocialProofSection />
        <PricingSection />
        <QuizSection />
        <CreatorSection />
      </main>
      <Footer />
    </div>
  );
}
