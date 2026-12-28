const info = [
  { icon: "📍", label: "Endereço", value: "Rua das Patinhas, 123 – Centro" },
  { icon: "📞", label: "WhatsApp", value: "(11) 99999-0000" },
  { icon: "🕗", label: "Horário", value: "Seg a Sáb, 8h às 18h" },
];

export function Contact() {
  return (
    <section id="contato" className="px-6 pb-20">
      <div className="mx-auto max-w-4xl rounded-[2.5rem] bg-brand px-8 py-14 text-center text-white">
        <h2 className="text-3xl font-bold">Agende uma visita</h2>
        <p className="mx-auto mt-3 max-w-lg text-white/90">
          Fale com a gente e garanta o horário do seu pet.
        </p>
        <dl className="mt-10 grid gap-6 text-left sm:grid-cols-3">
          {info.map((item) => (
            <div key={item.label} className="rounded-2xl bg-white/15 p-5">
              <dt className="text-sm font-medium text-white/80">
                <span aria-hidden="true">{item.icon}</span> {item.label}
              </dt>
              <dd className="mt-1 font-semibold">{item.value}</dd>
            </div>
          ))}
        </dl>
        <a
          href="https://wa.me/5511999990000"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block rounded-full bg-white px-8 py-3 font-semibold text-brand-dark transition-colors hover:bg-cream"
        >
          Chamar no WhatsApp
        </a>
      </div>
    </section>
  );
}
