export type ContactInfoItem = {
  icon: string;
  label: string;
  value: string;
};

export type ContactInfo = {
  /** Somente dígitos, com DDI e DDD, no formato exigido pelo wa.me. */
  whatsappNumber: string;
  items: ContactInfoItem[];
};

/** Dados de exemplo: substituir pelos reais antes de publicar. */
const contactInfo: ContactInfo = {
  whatsappNumber: "5511999990000",
  items: [
    { icon: "📍", label: "Endereço", value: "Rua das Patinhas, 123 – Centro" },
    { icon: "📞", label: "WhatsApp", value: "(11) 99999-0000" },
    { icon: "🕗", label: "Horário", value: "Seg a Sáb, 8h às 18h" },
  ],
};

export function getContactInfo(): ContactInfo {
  return contactInfo;
}
