import { useEffect, useLayoutEffect, useRef, useState } from "react";
import clsx from "clsx";
import { contato, perfil, secoes } from "@/data/profile";
import { useRolou } from "@/lib/motion";
import { IconeWhatsapp, Link } from "@/components/ui";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const cta = contato.whatsapp
  ? { href: contato.whatsapp.link, rotulo: "WhatsApp", externo: true }
  : { href: "#contato", rotulo: "Contato", externo: false };

/** Menu em pílulas com um destaque que desliza até o item ativo (ou o item sob o mouse). */
function MenuPilulas({ secaoAtiva }: { secaoAtiva: string }) {
  const trilhoRef = useRef<HTMLUListElement>(null);
  const [alvo, setAlvo] = useState<string | null>(null);
  const [caixa, setCaixa] = useState<{ x: number; w: number } | null>(null);
  const foco = alvo ?? secaoAtiva;

  useIsoLayoutEffect(() => {
    const medir = () => {
      const trilho = trilhoRef.current;
      const link = trilho?.querySelector<HTMLElement>(`a[href="#${foco}"]`);
      if (!trilho || !link) return;
      setCaixa({ x: link.offsetLeft, w: link.offsetWidth });
    };
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, [foco]);

  return (
    <nav aria-label="Menu principal" className="hidden lg:block">
      <ul
        ref={trilhoRef}
        onMouseLeave={() => setAlvo(null)}
        className="vidro relative flex items-center gap-1 rounded-full p-1"
      >
        <span
          aria-hidden="true"
          className="absolute top-1 bottom-1 rounded-full bg-azul/20 ring-1 ring-azul/50 shadow-[0_0_18px_color-mix(in_oklab,var(--color-azul)_35%,transparent)] transition-[left,width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
          style={caixa ? { left: caixa.x, width: caixa.w } : { opacity: 0 }}
        />
        {secoes.map((secao) => (
          <li key={secao.id} className="relative">
            <a
              href={`#${secao.id}`}
              onMouseEnter={() => setAlvo(secao.id)}
              onFocus={() => setAlvo(secao.id)}
              onBlur={() => setAlvo(null)}
              aria-current={secaoAtiva === secao.id ? "location" : undefined}
              className={clsx(
                "block rounded-full px-4 py-2 text-[0.6875rem] font-semibold tracking-[0.16em] uppercase transition-colors duration-300",
                foco === secao.id ? "text-white" : "text-apagado hover:text-white",
              )}
            >
              {secao.rotulo}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Header({ secaoAtiva }: { secaoAtiva: string }) {
  const [aberto, setAberto] = useState(false);
  const rolou = useRolou(40);
  const botaoRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Menu móvel: trava a rolagem, foca o primeiro link, fecha com Esc
  // e fecha sozinho se a tela crescer para o tamanho de computador.
  useEffect(() => {
    if (!aberto) return;

    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector("a")?.focus();

    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        setAberto(false);
        botaoRef.current?.focus();
      }
    };
    const telaGrande = window.matchMedia("(min-width: 1024px)");
    const aoMudarTela = () => telaGrande.matches && setAberto(false);

    window.addEventListener("keydown", aoTeclar);
    telaGrande.addEventListener("change", aoMudarTela);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", aoTeclar);
      telaGrande.removeEventListener("change", aoMudarTela);
    };
  }, [aberto]);

  const fechar = () => setAberto(false);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,height] duration-500",
        aberto ? "bg-fundo" : rolou ? "bg-fundo/40 backdrop-blur-md lg:bg-transparent lg:backdrop-blur-none" : "bg-transparent",
      )}
    >
      <div className="conteiner grid h-[4.5rem] grid-cols-[1fr_auto] items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
        <a href="#inicio" className="font-display text-xl font-extrabold tracking-[0.04em] uppercase">
          {perfil.primeiroNome}
          <span className="text-azul">.</span>
        </a>

        <MenuPilulas secaoAtiva={secaoAtiva} />

        <div className="flex items-center justify-end gap-2">
          <div className="hidden sm:block">
            <Link
              href={cta.href}
              externo={cta.externo}
              className="vidro inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-[0.6875rem] font-semibold tracking-[0.16em] uppercase transition-colors hover:border-azul/60 hover:text-white"
            >
              {contato.whatsapp ? <IconeWhatsapp className="h-4 w-4 text-azul" /> : null}
              {cta.rotulo}
            </Link>
          </div>

          <button
            ref={botaoRef}
            type="button"
            onClick={() => setAberto((valor) => !valor)}
            aria-expanded={aberto}
            aria-controls="menu-movel"
            className="vidro grid size-11 place-items-center rounded-full lg:hidden"
          >
            <span className="sr-only">{aberto ? "Fechar menu" : "Abrir menu"}</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
              <path
                d={aberto ? "M6 6 18 18M18 6 6 18" : "M4 8h16M8 16h12"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        id="menu-movel"
        ref={menuRef}
        hidden={!aberto}
        data-lenis-prevent
        className="h-[calc(100dvh-4.5rem)] overflow-y-auto bg-fundo lg:hidden"
      >
        <nav aria-label="Menu principal" className="conteiner py-6">
          <ul>
            {secoes.map((secao, indice) => (
              <li key={secao.id} className="border-b border-linha">
                <a
                  href={`#${secao.id}`}
                  onClick={fechar}
                  aria-current={secaoAtiva === secao.id ? "location" : undefined}
                  className="flex items-baseline gap-4 py-4 font-display text-3xl font-bold aria-[current]:text-azul"
                >
                  <span className="text-xs font-semibold text-apagado">0{indice + 1}</span>
                  {secao.rotulo}
                </a>
              </li>
            ))}
          </ul>
          <Link
            href={cta.href}
            externo={cta.externo}
            onClick={fechar}
            className="botao botao-cheio mt-8 w-full"
          >
            {contato.whatsapp ? <IconeWhatsapp className="h-5 w-5" /> : null}
            {contato.whatsapp ? "Conversar no WhatsApp" : "Fale comigo"}
          </Link>
        </nav>
      </div>
    </header>
  );
}
