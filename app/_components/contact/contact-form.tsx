"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { useIsHydrated } from "@/hooks/use-is-hydrated";

import { buildWhatsappUrl } from "./build-whatsapp-url";
import { ContactFormField } from "./contact-form-field";
import { contactFormSchema, type ContactFormValues } from "./contact-schema";

type ContactFormProps = {
  whatsappNumber: string;
};

/** Valida os dados e encaminha a mensagem para o WhatsApp do petshop. */
export function ContactForm({ whatsappNumber }: ContactFormProps) {
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  // Evita o envio nativo (dados na URL) antes de o JavaScript carregar.
  const isHydrated = useIsHydrated();
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", phone: "", message: "" },
  });

  function handleValidSubmit(values: ContactFormValues) {
    const url = buildWhatsappUrl(whatsappNumber, values);

    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(handleValidSubmit)}
      onChange={() => setWhatsappUrl(null)}
      aria-label="Formulário de contato"
    >
      <FieldGroup>
        <ContactFormField
          control={form.control}
          name="name"
          label="Nome"
          autoComplete="name"
        />
        <ContactFormField
          control={form.control}
          name="phone"
          label="Telefone com DDD"
          type="tel"
          autoComplete="tel-national"
          placeholder="(11) 99999-0000"
        />
        <ContactFormField
          control={form.control}
          name="message"
          label="Mensagem"
          placeholder="Conte o que seu pet precisa"
          isMultiline
        />
        <Button
          type="submit"
          disabled={!isHydrated}
          className="h-11 rounded-full text-base font-semibold"
        >
          Enviar pelo WhatsApp
        </Button>
        <p role="status" className="text-sm text-muted-foreground">
          {whatsappUrl && (
            <>
              Finalize o envio no WhatsApp. Se ele não abriu,{" "}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-dark underline"
              >
                abra a conversa aqui
              </a>
              .
            </>
          )}
        </p>
      </FieldGroup>
    </form>
  );
}
