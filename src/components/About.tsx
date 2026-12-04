import { contato, perfil, projetos } from "@/data/profile";
import { TituloSecao } from "@/components/ui";

// Tipos de site já entregues, sem repetição: vem direto da lista de projetos.
const tiposDeSite = [...new Set(projetos.map((projeto) => projeto.tipo.toLowerCase()))];

const ficha = [
  { termo: "Formato de trabalho", valor: "Projetos freelancer" },
  { termo: "Sites que já criei", valor: tiposDeSite.join(", ") },
  { termo: "E-mail", valor: contato.email.valor, link: contato.email.link },
];

export function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="titulo-sobre"
      className="border-y border-linha bg-superficie py-20 lg:py-28"
    >
      <div className="conteiner grid grid-cols-1 items-center gap-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="mx-auto w-full max-w-sm md:max-w-none">
          <img
            src={perfil.foto.src}
            alt={perfil.foto.alt}
            loading="lazy"
            decoding="async"
            width={768}
            height={1196}
            className="aspect-[4/5] w-full rounded-2xl bg-fundo object-cover object-[50%_20%] shadow-janela"
          />
        </div>

        <div>
          <TituloSecao id="titulo-sobre" titulo="Sobre mim" />

          <div className="mt-6 max-w-[38rem] space-y-4">
            {perfil.sobre.map((paragrafo, indice) => (
              <p
                key={indice}
                className={indice === 0 ? "text-xl leading-relaxed text-tinta sm:text-2xl" : "text-lg text-suave"}
              >
                {paragrafo}
              </p>
            ))}
          </div>

          <dl className="mt-10 grid gap-x-10 gap-y-6 border-t border-linha pt-8 sm:grid-cols-2">
            {ficha.map((item) => (
              <div key={item.termo} className={item.link ? "sm:col-span-2" : undefined}>
                <dt className="text-sm text-suave">{item.termo}</dt>
                <dd className="mt-1 font-semibold first-letter:uppercase">
                  {item.link ? (
                    <a
                      href={item.link}
                      className="break-all underline decoration-linha decoration-2 underline-offset-4 transition-colors hover:decoration-violeta sm:break-normal"
                    >
                      {item.valor}
                    </a>
                  ) : (
                    item.valor
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
