import { contato, perfil, projetos } from "@/data/profile";
import { Botao, IconeGithub, IconeLinkedin, IconeWhatsapp, Janela, Link, atraso } from "@/components/ui";

/* Posição de cada janela na pilha (de trás para a frente). Ao passar o
   mouse, as janelas se afastam um pouco, como cartas abertas na mão. */
const pilha = [
  "right-0 top-0 w-[74%] rotate-[3deg] group-hover:translate-x-3 group-hover:-translate-y-2",
  "left-0 top-[19%] w-[74%] -rotate-[2.5deg] group-hover:-translate-x-3",
  "left-[13%] top-[40%] w-[80%] group-hover:translate-y-2",
];

export function Hero() {
  const vitrine = projetos.slice(0, 3).reverse();

  return (
    <section
      id="inicio"
      aria-labelledby="titulo-inicio"
      className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-40 lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="malha absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_70%_40%,black,transparent)]"
      />

      <div className="conteiner grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <p
            className="entrada inline-flex items-center gap-2.5 rounded-full bg-superficie py-1.5 pr-4 pl-3 text-sm font-medium ring-1 ring-linha"
            style={atraso(0)}
          >
            <span className="pulso size-2 rounded-full bg-verde" aria-hidden="true" />
            {perfil.disponibilidade}
          </p>

          <h1
            id="titulo-inicio"
            className="entrada mt-7 text-[clamp(2.375rem,5.4vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.035em]"
            style={atraso(80)}
          >
            <span className="mb-3 block text-[0.36em] leading-tight font-medium tracking-[-0.01em] text-suave">
              {perfil.nome}, {perfil.titulo.toLowerCase()}
            </span>
            {perfil.chamada}
          </h1>

          <p className="entrada mt-6 max-w-xl text-lg text-suave sm:text-xl" style={atraso(160)}>
            {perfil.resumoHero}
          </p>

          <div className="entrada mt-9 flex flex-col gap-3 sm:flex-row" style={atraso(240)}>
            <Botao href="#projetos">Ver projetos</Botao>
            {contato.whatsapp ? (
              <Botao
                href={contato.whatsapp.link}
                externo
                variante="secundario"
                icone={<IconeWhatsapp className="h-5 w-5 text-verde" />}
              >
                {contato.whatsapp.rotulo}
              </Botao>
            ) : (
              <Botao href="#contato" variante="secundario">
                Fale comigo
              </Botao>
            )}
          </div>

          <ul className="entrada mt-8 flex items-center gap-2" style={atraso(320)}>
            {[
              { ...contato.github, Icone: IconeGithub },
              { ...contato.linkedin, Icone: IconeLinkedin },
            ].map(({ rotulo, link, Icone }) => (
              <li key={rotulo}>
                <Link
                  href={link}
                  externo
                  className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-[0.9375rem] font-medium text-suave transition-colors hover:text-tinta"
                >
                  <Icone className="h-5 w-5" />
                  {rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Pilha de janelas com capturas reais dos projetos. */}
        <div aria-hidden="true" className="group relative mx-auto aspect-[10/8.4] w-full max-w-xl lg:max-w-none">
          {vitrine.map((projeto, indice) => (
            <div
              key={projeto.nome}
              className={`entrada-janela absolute transition-[translate] duration-500 ease-out motion-reduce:transition-none ${pilha[indice]}`}
              style={atraso(200 + indice * 140)}
            >
              <Janela
                url={projeto.site}
                src={projeto.imagem}
                alt=""
                prioridade={indice === vitrine.length - 1}
                className={indice === vitrine.length - 1 ? "shadow-janela-alta" : ""}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
