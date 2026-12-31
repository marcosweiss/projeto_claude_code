import type { ContactInfo as ContactInfoData } from "@/app/_data-access/get-contact-info";

import { ContactForm } from "./contact-form";
import { ContactInfo } from "./contact-info";

type ContactSectionProps = {
  contactInfo: ContactInfoData;
};

/** Seção de contato: informações da loja ao lado do formulário. */
export function ContactSection({ contactInfo }: ContactSectionProps) {
  return (
    <section id="contato" className="scroll-mt-16 px-6 py-20">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[2.5rem] bg-white shadow-sm md:grid-cols-2">
        <div className="bg-brand-dark p-8 text-white sm:p-10">
          <h2 className="text-3xl font-bold">Agende uma visita</h2>
          <p className="mt-3 mb-8">
            Fale com a gente e garanta o horário do seu pet.
          </p>
          <ContactInfo items={contactInfo.items} />
        </div>
        <div className="p-8 sm:p-10">
          <ContactForm whatsappNumber={contactInfo.whatsappNumber} />
        </div>
      </div>
    </section>
  );
}
