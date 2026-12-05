import { categorias } from "@/data/profile";
import { Icone, TituloSecao, ordem } from "@/components/ui";

export function Skills() {
  return (
    <section id="habilidades" tabIndex={-1} aria-labelledby="titulo-habilidades" className="py-20 outline-none lg:py-28">
      <div className="conteiner max-w-[60rem]">
        <TituloSecao id="titulo-habilidades" rotulo="Especialidades" titulo="Habilidades e tecnologias" />

        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {categorias.map((categoria, i) => (
            <li
              key={categoria.nome}
              data-revelar
              style={ordem(2 + i)}
              className="vidro group rounded-2xl p-6 transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-azul/40 hover:shadow-[0_20px_50px_-20px_color-mix(in_oklab,var(--color-azul)_45%,transparent)]"
            >
              <h3 className="flex items-center gap-3 text-[0.9375rem] font-bold">
                <span className="text-azul">
                  <Icone nome={categoria.icone} className="h-5 w-5" />
                </span>
                {categoria.nome}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {categoria.itens.map((item) => (
                  <li key={item} className="etiqueta">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
