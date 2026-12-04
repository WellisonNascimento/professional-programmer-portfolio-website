import { habilidades } from "@/data/profile";
import { TituloSecao } from "@/components/ui";

export function Skills() {
  return (
    <section id="habilidades" aria-labelledby="titulo-habilidades" className="py-20 lg:py-28">
      <div className="conteiner">
        <TituloSecao
          id="titulo-habilidades"
          titulo="Habilidades"
          descricao="As tecnologias e ferramentas que uso para criar e publicar sites."
        />

        <ul className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {habilidades.map((habilidade) => (
            <li key={habilidade.nome} className="border-t-2 border-linha pt-6">
              <p className="text-sm font-semibold text-violeta">{habilidade.etiqueta}</p>
              <h3 className="mt-1.5 text-2xl font-bold tracking-[-0.02em]">{habilidade.nome}</h3>
              <p className="mt-3 text-suave">{habilidade.descricao}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
