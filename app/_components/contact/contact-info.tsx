import type { ContactInfoItem } from "@/app/_data-access/get-contact-info";

type ContactInfoProps = {
  items: ContactInfoItem[];
};

/** Lista de endereço, telefone e horário. */
export function ContactInfo({ items }: ContactInfoProps) {
  return (
    <dl className="flex flex-col gap-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl bg-white/10 p-5">
          <dt className="text-sm font-medium">
            <span aria-hidden="true">{item.icon}</span> {item.label}
          </dt>
          <dd className="mt-1 font-semibold">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
