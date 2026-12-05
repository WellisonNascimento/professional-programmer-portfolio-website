import { useState, type FormEvent } from "react";
import { contato, perfil } from "@/data/profile";
import {
  Icone,
  IconeEmail,
  IconeGithub,
  IconeLinkedin,
  IconeWhatsapp,
  Link,
  TituloSecao,
  ordem,
} from "@/components/ui";

const redes = [
  { ...contato.github, Icone: IconeGithub },
  { ...contato.linkedin, Icone: IconeLinkedin },
  ...(contato.whatsapp ? [{ rotulo: "WhatsApp", link: contato.whatsapp.link, Icone: IconeWhatsapp }] : []),
  { ...contato.email, Icone: IconeEmail },
];

const campo =
  "w-full rounded-xl border border-linha bg-white/[0.03] px-4 py-3 text-sm text-tinta placeholder:text-apagado transition-colors focus:border-azul/70 focus:bg-white/[0.05] focus:outline-none";

/** Formulário sem servidor: monta a mensagem e abre no WhatsApp (ou no e-mail). */
function Formulario() {
  const [erro, setErro] = useState("");

  const enviar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    const dados = new FormData(evento.currentTarget);
    const nome = String(dados.get("nome") ?? "").trim();
    const email = String(dados.get("email") ?? "").trim();
    const mensagem = String(dados.get("mensagem") ?? "").trim();
    if (!nome || !mensagem) {
      setErro("Preencha seu nome e a mensagem.");
      return;
    }
    setErro("");
    const texto = `Olá, Wellison! Sou ${nome}${email ? ` (${email})` : ""}.\n\n${mensagem}`;
    const destino = contato.whatsapp
      ? `${contato.whatsapp.link}?text=${encodeURIComponent(texto)}`
      : `${contato.email.link}?subject=${encodeURIComponent("Contato pelo portfólio")}&body=${encodeURIComponent(texto)}`;
    window.open(destino, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={enviar} noValidate data-revelar style={ordem(3)} className="vidro rounded-3xl p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Seu nome</span>
          <input name="nome" required autoComplete="name" placeholder="Seu nome" className={campo} />
        </label>
        <label className="block">
          <span className="sr-only">Seu e-mail (opcional)</span>
          <input name="email" type="email" autoComplete="email" placeholder="Seu e-mail (opcional)" className={campo} />
        </label>
      </div>
      <label className="mt-4 block">
        <span className="sr-only">Sua mensagem</span>
        <textarea name="mensagem" required rows={5} placeholder="Conte sobre o seu projeto" className={`${campo} resize-y`} />
      </label>
      <p role="alert" className="mt-2 min-h-5 text-sm text-[#ff8a8a]">
        {erro}
      </p>
      <button type="submit" className="botao botao-cheio mt-2 w-full rounded-xl">
        {contato.whatsapp ? "Enviar pelo WhatsApp" : "Enviar por e-mail"}
        <Icone nome="enviar" className="h-4 w-4" />
      </button>
      <p className="mt-3 text-center text-xs text-apagado">
        {contato.whatsapp ? "A mensagem abre pronta no WhatsApp, é só enviar." : "A mensagem abre pronta no seu e-mail."}
      </p>
    </form>
  );
}

export function Contact() {
  return (
    <section id="contato" tabIndex={-1} aria-labelledby="titulo-contato" className="py-20 outline-none lg:py-28">
      <div className="conteiner max-w-[60rem]">
        <TituloSecao id="titulo-contato" rotulo="Vamos trabalhar juntos" titulo="Fale comigo" />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <h3 data-revelar style={ordem(2)} className="text-xl font-bold">
              {contato.titulo}
            </h3>
            <p data-revelar style={ordem(3)} className="mt-3 text-sm leading-relaxed text-suave">
              {contato.descricao}
            </p>

            <ul className="mt-6 space-y-3">
              <li data-revelar style={ordem(4)}>
                <a href={contato.email.link} className="vidro group flex items-center gap-4 rounded-xl p-4 transition-colors hover:border-azul/50">
                  <span className="text-azul">
                    <IconeEmail />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.625rem] font-semibold tracking-[0.16em] text-apagado uppercase">E-mail</span>
                    <span className="block text-sm font-semibold break-all">{contato.email.valor}</span>
                  </span>
                </a>
              </li>
              {contato.whatsapp ? (
                <li data-revelar style={ordem(5)}>
                  <Link
                    href={contato.whatsapp.link}
                    externo
                    className="vidro group flex items-center gap-4 rounded-xl p-4 transition-colors hover:border-azul/50"
                  >
                    <span className="text-azul">
                      <IconeWhatsapp />
                    </span>
                    <span>
                      <span className="block text-[0.625rem] font-semibold tracking-[0.16em] text-apagado uppercase">WhatsApp</span>
                      <span className="block text-sm font-semibold">{contato.whatsapp.telefone}</span>
                    </span>
                  </Link>
                </li>
              ) : null}
            </ul>

            <ul data-revelar style={ordem(6)} className="mt-6 flex gap-3" aria-label="Redes">
              {redes.map(({ rotulo, link, Icone: IconeRede }) => (
                <li key={rotulo}>
                  <Link
                    href={link}
                    externo={link.startsWith("http")}
                    className="vidro grid size-11 place-items-center rounded-xl text-suave transition-[color,background-color,transform] duration-300 hover:-translate-y-1 hover:bg-azul hover:text-white"
                  >
                    <IconeRede className="h-[1.125rem] w-[1.125rem]" />
                    <span className="sr-only">{rotulo}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <Formulario />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-linha">
      <div className="conteiner max-w-[60rem] py-12">
        <p className="font-display text-2xl font-black text-azul">{perfil.nome}</p>
        <p className="mt-2 text-sm text-suave">{perfil.chamada}</p>
        <div className="mt-8 flex flex-col gap-3 text-xs text-apagado sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {perfil.nome}. Site feito por mim, com React e Tailwind CSS.
          </p>
          <a href="#inicio" className="font-semibold text-tinta hover:text-azul">
            Voltar ao topo ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
