import { habilidades } from "@/data/profile";
import { CabecalhoSecao } from "@/components/ui";

export function Skills() {
  return (
    <section
      id="habilidades"
      aria-labelledby="titulo-habilidades"
      className="relative border-y border-line bg-panel/40"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32 xl:pl-28">
        <CabecalhoSecao
          id="titulo-habilidades"
          numero="03"
          titulo="Habilidades"
          chamada="As tecnologias e ferramentas que uso para criar e apresentar projetos digitais."
        />

        <ul className="border-t border-line">
          {habilidades.map((habilidade, indice) => (
            <li
              key={habilidade.nome}
              data-reveal
              style={{ "--atraso": `${indice * 90}ms` } as React.CSSProperties}
              className="group grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-4 border-b border-line py-8 transition-colors duration-300 hover:bg-violeta/5 motion-reduce:transition-none sm:grid-cols-[4.5rem_minmax(0,1fr)] lg:grid-cols-[4.5rem_minmax(0,18rem)_minmax(0,1fr)] lg:gap-10"
            >
              <span className="num text-sm text-lilas transition-colors duration-300 group-hover:text-sinal motion-reduce:transition-none">
                {String(indice + 1).padStart(2, "0")}
              </span>

              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                <h3 className="text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl">
                  {habilidade.nome}
                </h3>
                <span className="rotulo text-[10px] text-nevoa">
                  {habilidade.etiqueta}
                </span>
              </div>

              <p className="col-start-2 max-w-2xl text-base leading-relaxed text-nevoa sm:text-lg lg:col-start-auto">
                {habilidade.descricao}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
