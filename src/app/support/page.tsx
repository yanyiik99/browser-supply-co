import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeader from "@/components/ui/SectionHeader";
import Accordion from "@/components/ui/Accordion";
import ContactForm from "@/components/sections/ContactForm";
import { faqItems } from "@/data/faq";

export default function SupportPage() {
  return (
    <>
      <Navbar />
      <main className="bg-black min-h-screen ">
        {/* Hero Section */}
        <section className="py-20 px-5 md:px-8">
          <div className="max-w-7xl mx-auto">
            <FadeIn>
              <SectionHeader eyebrow="Help & Support" title="Frequently Asked Questions" titleClassName="max-w-2xl" />
            </FadeIn>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 px-5 md:px-8">
          <div className="max-w-7xl mx-auto">
            <FadeIn>
              <Accordion items={faqItems} defaultOpen="faq-1" />
            </FadeIn>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-5 md:px-8">
          <div className="max-w-7xl mx-auto">
            <FadeIn>
              <ContactForm />
            </FadeIn>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
