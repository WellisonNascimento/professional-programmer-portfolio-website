import { useEffect, useState } from "react";
import { habilidades, perfil, projetos } from "@/data/profile";
import { Icone, ordem, type NomeIcone } from "@/components/ui";

/* Números conferíveis: todos contados a partir da lista de projetos. */
const tiposDeSite = [...new Set(projetos.map((p) => p.tipo))];
const numeros = [
  { valor: projetos.filter((p) => p.site).length, rotulo: "Sites publicados" },
  { valor: projetos.filter((p) => p.codigo).length, rotulo: "Repositórios abertos" },
  { valor: tiposDeSite.length, rotulo: "Tipos de site" },
  { valor: new Set(projetos.flatMap((p) => p.tecnologias)).size, rotulo: "Tecnologias base" },
];

/* Quatro áreas em destaque, tiradas da lista de habilidades. */
const icones: Record<string, NomeIcone> = {
  HTML: "codigo",
  "Layout responsivo": "camadas",
  "Git e GitHub": "ramo",
  "Publicação web": "foguete",
};
const areas = habilidades.filter((h) => h.nome in icones);

function PalavraRotativa() {
  const [indice, setIndice] = useState(0);
  const palavras = perfil.palavrasRotativas;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndice((i) => (i + 1) % palavras.length), 2500);
    return () => window.clearInterval(id);
  }, [palavras.length]);

  return (
    <span className="relative inline-block h-6 w-44 align-middle text-sm font-semibold text-suave" aria-hidden="true">
      {palavras.map((palavra, i) => (
        <span key={palavra} className="palavra-rotativa" data-ativa={i === indice}>
          {palavra}
        </span>
      ))}
    </span>
  );
}

