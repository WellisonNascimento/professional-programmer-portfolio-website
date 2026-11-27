import clsx from "clsx";
import { secoes } from "@/data/profile";

/** Trilho lateral do "painel": índice 01–05 fora da coluna de conteúdo. */
export function Rail({ secaoAtiva }: { secaoAtiva: string }) {
  return (
    <nav
      aria-label="Índice das seções"
      className="fixed left-8 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-5 xl:flex"
    >
      {secoes.map((secao) => {
        const ativo = secaoAtiva === secao.id;
        return (
          <a
            key={secao.id}
            href={`#${secao.id}`}
            className="group flex items-center gap-3"
            aria-current={ativo ? "true" : undefined}
          >
            <span
              className={clsx(
                "num text-[10px] transition-colors duration-300",
                ativo ? "text-sinal" : "text-nevoa/50 group-hover:text-nevoa",
              )}
            >
              {secao.numero}
            </span>
            <span
              className={clsx(
                "trilho-item h-px bg-violeta",
                ativo ? "w-12 opacity-100" : "w-5 opacity-40 group-hover:w-8",
              )}
            />
            <span
              className={clsx(
                "rotulo whitespace-nowrap text-[9px] transition-opacity duration-300",
                ativo
                  ? "text-papel opacity-100"
                  : "text-nevoa opacity-0 group-hover:opacity-100",
              )}
            >
              {secao.rotulo}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
