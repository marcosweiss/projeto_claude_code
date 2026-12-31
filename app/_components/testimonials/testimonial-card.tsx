import type { Testimonial } from "@/app/_data-access/get-testimonials";

type TestimonialCardProps = {
  testimonial: Testimonial;
};

/** Exibe um único depoimento. */
export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <figure className="flex h-full flex-col justify-between gap-6 rounded-3xl bg-cream p-6 shadow-sm">
      <blockquote className="leading-7 text-foreground/80">
        <p>“{testimonial.quote}”</p>
      </blockquote>
      <figcaption>
        <span className="block font-semibold text-brand-dark">
          {testimonial.author}
        </span>
        <span className="text-sm text-muted-foreground">{testimonial.pet}</span>
      </figcaption>
    </figure>
  );
}
