export type Testimonial = {
  id: string;
  author: string;
  pet: string;
  quote: string;
};

/** Depoimentos ilustrativos: substituir por relatos reais, com autorização. */
const testimonials: Testimonial[] = [
  {
    id: "mariana-thor",
    author: "Mariana S.",
    pet: "tutora do Thor",
    quote:
      "O Thor sempre tinha medo de banho. Aqui tiveram paciência e hoje ele entra abanando o rabo.",
  },
  {
    id: "rafael-mel",
    author: "Rafael C.",
    pet: "tutor da Mel",
    quote:
      "A consulta veterinária foi muito atenciosa. Explicaram cada passo do cuidado com a Mel.",
  },
  {
    id: "juliana-nina",
    author: "Juliana P.",
    pet: "tutora da Nina",
    quote:
      "Deixei a Nina no hotelzinho e recebi notícias todos os dias. Viajei tranquila.",
  },
];

export function getTestimonials(): Testimonial[] {
  return testimonials;
}
