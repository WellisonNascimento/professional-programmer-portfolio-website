import clsx from "clsx";
import type { Projeto } from "@/data/profile";
import { avisoProjetos, projetos } from "@/data/profile";
import { usarTilt } from "@/lib/motion";
import { CabecalhoSecao, IconeExterno, IconeGithub } from "@/components/ui";

function Etiqueta({ children }: { children: React.ReactNode }) {
  return (
    <span className="rotulo rounded-[2px] border border-line bg-panel px-2.5 py-1.5 text-[9px] text-nevoa">
      {children}
    </span>
  );
}

function Acoes({ projeto }: { projeto: Projeto }) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-3">
      {projeto.site ? (
        <a
          href={projeto.site}
          target="_blank"
          rel="noopener noreferrer"
          className="rotulo group inline-flex items-center gap-2.5 rounded-[3px] bg-violeta px-5 py-3.5 text-ink transition-colors duration-200 hover:bg-lilas"
        >
          Ver site
          <IconeExterno className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          <span className="sr-only">(abre em nova aba)</span>
        </a>
      ) : (
        <span
          className="rotulo inline-flex cursor-not-allowed items-center rounded-[3px] border border-dashed border-line px-5 py-3.5 text-nevoa/70"
          title="Este link ainda não foi adicionado"
        >
          Em breve
        </span>
      )}

      {projeto.codigo ? (
        <a
          href={projeto.codigo}
          target="_blank"
          rel="noopener noreferrer"
          className="rotulo inline-flex items-center gap-2.5 rounded-[3px] border border-line px-5 py-3.5 text-papel transition-colors duration-200 hover:border-violeta hover:bg-panel"
        >
          <IconeGithub className="h-4 w-4" />
          Ver código
          <span className="sr-only">(abre em nova aba)</span>
        </a>
      ) : (
        <span
          className="rotulo inline-flex cursor-not-allowed items-center rounded-[3px] border border-dashed border-line px-5 py-3.5 text-nevoa/70"
          title="Este link ainda não foi adicionado"
        >
          Em breve
        </span>
      )}
    </div>
  );
}

function Card({
  projeto,
  indice,
  destaque = false,
}: {
  projeto: Projeto;
  indice: number;
  destaque?: boolean;
}) {
  const ref = usarTilt<HTMLDivElement>();

  return (
    <article
      data-reveal
      style={{ "--atraso": `${(indice % 2) * 90}ms` } as React.CSSProperties}
      className={clsx("h-full", destaque ? "lg:col-span-2" : "")}
    >
      <div
        ref={ref}
        className={clsx(
          "placa relative flex h-full flex-col overflow-hidden rounded-[4px] border border-line bg-panel/70",
          destaque ? "lg:flex-row" : "",
        )}
      >
        <div
          className="brilho pointer-events-none absolute inset-0 z-10"
          aria-hidden="true"
        />

        {/* Prévia */}
        <div
          className={clsx(
            "relative shrink-0 overflow-hidden bg-gradient-to-br from-panelalt to-violeta/20",
            destaque ? "lg:w-[52%]" : "",
          )}
        >
          <img
            src={projeto.imagem}
            alt={projeto.imagemAlt}
            loading="lazy"
            decoding="async"
            width={1366}
            height={768}
            className={clsx(
              "w-full object-cover transition-transform duration-700 ease-out",
              destaque ? "h-64 lg:h-full lg:min-h-[26rem]" : "h-56 sm:h-64",
            )}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-panel via-panel/10 to-transparent"
            aria-hidden="true"
          />
          <span className="num absolute left-4 top-4 rounded-[2px] bg-ink/80 px-2.5 py-1.5 text-[10px] text-sinal">
            {String(indice + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Conteúdo */}
        <div
          className={clsx(
            "relative z-20 flex flex-1 flex-col p-6 sm:p-8",
            destaque ? "lg:justify-center lg:p-12" : "",
          )}
        >
          <div className="flex flex-wrap items-center gap-2">
            {projeto.etiquetas.map((etiqueta) => (
              <Etiqueta key={etiqueta}>{etiqueta}</Etiqueta>
            ))}
          </div>

          <h3
            className={clsx(
              "mt-5 leading-[1.05] font-extrabold tracking-[-0.02em]",
              destaque ? "text-3xl sm:text-[2.6rem]" : "text-2xl sm:text-[1.75rem]",
            )}
          >
            {projeto.nome}
          </h3>

          <p
            className={clsx(
              "mt-4 leading-relaxed text-nevoa",
              destaque ? "max-w-xl text-lg sm:text-xl" : "text-base",
            )}
          >
            {projeto.descricao}
          </p>

          <p className="rotulo mt-5 text-[10px] text-lilas">
            Projeto fictício · criado para portfólio
          </p>

          <Acoes projeto={projeto} />
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [primeiro, ...resto] = projetos;

  return (
    <section
      id="projetos"
      aria-labelledby="titulo-projetos"
      className="relative mx-auto w-full max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32 xl:pl-28"
    >
      <CabecalhoSecao
        id="titulo-projetos"
        numero="04"
        titulo="Projetos"
        chamada={avisoProjetos}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
        {primeiro ? <Card projeto={primeiro} indice={0} destaque /> : null}

        {resto.map((projeto, indice) => (
          <div
            key={projeto.nome}
            className={clsx(indice % 2 === 1 ? "lg:mt-16" : "")}
          >
            <Card projeto={projeto} indice={indice + 1} />
          </div>
        ))}
      </div>
    </section>
  );
}
