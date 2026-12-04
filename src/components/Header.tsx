import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { contato, perfil, secoes } from "@/data/profile";
import { useRolou } from "@/lib/motion";
import { Botao, IconeWhatsapp } from "@/components/ui";

const linksMenu = secoes.filter((secao) => secao.id !== "inicio");
const cta = contato.whatsapp
  ? { href: contato.whatsapp.link, rotulo: "Conversar no WhatsApp", externo: true }
  : { href: "#contato", rotulo: "Fale comigo", externo: false };

function Marca() {
  return (
    <a href="#inicio" className="flex items-center gap-3 rounded-lg">
      {/* A foto é de corpo inteiro: ampliamos e posicionamos para mostrar o rosto. */}
      <span
        aria-hidden="true"
        className="relative size-10 shrink-0 overflow-hidden rounded-full bg-tinta ring-2 ring-superficie shadow-[0_0_0_1px_var(--color-linha)]"
      >
        <img
          src={perfil.foto.src}
          alt=""
          width={768}
          height={1196}
          decoding="async"
          className="absolute top-[-78%] left-[-80%] w-[320%] max-w-none"
        />
      </span>
      <span className="leading-tight">
        <span className="block font-display text-[0.9375rem] font-semibold">{perfil.nome}</span>
        <span className="block text-[0.8125rem] text-suave">{perfil.titulo}</span>
      </span>
    </a>
  );
}

export function Header({ secaoAtiva }: { secaoAtiva: string }) {
  const [aberto, setAberto] = useState(false);
  const rolou = useRolou();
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
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300",
        rolou || aberto
          ? "border-linha bg-fundo/85 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="conteiner flex h-16 items-center justify-between gap-6 lg:h-[4.5rem]">
        <Marca />

        <nav aria-label="Menu principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {linksMenu.map((secao) => {
              const ativo = secaoAtiva === secao.id;
              return (
                <li key={secao.id}>
                  <a
                    href={`#${secao.id}`}
                    aria-current={ativo ? "location" : undefined}
                    className={clsx(
                      "relative block rounded-lg px-3.5 py-2 text-[0.9375rem] font-medium transition-colors duration-200",
                      "after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-violeta after:transition-transform after:duration-300",
                      ativo
                        ? "text-tinta after:scale-x-100"
                        : "text-suave after:scale-x-0 hover:text-tinta",
                    )}
                  >
                    {secao.rotulo}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Envolvido num div: "hidden" no próprio botão brigaria com o inline-flex dele. */}
          <div className="hidden sm:block">
            <Botao
              href={cta.href}
              externo={cta.externo}
              className="min-h-10 rounded-[10px] px-4 text-sm"
              icone={contato.whatsapp ? <IconeWhatsapp className="h-4 w-4" /> : null}
            >
              {cta.rotulo}
            </Botao>
          </div>

          <button
            ref={botaoRef}
            type="button"
            onClick={() => setAberto((valor) => !valor)}
            aria-expanded={aberto}
            aria-controls="menu-movel"
            className="grid size-11 place-items-center rounded-[10px] bg-superficie ring-1 ring-linha lg:hidden"
          >
            <span className="sr-only">{aberto ? "Fechar menu" : "Abrir menu"}</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
              <path
                d={aberto ? "M6 6 18 18M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"}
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
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-linha bg-fundo lg:hidden"
      >
        <nav aria-label="Menu principal" className="conteiner py-4">
          <ul>
            {linksMenu.map((secao) => (
              <li key={secao.id} className="border-b border-linha">
                <a
                  href={`#${secao.id}`}
                  onClick={fechar}
                  aria-current={secaoAtiva === secao.id ? "location" : undefined}
                  className="flex items-center justify-between py-4 font-display text-2xl font-semibold aria-[current]:text-violeta"
                >
                  {secao.rotulo}
                </a>
              </li>
            ))}
          </ul>
          <Botao
            href={cta.href}
            externo={cta.externo}
            onClick={fechar}
            className="mt-8 w-full"
            icone={contato.whatsapp ? <IconeWhatsapp className="h-5 w-5" /> : null}
          >
            {cta.rotulo}
          </Botao>
        </nav>
      </div>
    </header>
  );
}
