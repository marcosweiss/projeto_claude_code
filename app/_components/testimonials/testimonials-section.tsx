import type { Testimonial } from "@/app/_data-access/get-testimonials";

import { TestimonialCard } from "./testimonial-card";

type TestimonialsSectionProps = {
  testimonials: Testimonial[];
};

/** Seção com a grade de depoimentos. */
export function TestimonialsSection({
  testimonials,
}: TestimonialsSectionProps) {
  return (
    <section id="depoimentos" className="scroll-mt-16 bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold text-brand-dark">
          O que dizem os tutores
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm text-muted-foreground">
          Depoimentos ilustrativos, usados como exemplo.
        </p>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <li key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
