import { perfil, contato, habilidades } from "@/data/profile";
import { Botao } from "@/components/ui";

export function Hero() {
  const stack = habilidades.map((item) => item.nome).join(" · ");

  return (
    <section
      id="inicio"
      aria-labelledby="titulo-inicio"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden pt-28 pb-12 sm:pb-16"
    >
      {/* Painel retroiluminado */}
      <div className="absolute inset-0 -z-10">
        <img
          src={perfil.fundoHero}
          alt=""
          aria-hidden="true"
          width={1672}
          height={940}
          fetchPriority="high"
          className="h-full w-full object-cover object-right opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/80" />
        <div
          className="absolute -left-32 top-1/4 h-[38rem] w-[38rem] rounded-full bg-violeta/25 blur-[130px]"
          aria-hidden="true"
        />
      </div>

      <div className="mx-auto w-full max-w-[1400px] px-6 lg:px-10 xl:pl-28">
        <div data-reveal className="flex items-center gap-4">
          <span className="num text-xs text-sinal">01</span>
          <span className="h-px w-12 bg-violeta/60" />
          <span className="rotulo text-nevoa">Início · Portfólio</span>
        </div>

        <h1
          id="titulo-inicio"
          data-reveal
          style={{ "--atraso": "80ms" } as React.CSSProperties}
          className="mt-8 text-[clamp(3rem,11vw,9.5rem)] leading-[0.84] font-black tracking-[-0.045em]"
        >
          <span className="block">WELLISON</span>
          <span className="block text-lilas">NASCIMENTO</span>
        </h1>

        <div
          data-reveal
          style={{ "--atraso": "160ms" } as React.CSSProperties}
          className="mt-8 flex flex-col gap-6 border-t border-line pt-7 lg:flex-row lg:items-start lg:gap-14"
        >
          <p className="rotulo shrink-0 pt-1 text-papel">{perfil.titulo}</p>
          <div className="max-w-2xl">
            <p className="font-voz text-2xl leading-snug text-papel italic sm:text-[1.75rem]">
              {perfil.chamada}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-nevoa sm:text-lg">
              {perfil.resumoHero}
            </p>
          </div>
        </div>

        <div
          data-reveal
          style={{ "--atraso": "240ms" } as React.CSSProperties}
          className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
        >
          <Botao href="#projetos">Ver projetos</Botao>
          <Botao href="#contato" variante="secundario">
            Entrar em contato
          </Botao>
        </div>

        {/* Faixa de canais do painel */}
        <dl
          data-reveal
          style={{ "--atraso": "320ms" } as React.CSSProperties}
          className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[3px] border border-line bg-line sm:grid-cols-3"
        >
          {[
            { termo: "Stack", valor: stack },
            { termo: "Disponibilidade", valor: "Projetos freelancer" },
            { termo: "Contato", valor: contato.email.valor },
          ].map((item) => (
            <div key={item.termo} className="bg-ink/80 px-5 py-5">
              <dt className="rotulo text-[10px] text-nevoa">{item.termo}</dt>
              <dd className="mt-2 break-words text-sm font-medium text-papel">
                {item.valor}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto mt-10 hidden w-full max-w-[1400px] items-center gap-4 px-6 lg:flex lg:px-10 xl:pl-28"
      >
        <span className="rotulo text-[9px] text-nevoa">Role para conhecer</span>
        <span className="animar h-8 w-px origin-top bg-violeta" />
      </div>
    </section>
  );
}
