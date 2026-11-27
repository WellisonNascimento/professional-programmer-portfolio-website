import { contato, habilidades, perfil } from "@/data/profile";
import { IconeExterno, IconeWhatsapp } from "@/components/ui";

const outrosCanais = [contato.email, contato.github, contato.linkedin];

export function Contact() {
  return (
    <section
      id="contato"
      aria-labelledby="titulo-contato"
      className="relative isolate overflow-hidden border-t border-line bg-panel/40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-48 -z-10 h-[32rem] w-[32rem] rounded-full bg-violeta/10 blur-[120px]"
      />

      <div className="mx-auto w-full max-w-[1400px] px-6 py-24 lg:px-10 lg:py-36 xl:pl-28">
        <div data-reveal className="flex items-center gap-4">
          <span className="num text-xs text-sinal">05</span>
          <span aria-hidden="true" className="h-px w-16 bg-line" />
          <span className="rotulo text-nevoa">Contato</span>
        </div>

        <div className="mt-10 grid gap-16 lg:mt-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-20">
          <div data-reveal>
            <h2
              id="titulo-contato"
              className="max-w-3xl text-[clamp(2.75rem,6.5vw,5.75rem)] leading-[0.98] font-extrabold tracking-[-0.045em]"
            >
              {contato.chamada}{" "}
              <br />
              <span className="font-voz font-normal tracking-[-0.025em] text-lilas italic">
                {contato.destaque}
              </span>
            </h2>
            <p className="mt-7 max-w-lg text-base leading-relaxed text-nevoa sm:text-lg">
              {contato.descricao}
            </p>

            {contato.whatsapp ? (
              <a
                href={contato.whatsapp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-9 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-[3px] bg-lilas px-6 py-4 text-sm font-bold text-ink transition-colors duration-200 hover:bg-papel motion-reduce:transition-none sm:w-auto sm:px-7"
              >
                <IconeWhatsapp className="h-5 w-5 shrink-0" />
                <span>{contato.whatsapp.rotulo}</span>
                <IconeExterno className="ml-2 h-4 w-4 shrink-0 transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 motion-reduce:transition-none" />
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            ) : (
              <a
                href={contato.email.link}
                className="group mt-9 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-[3px] bg-lilas px-6 py-4 text-sm font-bold text-ink transition-colors duration-200 hover:bg-papel motion-reduce:transition-none sm:w-auto sm:px-7"
              >
                Enviar e-mail
                <IconeExterno className="ml-2 h-4 w-4 shrink-0" />
              </a>
            )}
            <p className="mt-4 text-sm leading-relaxed text-nevoa">
              {contato.whatsapp
                ? "O link abre uma conversa diretamente no WhatsApp."
                : "O link abre seu aplicativo de e-mail."}
            </p>
          </div>

          <div
            data-reveal
            style={{ "--atraso": "100ms" } as React.CSSProperties}
            className="w-full"
          >
            <p className="rotulo text-nevoa">Ou escolha outro canal</p>
            <ul className="mt-5 border-t border-line">
              {outrosCanais.map((canal) => {
                const externo = canal.link.startsWith("http");
                return (
                  <li key={canal.rotulo} className="border-b border-line">
                    <a
                      href={canal.link}
                      {...(externo
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group flex min-h-24 items-center justify-between gap-4 py-5"
                    >
                      <span className="min-w-0">
                        <span className="rotulo block text-[10px] text-nevoa">
                          {canal.rotulo}
                        </span>
                        <span className="mt-2 block break-all text-base font-semibold text-papel transition-colors duration-200 group-hover:text-lilas motion-reduce:transition-none sm:break-normal sm:text-lg">
                          {canal.valor}
                        </span>
                        {externo ? (
                          <span className="sr-only"> (abre em nova aba)</span>
                        ) : null}
                      </span>
                      <IconeExterno className="h-5 w-5 shrink-0 text-nevoa transition duration-200 group-hover:text-lilas motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1 motion-reduce:transition-none" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-12 lg:px-10 xl:pl-28">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-2xl font-extrabold tracking-[-0.02em]">
              {perfil.nome}
            </p>
            <p className="rotulo mt-2 text-nevoa">{perfil.titulo}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={contato.github.link}
              target="_blank"
              rel="noopener noreferrer"
              className="rotulo link-sublinhado text-nevoa hover:text-papel"
            >
              GitHub
            </a>
            <a
              href={contato.linkedin.link}
              target="_blank"
              rel="noopener noreferrer"
              className="rotulo link-sublinhado text-nevoa hover:text-papel"
            >
              LinkedIn
            </a>
            <a
              href={contato.email.link}
              className="rotulo link-sublinhado text-nevoa hover:text-papel"
            >
              E-mail
            </a>
            <a
              href="#inicio"
              className="rotulo link-sublinhado text-sinal hover:text-papel"
            >
              Voltar ao topo
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="rotulo text-[10px] text-nevoa">
            © {ano} {perfil.nome} — {perfil.titulo}
          </p>
          <p className="rotulo text-[10px] text-nevoa">
            {habilidades.map((habilidade) => habilidade.nome).join(" · ")}
          </p>
        </div>
      </div>
    </footer>
  );
}
