import { useEffect, useState } from "react";
import { perfil, secoes } from "@/data/profile";
import clsx from "clsx";

export function Nav({ secaoAtiva }: { secaoAtiva: string }) {
  const [aberto, setAberto] = useState(false);
  const [rolado, setRolado] = useState(false);
  const [progresso, setProgresso] = useState(0);

  useEffect(() => {
    const aoRolar = () => {
      const y = window.scrollY;
      setRolado(y > 24);
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgresso(total > 0 ? Math.min(100, Math.max(0, (y / total) * 100)) : 0);
    };
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRolar);
    return () => {
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRolar);
    };
  }, []);

  useEffect(() => {
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setAberto(false);
    };
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className="h-[2px] w-full bg-line"
        role="progressbar"
        aria-label="Progresso da leitura"
        aria-valuenow={Math.round(progresso)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="barra-progresso h-full transition-[width] duration-150 ease-out"
          style={{ width: `${progresso}%` }}
        />
      </div>

      <div
        className={clsx(
          "border-b transition-colors duration-300",
          rolado || aberto
            ? "border-line bg-ink/85 backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 px-6 lg:h-20 lg:px-10 xl:pl-28">
          <a
            href="#inicio"
            className="flex items-center gap-3"
            aria-label={`Voltar ao início — ${perfil.nome}`}
          >
            <img
              src={perfil.foto.src}
              alt=""
              aria-hidden="true"
              width={32}
              height={32}
              className="h-8 w-8 rounded-full border border-violeta/70 object-cover object-[50%_30%]"
            />
            <span className="hidden sm:block">
              <span className="block text-sm font-bold tracking-tight">
                {perfil.nome}
              </span>
              <span className="rotulo block text-[10px] text-nevoa">
                {perfil.titulo}
              </span>
            </span>
          </a>

          <nav aria-label="Menu principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {secoes.map((secao) => {
                const ativo = secaoAtiva === secao.id;
                return (
                  <li key={secao.id}>
                    <a
                      href={`#${secao.id}`}
                      aria-current={ativo ? "true" : undefined}
                      className={clsx(
                        "rotulo flex items-center gap-2 rounded-[3px] px-3 py-2 transition-colors duration-200",
                        ativo
                          ? "text-papel"
                          : "text-nevoa hover:text-papel",
                      )}
                    >
                      <span
                        className={clsx(
                          "num text-[9px]",
                          ativo ? "text-sinal" : "text-violeta",
                        )}
                      >
                        {secao.numero}
                      </span>
                      {secao.rotulo}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contato"
              className="rotulo hidden rounded-[3px] border border-violeta/60 bg-violeta/10 px-5 py-3 text-papel transition-colors duration-200 hover:bg-violeta hover:text-ink sm:inline-flex"
            >
              Entrar em contato
            </a>

            <button
              type="button"
              onClick={() => setAberto((valor) => !valor)}
              aria-expanded={aberto}
              aria-controls="menu-mobile"
              aria-label={aberto ? "Fechar menu" : "Abrir menu"}
              className="flex h-11 w-11 items-center justify-center rounded-[3px] border border-line text-papel lg:hidden"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
                {aberto ? (
                  <path
                    d="M6 6 18 18M18 6 6 18"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M4 7h16M4 12h16M4 17h16"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        <div
          id="menu-mobile"
          hidden={!aberto}
          className="border-t border-line bg-ink lg:hidden"
        >
          <nav aria-label="Menu principal (móvel)">
            <ul className="mx-auto max-w-[1400px] px-6 py-4">
              {secoes.map((secao) => (
                <li key={secao.id} className="border-b border-line last:border-b-0">
                  <a
                    href={`#${secao.id}`}
                    onClick={() => setAberto(false)}
                    className="flex items-center gap-4 py-4 transition-colors hover:text-lilas"
                  >
                    <span className="num text-[10px] text-violeta">
                      {secao.numero}
                    </span>
                    <span className="text-lg font-semibold">{secao.rotulo}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="px-6 pb-6">
            <a
              href="#contato"
              onClick={() => setAberto(false)}
              className="rotulo flex items-center justify-center rounded-[3px] bg-violeta px-5 py-4 text-ink"
            >
              Entrar em contato
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
