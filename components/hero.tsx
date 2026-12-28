export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
      <div className="flex flex-col gap-6">
        <span className="w-fit rounded-full bg-brand/10 px-4 py-1 text-sm font-semibold text-brand-dark">
          Cuidado completo para o seu pet
        </span>
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-brand-dark sm:text-5xl">
          Seu melhor amigo merece o melhor carinho.
        </h1>
        <p className="max-w-lg text-lg leading-8 text-foreground/70">
          Banho, tosa, consultas veterinárias, hotelzinho e tudo o que seu cão
          ou gato precisa, em um só lugar.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="#contato"
            className="rounded-full bg-brand px-7 py-3 text-center font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Agendar banho
          </a>
          <a
            href="#servicos"
            className="rounded-full border border-brand px-7 py-3 text-center font-semibold text-brand-dark transition-colors hover:bg-brand/10"
          >
            Ver serviços
          </a>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="flex aspect-square items-center justify-center rounded-[3rem] bg-brand/15 text-[8rem] sm:text-[10rem]"
      >
        🐶🐱
      </div>
    </section>
  );
}
