import type { ContactFormValues } from "./contact-schema";

/** Monta o link do WhatsApp com a mensagem do formulário já preenchida. */
export function buildWhatsappUrl(
  whatsappNumber: string,
  { name, phone, message }: ContactFormValues,
): string {
  const text = `Olá! Meu nome é ${name}.\nTelefone: ${phone}\n\n${message}`;

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}
