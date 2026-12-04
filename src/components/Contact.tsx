import { contato, perfil } from "@/data/profile";
import {
  Botao,
  IconeEmail,
  IconeExterno,
  IconeGithub,
  IconeLinkedin,
  IconeWhatsapp,
  Link,
  TituloSecao,
} from "@/components/ui";

const canais = [
  { ...contato.email, Icone: IconeEmail },
  { ...contato.linkedin, Icone: IconeLinkedin },
  { ...contato.github, Icone: IconeGithub },
];

export function Contact() {
  return (
    <section id="contato" aria-labelledby="titulo-contato" className="pb-20 lg:pb-28">
      <div className="conteiner">
        <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-tinta px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div
            aria-hidden="true"
            className="malha-clara absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_80%_at_100%_0%,black,transparent)]"
          />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
            <div>
              <TituloSecao id="titulo-contato" titulo={contato.titulo} descricao={contato.descricao} claro />

              <div className="mt-9">
                {contato.whatsapp ? (
                  <Botao
                    href={contato.whatsapp.link}
                    externo
                    variante="claro"
                    className="w-full sm:w-auto"
                    icone={<IconeWhatsapp className="h-5 w-5 text-verde" />}
                  >
                    {contato.whatsapp.rotulo}
                  </Botao>
                ) : (
                  <Botao href={contato.email.link} variante="claro" icone={<IconeEmail />}>
                    Enviar e-mail
                  </Botao>
                )}
                <p className="mt-3 text-sm text-white/65">
                  {contato.whatsapp
                    ? "Abre uma conversa direto no WhatsApp."
                    : "Abre o seu aplicativo de e-mail."}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-sans text-sm font-medium text-white/65">Ou fale por outro canal</h3>
              <ul className="mt-3 divide-y divide-white/10 border-y border-white/10">
                {canais.map(({ rotulo, valor, link, Icone }) => (
                  <li key={rotulo}>
                    <Link
                      href={link}
                      externo={link.startsWith("http")}
                      className="group flex items-center gap-4 py-4.5"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/8 text-white transition-colors duration-200 group-hover:bg-violeta">
                        <Icone className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm text-white/65">{rotulo}</span>
                        <span className="block font-semibold break-all sm:truncate">{valor}</span>
                      </span>
                      <IconeExterno className="h-5 w-5 shrink-0 text-white/50 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white motion-reduce:transition-none" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-linha">
      <div className="conteiner flex flex-col gap-4 py-8 text-sm text-suave sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {perfil.nome}. Site feito por mim, com React e Tailwind CSS.
        </p>
        <a href="#inicio" className="font-medium text-tinta hover:text-violeta">
          Voltar ao topo
        </a>
      </div>
    </footer>
  );
}