export function About() {
  return (
    <section id="sobre" tabIndex={-1} aria-labelledby="titulo-sobre" className="relative isolate overflow-hidden py-20 outline-none lg:py-28">
      {/* "SOBRE" gigante atravessando a seção. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 overflow-hidden">
        <div data-paralaxe="sobre-fantasma" className="texto-fantasma text-center text-[clamp(5rem,16vw,15rem)] opacity-70">
          Sobre mim
        </div>
      </div>

      <div className="conteiner grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
        {/* Retrato à esquerda, com aro e brilho. */}
        <div data-paralaxe="sobre-retrato" className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute top-[52%] left-1/2 aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-azul/40 bg-[radial-gradient(circle,color-mix(in_oklab,var(--color-azul)_22%,transparent),transparent_70%)] shadow-[0_0_50px_color-mix(in_oklab,var(--color-azul)_25%,transparent)]"
          />
          {perfil.fotoRecorte ? (
            <div className="foto-recorte relative aspect-[3/4] overflow-hidden" data-revelar style={ordem(0)}>
              <img
                src={perfil.fotoRecorte}
                alt={perfil.foto.alt}
                loading="lazy"
                decoding="async"
                width={822}
                height={1280}
                className="absolute top-[-24%] left-[-22%] w-[175%] max-w-none transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5"
              />
            </div>
          ) : (
            <div className="foto-dissolvida relative aspect-[3/4] overflow-hidden" data-revelar style={ordem(0)}>
              <img
                src={perfil.foto.src}
                alt={perfil.foto.alt}
                loading="lazy"
                decoding="async"
                width={768}
                height={1196}
                className="absolute top-[-25%] left-[-18%] w-[170%] max-w-none transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5"
              />
            </div>
          )}
        </div>

        <div>
          {/* Título "SOBRE / MIM." com a palavra que se reveza. */}
          <div className="flex flex-wrap items-end gap-x-6 gap-y-2">
            <h2 id="titulo-sobre" data-revelar style={ordem(0)} className="text-[clamp(3.5rem,7vw,5.5rem)] leading-[0.9] font-black tracking-[-0.04em] uppercase">
              Sobre{" "}
              <span className="block text-azul">mim.</span>
            </h2>
            <p data-revelar style={ordem(1)} className="pb-3">
              <span className="sr-only">{perfil.palavrasRotativas.join(" ")}</span>
              <PalavraRotativa />
            </p>
          </div>

          {/* Apresentação em estilo terminal. */}
          <div data-revelar style={ordem(2)} className="vidro mt-6 rounded-xl p-4">
            <p aria-hidden="true" className="mb-2 flex gap-1.5">
              <span className="size-2 rounded-full bg-white/15" />
              <span className="size-2 rounded-full bg-white/15" />
              <span className="size-2 rounded-full bg-azul/70" />
            </p>
            {perfil.sobre.map((paragrafo) => (
              <p key={paragrafo} className="font-mono text-[0.8125rem] leading-relaxed text-suave">
                <span aria-hidden="true" className="text-azul">&gt; </span>
                {paragrafo}
              </p>
            ))}
          </div>

          {/* Cards que inclinam em 3D. */}
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {areas.map((area, i) => (
              <li
                key={area.nome}
                data-revelar
                style={ordem(3 + i)}
                className="card-3d flex flex-col gap-1.5 rounded-xl border border-azul/15 bg-[rgb(6_8_18/0.72)] p-3.5"
              >
                <span className="text-azul">
                  <Icone nome={icones[area.nome]!} className="h-5 w-5" />
                </span>
                <h3 className="text-[0.6875rem] font-extrabold tracking-[0.08em] uppercase">{area.nome}</h3>
                <p className="text-[0.6875rem] leading-relaxed text-apagado">{area.descricao}</p>
              </li>
            ))}
          </ul>

          {/* Frase em destaque. */}
          <blockquote data-revelar style={ordem(7)} className="vidro relative mt-4 rounded-xl py-4 pr-4 pl-12">
            <Icone nome="aspas" className="absolute top-4 left-4 h-5 w-5 text-azul" />
            <p className="text-sm text-suave italic">{perfil.chamada}</p>
          </blockquote>

          {/* Números. */}
          <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {numeros.map((n, i) => (
              <div key={n.rotulo} data-revelar style={ordem(8 + i)}>
                <dt className="sr-only">{n.rotulo}</dt>
                <dd className="font-display text-4xl font-black text-azul">{n.valor}</dd>
                <dd aria-hidden="true" className="mt-1 text-[0.625rem] font-semibold tracking-[0.16em] text-apagado uppercase">
                  {n.rotulo}
                </dd>
              </div>
            ))}
          </dl>

          {/* Tipos de site, no lugar dos idiomas da referência. */}
          <div data-revelar style={ordem(12)} className="mt-8">
            <h3 className="flex items-center gap-2 text-[0.625rem] font-bold tracking-[0.2em] text-suave uppercase">
              <Icone nome="documento" className="h-4 w-4 text-azul" /> Tipos de site que já criei
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {tiposDeSite.map((tipo) => (
                <li key={tipo} className="vidro rounded-xl p-3">
                  <span className="block text-sm font-semibold">{tipo}</span>
                  <span aria-hidden="true" className="mt-2 block h-0.5 w-full rounded-full bg-gradient-to-r from-azul to-transparent" />
                </li>
              ))}
            </ul>
          </div>

          {/* Objetivo e idiomas (do currículo). */}
          <div data-revelar style={ordem(13)} className="mt-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div className="vidro rounded-xl p-4">
              <h3 className="text-[0.625rem] font-bold tracking-[0.2em] text-azul uppercase">Objetivo</h3>
              <p className="mt-1.5 text-sm text-suave">{perfil.objetivo}</p>
            </div>
            <div className="vidro rounded-xl p-4">
              <h3 className="text-[0.625rem] font-bold tracking-[0.2em] text-azul uppercase">Idiomas</h3>
              <ul className="mt-1.5 text-sm">
                {perfil.idiomas.map((idioma) => (
                  <li key={idioma.nome}>
                    <span className="font-semibold">{idioma.nome}</span>{" "}
                    <span className="text-[0.625rem] tracking-[0.16em] text-apagado uppercase">· {idioma.nivel}</span>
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
