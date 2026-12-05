import { useState } from "react";
import clsx from "clsx";
import { avisoProjetos, projetos } from "@/data/profile";
import { IconeExterno, IconeGithub, Link, TituloSecao, ordem } from "@/components/ui";

/** Acordeão horizontal: o card sob o mouse (ou focado) se expande; os outros viram colunas finas. */
export function Projects() {
  const [ativo, setAtivo] = useState(0);

  return (
    <section id="projetos" tabIndex={-1} aria-labelledby="titulo-projetos" className="py-20 outline-none lg:py-28">
      <div className="conteiner max-w-[60rem]">
        <TituloSecao id="titulo-projetos" rotulo="Trabalhos" titulo="Projetos em destaque" descricao={avisoProjetos} />

        <ul data-revelar style={ordem(3)} className="mt-10 flex flex-col gap-3 md:h-[28rem] md:flex-row">
          {projetos.map((projeto, i) => {
            const aberto = ativo === i;
            return (
              <li
                key={projeto.nome}
                data-ativo={aberto}
                onMouseEnter={() => setAtivo(i)}
                onFocusCapture={() => setAtivo(i)}
                onClick={() => setAtivo(i)}
                className={clsx(
                  "acordeao-item vidro relative overflow-hidden rounded-[2rem] md:min-w-20 md:basis-0",
                  aberto
                    ? "min-h-[24rem] grow-[3.2] border-violeta/50 bg-[rgb(14_14_22/0.85)] shadow-[0_0_40px_rgb(79_59_235/0.25)] md:min-h-0"
                    : "grow-[0.6] cursor-pointer",
                )}
              >
                {/* Miniatura do projeto ao fundo. */}
                <img
                  src={projeto.imagem}
                  alt={projeto.imagemAlt}
                  loading="lazy"
                  decoding="async"
                  width={1366}
                  height={768}
                  className={clsx(
                    "absolute inset-0 h-full w-full object-cover object-top transition-[opacity,scale] duration-700",
                    aberto
                      ? "opacity-25 md:opacity-40 [mask-image:linear-gradient(to_top,transparent_20%,#000_85%)] md:[mask-image:linear-gradient(to_left,#000_25%,transparent_90%)]"
                      : "scale-110 opacity-20",
                  )}
                />

                {/* Nome na vertical quando fechado (só no computador). */}
                <p
                  aria-hidden="true"
                  className={clsx(
                    "pointer-events-none absolute inset-0 hidden items-center justify-center transition-opacity duration-300 md:flex",
                    aberto ? "opacity-0" : "opacity-100",
                  )}
                >
                  <span className="rotate-180 font-display text-sm font-bold tracking-[0.2em] whitespace-nowrap uppercase [writing-mode:vertical-rl]">
                    {projeto.nome}
                  </span>
                </p>

                <div className="acordeao-detalhes relative flex h-full flex-col justify-end gap-3 p-6 md:w-[min(34rem,100%)] md:min-w-[22rem] md:p-8">
                  <p className="text-[0.625rem] font-bold tracking-[0.2em] text-azul uppercase">
                    0{i + 1} · {projeto.tipo}
                  </p>
                  <h3 className="text-2xl font-bold md:text-3xl">{projeto.nome}</h3>
                  <div className={clsx("flex flex-col gap-3", !aberto && "max-md:hidden")}>
                    <p className="max-w-md text-sm leading-relaxed text-suave">{projeto.descricao}</p>
                    <ul className="flex flex-wrap gap-2" aria-label="Tecnologias">
                      {projeto.tecnologias.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-violeta/40 bg-violeta/15 px-3 py-1 text-[0.6875rem] font-semibold"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {projeto.site ? (
                      <Link href={projeto.site} externo className="botao botao-cheio min-h-10 px-5 py-2 text-xs">
                        Ver site <IconeExterno className="h-3.5 w-3.5" />
                        <span className="sr-only"> {projeto.nome}</span>
                      </Link>
                    ) : null}
                    {projeto.codigo ? (
                      <Link href={projeto.codigo} externo className="botao botao-contorno min-h-10 px-5 py-2 text-xs">
                        <IconeGithub className="h-4 w-4" /> Código
                        <span className="sr-only"> de {projeto.nome}</span>
                      </Link>
                    ) : null}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
