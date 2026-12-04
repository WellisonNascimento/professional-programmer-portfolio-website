import clsx from "clsx";
import type { Projeto } from "@/data/profile";
import { avisoProjetos, projetos } from "@/data/profile";
import { IconeExterno, IconeGithub, Janela, Link, TituloSecao } from "@/components/ui";

/** "HTML, CSS e JavaScript" */
function listar(itens: string[]) {
  return itens.length < 2
    ? (itens[0] ?? "")
    : `${itens.slice(0, -1).join(", ")} e ${itens[itens.length - 1]}`;
}

function Card({ projeto, destaque = false }: { projeto: Projeto; destaque?: boolean }) {
  const janela = (
    <Janela
      url={projeto.site}
      src={projeto.imagem}
      alt={projeto.imagemAlt}
      className="transition-[translate,box-shadow] duration-300 ease-out group-hover:-translate-y-1.5 group-hover:shadow-janela-alta motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
      imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
    />
  );

  return (
    <article
      className={clsx(
        "group grid grid-cols-1 gap-7",
        destaque && "lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-center lg:gap-14",
      )}
    >
      {/* A imagem também abre o site; fica fora da ordem do Tab para não repetir o link. */}
      {projeto.site ? (
        <a href={projeto.site} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
          {janela}
        </a>
      ) : (
        janela
      )}

      <div>
        <p className="inline-flex rounded-full bg-violeta/10 px-3 py-1 text-[0.8125rem] font-semibold text-violeta">
          {projeto.tipo}
        </p>
        <h3
          className={clsx(
            "mt-4 leading-[1.1] font-bold tracking-[-0.02em]",
            destaque ? "text-[clamp(1.75rem,3vw,2.5rem)]" : "text-2xl",
          )}
        >
          {projeto.nome}
        </h3>
        <p className={clsx("mt-3 max-w-[38rem] text-suave", destaque && "lg:text-lg")}>
          {projeto.descricao}
        </p>
        <p className="mt-3 text-sm text-suave">
          Feito com <span className="font-medium text-tinta">{listar(projeto.tecnologias)}</span>
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          {projeto.site ? (
            <Link
              href={projeto.site}
              externo
              className="group/link inline-flex min-h-11 items-center gap-1.5 font-semibold text-violeta hover:text-violeta-escuro"
            >
              Ver site
              <span className="sr-only"> {projeto.nome}</span>
              <IconeExterno className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transition-none" />
            </Link>
          ) : (
            <span className="text-sm text-suave">Site em breve</span>
          )}

          {projeto.codigo ? (
            <Link
              href={projeto.codigo}
              externo
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-tinta/80 hover:text-tinta"
            >
              <IconeGithub className="h-4.5 w-4.5" />
              Ver código
              <span className="sr-only"> de {projeto.nome}</span>
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [primeiro, ...resto] = projetos;

  return (
    <section id="projetos" aria-labelledby="titulo-projetos" className="py-20 lg:py-28">
      <div className="conteiner">
        <TituloSecao id="titulo-projetos" titulo="Projetos" descricao={avisoProjetos} />

        <ul className="mt-12 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:mt-16 lg:gap-y-20">
          {primeiro ? (
            <li className="md:col-span-2">
              <Card projeto={primeiro} destaque />
            </li>
          ) : null}
          {resto.map((projeto) => (
            <li key={projeto.nome}>
              <Card projeto={projeto} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
