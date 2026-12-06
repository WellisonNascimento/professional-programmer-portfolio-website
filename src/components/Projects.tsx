import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { avisoProjetos, projetos } from "@/data/profile";
import { IconeExterno, IconeGithub, Link, TituloSecao, ordem } from "@/components/ui";

/** Vídeo do projeto: só baixa e toca enquanto `tocando` for verdadeiro; ao parar, volta ao início. */
function VideoProjeto({ src, tocando }: { src: string; tocando: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [carregar, setCarregar] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (tocando) {
      setCarregar(true);
      video.play().catch(() => {});
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [tocando, carregar]);

  return (
    <video
      ref={ref}
      src={carregar ? src : undefined}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className={clsx(
        "pointer-events-none absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500",
        "[mask-image:linear-gradient(to_top,transparent_45%,#000_85%)] md:[mask-image:linear-gradient(to_left,#000_45%,transparent_95%)]",
        tocando ? "opacity-70 md:opacity-90" : "opacity-0",
      )}
    />
  );
}

/** Acordeão: o card sob o mouse (ou tocado/focado) se expande e os outros encolhem.
    No computador fica na horizontal (colunas finas); no celular, na vertical (faixas).
    O card aberto toca o vídeo do site enquanto o mouse estiver sobre ele (ou depois de tocado).

    No toque, o primeiro toque num card fechado só abre o card: "Ver site" e
    "Código" só funcionam num toque feito com o card já aberto. Sem isso, o
    card abria no meio do toque e o clique caía no botão que surgia embaixo do dedo. */
export function Projects() {
  const [ativo, setAtivo] = useState(0);
  const [mouseEm, setMouseEm] = useState<number | null>(null);
  // Se o card já estava aberto no momento em que o dedo/mouse apertou.
  const abertoAoApertar = useRef(false);

  return (
    <section id="projetos" tabIndex={-1} aria-labelledby="titulo-projetos" className="py-20 outline-none lg:py-28">
      <div className="conteiner max-w-[60rem]">
        <TituloSecao id="titulo-projetos" rotulo="Trabalhos" titulo="Projetos em destaque" descricao={avisoProjetos} />

        <ul data-revelar style={ordem(3)} className="mt-10 flex h-[42rem] flex-col gap-3 md:h-[28rem] md:flex-row">
          {projetos.map((projeto, i) => {
            const aberto = ativo === i;
            return (
              <li
                key={projeto.nome}
                data-ativo={aberto}
                // Só o mouse de verdade abre ao passar por cima (o toque gera
                // eventos de mouse "falsos" que abriam o card antes do clique).
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse") return;
                  setAtivo(i);
                  setMouseEm(i);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse") setMouseEm(null);
                }}
                onPointerDown={() => {
                  abertoAoApertar.current = aberto;
                }}
                onClickCapture={(e) => {
                  // Toque/clique num card fechado: só abre, não segue nenhum link.
                  // (e.detail === 0 é clique pelo teclado, que sempre pode seguir.)
                  if (e.detail !== 0 && !abertoAoApertar.current && (e.target as Element).closest("a")) e.preventDefault();
                  abertoAoApertar.current = true;
                }}
                onFocusCapture={() => setAtivo(i)}
                onClick={() => {
                  setAtivo(i);
                  setMouseEm(i);
                }}
                className={clsx(
                  "acordeao-item vidro relative min-h-16 basis-0 overflow-hidden rounded-[1.5rem] md:min-h-0 md:min-w-20 md:rounded-[2rem]",
                  aberto
                    ? "grow-[5] border-violeta/50 bg-[rgb(14_14_22/0.85)] shadow-[0_0_40px_rgb(79_59_235/0.25)] md:grow-[3.2]"
                    : "grow-[0.6] cursor-pointer",
                )}
              >
                {/* Miniatura do projeto ao fundo. */}
                <img
                  src={projeto.imagem}
                  alt={projeto.imagemAlt}
                  loading="lazy"
                  decoding="async"
                  width={1280}
                  height={612}
                  className={clsx(
                    "absolute inset-0 h-full w-full object-cover object-top transition-[opacity,scale] duration-700",
                    aberto
                      ? "opacity-40 [mask-image:linear-gradient(to_top,transparent_45%,#000_85%)] md:[mask-image:linear-gradient(to_left,#000_25%,transparent_90%)]"
                      : "scale-110 opacity-20",
                  )}
                />

                {/* Vídeo do site, por cima da miniatura. */}
                {projeto.video ? <VideoProjeto src={projeto.video} tocando={aberto && mouseEm === i} /> : null}

                {/* Nome quando fechado: na horizontal no celular, na vertical no computador. */}
                <p
                  aria-hidden="true"
                  className={clsx(
                    "pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300",
                    aberto ? "opacity-0" : "opacity-100",
                  )}
                >
                  <span className="font-display text-sm font-bold tracking-[0.2em] whitespace-nowrap uppercase md:rotate-180 md:[writing-mode:vertical-rl]">
                    {projeto.nome}
                  </span>
                </p>

                <div className="acordeao-detalhes relative flex h-full flex-col justify-end gap-3 p-6 md:w-[min(34rem,100%)] md:min-w-[22rem] md:p-8">
                  <p className="text-[0.625rem] font-bold tracking-[0.2em] text-azul uppercase">
                    0{i + 1} · {projeto.tipo}
                  </p>
                  <h3 className="text-2xl leading-tight font-bold md:text-3xl">{projeto.nome}</h3>
                  <div className="flex flex-col gap-3">
                    <p className="max-w-md text-sm leading-relaxed text-suave">{projeto.descricao}</p>
                    <ul className="flex flex-wrap gap-2" aria-label="Tecnologias">
                      {projeto.tecnologias.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-violeta/40 bg-violeta/15 px-3 py-1 text-[0.6875rem] font-semibold"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {projeto.site ? (
                      <Link href={projeto.site} externo className="botao botao-cheio min-h-10 px-5 py-2 text-xs">
                        Ver site <IconeExterno className="h-3.5 w-3.5" />
                        <span className="sr-only"> {projeto.nome}</span>
                      </Link>
                    ) : null}
                    {projeto.codigo ? (
                      <Link href={projeto.codigo} externo className="botao botao-contorno min-h-10 px-5 py-2 text-xs">
                        <IconeGithub className="h-4 w-4" /> Código
                        <span className="sr-only"> de {projeto.nome}</span>
                      </Link>
                    ) : null}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
