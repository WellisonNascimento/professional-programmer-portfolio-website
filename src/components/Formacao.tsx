import { formacao } from "@/data/profile";
import { Icone, TituloSecao, ordem } from "@/components/ui";

/** Cards de formação, no lugar dos "marcos" da referência. */
export function Formacao() {
  return (
    <section id="formacao" tabIndex={-1} aria-labelledby="titulo-formacao" className="py-16 outline-none lg:py-20">
      <div className="conteiner max-w-[60rem]">
        <TituloSecao id="titulo-formacao" rotulo="Estudos" titulo="Formação" />

        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {formacao.map((item, i) => (
            <li
              key={item.curso}
              data-revelar
              style={ordem(2 + i)}
              className="card-3d vidro flex flex-col gap-3 rounded-2xl p-6"
            >
              <span className="text-azul">
                <Icone nome="documento" className="h-6 w-6" />
              </span>
              <h3 className="text-base font-bold">{item.curso}</h3>
              <p className="text-xs font-semibold tracking-[0.12em] text-apagado uppercase">
                {item.instituicao} · {item.periodo}
              </p>
              <p className="text-sm leading-relaxed text-suave">{item.descricao}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
