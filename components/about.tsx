const highlights = [
  {
    icon: "💛",
    title: "Atendimento carinhoso",
    description: "Tratamos cada pet como parte da nossa família.",
  },
  {
    icon: "⭐",
    title: "Produtos selecionados",
    description: "Marcas de confiança, escolhidas com critério.",
  },
  {
    icon: "👩‍⚕️",
    title: "Equipe especializada",
    description: "Profissionais treinados e apaixonados por animais.",
  },
];

export function About() {
  return (
    <section id="sobre" className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-center text-3xl font-bold text-brand-dark">
        Por que escolher o Pet Amigo?
      </h2>
      <ul className="mt-12 grid gap-8 md:grid-cols-3">
        {highlights.map((item) => (
          <li key={item.title} className="flex flex-col items-center text-center">
            <span
              aria-hidden="true"
              className="flex size-16 items-center justify-center rounded-full bg-brand/15 text-3xl"
            >
              {item.icon}
            </span>
            <h3 className="mt-4 text-lg font-semibold text-brand-dark">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-foreground/70">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
