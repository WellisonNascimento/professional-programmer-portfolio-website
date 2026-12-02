import { habilidades, perfil } from "@/data/profile";
import { CabecalhoSecao } from "@/components/ui";

export function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="titulo-sobre"
      className="relative mx-auto w-full max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32 xl:pl-28"
    >
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        {/* Foto */}
        <figure data-reveal className="relative">
          <div
            className="absolute -left-3 -top-3 h-full w-full rounded-[3px] border border-violeta/40"
            aria-hidden="true"
          />
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[3px] border border-line bg-gradient-to-br from-panelalt via-panel to-violeta/20">
            <img
              src={perfil.foto.src}
              alt={perfil.foto.alt}
              loading="lazy"
              decoding="async"
              width={768}
              height={1196}
              className="h-full w-full object-cover saturate-[0.9] contrast-[1.05]"
              onError={(evento) => {
                // Se a imagem faltar, o degradê do contêiner continua visível.
                evento.currentTarget.style.display = "none";
              }}
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent"
              aria-hidden="true"
            />
            <figcaption className="absolute bottom-0 left-0 right-0 flex items-center gap-3 px-4 py-4">
              <span className="h-px w-6 bg-sinal" aria-hidden="true" />
              <span className="rotulo text-[9px] text-papel">
                {perfil.foto.legenda}
              </span>
            </figcaption>
          </div>
        </figure>

        {/* Texto */}
        <div>
          <CabecalhoSecao id="titulo-sobre" numero="02" titulo="Sobre mim" />

          <div data-reveal className="space-y-6">
            {perfil.sobre.map((paragrafo, indice) => (
              <p
                key={indice}
                className={
                  indice === 0
                    ? "font-voz text-[1.65rem] leading-[1.35] text-papel italic sm:text-[2rem]"
                    : "text-lg leading-relaxed text-nevoa"
                }
              >
                {paragrafo}
              </p>
            ))}
          </div>

          {/* Ficha técnica — dados reais, sem inventar experiência */}
          <dl
            data-reveal
            style={{ "--atraso": "120ms" } as React.CSSProperties}
            className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[3px] border border-line bg-line sm:grid-cols-2"
          >
            {[
              { termo: "Nome", valor: perfil.nome },
              { termo: "Título profissional", valor: perfil.titulo },
              {
                termo: "Tecnologias",
                valor: habilidades.map((habilidade) => habilidade.nome).join(" · "),
              },
              { termo: "Formato de trabalho", valor: "Projetos freelancer" },
            ].map((item) => (
              <div key={item.termo} className="bg-ink px-5 py-5">
                <dt className="rotulo text-[10px] text-nevoa">{item.termo}</dt>
                <dd className="mt-2 text-base font-semibold text-papel">
                  {item.valor}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
