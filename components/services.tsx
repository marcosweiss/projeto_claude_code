const services = [
  {
    icon: "🛁",
    title: "Banho & Tosa",
    description: "Higiene e estilo com produtos suaves e profissionais atenciosos.",
  },
  {
    icon: "🩺",
    title: "Veterinário",
    description: "Consultas, vacinas e exames para manter a saúde em dia.",
  },
  {
    icon: "🏠",
    title: "Hotelzinho",
    description: "Hospedagem segura e confortável enquanto você viaja.",
  },
  {
    icon: "🦴",
    title: "Loja & Rações",
    description: "Rações, petiscos, brinquedos e acessórios selecionados.",
  },
];

export function Services() {
  return (
    <section id="servicos" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold text-brand-dark">
          Nossos serviços
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-foreground/70">
          Tudo o que seu pet precisa para viver feliz e saudável.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-3xl bg-cream p-6 shadow-sm transition-transform hover:-translate-y-1"
            >
              <div className="text-4xl" aria-hidden="true">
                {service.icon}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-brand-dark">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-foreground/70">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
