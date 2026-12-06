import { contato, perfil } from "@/data/profile";
import { IconeExterno, IconeWhatsapp, Icone, ordem } from "@/components/ui";

const fotoRecorte = perfil.fotoRecorte;

function Retrato() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[26rem] md:max-w-none">
      {/* Brilho e aro atrás da foto. */}
      <div
        aria-hidden="true"
        className="absolute top-[42%] left-1/2 size-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--color-azul)_28%,transparent),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute top-[42%] left-1/2 size-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-azul/60 shadow-[0_0_40px_color-mix(in_oklab,var(--color-azul)_40%,transparent),inset_0_0_30px_color-mix(in_oklab,var(--color-azul)_20%,transparent)]"
      />
      <div
        aria-hidden="true"
        className="girando absolute top-[42%] left-1/2 size-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border-t-2 border-r-2 border-t-azul/50 border-r-azul/15 border-b-transparent border-l-transparent"
      />

      {fotoRecorte ? (
        <div className="foto-recorte absolute inset-0 overflow-hidden">
          {/* Enquadra do peito para cima, como um retrato. */}
          <img
            src={fotoRecorte}
            alt={perfil.foto.alt}
            width={822}
            height={1280}
            decoding="async"
            fetchPriority="high"
            className="foto-efeito absolute top-[-39%] left-[-17%] w-[164%] max-w-none"
          />
          <div
            aria-hidden="true"
            className="foto-luz absolute top-[-39%] left-[-17%] aspect-[822/1280] w-[164%]"
            style={{ maskImage: `url(${fotoRecorte})`, WebkitMaskImage: `url(${fotoRecorte})` }}
          />
          {/* Contraluz na cor de destaque, nas laterais do corpo. */}
          <div
            aria-hidden="true"
            className="foto-contraluz absolute top-[-39%] left-[-17%] aspect-[822/1280] w-[164%]"
            style={{ "--foto": `url(${fotoRecorte})` } as React.CSSProperties}
          />
        </div>
      ) : (
        <div className="foto-dissolvida absolute inset-0 overflow-hidden">
          <img
            src={perfil.foto.src}
            alt={perfil.foto.alt}
            width={768}
            height={1196}
            decoding="async"
            fetchPriority="high"
            className="absolute top-[-29%] left-[-17%] w-[167%] max-w-none"
          />
        </div>
      )}
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="inicio"
      tabIndex={-1}
      aria-labelledby="titulo-inicio"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-24 pb-10 outline-none md:pt-0 md:pb-0"
    >
      {/* "PORTFÓLIO" gigante, atrás de tudo. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[44%] -z-10 flex -translate-y-1/2 justify-center md:top-[40%] md:justify-end md:pr-[1%]"
      >
        <div data-paralaxe="fantasma" className="texto-fantasma text-[clamp(4.5rem,14vw,13rem)] opacity-90">
          Portfólio
        </div>
      </div>

      <div className="conteiner relative flex flex-1 flex-col md:block">
        {/* Foto no centro da tela. */}
        <div
          data-paralaxe="retrato"
          className="order-2 mt-4 md:absolute md:inset-x-0 md:top-[9%] md:bottom-0 md:mt-0 md:flex md:justify-center"
        >
          <div className="md:aspect-[4/5] md:h-full">
            <Retrato />
          </div>
        </div>

        {/* Texto à esquerda. */}
        <div
          data-paralaxe="esquerda"
          className="relative z-10 max-md:contents md:absolute md:top-[27%] md:left-8 md:max-w-[min(30rem,40%)]"
        >
          {/* No celular: nome acima da foto; texto e botões abaixo dela. */}
          <div className="relative z-10 order-1">
          <h1 id="titulo-inicio" className="leading-[0.95]">
            <span data-revelar style={ordem(0)} className="block text-[clamp(2.5rem,4.4vw,4rem)] font-bold">
              Olá, <span className="font-light text-suave">eu sou</span>
            </span>{" "}
            <span
              data-revelar
              style={ordem(1)}
              className="mt-1 block text-[clamp(3.5rem,6.8vw,6.25rem)] font-black tracking-[-0.03em] text-azul [text-shadow:0_0_40px_color-mix(in_oklab,var(--color-azul)_35%,transparent)]"
            >
              {perfil.primeiroNome}
            </span>{" "}
            <span
              data-revelar
              style={ordem(2)}
              className="block text-[clamp(2.25rem,4vw,3.6rem)] font-bold tracking-[-0.03em]"
            >
              {perfil.sobrenome}
            </span>
            <span className="sr-only">, {perfil.titulo} — criação de sites e landing pages</span>
          </h1>

          {/* No celular, os papéis viram uma linha de pílulas. */}
          <p
            data-revelar
            style={ordem(3)}
            className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.14em] text-suave uppercase md:hidden"
          >
            <span className="rounded-full border border-azul/40 px-3 py-1 text-azul">{perfil.papelEtiqueta}</span>
            <span aria-hidden="true">•</span>
            <span>{perfil.papelPrincipal.join(" ")}</span>
          </p>
          </div>

          <div className="relative z-10 order-3 max-md:-mt-6">

          <p data-revelar style={ordem(4)} className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-suave">
            {perfil.resumoHero}
          </p>

          <div data-revelar style={ordem(5)} className="mt-7 flex flex-col gap-3 sm:flex-row">
            {perfil.curriculo ? (
              <a href={perfil.curriculo} target="_blank" rel="noopener noreferrer" className="botao botao-vidro">
                <IconeExterno /> Ver currículo
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            ) : contato.whatsapp ? (
              <a href={contato.whatsapp.link} target="_blank" rel="noopener noreferrer" className="botao botao-vidro">
                <IconeWhatsapp className="h-4 w-4" /> Conversar
                <span className="sr-only"> no WhatsApp (abre em nova aba)</span>
              </a>
            ) : null}
            <a href="#projetos" className="botao botao-contorno">
              <Icone nome="maleta" className="h-4 w-4" /> Ver projetos
            </a>
          </div>
          </div>
        </div>

        {/* Papel em destaque, no canto inferior direito. */}
        <div
          data-paralaxe="direita"
          aria-hidden="true"
          className="relative z-10 hidden text-right md:absolute md:right-8 md:bottom-[14%] md:block"
        >
          <p
            data-revelar
            style={ordem(4)}
            className="font-display text-[clamp(1.25rem,2vw,1.875rem)] font-extrabold tracking-[0.05em] text-azul uppercase"
          >
            {perfil.papelEtiqueta}
          </p>
          <p
            data-revelar
            style={ordem(5)}
            className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[0.95] font-black tracking-[-0.03em] text-[#eae6df] uppercase"
          >
            {perfil.papelPrincipal.map((palavra) => (
              <span key={palavra} className="block">
                {palavra}
              </span>
            ))}
          </p>
        </div>
      </div>

      {/* "Rolar para baixo". */}
      <a
        href="#projetos"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.625rem] font-semibold tracking-[0.3em] text-apagado uppercase md:flex"
      >
        <span aria-hidden="true" className="relative h-[42px] w-[26px] rounded-full border-2 border-white/40">
          <span className="rodinha absolute top-2 left-1/2 h-2 w-1 -translate-x-1/2 rounded-full bg-azul shadow-[0_0_6px_var(--color-azul)]" />
        </span>
        Rolar para baixo
      </a>
    </section>
  );
}
