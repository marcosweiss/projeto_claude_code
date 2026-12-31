import * as z from "zod";

const NAME_LENGTH = { min: 2, max: 60 };
const PHONE_DIGITS = { min: 10, max: 11 };
const MESSAGE_LENGTH = { min: 10, max: 500 };

function isBrazilianPhone(value: string): boolean {
  const digits = value.replace(/\D/g, "");

  return (
    /^[\d\s()-]+$/.test(value) &&
    digits.length >= PHONE_DIGITS.min &&
    digits.length <= PHONE_DIGITS.max
  );
}

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(NAME_LENGTH.min, "Informe seu nome.")
    .max(NAME_LENGTH.max, `Use no máximo ${NAME_LENGTH.max} caracteres.`),
  phone: z
    .string()
    .trim()
    .refine(isBrazilianPhone, "Informe um telefone com DDD."),
  message: z
    .string()
    .trim()
    .min(
      MESSAGE_LENGTH.min,
      `Escreva pelo menos ${MESSAGE_LENGTH.min} caracteres.`,
    )
    .max(
      MESSAGE_LENGTH.max,
      `Use no máximo ${MESSAGE_LENGTH.max} caracteres.`,
    ),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
