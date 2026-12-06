import { perguntas } from "@/data/profile";
import { TituloSecao, ordem } from "@/components/ui";

/** Perguntas frequentes em acordeão nativo (<details>): funciona sem JavaScript
    e o texto fica no HTML pré-renderizado para os buscadores. */
export function Faq() {
  return (
    <section id="duvidas" tabIndex={-1} aria-labelledby="titulo-duvidas" className="py-16 outline-none lg:py-20">
      <div className="conteiner max-w-[60rem]">
        <TituloSecao
          id="titulo-duvidas"
          rotulo="Dúvidas"
          titulo="Perguntas frequentes"
          descricao="O que costumam me perguntar antes de começar um site."
        />

        <div className="mt-10 flex flex-col gap-3">
          {perguntas.map((item, i) => (
            <details
              key={item.pergunta}
              data-revelar
              style={ordem(2 + i)}
              className="faq-item vidro group rounded-2xl"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left font-semibold [&::-webkit-details-marker]:hidden">
                <h3 className="text-base">{item.pergunta}</h3>
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full border border-linha text-azul transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-6 pb-6 text-sm leading-relaxed text-suave">{item.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
