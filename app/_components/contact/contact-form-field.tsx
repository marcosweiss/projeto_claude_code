"use client";

import type { ComponentProps } from "react";
import { Controller, type Control } from "react-hook-form";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import type { ContactFormValues } from "./contact-schema";

type ContactFormFieldProps = {
  control: Control<ContactFormValues>;
  name: keyof ContactFormValues;
  label: string;
  isMultiline?: boolean;
} & Pick<ComponentProps<"input">, "type" | "autoComplete" | "placeholder">;

/** Campo do formulário de contato: rótulo, controle e mensagem de erro. */
export function ContactFormField({
  control,
  name,
  label,
  isMultiline = false,
  type = "text",
  ...inputProps
}: ContactFormFieldProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const id = `contact-${name}`;
        const errorId = `${id}-error`;
        const controlProps = {
          ...field,
          ...inputProps,
          id,
          "aria-invalid": fieldState.invalid,
          "aria-describedby": fieldState.invalid ? errorId : undefined,
        };

        return (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            {isMultiline ? (
              <Textarea {...controlProps} className="min-h-28" />
            ) : (
              <Input {...controlProps} type={type} className="h-11" />
            )}
            {fieldState.invalid && (
              <FieldError id={errorId} errors={[fieldState.error]} />
            )}
          </Field>
        );
      }}
    />
  );
}
