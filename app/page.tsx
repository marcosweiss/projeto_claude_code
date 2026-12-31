import { ContactSection } from "@/app/_components/contact/contact-section";
import { TestimonialsSection } from "@/app/_components/testimonials/testimonials-section";
import { getContactInfo } from "@/app/_data-access/get-contact-info";
import { getTestimonials } from "@/app/_data-access/get-testimonials";
import { About } from "@/components/about";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  const testimonials = getTestimonials();
  const contactInfo = getContactInfo();

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Services />
        <About />
        <TestimonialsSection testimonials={testimonials} />
        <ContactSection contactInfo={contactInfo} />
      </main>
      <SiteFooter />
    </>
  );
}
